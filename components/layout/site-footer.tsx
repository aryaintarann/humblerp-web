import Image from "next/image";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div className="footer-brand">
          <Image src="/images/brand-mark.png" alt="" width={31} height={44} />
          <p><strong>{site.name}</strong><br />{site.tagline}</p>
        </div>
        <ul>
          <li><a href={site.discord}>Discord</a></li>
          <li><a href={site.tiktok}>TikTok</a></li>
        </ul>
        <p className="fine">
          © {new Date().getFullYear()} {site.name}. Tidak berafiliasi dengan Rockstar Games,
          Take-Two Interactive, atau Cfx.re.
        </p>
      </div>
    </footer>
  );
}
