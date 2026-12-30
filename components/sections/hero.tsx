import Image from "next/image";
import { Drift } from "@/components/effects/drift";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="beranda" className="hero">
      <Image
        className="hero-bg"
        src="/images/hero-city.jpg"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
      />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>
            <span className="line"><span>Respect and </span></span>
            <span className="line"><em>Stay Humble</em></span>
          </h1>
          <p className="lead">{site.description} Bangun identitasmu dan tulis ceritamu sendiri di dalam kota.</p>
          <div className="actions">
            <a className="btn" href={site.discord}>Join Discord</a>
            <a className="btn btn-ghost" href="#cara-join">Cara Join</a>
          </div>
        </div>
        <div className="hero-art">
          <Drift>
        <div className="logo-wrap">
          <Image
            className="hero-logo"
            src="/images/brand-logo.png"
            alt="Logo Humble Roleplay: huruf H bermahkota berwarna perak dengan garis tepi merah"
            width={1200}
            height={993}
            sizes="(max-width: 860px) 80vw, 520px"
            loading="eager"
            fetchPriority="high"
          />
          <span className="sheen" aria-hidden="true" />
        </div>
          </Drift>
        </div>
      </div>
    </section>
  );
}
