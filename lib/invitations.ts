export type Invitation = {
  id: string; slug: string; title: string; groom_name: string; bride_name: string;
  event_date: string; venue: string; address: string | null; map_url: string | null;
  message: string | null; theme_id: number; status: "draft" | "published" | "archived";
  created_at: string;
};

/** How a theme is drawn: one of the two floral cards. */
export type ThemeDesign = "floral-letterpress" | "floral-classic";

export type Theme = {
  id: number;
  name: string;
  mood: string;
  colors: [string, string];
  design: ThemeDesign;
  /** Optional thumbnail used in the admin picker. */
  image?: string;
};

/** New invitations start on the floral letterpress card. */
export const DEFAULT_THEME_ID = 11;
export const MIN_THEME_ID = 11;
export const MAX_THEME_ID = 12;

export const THEMES: Theme[] = [
  {
    id: 11,
    name: "ورد مطبوع",
    mood: "بوتانيكال وحبر",
    colors: ["#1E1C17", "#8A6A24"],
    design: "floral-letterpress",
  },
  {
    id: 12,
    name: "دعوة الورد",
    mood: "وردي كلاسيكي",
    colors: ["#2A2620", "#B98A8E"],
    design: "floral-classic",
  },
];

/** Whether a stored theme id is one the app still ships. */
export function hasTheme(id: number) {
  return THEMES.some((theme) => theme.id === id);
}

/** Display name for a stored theme id, honest about ids that no longer exist. */
export function getThemeName(id: number) {
  return THEMES.find((theme) => theme.id === id)?.name ?? "تصميم غير متاح";
}

export function getTheme(id: number) {
  return THEMES.find((theme) => theme.id === id) ?? THEMES.find((theme) => theme.id === DEFAULT_THEME_ID) ?? THEMES[0];
}

export function createSlug() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
