import type { Service } from "../services";
import type { Product } from "../catalog/data";

export type Draft = { services?: Service[]; products?: Product[] };
const key = "solar-content-draft-v1";

export function readDraft(): Draft {
  if (!import.meta.env.DEV) return {};
  try {
    return JSON.parse(localStorage.getItem(key) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

export function saveDraft(draft: Draft) {
  localStorage.setItem(key, JSON.stringify(draft));
}
