// Modèles purs : aucune dépendance au DOM, à IndexedDB ou à une bibliothèque.
// Dates : "YYYY-MM-DD" pour un jour (IsoDay), ISO 8601 complet pour un instant (IsoDateTime).
export type Id = string;
export type IsoDay = string;
export type IsoDateTime = string;

/** Origine d'une donnée : ne jamais confondre saisie manuelle et import. */
export type DataOrigin = "manual" | "healthShortcut" | "imported";

/** Métadonnées communes : suppression logique (annulable). */
export interface RecordMeta {
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
  deletedAt?: IsoDateTime;
}

/** Valeurs pour 100 g. `fiber` absent = inconnu (jamais inventé). */
export interface Nutrients {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
}

// ── Profil et objectifs ────────────────────────────────────────────
export type BiologicalSex = "male" | "female";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "high" | "veryHigh";
export type FitnessLevel = "beginner" | "intermediate" | "advanced";
export type GoalPhase = "fatLoss" | "maintenance" | "muscleGain" | "recomposition";

export interface UserProfile {
  birthDate: IsoDay;
  sex: BiologicalSex;
  heightCm: number;
  activityLevel: ActivityLevel;
  fitnessLevel: FitnessLevel;
}
/** Chaque modification du profil crée un snapshot : l'historique n'est jamais écrasé. */
export interface ProfileSnapshot { id: Id; date: IsoDateTime; profile: UserProfile }

/** Modifier un objectif clôture l'ancien (endDate) et en crée un nouveau. */
export interface Goal extends RecordMeta {
  id: Id;
  phase: GoalPhase;
  startDate: IsoDay;
  targetDate?: IsoDay;
  endDate?: IsoDay;
  targetKcal: number;
  proteinGPerKg: number;
  fatGPerKg?: number;
  waterMl: number;
  validatedByUser: boolean;
}

export interface WeightEntry extends RecordMeta {
  id: Id; date: IsoDateTime; kg: number; origin: DataOrigin; sourceId?: string;
}
export interface BodyMeasurement extends RecordMeta {
  id: Id; date: IsoDay;
  waistCm?: number; chestCm?: number; hipsCm?: number; armCm?: number; thighCm?: number;
}

// ── Nutrition ──────────────────────────────────────────────────────
export type FoodSource = "openFoodFacts" | "usda" | "ciqual" | "custom";
export type Reliability = "verified" | "community" | "estimated" | "unknown";
export type FoodState = "raw" | "cooked" | "unspecified";
export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface Portion { label: string; grams: number }

export interface Food extends RecordMeta {
  id: Id; name: string; brand?: string; barcode?: string;
  per100g: Nutrients; state: FoodState; portions: Portion[];
  source: FoodSource; externalId?: string; reliability: Reliability;
  consultedAt?: IsoDateTime; // affichée à l'utilisateur avec la source
}

/** Entrée de journal : copie figée des valeurs pour 100 g (l'historique ne bouge pas si l'aliment change). */
export interface MealEntry extends RecordMeta {
  id: Id; day: IsoDay; mealType: MealType;
  foodId: Id; foodName: string; per100gSnapshot: Nutrients; grams: number;
}

export interface RecipeIngredient { foodId: Id; grams: number }
export interface Recipe extends RecordMeta {
  id: Id; name: string; ingredients: RecipeIngredient[]; servings: number; isFavorite: boolean;
}
export interface HydrationEntry extends RecordMeta { id: Id; date: IsoDateTime; ml: number }

// ── Entraînement ───────────────────────────────────────────────────
export type MuscleGroup =
  | "chest" | "back" | "shoulders" | "biceps" | "triceps"
  | "quadriceps" | "hamstrings" | "glutes" | "calves" | "abs";
export type Equipment = "machine" | "dumbbell" | "barbell" | "cable" | "bodyweight";

export interface Exercise {
  id: string; name: string; primary: MuscleGroup; secondary: MuscleGroup[];
  equipment: Equipment; level: FitnessLevel; instructions: string[];
  startPosition?: string; technique?: string; breathing?: string; commonMistakes: string[];
  recommendedSets?: string; recommendedReps?: string; restSeconds?: number;
  imageFiles: string[]; // images embarquées ; vide = rien affiché (pas de faux contenu)
  isCustom: boolean;
}
export interface ProgramDay { label: string; exerciseIds: string[] }
export interface WorkoutProgram extends RecordMeta {
  id: Id; name: string; isGenerated: boolean; days: ProgramDay[];
}
export interface SetLog {
  id: Id; exerciseId: string; order: number; reps: number; weightKg: number;
  restSeconds?: number; comment?: string;
}
export interface WorkoutSession extends RecordMeta {
  id: Id; day: IsoDay; plannedOnly: boolean; programId?: Id; sets: SetLog[];
  notes?: string; origin: DataOrigin; sourceId?: string;
}

// ── Activité, récupération, bilans, réglages ───────────────────────
export interface DailyActivity extends RecordMeta {
  id: Id; day: IsoDay; steps: number; distanceKm: number; activeKcal: number; origin: DataOrigin;
}
export interface ImportLogEntry {
  id: Id; date: IsoDateTime; type: string; imported: number; skippedDuplicates: number; error?: string;
}
export interface RecoveryEntry extends RecordMeta {
  id: Id; day: IsoDay; sleepHours?: number;
  sleepQuality?: number; fatigue?: number; soreness?: number; // 1..5, subjectif, jamais un diagnostic
}
export interface WeeklyReport { id: Id; weekStart: IsoDay; generatedAt: IsoDateTime; payload: unknown }
export interface AppSettings {
  notificationsEnabled: boolean; weeklyReportHour: number; autoLockSeconds: number;
  usdaApiKey?: string; // saisie par l'utilisateur ; jamais en dur
}
