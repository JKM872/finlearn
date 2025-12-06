"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import {
  supabase,
  isSupabaseConfigured,
  signIn,
  signUp,
  signOut,
  signInWithGoogle,
  signInWithGitHub,
  getSession,
  getCurrentUser,
  getUserProfile,
  updateUserProfile,
  addUserXP,
  syncLocalData,
  type UserProfile,
} from "@/lib/supabase";
import { useStore } from "@/lib/store";

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  isLoading: boolean;
  isConfigured: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, username?: string) => Promise<void>;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithGitHub: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  syncWithServer: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const store = useStore();

  // Pobierz profil użytkownika
  const fetchProfile = async (userId: string) => {
    const userProfile = await getUserProfile(userId);
    setProfile(userProfile);
    return userProfile;
  };

  // Synchronizuj dane lokalne z serwerem
  const syncWithServer = async () => {
    if (!user) return false;

    const localData = {
      xp: store.xp,
      level: store.level,
      streak: store.streak,
      completedLessons: store.courses
        .flatMap(c => c.lessons.filter(l => l.completed).map(l => `${c.id}-${l.id}`)),
      achievements: store.achievements.filter(a => a.unlockedAt).map(a => a.id),
    };

    const success = await syncLocalData(user.id, localData);
    
    if (success) {
      // Odśwież profil po synchronizacji
      await fetchProfile(user.id);
    }

    return success;
  };

  // Inicjalizacja sesji
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setIsLoading(false);
      return;
    }

    // Pobierz aktualną sesję
    const initSession = async () => {
      try {
        const currentSession = await getSession();
        setSession(currentSession);
        
        if (currentSession?.user) {
          setUser(currentSession.user);
          await fetchProfile(currentSession.user.id);
        }
      } catch (error) {
        console.error("Error initializing session:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initSession();

    // Nasłuchuj zmian sesji
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        setSession(newSession);
        setUser(newSession?.user ?? null);

        if (newSession?.user) {
          await fetchProfile(newSession.user.id);
          
          // Przy logowaniu synchronizuj dane
          if (event === "SIGNED_IN") {
            setTimeout(() => syncWithServer(), 1000);
          }
        } else {
          setProfile(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Odśwież profil
  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id);
    }
  };

  // Funkcje auth
  const handleSignIn = async (email: string, password: string) => {
    await signIn(email, password);
  };

  const handleSignUp = async (email: string, password: string, username?: string) => {
    await signUp(email, password, username);
  };

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
    setProfile(null);
    setSession(null);
  };

  const handleSignInWithGoogle = async () => {
    await signInWithGoogle();
  };

  const handleSignInWithGitHub = async () => {
    await signInWithGitHub();
  };

  const value: AuthContextType = {
    user,
    profile,
    session,
    isLoading,
    isConfigured: isSupabaseConfigured,
    signIn: handleSignIn,
    signUp: handleSignUp,
    signOut: handleSignOut,
    signInWithGoogle: handleSignInWithGoogle,
    signInWithGitHub: handleSignInWithGitHub,
    refreshProfile,
    syncWithServer,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
