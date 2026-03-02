export const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL;
export const API_BASE_URL = process.env.NEXT_PUBLIC_COINSPE_API_URL

export const API_END_POINTS = {

  // Authentication
  LOGIN: `${API_BASE_URL}/api/v2/login`,
  REGISTER: `${API_BASE_URL}/api/v2/register`,
  LOGIN_OTP_VERIFICATION: `${API_BASE_URL}/api/v2/login-otp-verification`,
  RESEND_OTP: `${API_BASE_URL}/api/v2/resend-otp`,
  GET_AUTHENTICATE_USER: `${API_BASE_URL}/api/v2/get-authenticate-user`,

  // Wallet
  GET_WALLET_BALANCE: `${API_BASE_URL}/api/v2/get-wallet-balance`,
  USER_BALANCE: `${API_BASE_URL}/api/v2/user/balance`,

  // Payment Links
  GET_LINK_DATA_BY_TOKEN: `${NEXT_PUBLIC_API_URL}/api/v1/payment-links/payment-link`,

};


export const WALLET_SECRET_KEY = '5664c5279811ccc143d2ccfc0427a2d6bc483fec69aaeeb5b3be93ce8437acdc';

