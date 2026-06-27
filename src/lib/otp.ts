import { hash, compare } from 'bcryptjs'
import { APP_CONFIG } from './config'

export function generateOtpCode(): string {
  const { codeLength } = APP_CONFIG.otp
  const digits = '0123456789'
  let code = ''
  for (let i = 0; i < codeLength; i++) {
    code += digits[Math.floor(Math.random() * digits.length)]
  }
  return code
}

export async function hashOtpCode(code: string): Promise<string> {
  return hash(code, 10)
}

export async function verifyOtpCode(code: string, hashed: string): Promise<boolean> {
  return compare(code, hashed)
}

export function otpExpiresAt(): Date {
  const d = new Date()
  d.setMinutes(d.getMinutes() + APP_CONFIG.otp.expiryMinutes)
  return d
}
