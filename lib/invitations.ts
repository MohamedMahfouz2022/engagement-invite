export type Invitation = {
  id: string; slug: string; title: string; groom_name: string; bride_name: string;
  event_date: string; venue: string; address: string | null; map_url: string | null;
  message: string | null; theme_id: number; status: "draft" | "published" | "archived";
  created_at: string;
};

export const THEMES = [
  { id: 1, name: "ورق العاج والذهب", mood: "كلاسيكي فاخر", colors: ["#4A0E1A", "#C9A96E"] },
  { id: 2, name: "حديقة الورد", mood: "وردي رومانسي", colors: ["#8B465B", "#E7BFC7"] },
  { id: 3, name: "ليلة ملكية", mood: "خمري داكن", colors: ["#F4E6C8", "#7F2434"] },
  { id: 4, name: "رمال وبيج", mood: "هادئ طبيعي", colors: ["#684B35", "#D9C5A5"] },
  { id: 5, name: "حديقة خضراء", mood: "أخضر نباتي", colors: ["#214C3B", "#B7C7A0"] },
  { id: 6, name: "ليلك ناعم", mood: "بنفسجي رقيق", colors: ["#594669", "#D1C1DD"] },
  { id: 7, name: "أزرق سماوي", mood: "أزرق كلاسيكي", colors: ["#274C68", "#B5D3DF"] },
  { id: 8, name: "ورق مزخرف", mood: "تراثي شرقي", colors: ["#603C2D", "#D0A96C"] },
  { id: 9, name: "أبيض نقي", mood: "بسيط عصري", colors: ["#30343B", "#C7A96B"] },
  { id: 10, name: "ليلة النجوم", mood: "ليلي احتفالي", colors: ["#F6E8C8", "#182344"] },
] as const;

export function getTheme(id: number) {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export function createSlug() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
