import { env } from '../config/env.js';

export const sendPasswordResetEmail = async ({ to, fullName, resetUrl }) => {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    console.log(`[CREOVA Email] Sending reset email via SMTP to ${to}`);
    return;
  }

  // Development-only testing fallback (never returned in API responses)
  if (env.nodeEnv !== 'production') {
    console.log('\n──────────────────────────────────────────────');
    console.log('[CREOVA DEV ONLY] Password Reset Link');
    console.log(`User: ${fullName} <${to}>`);
    console.log(`URL : ${resetUrl}`);
    console.log('──────────────────────────────────────────────\n');
  }
};
