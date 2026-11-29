import { test } from "node:test";
import assert from "node:assert/strict";
import { add, scale, total } from "../src/domain/nutrients.ts";
import type { MealEntry, Nutrients } from "../src/domain/models.ts";

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
const meta = { createdAt: "2026-01-01T00:00:00Z", updatedAt: "2026-01-01T00:00:00Z" };

test("formule : valeur pour 100 g × quantité / 100", () => {
  const s = scale({ kcal: 130, protein: 2.7, carbs: 28, fat: 0.3 }, 250);
  near(s.kcal, 325); near(s.protein, 6.75);
  assert.equal(s.fiber, undefined); // inconnu reste inconnu
});

test("somme : fibres inconnues des deux côtés restent inconnues", () => {
  const a: Nutrients = { kcal: 100, protein: 1, carbs: 1, fat: 1 };
  assert.equal(add(a, a).fiber, undefined);
  assert.equal(add(a, { ...a, fiber: 2 }).fiber, 2);
});

test("journal : copie figée et entrées supprimées ignorées", () => {
  const base = { ...meta, day: "2026-01-01", mealType: "lunch", foodId: "f", foodName: "X" } as const;
  const e1: MealEntry = { ...base, id: "1", per100gSnapshot: { kcal: 200, protein: 10, carbs: 20, fat: 5 }, grams: 50 };
  const e2: MealEntry = { ...e1, id: "2", deletedAt: "2026-01-02T00:00:00Z" };
  near(total([e1, e2]).kcal, 100);
});

test("sérialisation JSON sans perte", () => {
  const e = { kcal: 1.5, protein: 2, carbs: 3, fat: 4, fiber: 0.5 };
  assert.deepEqual(JSON.parse(JSON.stringify(e)), e);
});
