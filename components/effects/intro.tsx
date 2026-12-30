import Image from "next/image";
import { site } from "@/lib/site";

// Runs before the page is painted. A new visit (new tab) gets the intro; reload and navigation do not.
// shortcut: sessionStorage is per tab, switch to localStorage if it should play once per visitor.
const script = `try {
  if (!sessionStorage.getItem("intro") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var root = document.documentElement;
    root.setAttribute("data-intro", "");
    sessionStorage.setItem("intro", "1");
    setTimeout(function () { root.removeAttribute("data-intro"); }, 3200);
  }
} catch (e) {}`;

export function IntroScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

// Hidden unless the script above asks for it, and CSS alone takes it away, so it cannot get stuck.
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <Image src="/images/brand-mark.png" alt="" width={84} height={120} loading="eager" />
      <p>{site.tagline}</p>
      <span className="intro-rule" />
    </div>
  );
}
