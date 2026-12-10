export type Invitation = {
  id: string; slug: string; title: string; groom_name: string; bride_name: string;
  event_date: string; venue: string; address: string | null; map_url: string | null;
  message: string | null; theme_id: number; status: "draft" | "published" | "archived";
  created_at: string;
};

/** How a theme is drawn: the shared classic card, or one of the dedicated floral cards. */
export type ThemeDesign = "classic" | "floral-letterpress" | "floral-classic";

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
export const MIN_THEME_ID = 1;
export const MAX_THEME_ID = 12;

export const THEMES: Theme[] = [
  { id: 1, name: "ورق العاج والذهب", mood: "كلاسيكي فاخر", colors: ["#4A0E1A", "#C9A96E"], design: "classic" },
  { id: 2, name: "حديقة الورد", mood: "وردي رومانسي", colors: ["#8B465B", "#E7BFC7"], design: "classic" },
  { id: 3, name: "ليلة ملكية", mood: "خمري داكن", colors: ["#F4E6C8", "#7F2434"], design: "classic" },
  { id: 4, name: "رمال وبيج", mood: "هادئ طبيعي", colors: ["#684B35", "#D9C5A5"], design: "classic" },
  { id: 5, name: "حديقة خضراء", mood: "أخضر نباتي", colors: ["#214C3B", "#B7C7A0"], design: "classic" },
  { id: 6, name: "ليلك ناعم", mood: "بنفسجي رقيق", colors: ["#594669", "#D1C1DD"], design: "classic" },
  { id: 7, name: "أزرق سماوي", mood: "أزرق كلاسيكي", colors: ["#274C68", "#B5D3DF"], design: "classic" },
  { id: 8, name: "ورق مزخرف", mood: "تراثي شرقي", colors: ["#603C2D", "#D0A96C"], design: "classic" },
  { id: 9, name: "أبيض نقي", mood: "بسيط عصري", colors: ["#30343B", "#C7A96B"], design: "classic" },
  { id: 10, name: "ليلة النجوم", mood: "ليلي احتفالي", colors: ["#F6E8C8", "#182344"], design: "classic" },
  {
    id: 11,
    name: "ورد مطبوع",
    mood: "بوتانيكال وحبر",
    colors: ["#1E1C17", "#8A6A24"],
    design: "floral-letterpress",
    image: "/designs/thumb-floral-letterpress.jpg",
  },
  {
    id: 12,
    name: "دعوة الورد",
    mood: "وردي كلاسيكي",
    colors: ["#2A2620", "#B98A8E"],
    design: "floral-classic",
    image: "/designs/thumb-floral-classic.jpg",
  },
];

export function getTheme(id: number) {
  return THEMES.find((theme) => theme.id === id) ?? THEMES.find((theme) => theme.id === DEFAULT_THEME_ID) ?? THEMES[0];
}

export function createSlug() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
