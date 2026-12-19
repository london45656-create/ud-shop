// Firebase Web SDK configuration. Production values come from Vite environment variables.
const env = import.meta.env || process.env
const emulator = env.VITE_USE_EMULATOR === 'true'

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || (emulator ? 'demo-api-key' : undefined),
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID || (emulator ? 'demo-shophub' : undefined),
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID || (emulator ? 'demo-app-id' : undefined),
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID
}
