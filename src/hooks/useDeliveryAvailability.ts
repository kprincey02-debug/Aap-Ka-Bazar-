import { useCallback, useState } from 'react';
import {
  checkDeliveryAvailability,
  type DeliveryCheckResult,
} from '../services/deliveryAvailabilityService';

export function useDeliveryAvailability() {
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<DeliveryCheckResult | null>(null);

  const checkPinCode = useCallback(async (pinCode: string) => {
    setChecking(true);
    try {
      const next = await checkDeliveryAvailability(pinCode);
      setResult(next);
      return next;
    } finally {
      setChecking(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
  }, []);

  return { checking, result, checkPinCode, reset };
}
