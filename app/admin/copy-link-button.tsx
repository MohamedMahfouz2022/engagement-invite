"use client";

import { useState } from "react";

export default function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return <button className="button button-ghost" type="button" onClick={async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.prompt("انسخ رابط الدعوة:", url); }
  }}>{copied ? "تم النسخ ✓" : "نسخ الرابط"}</button>;
}
