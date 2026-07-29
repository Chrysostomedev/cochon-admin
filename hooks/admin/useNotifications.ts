"use client";

/**
 * hooks/admin/useNotifications.ts
 * Hook de notifications statique — Cochons d'Afrik Admin.
 * Aucune API, données en mémoire.
 */

import { useState } from "react";

export type NotifSource = "project" | "task" | "subtask" | "event" | "member" | "status" | "système";

export interface Notification {
  id:          string;
  title:       string;
  summary:     string;
  body:        string;
  source:      NotifSource;
  read:        boolean;
  createdAt:   string;
  href?:       string;
  entityLabel?: string;
}

const STATIC_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "3 comptes en attente de validation",
    summary: "Des vendeurs ont soumis leur dossier.",
    body: "Ibrahim Coulibaly, Christelle Boni et Agri-Porc SARL attendent une validation pour accéder à la plateforme.",
    source: "member",
    read: false,
    createdAt: new Date(Date.now() - 3600_000).toISOString(),
    href: "/admin/vendeurs",
    entityLabel: "Vendeurs & Grossistes",
  },
  {
    id: "n2",
    title: "2 litiges ouverts (46 500 F gelés)",
    summary: "LIT-045 et LIT-044 nécessitent arbitrage.",
    body: "Deux litiges sont ouverts et des fonds sont actuellement gelés en séquestre. Une décision est requise.",
    source: "task",
    read: false,
    createdAt: new Date(Date.now() - 7200_000).toISOString(),
    href: "/admin/litiges",
    entityLabel: "Litiges",
  },
  {
    id: "n3",
    title: "4 retraits en attente",
    summary: "293 000 F à débloquer.",
    body: "Quatre vendeurs ont des demandes de retrait en attente de traitement.",
    source: "status",
    read: true,
    createdAt: new Date(Date.now() - 86400_000).toISOString(),
    href: "/admin/retraits",
    entityLabel: "Retraits",
  },
];

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(STATIC_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const remove = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return { notifications, unreadCount, markAsRead, markAllAsRead, remove };
}
