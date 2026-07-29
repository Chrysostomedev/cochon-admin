/**
 * types/admin.ts
 * Types partagés du domaine admin — Cochons d'Afrik.
 */

export interface Project {
  id: number;
  title: string;
  status: "draft" | "active" | "completed" | "cancelled";
  priority: "low" | "medium" | "high";
  start_date?: string;
  end_date?: string;
  progress?: number;
  members_count?: number;
  project_type?: { id: number; name: string };
  coordinator?: { first_name: string; last_name: string };
}

export interface ProjectStatus {
  id: number;
  code: string;
  name: string;
  color?: string;
}

export interface ProjectStatusPayload {
  name: string;
  code: string;
  color: string;
  project_id: number;
  target_status_id: number;
  position_type: "after" | "before";
}
