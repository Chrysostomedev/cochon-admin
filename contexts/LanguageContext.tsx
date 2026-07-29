"use client";

import { createContext, useContext } from "react";

type TranslationKey = string;

const translations: Record<TranslationKey, string> = {
  "common.loading":              "Chargement…",
  "common.back":                 "Retour",
  "common.cancel":               "Annuler",
  "common.edit":                 "Modifier",
  "common.reference":            "Référence",
  "table.search":                "Rechercher…",
  "pagination.previous":         "Précédent",
  "pagination.next":             "Suivant",
  "notifications.title":         "Notifications",
  "notifications.unread":        "non lue",
  "notifications.unreads":       "non lues",
  "notifications.upToDate":      "Vous êtes à jour",
  "notifications.markAllRead":   "Tout marquer lu",
  "notifications.noNotifications":     "Aucune notification",
  "notifications.noNotificationsDesc": "Vous n'avez aucune notification pour l'instant.",
};

interface LanguageContextType {
  t: (key: TranslationKey) => string;
  locale: string;
}

const LanguageContext = createContext<LanguageContextType>({
  t: (key) => translations[key] ?? key,
  locale: "fr",
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const t = (key: TranslationKey): string => translations[key] ?? key;
  return (
    <LanguageContext.Provider value={{ t, locale: "fr" }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  return useContext(LanguageContext);
}
