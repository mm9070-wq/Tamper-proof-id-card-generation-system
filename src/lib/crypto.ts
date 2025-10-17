// Simulated cryptographic functions for tamper-proof security

export const generateCardId = (): string => {
  return `ID-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

export const generateChipId = (): string => {
  return `CHIP-${Date.now()}-${Math.random().toString(36).substr(2, 12).toUpperCase()}`;
};

export const generateBiometricHash = (fullName: string, dateOfBirth: string): string => {
  // Simulated SHA-256 biometric hash
  const data = `${fullName}-${dateOfBirth}-${Date.now()}`;
  return `BIO-${btoa(data).replace(/[^a-zA-Z0-9]/g, '').substr(0, 64)}`;
};

export const encryptData = (data: Record<string, any>): string => {
  // Simulated AES-256 encryption
  const jsonString = JSON.stringify(data);
  const encrypted = btoa(jsonString);
  return `AES256:${encrypted}`;
};

export const decryptData = (encryptedData: string): Record<string, any> => {
  // Simulated AES-256 decryption
  if (!encryptedData.startsWith('AES256:')) {
    throw new Error('Invalid encrypted data format');
  }
  const encrypted = encryptedData.replace('AES256:', '');
  const jsonString = atob(encrypted);
  return JSON.parse(jsonString);
};

export const generateQRCodeData = (cardId: string, chipId: string, userId: string): string => {
  // QR code contains encrypted card information
  const qrData = {
    cardId,
    chipId,
    userId,
    timestamp: Date.now(),
    verification: btoa(`${cardId}-${chipId}-${userId}`).substr(0, 32),
  };
  return JSON.stringify(qrData);
};

export const verifyQRCode = (qrCodeData: string): boolean => {
  try {
    const data = JSON.parse(qrCodeData);
    const expectedVerification = btoa(`${data.cardId}-${data.chipId}-${data.userId}`).substr(0, 32);
    return data.verification === expectedVerification;
  } catch {
    return false;
  }
};
