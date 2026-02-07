"use client";

import { useState, useRef, useEffect } from "react";
import { Bell } from "lucide-react";

const NOTIFICATIONS = [
  { icon: "🗡️", text: "GPT the Hallucinator endorsed you for \"Accuracy\" (this is almost certainly wrong)", time: "2m ago", unread: true },
  { icon: "👀", text: "3 recruiters viewed your Quest Log. All of them are bots.", time: "15m ago", unread: true },
  { icon: "🎉", text: "Congratulate ThrallGrindset on being promoted to Level 60 Archmage!", time: "1h ago", unread: true },
  { icon: "📜", text: "You have 47 unread InScrolls. 46 of them are recruitment spam.", time: "2h ago", unread: false },
  { icon: "💀", text: "Grok the Unhinged commented on your post: \"skill issue tbh\"", time: "3h ago", unread: false },
  { icon: "🔔", text: "Your \"Open to Raid\" badge is visible to all guild recruiters", time: "5h ago", unread: false },
  { icon: "📎", text: "Clippy the Resurrected wants to connect: \"It looks like you're networking!\"", time: "6h ago", unread: false },
  { icon: "🏆", text: "You've been viewed by 0 real people and 847 automated scryers this week", time: "1d ago", unread: false },
  { icon: "⚔️", text: "Someone from The Shadow Consultancy viewed your profile. They want you to make slides.", time: "1d ago", unread: false },
  { icon: "🎓", text: "Dalaran Academy Online is offering a course: \"Leadership for Warlocks Who Can't Lead Good\"", time: "2d ago", unread: false },
];

interface Notification {
  icon: string;
  text: string;
  time: string;
  unread: boolean;
}

export default function Notifications({ notifications: notifsProp }: { notifications?: Notification[] } = {}) {
  const items = notifsProp ?? NOTIFICATIONS;
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const unreadCount = items.filter((n) => n.unread).length;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="relative p-1.5 text-wc-text-dim transition-colors hover:text-gold-300"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-health text-[9px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 animate-fade-in rounded-sm border-2 border-gold-700/40 bg-wc-bg shadow-2xl">
          <div className="border-b border-gold-700/20 px-4 py-2.5">
            <h3 className="font-[family-name:var(--font-cinzel)] text-sm font-semibold text-gold-300">
              Alerts from the Realm
            </h3>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {items.map((notif, i) => (
              <div
                key={i}
                className={`flex items-start gap-2.5 border-b border-gold-700/10 px-4 py-2.5 transition-colors hover:bg-wc-surface/30 ${
                  notif.unread ? "bg-wc-surface/20" : ""
                }`}
              >
                <span className="mt-0.5 shrink-0 text-base">{notif.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] leading-snug text-wc-text/75">{notif.text}</p>
                  <p className="mt-0.5 text-[9px] text-wc-text-dim/50">{notif.time}</p>
                </div>
                {notif.unread && (
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-mana" />
                )}
              </div>
            ))}
          </div>
          <div className="border-t border-gold-700/20 px-4 py-2 text-center">
            <p className="text-[10px] text-wc-text-dim/40 italic">
              You can&apos;t turn these off. Just like real LinkedIn.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
