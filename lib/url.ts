/**
 * lib/url.ts
 * Helpers pour les URLs de fichiers — Cochons d'Afrik Admin.
 */

const BASE_URL = process.env.NEXT_PUBLIC_STORAGE_URL ?? "";

/** Résout une URL relative de stockage en URL absolue */
export function resolveStorageUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${BASE_URL}/${path.replace(/^\//, "")}`;
}

/** Extrait l'extension d'un chemin de fichier (sans le point) */
export function fileExtension(path: string): string {
  return (path.split(".").pop() ?? "").toLowerCase();
}

/** Extrait le nom de fichier d'un chemin */
export function fileName(path: string): string {
  return path.split("/").pop()?.split("?")[0] ?? path;
}
