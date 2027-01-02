import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';
import { logActivity } from '../services/groceryCmsService';
import {
  DEFAULT_BRANDING_CONFIG,
  DEFAULT_CONTACT_CONFIG,
  DEFAULT_DELIVERY_CONFIG,
  DEFAULT_FOOTER_CONFIG,
  DEFAULT_HEADER_CONFIG,
  DEFAULT_PAYMENT_CONFIG,
  DEFAULT_SERVICES_LIST,
  DEFAULT_MEMBERSHIP_PLANS,
  DEFAULT_THEME_CONFIG,
  DEFAULT_TYPOGRAPHY_CONFIG,
  DEFAULT_WEBSITE_SETTINGS,
  safeHex,
  type AdminRole,
  type BrandingConfig,
  type ContactConfig,
  type DeliveryConfig,
  type FooterConfig,
  type HeaderConfig,
  type MembershipPlanRecord,
  type PaymentConfig,
  type ServiceItemRecord,
  type ThemeConfig,
  type TypographyConfig,
  type WebsiteSettingsConfig,
} from '../types/cms';
import { ADMIN_OWNER_EMAIL } from '../types/siteSettings';

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60_000;
const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
const MAX_SESSION_MS = 8 * 60 * 60 * 1000;

export interface AppContextValue {
  // Auth
  user: User | null;
  authReady: boolean;
  isEmailVerified: boolean;
  isAdmin: boolean;
  adminRole: AdminRole | null;
  checkingAdmin: boolean;
  authError: string | null;
  authSuccess: string | null;
  rateLimitRemainingSec: number;
  sessionExpired: boolean;
  signInWithEmail: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>;
  signInWithGoogle: () => Promise<boolean>;
  registerCustomer: (name: string, email: string, password: string) => Promise<boolean>;
  sendPasswordReset: (email: string) => Promise<void>;
  sendVerificationEmail: () => Promise<void>;
  changeUserPassword: (newPassword: string) => Promise<void>;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  clearAuthMessages: () => void;

  // Live published configs
  headerConfig: HeaderConfig;
  footerConfig: FooterConfig;
  themeConfig: ThemeConfig;
  typographyConfig: TypographyConfig;
  deliveryConfig: DeliveryConfig;
  paymentConfig: PaymentConfig;
  contactConfig: ContactConfig;
  brandingConfig: BrandingConfig;
  websiteSettings: WebsiteSettingsConfig;
  servicesConfig: ServiceItemRecord[];
  membershipsConfig: MembershipPlanRecord[];
}

const AppContext = createContext<AppContextValue | null>(null);

function mapAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code: unknown }).code)
      : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid User ID (email) or password. Please check and try again.';
    case 'auth/invalid-email':
      return 'Please enter a valid registered email address.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please wait a few minutes and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password login is not enabled yet in Firebase Console. Enable it under Authentication → Sign-in method.';
    case 'auth/requires-recent-login':
      return 'For security, please log out and sign in again before changing your password.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Please allow popups and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    default:
      return err instanceof Error ? err.message : 'Authentication failed.';
  }
}

