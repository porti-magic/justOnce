// Copy this file to environment.ts and environment.prod.ts
// Then fill in your Firebase project credentials from:
// https://console.firebase.google.com/ → Project Settings → Your Apps

export const environment = {
  production: false, // Set to true for environment.prod.ts
  firebase: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT_ID.appspot.com',
    messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
    appId: 'YOUR_APP_ID',
    measurementId: 'YOUR_MEASUREMENT_ID'
  },
};