import * as admin from 'firebase-admin';

class FirebaseService {
  private static initialized = false;

  public static initialize(): typeof admin {
    if (!FirebaseService.initialized) {
      if (process.env.FIREBASE_SERVICE_ACCOUNT) {
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
        });
      } else {
        admin.initializeApp({
          credential: admin.credential.applicationDefault(),
        });
      }
      FirebaseService.initialized = true;
    }
    return admin;
  }
}

export const firebaseAdmin = FirebaseService;
