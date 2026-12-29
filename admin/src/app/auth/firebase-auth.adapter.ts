import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type Auth,
} from 'firebase/auth';
import type { FirebaseAuthAdapter } from '@tinya-code/gas-admin-ui';
import { environment } from '../../environments/environment';

export class AppFirebaseAuthAdapter implements FirebaseAuthAdapter {
  private app: FirebaseApp | null = null;
  private authInstance: Auth | null = null;

  private getAuthOrThrow(): Auth {
    if (this.authInstance) return this.authInstance;
    const { apiKey, authDomain, projectId, appId } = environment.firebase;
    if (!apiKey || !projectId) {
      throw new Error(
        'Configura environment.firebase (apiKey, authDomain, projectId, appId) antes de iniciar sesión con Firebase.',
      );
    }
    this.app = initializeApp({ apiKey, authDomain, projectId, appId });
    this.authInstance = getAuth(this.app);
    return this.authInstance;
  }

  async signInWithGoogle(): Promise<string> {
    const auth = this.getAuthOrThrow();
    const cred = await signInWithPopup(auth, new GoogleAuthProvider());
    return cred.user.getIdToken();
  }

  async signInWithEmailAndPassword(email: string, password: string): Promise<string> {
    const auth = this.getAuthOrThrow();
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user.getIdToken();
  }

  async signOut(): Promise<void> {
    if (!this.authInstance) return;
    await signOut(this.authInstance);
  }

  async getIdToken(): Promise<string> {
    const auth = this.getAuthOrThrow();
    const user = auth.currentUser;
    if (!user) {
      throw new Error('No hay una sesión activa en Firebase.');
    }
    return user.getIdToken(true);
  }
}
