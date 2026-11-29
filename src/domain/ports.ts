import type { DailyActivity, Food, Id, IsoDay, IsoDateTime, MealEntry, WeightEntry } from "./models.ts";

/** Interfaces consommées par la logique métier ; implémentées dans src/data (Phase 2, IndexedDB). */
export interface FoodRepository {
  search(name: string): Promise<Food[]>;
  byBarcode(barcode: string): Promise<Food | undefined>;
  save(food: Food): Promise<void>;
  softDelete(id: Id): Promise<void>;
  restore(id: Id): Promise<void>; // annulation de suppression
}
export interface MealRepository {
  entries(day: IsoDay): Promise<MealEntry[]>;
  save(entry: MealEntry): Promise<void>;
  softDelete(id: Id): Promise<void>;
  restore(id: Id): Promise<void>;
}
export interface WeightRepository {
  entries(from: IsoDateTime, to: IsoDateTime): Promise<WeightEntry[]>;
  save(entry: WeightEntry): Promise<void>; // doit refuser un doublon (origin + sourceId)
}
/** Import Apple Santé via Raccourci iOS (fichier JSON) : pas de lecture directe possible sur le web. */
export interface HealthImporter {
  parse(file: string): Promise<DailyActivity[]>;
}
export interface FoodSearchProvider {
  search(query: string): Promise<Food[]>;
  lookup(barcode: string): Promise<Food | undefined>;
}
