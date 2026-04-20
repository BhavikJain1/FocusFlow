import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { auth } from "./firebase";

export const authService = {
  // We no longer need getCurrentUser because Firebase handles state persistence
  // and we will use onAuthStateChanged in AuthContext instead.
  
  login: async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return {
      id: userCredential.user.uid,
      email: userCredential.user.email
    };
  },

  signup: async (email, password) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return {
      id: userCredential.user.uid,
      email: userCredential.user.email
    };
  },

  logout: async () => {
    await signOut(auth);
  }
};