function applyPublicTheme(theme: ThemeConfig, typography: TypographyConfig) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme.activeOnPublicSite) {
    root.style.setProperty('--color-akb-blue', safeHex(theme.primaryColor, '#16803C'));
    root.style.setProperty('--color-akb-blue-hover', safeHex(theme.darkPrimary, '#10552B'));
    root.style.setProperty('--color-akb-yellow', safeHex(theme.lightPrimary, '#EAF7ED'));
    root.style.setProperty('--color-akb-white', safeHex(theme.cardBg, '#FFFFFF'));
    root.style.setProperty('--color-akb-surface', safeHex(theme.backgroundColor, '#F8FAF8'));
    root.style.setProperty('--color-akb-text', safeHex(theme.headingColor, '#202820'));
    root.style.setProperty('--color-akb-muted', safeHex(theme.paragraphColor, '#556055'));
    root.style.setProperty('--color-akb-border', safeHex(theme.borderColor, '#E5EAE5'));
    root.style.setProperty('--font-display', `"${typography.headingFont}", system-ui, sans-serif`);
    root.style.setProperty('--font-body', `"${typography.bodyFont}", system-ui, sans-serif`);
  } else {
    root.style.removeProperty('--color-akb-blue');
    root.style.removeProperty('--color-akb-blue-hover');
    root.style.removeProperty('--color-akb-yellow');
    root.style.removeProperty('--color-akb-white');
    root.style.removeProperty('--color-akb-surface');
    root.style.removeProperty('--color-akb-text');
    root.style.removeProperty('--color-akb-muted');
    root.style.removeProperty('--color-akb-border');
    root.style.removeProperty('--font-display');
    root.style.removeProperty('--font-body');
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [rateLimitRemainingSec, setRateLimitRemainingSec] = useState(0);
  const [sessionExpired, setSessionExpired] = useState(false);

  const [headerConfig, setHeaderConfig] = useState<HeaderConfig>(DEFAULT_HEADER_CONFIG);
  const [footerConfig, setFooterConfig] = useState<FooterConfig>(DEFAULT_FOOTER_CONFIG);
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(DEFAULT_THEME_CONFIG);
  const [typographyConfig, setTypographyConfig] = useState<TypographyConfig>(DEFAULT_TYPOGRAPHY_CONFIG);
  const [deliveryConfig, setDeliveryConfig] = useState<DeliveryConfig>(DEFAULT_DELIVERY_CONFIG);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(DEFAULT_PAYMENT_CONFIG);
  const [contactConfig, setContactConfig] = useState<ContactConfig>(DEFAULT_CONTACT_CONFIG);
  const [brandingConfig, setBrandingConfig] = useState<BrandingConfig>(DEFAULT_BRANDING_CONFIG);
  const [websiteSettings, setWebsiteSettings] = useState<WebsiteSettingsConfig>(DEFAULT_WEBSITE_SETTINGS);
  const [servicesConfig, setServicesConfig] = useState<ServiceItemRecord[]>(DEFAULT_SERVICES_LIST);
  const [membershipsConfig, setMembershipsConfig] = useState<MembershipPlanRecord[]>(DEFAULT_MEMBERSHIP_PLANS);

  const failedRef = useRef(0);
  const lockedUntilRef = useRef<number | null>(null);
  const startedAtRef = useRef<number | null>(null);
  const lastActivityRef = useRef<number | null>(null);

  const evaluateAdminRole = useCallback(async (nextUser: User | null) => {
    if (!nextUser) {
      setIsAdmin(false);
      setAdminRole(null);
      setCheckingAdmin(false);
      return;
    }

    if (
      nextUser.emailVerified === true &&
      nextUser.email?.toLowerCase() === ADMIN_OWNER_EMAIL.toLowerCase()
    ) {
      setIsAdmin(true);
      setAdminRole('super_admin');
      setCheckingAdmin(false);
      return;
    }

    if (!nextUser.emailVerified) {
      setIsAdmin(false);
      setAdminRole(null);
      setCheckingAdmin(false);
      return;
    }

    setCheckingAdmin(true);
    try {
      const snap = await getDoc(doc(db, 'admins', nextUser.uid));
      if (!snap.exists() || snap.data().active === false) {
        setIsAdmin(false);
        setAdminRole(null);
      } else {
        const rawRole = String(snap.data().role ?? 'editor');
        setIsAdmin(true);
        setAdminRole(
          rawRole === 'super_admin' || rawRole === 'owner'
            ? 'super_admin'
            : rawRole === 'admin'
              ? 'admin'
              : 'editor',
        );
      }
    } catch {
      setIsAdmin(false);
      setAdminRole(null);
    } finally {
      setCheckingAdmin(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setIsEmailVerified(nextUser?.emailVerified === true);
      if (nextUser) {
        const now = Date.now();
        startedAtRef.current = now;
        lastActivityRef.current = now;
        setSessionExpired(false);
      } else {
        startedAtRef.current = null;
        lastActivityRef.current = null;
      }
      setAuthReady(true);
      void evaluateAdminRole(nextUser);
    });
    return () => unsub();
  }, [evaluateAdminRole]);

  // Subscribe to published CMS configs in real time
  useEffect(() => {
    const bind = <T,>(key: string, fallback: T, setter: (val: T) => void) =>
      onSnapshot(
        doc(db, 'cms_config', key),
        (snap) => {
          if (!snap.exists()) return;
          const raw = snap.data().payloadJson;
          if (typeof raw !== 'string') return;
          try {
            setter({ ...fallback, ...(JSON.parse(raw) as Partial<T>) });
          } catch {
            // Keep last valid state
          }
        },
        () => {
          // Graceful fallback if rules/offline deny
        },
      );

    const unsubs = [
      bind('header', DEFAULT_HEADER_CONFIG, setHeaderConfig),
      bind('footer', DEFAULT_FOOTER_CONFIG, setFooterConfig),
      bind('theme', DEFAULT_THEME_CONFIG, setThemeConfig),
      bind('typography', DEFAULT_TYPOGRAPHY_CONFIG, setTypographyConfig),
      bind('delivery', DEFAULT_DELIVERY_CONFIG, setDeliveryConfig),
      bind('payment', DEFAULT_PAYMENT_CONFIG, setPaymentConfig),
      bind('contact', DEFAULT_CONTACT_CONFIG, setContactConfig),
      bind('branding', DEFAULT_BRANDING_CONFIG, setBrandingConfig),
      bind('general', DEFAULT_WEBSITE_SETTINGS, setWebsiteSettings),
      onSnapshot(
        doc(db, 'cms_config', 'services'),
        (snap) => {
          if (!snap.exists()) return;
          const raw = snap.data().payloadJson;
          if (typeof raw !== 'string') return;
          try {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) setServicesConfig(parsed as ServiceItemRecord[]);
          } catch {
            // Keep defaults
          }
        },
        () => {},
      ),
      onSnapshot(
        doc(db, 'cms_config', 'memberships'),
        (snap) => {
          if (!snap.exists()) return;
          const raw = snap.data().payloadJson;
          if (typeof raw !== 'string') return;
          try {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) setMembershipsConfig(parsed as MembershipPlanRecord[]);
          } catch {
            // Keep defaults
          }
        },
        () => {},
      ),
    ];
    return () => unsubs.forEach((fn) => fn());
  }, []);

  useEffect(() => {
    applyPublicTheme(themeConfig, typographyConfig);
  }, [themeConfig, typographyConfig]);

  // Lockout countdown timer
  useEffect(() => {
    if (rateLimitRemainingSec <= 0) return;
    const t = window.setInterval(() => {
      const until = lockedUntilRef.current;
      if (!until) {
        setRateLimitRemainingSec(0);
        return;
      }
      const rem = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      setRateLimitRemainingSec(rem);
      if (rem === 0) {
        lockedUntilRef.current = null;
        failedRef.current = 0;
      }
    }, 1000);
    return () => window.clearInterval(t);
  }, [rateLimitRemainingSec]);

  // Idle / max session expiry enforcement for signed-in users
  useEffect(() => {
    if (!user) return;
    const mark = () => {
      lastActivityRef.current = Date.now();
    };
    const evs: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'scroll'];
    evs.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    const timer = window.setInterval(() => {
      const now = Date.now();
      const idle = now - (lastActivityRef.current ?? now) > IDLE_TIMEOUT_MS;
      const maxed = now - (startedAtRef.current ?? now) > MAX_SESSION_MS;
      if (idle || maxed) {
        setSessionExpired(true);
        setAuthError(
          idle
            ? 'Session expired due to inactivity. Please sign in again.'
            : 'Session reached maximum duration. Please sign in again.',
        );
        void logActivity('Logout', 'Admin Session', 'Session expired');
        void signOut(auth);
      }
    }, 30_000);
    return () => {
      window.clearInterval(timer);
      evs.forEach((e) => window.removeEventListener(e, mark));
    };
  }, [user]);

  const registerFail = useCallback(() => {
    failedRef.current += 1;
    if (failedRef.current >= MAX_FAILED_ATTEMPTS) {
      lockedUntilRef.current = Date.now() + LOCKOUT_MS;
      setRateLimitRemainingSec(Math.ceil(LOCKOUT_MS / 1000));
      return true;
    }
    return false;
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string, rememberMe = true): Promise<boolean> => {
      setAuthError(null);
      setAuthSuccess(null);
      setSessionExpired(false);

      if (lockedUntilRef.current && Date.now() < lockedUntilRef.current) {
        const rem = Math.ceil((lockedUntilRef.current - Date.now()) / 1000);
        setRateLimitRemainingSec(rem);
        setAuthError(`Too many failed attempts. Please wait ${rem}s.`);
        return false;
      }

      const trimmed = email.trim();
      if (!trimmed || !password) {
        setAuthError('Please enter both User ID (email) and password.');
        return false;
      }
      try {
        await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
        await signInWithEmailAndPassword(auth, trimmed, password);
        failedRef.current = 0;
        lockedUntilRef.current = null;
        setRateLimitRemainingSec(0);
        void logActivity('Login', 'Auth', 'Email/Password sign-in');
        return true;
      } catch (err) {
        const locked = registerFail();
        setAuthError(
          locked
            ? 'Too many failed attempts. Login paused for 60s.'
            : mapAuthError(err),
        );
        return false;
      }
    },
    [registerFail],
  );

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    setAuthSuccess(null);
    setSessionExpired(false);
    try {
      await signInWithPopup(auth, googleProvider);
      failedRef.current = 0;
      lockedUntilRef.current = null;
      setRateLimitRemainingSec(0);
      void logActivity('Login', 'Auth', 'Google sign-in');
      return true;
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') return false;
      setAuthError(mapAuthError(err));
      return false;
    }
  }, []);

  const registerCustomer = useCallback(
    async (name: string, email: string, password: string): Promise<boolean> => {
      setAuthError(null);
      setAuthSuccess(null);
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) {
          await updateProfile(cred.user, { displayName: name.trim().slice(0, 80) });
        }
        setAuthSuccess('Customer account created successfully!');
        return true;
      } catch (err) {
        setAuthError(mapAuthError(err));
        return false;
      }
    },
    [],
  );

  const sendPasswordReset = useCallback(async (email: string) => {
    setAuthError(null);
    setAuthSuccess(null);
    const trimmed = email.trim();
    if (!trimmed) {
      setAuthError('Enter your registered email address first.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, trimmed);
      setAuthSuccess(`Password reset link sent to ${trimmed}.`);
    } catch (err) {
      setAuthError(mapAuthError(err));
    }
  }, []);

  const sendVerificationEmail = useCallback(async () => {
    setAuthError(null);
    setAuthSuccess(null);
    if (!auth.currentUser) return;
    try {
      await sendEmailVerification(auth.currentUser);
      setAuthSuccess(`Verification email sent to ${auth.currentUser.email}.`);
    } catch (err) {
      setAuthError(mapAuthError(err));
    }
  }, []);

  const changeUserPassword = useCallback(async (newPassword: string) => {
    setAuthError(null);
    setAuthSuccess(null);
    if (!auth.currentUser) throw new Error('Not signed in.');
    if (newPassword.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }
    try {
      await updatePassword(auth.currentUser, newPassword);
      setAuthSuccess('Password updated successfully.');
      void logActivity('Changed Password', auth.currentUser.email ?? 'Admin');
    } catch (err) {
      const msg = mapAuthError(err);
      setAuthError(msg);
      throw new Error(msg);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const current = auth.currentUser;
    if (!current) return;
    setAuthError(null);
    try {
      await current.reload();
      await current.getIdToken(true);
      const reloaded = auth.currentUser;
      setUser(reloaded);
      setIsEmailVerified(reloaded?.emailVerified === true);
      await evaluateAdminRole(reloaded);
      if (reloaded && !reloaded.emailVerified) {
        setAuthError('Email is not verified yet. Please click the link in your inbox.');
      }
    } catch (err) {
      setAuthError(mapAuthError(err));
    }
  }, [evaluateAdminRole]);

  const logout = useCallback(async () => {
    setAuthError(null);
    setAuthSuccess(null);
    setSessionExpired(false);
    startedAtRef.current = null;
    lastActivityRef.current = null;
    try {
      await logActivity('Logout', 'Auth');
      await signOut(auth);
    } catch {
      setAuthError('Logout failed. Please try again.');
    }
  }, []);

  const clearAuthMessages = useCallback(() => {
    setAuthError(null);
    setAuthSuccess(null);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      user,
      authReady,
      isEmailVerified,
      isAdmin,
      adminRole,
      checkingAdmin,
      authError,
      authSuccess,
      rateLimitRemainingSec,
      sessionExpired,
      signInWithEmail,
      signInWithGoogle,
      registerCustomer,
      sendPasswordReset,
      sendVerificationEmail,
      changeUserPassword,
      refreshUser,
      logout,
      clearAuthMessages,
      headerConfig,
      footerConfig,
      themeConfig,
      typographyConfig,
      deliveryConfig,
      paymentConfig,
      contactConfig,
      brandingConfig,
      websiteSettings,
      servicesConfig,
      membershipsConfig,
    }),
    [
      user,
      authReady,
      isEmailVerified,
      isAdmin,
      adminRole,
      checkingAdmin,
      authError,
      authSuccess,
      rateLimitRemainingSec,
      sessionExpired,
      signInWithEmail,
      signInWithGoogle,
      registerCustomer,
      sendPasswordReset,
      sendVerificationEmail,
      changeUserPassword,
      refreshUser,
      logout,
      clearAuthMessages,
      headerConfig,
      footerConfig,
      themeConfig,
      typographyConfig,
      deliveryConfig,
      paymentConfig,
      contactConfig,
      brandingConfig,
      websiteSettings,
      servicesConfig,
      membershipsConfig,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}
