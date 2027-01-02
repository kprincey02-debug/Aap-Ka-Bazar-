import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { FIELD_LIMITS } from '../types/siteSettings';
import type { EnquiryPayload, StoredEnquiry } from '../types/store';

export function validateEnquiryPayload(payload: EnquiryPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  const trimmedName = payload.name.trim();
  const trimmedPhone = payload.phone.trim();
  const trimmedEmail = payload.email.trim();
  const trimmedMessage = payload.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<StoredEnquiry> {
  const errors = validateEnquiryPayload(payload);
  if (Object.keys(errors).length > 0) {
    const firstMessage = Object.values(errors)[0];
    throw new Error(firstMessage);
  }

  const cleanData = {
    name: payload.name.trim().slice(0, FIELD_LIMITS.enquiryName),
    phone: payload.phone.trim().slice(0, FIELD_LIMITS.enquiryPhone),
    email: payload.email.trim().slice(0, FIELD_LIMITS.supportEmail),
    message: payload.message.trim().slice(0, FIELD_LIMITS.enquiryMessage),
    enquiryType: payload.enquiryType,
    status: 'new' as const,
  };

  try {
    const docRef = await addDoc(collection(db, 'enquiries'), {
      ...cleanData,
      createdAt: serverTimestamp(),
    });
    return {
      id: docRef.id,
      ...cleanData,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'enquiries');
  }
}
