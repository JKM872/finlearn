import { createClient } from '@supabase/supabase-js';

// Konfiguracja Supabase
// Ustaw te zmienne środowiskowe w .env.local:
// NEXT_PUBLIC_SUPABASE_URL=https://twoj-projekt.supabase.co
// NEXT_PUBLIC_SUPABASE_ANON_KEY=twoj-anon-key

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Sprawdź czy mamy konfigurację
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

// Tworzenie klienta Supabase
export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

// =====================
// TYPY DLA BAZY DANYCH
// =====================

export interface UserProfile {
  id: string;
  email: string;
  username: string | null;
  avatar_url: string | null;
  xp: number;
  level: number;
  streak: number;
  last_activity: string;
  created_at: string;
  updated_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  course_id: number;
  lesson_id: number;
  completed: boolean;
  score: number | null;
  completed_at: string | null;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
}

export interface FlashcardReview {
  id: string;
  user_id: string;
  flashcard_id: string;
  ease_factor: number;
  interval: number;
  repetitions: number;
  next_review: string;
  last_review: string;
}

export interface QuizResult {
  id: string;
  user_id: string;
  category: string;
  score: number;
  total_questions: number;
  completed_at: string;
}

export interface LeaderboardEntry {
  user_id: string;
  username: string;
  avatar_url: string | null;
  xp: number;
  level: number;
  streak: number;
  rank?: number;
}

// =====================
// FUNKCJE AUTH
// =====================

/**
 * Rejestracja nowego użytkownika
 */
export async function signUp(email: string, password: string, username?: string) {
  if (!supabase) throw new Error('Supabase nie jest skonfigurowany');

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username: username || email.split('@')[0],
      },
    },
  });

  if (error) throw error;

  // Utwórz profil użytkownika
  if (data.user) {
    await createUserProfile(data.user.id, email, username);
  }

  return data;
}

/**
 * Logowanie użytkownika
 */
export async function signIn(email: string, password: string) {
  if (!supabase) throw new Error('Supabase nie jest skonfigurowany');

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
}

/**
 * Logowanie przez Google
 */
export async function signInWithGoogle() {
  if (!supabase) throw new Error('Supabase nie jest skonfigurowany');

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });

  if (error) throw error;
  return data;
}

/**
 * Logowanie przez GitHub
 */
export async function signInWithGitHub() {
  if (!supabase) throw new Error('Supabase nie jest skonfigurowany');

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });

  if (error) throw error;
  return data;
}

/**
 * Wylogowanie
 */
export async function signOut() {
  if (!supabase) throw new Error('Supabase nie jest skonfigurowany');

  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

/**
 * Pobierz aktualną sesję
 */
export async function getSession() {
  if (!supabase) return null;

  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

/**
 * Pobierz aktualnego użytkownika
 */
export async function getCurrentUser() {
  if (!supabase) return null;

  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

/**
 * Reset hasła
 */
export async function resetPassword(email: string) {
  if (!supabase) throw new Error('Supabase nie jest skonfigurowany');

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  });

  if (error) throw error;
}

// =====================
// FUNKCJE PROFILU
// =====================

/**
 * Utwórz profil użytkownika
 */
async function createUserProfile(userId: string, email: string, username?: string) {
  if (!supabase) return;

  const { error } = await supabase
    .from('profiles')
    .insert({
      id: userId,
      email,
      username: username || email.split('@')[0],
      xp: 0,
      level: 1,
      streak: 0,
      last_activity: new Date().toISOString(),
    });

  if (error) console.error('Error creating profile:', error);
}

/**
 * Pobierz profil użytkownika
 */
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }

  return data;
}

/**
 * Zaktualizuj profil użytkownika
 */
