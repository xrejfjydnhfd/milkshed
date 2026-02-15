import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { ref, set, get, update } from 'firebase/database';
import { auth, database } from '@/lib/firebase';
import type { CustomerProfile, SellerProfile } from '@/lib/firebase-types';

interface AuthContextType {
  user: User | null;
  userProfile: CustomerProfile | SellerProfile | null;
  userRole: 'customer' | 'seller' | 'admin' | null;
  loading: boolean;
  error: string | null;
  signUp: (email: string, password: string, role: 'customer' | 'seller', profileData: Partial<CustomerProfile | SellerProfile>) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (data: Partial<CustomerProfile | SellerProfile>) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const FirebaseAuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<CustomerProfile | SellerProfile | null>(null);
  const [userRole, setUserRole] = useState<'customer' | 'seller' | 'admin' | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      
      if (firebaseUser) {
        try {
          const customerRef = ref(database, `customers/${firebaseUser.uid}`);
          const customerSnap = await get(customerRef);
          
          if (customerSnap.exists()) {
            setUserProfile(customerSnap.val());
            setUserRole('customer');
          } else {
            const sellerRef = ref(database, `sellers/${firebaseUser.uid}`);
            const sellerSnap = await get(sellerRef);
            
            if (sellerSnap.exists()) {
              setUserProfile(sellerSnap.val());
              setUserRole('seller');
            }
          }
        } catch (err) {
          console.error('Error fetching user profile:', err);
        }
      } else {
        setUserProfile(null);
        setUserRole(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signUp = async (
    email: string, 
    password: string, 
    role: 'customer' | 'seller',
    profileData: Partial<CustomerProfile | SellerProfile>
  ) => {
    try {
      setError(null);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      const displayName = role === 'customer' 
        ? (profileData as CustomerProfile).name 
        : (profileData as SellerProfile).businessName;
      
      await updateProfile(firebaseUser, { displayName });

      const now = Date.now();
      const basePath = role === 'customer' ? 'customers' : 'sellers';
      
      const profile = {
        uid: firebaseUser.uid,
        email,
        createdAt: now,
        updatedAt: now,
        ...profileData,
      };

      await set(ref(database, `${basePath}/${firebaseUser.uid}`), profile);
      
      await set(ref(database, `users/${firebaseUser.uid}`), {
        email,
        role,
        createdAt: now,
      });

      setUserProfile(profile as CustomerProfile | SellerProfile);
      setUserRole(role);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to sign up';
      setError(message);
      throw err;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to sign in';
      setError(message);
      throw err;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUserProfile(null);
      setUserRole(null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to log out';
      setError(message);
      throw err;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      setError(null);
      await sendPasswordResetEmail(auth, email);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send reset email';
      setError(message);
      throw err;
    }
  };

  const updateUserProfile = async (data: Partial<CustomerProfile | SellerProfile>) => {
    if (!user || !userRole) return;
    
    try {
      const basePath = userRole === 'customer' ? 'customers' : 'sellers';
      const updates = {
        ...data,
        updatedAt: Date.now(),
      };
      
      await update(ref(database, `${basePath}/${user.uid}`), updates);
      setUserProfile(prev => prev ? { ...prev, ...updates } : null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update profile';
      setError(message);
      throw err;
    }
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        userRole,
        loading,
        error,
        signUp,
        signIn,
        logout,
        resetPassword,
        updateUserProfile,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useFirebaseAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useFirebaseAuth must be used within a FirebaseAuthProvider');
  }
  return context;
};
