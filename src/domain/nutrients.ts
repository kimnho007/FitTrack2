import type { MealEntry, Nutrients } from "./models.ts";

export const ZERO: Nutrients = { kcal: 0, protein: 0, carbs: 0, fat: 0 };

/** Valeur consommée = valeur pour 100 g × quantité / 100. */
export function scale(n: Nutrients, grams: number): Nutrients {
  const k = grams / 100;
  const out: Nutrients = { kcal: n.kcal * k, protein: n.protein * k, carbs: n.carbs * k, fat: n.fat * k };
  if (n.fiber !== undefined) out.fiber = n.fiber * k;
  return out;
}

/** Somme. Fibres inconnues des deux côtés → restent inconnues (pas de 0 inventé). */
export function add(a: Nutrients, b: Nutrients): Nutrients {
  const out: Nutrients = {
    kcal: a.kcal + b.kcal, protein: a.protein + b.protein, carbs: a.carbs + b.carbs, fat: a.fat + b.fat,
  };
  if (a.fiber !== undefined || b.fiber !== undefined) out.fiber = (a.fiber ?? 0) + (b.fiber ?? 0);
  return out;
}

export function entryNutrients(e: MealEntry): Nutrients {
  return scale(e.per100gSnapshot, e.grams);
}

/** Total d'une liste d'entrées, en ignorant les entrées supprimées logiquement. */
export function total(entries: MealEntry[]): Nutrients {
  return entries.filter((e) => !e.deletedAt).map(entryNutrients).reduce(add, ZERO);
}
