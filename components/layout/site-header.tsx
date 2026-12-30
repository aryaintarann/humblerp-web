import Image from "next/image";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="header wrap">
      <a className="brand" href="/">
        <Image src="/images/brand-mark.png" alt={`${site.name}, ke beranda`} width={36} height={52} />
      </a>
    </header>
  );
}
