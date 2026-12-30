"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// id is the home page section each item tracks; icons are 24x24 stroke paths.
// Official Discord mark, from Simple Icons.
const discordIcon = "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z";
const items = [
  { id: "beranda", href: "/", label: "Beranda", icon: "M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5" },
  { id: "tentang", href: "/#tentang", label: "Tentang", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0" },
  { id: "pekerjaan", href: "/pekerjaan", label: "Pekerjaan", icon: "M3 8h18v12H3zM9 8V4h6v4M3 13h18" },
  { id: "cara-join", href: "/#cara-join", label: "Cara Join", icon: "M14 4h6v16h-6M3 12h11M10 8l4 4-4 4" },
  { id: "galeri", href: "/#galeri", label: "Galeri", icon: "M3 5h18v14H3zM3 16l5-5 5 5 3-3 5 5M15.5 9.5h.01" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Nav() {
  const path = usePathname();
  const [section, setSection] = useState("beranda");

  // active = the last home section whose top has passed the upper part of the screen
  useEffect(() => {
    if (path !== "/") return;
    const update = () => {
      const passed = items.filter((i) => {
        const el = document.getElementById(i.id);
        return el && el.getBoundingClientRect().top < innerHeight * 0.45;
      });
      setSection(passed.at(-1)?.id ?? "beranda");
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [path]);

  const active = path === "/" ? section : path.slice(1);
  const current = (id: string) => (active === id ? (path === "/" ? "location" : "page") : undefined);
  const inDock = ["beranda", "pekerjaan"];

  return (
    <>
    <nav className="dock" aria-label="Utama">
      {items.map((i) => (
        <Link
          key={i.id}
          href={i.href}
          className={inDock.includes(i.id) ? undefined : "wide-only"}
          title={i.label}
          aria-current={current(i.id)}
        >
          <Icon d={i.icon} />
          <span>{i.label}</span>
        </Link>
      ))}
      <hr className="wide-only" aria-hidden="true" />
      <a href={site.discord} title="Join Discord">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d={discordIcon} />
        </svg>
        <span>Discord</span>
      </a>
      <button type="button" className="menu-button" popoverTarget="menu">
        <Icon d="M4 7h16M4 12h16M4 17h16" />
        <span>Menu</span>
      </button>
      <div className="progress" aria-hidden="true" />
    </nav>
    <div id="menu" className="sheet" popover="auto">
      <div className="sheet-head">
        <strong>Menu</strong>
        <button type="button" popoverTarget="menu" popoverTargetAction="hide">Tutup</button>
      </div>
      {items.map((i) => (
        <Link
          key={i.id}
          href={i.href}
          aria-current={current(i.id)}
          onClick={(e) => e.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()}
        >
          <Icon d={i.icon} />
          {i.label}
        </Link>
      ))}
      <a href={site.tiktok}>TikTok @humbleroleplay_</a>
    </div>
    </>
  );
}