export async function updateUserProfile(userId: string, updates: Partial<UserProfile>) {
  if (!supabase) throw new Error('Supabase nie jest skonfigurowany');

  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Dodaj XP użytkownikowi
 */
export async function addUserXP(userId: string, xpAmount: number) {
  if (!supabase) return null;

  // Pobierz aktualny profil
  const profile = await getUserProfile(userId);
  if (!profile) return null;

  const newXP = profile.xp + xpAmount;
  const newLevel = calculateLevel(newXP);

  // Zaktualizuj profil
  return updateUserProfile(userId, {
    xp: newXP,
    level: newLevel,
    last_activity: new Date().toISOString(),
  });
}

/**
 * Oblicz poziom na podstawie XP
 */
function calculateLevel(xp: number): number {
  // Formuła: poziom = floor(sqrt(xp / 100)) + 1
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

// =====================
// FUNKCJE POSTĘPU
// =====================

/**
 * Zapisz postęp w lekcji
 */
export async function saveProgress(userId: string, courseId: number, lessonId: number, completed: boolean, score?: number) {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('progress')
    .upsert({
      user_id: userId,
      course_id: courseId,
      lesson_id: lessonId,
      completed,
      score,
      completed_at: completed ? new Date().toISOString() : null,
    }, {
      onConflict: 'user_id,course_id,lesson_id',
    })
    .select()
    .single();

  if (error) {
    console.error('Error saving progress:', error);
    return null;
  }

  return data;
}

/**
 * Pobierz postęp użytkownika
 */
export async function getUserProgress(userId: string): Promise<UserProgress[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('progress')
    .select('*')
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching progress:', error);
    return [];
  }

  return data || [];
}

// =====================
// FUNKCJE RANKINGU
// =====================

/**
 * Pobierz ranking globalny
 */
export async function getLeaderboard(limit: number = 100): Promise<LeaderboardEntry[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, avatar_url, xp, level, streak')
    .order('xp', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching leaderboard:', error);
    return [];
  }

  return (data || []).map((entry, index) => ({
    user_id: entry.id,
    username: entry.username || 'Anonim',
    avatar_url: entry.avatar_url,
    xp: entry.xp,
    level: entry.level,
    streak: entry.streak,
    rank: index + 1,
  }));
}

/**
 * Pobierz pozycję użytkownika w rankingu
 */
export async function getUserRank(userId: string): Promise<number | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('id, xp')
    .order('xp', { ascending: false });

  if (error) {
    console.error('Error fetching user rank:', error);
    return null;
  }

  const rank = (data || []).findIndex(u => u.id === userId) + 1;
  return rank > 0 ? rank : null;
}

// =====================
// FUNKCJE OSIĄGNIĘĆ
// =====================

/**
 * Odblokuj osiągnięcie
 */
export async function unlockAchievement(userId: string, achievementId: string) {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('achievements')
    .insert({
      user_id: userId,
      achievement_id: achievementId,
      unlocked_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    // Ignoruj jeśli już odblokowane (unique constraint)
    if (error.code === '23505') return null;
    console.error('Error unlocking achievement:', error);
    return null;
  }

  return data;
}

/**
 * Pobierz osiągnięcia użytkownika
 */
export async function getUserAchievements(userId: string): Promise<UserAchievement[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching achievements:', error);
    return [];
  }

  return data || [];
}

// =====================
// FUNKCJE QUIZÓW
// =====================

/**
 * Zapisz wynik quizu
 */
export async function saveQuizResult(userId: string, category: string, score: number, totalQuestions: number) {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('quiz_results')
    .insert({
      user_id: userId,
      category,
      score,
      total_questions: totalQuestions,
      completed_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('Error saving quiz result:', error);
    return null;
  }

  return data;
}

/**
 * Pobierz historię quizów użytkownika
 */
export async function getQuizHistory(userId: string, limit: number = 50): Promise<QuizResult[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('quiz_results')
    .select('*')
    .eq('user_id', userId)
    .order('completed_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching quiz history:', error);
    return [];
  }

  return data || [];
}

// =====================
// SYNCHRONIZACJA
// =====================

/**
 * Synchronizuj dane lokalne z serwerem
 */
export async function syncLocalData(userId: string, localData: {
  xp: number;
  level: number;
  streak: number;
  completedLessons: string[];
  achievements: string[];
}) {
  if (!supabase) return false;

  try {
    // Pobierz dane z serwera
    const serverProfile = await getUserProfile(userId);
    
    if (!serverProfile) {
      // Jeśli nie ma profilu, utwórz z danymi lokalnymi
      const session = await getSession();
      if (session?.user.email) {
        await createUserProfile(userId, session.user.email);
      }
    }

    // Użyj większych wartości (merge)
    const mergedXP = Math.max(localData.xp, serverProfile?.xp || 0);
    const mergedLevel = Math.max(localData.level, serverProfile?.level || 1);
    const mergedStreak = Math.max(localData.streak, serverProfile?.streak || 0);

    await updateUserProfile(userId, {
      xp: mergedXP,
      level: mergedLevel,
      streak: mergedStreak,
    });

    // Zapisz postęp lekcji
    for (const lessonKey of localData.completedLessons) {
      const [courseId, lessonId] = lessonKey.split('-').map(Number);
      if (courseId && lessonId) {
        await saveProgress(userId, courseId, lessonId, true);
      }
    }

    // Odblokuj osiągnięcia
    for (const achievementId of localData.achievements) {
      await unlockAchievement(userId, achievementId);
    }

    return true;
  } catch (error) {
    console.error('Error syncing data:', error);
    return false;
  }
}
