export type DeliveryCheckStatus =
  | 'idle'
  | 'invalid'
  | 'not_configured'
  | 'available'
  | 'unavailable';

export interface DeliveryCheckResult {
  status: DeliveryCheckStatus;
  pinCode: string;
  message: string;
}

/**
 * Configured serviceable PIN codes.
 * Intentionally empty until verified delivery zones are supplied by the business
 * or loaded from a live service-area database.
 */
const CONFIGURED_SERVICEABLE_PINS: string[] = [];

export function isValidIndianPinCode(value: string): boolean {
  return /^[1-9]\d{5}$/.test(value.trim());
}

export async function checkDeliveryAvailability(
  rawPin: string,
): Promise<DeliveryCheckResult> {
  const pinCode = rawPin.trim();

  if (!isValidIndianPinCode(pinCode)) {
    return {
      status: 'invalid',
      pinCode,
      message: 'Please enter a valid 6-digit Indian PIN code.',
    };
  }

  if (CONFIGURED_SERVICEABLE_PINS.length === 0) {
    return {
      status: 'not_configured',
      pinCode,
      message: `Live service-area verification is not yet connected for PIN code ${pinCode}. Please contact customer support at +91-9150030303 or support@aapkabazar.co to confirm delivery or curbside pickup availability.`,
    };
  }

  if (CONFIGURED_SERVICEABLE_PINS.includes(pinCode)) {
    return {
      status: 'available',
      pinCode,
      message: `Delivery service is configured for PIN code ${pinCode}.`,
    };
  }

  return {
    status: 'unavailable',
    pinCode,
    message: `Delivery is currently not available for PIN code ${pinCode}.`,
  };
}
