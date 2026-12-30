import { NextUpdate } from "@/components/effects/next-update";
import { TimeAgo } from "@/components/effects/time-ago";
import { Section } from "@/components/ui/section";
import { site } from "@/lib/site";
import { getStatus } from "@/lib/status";

const SEGMENTS = 32;
const clock = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta",
});

export async function CityStatus() {
  const status = await getStatus();
  const share = status ? Math.min(1, status.players / status.slots) : 0;
  const filled = Math.ceil(share * SEGMENTS);
  const updated = status && (status.updatedAt ?? status.readAt);

  return (
    <Section
      id="kota"
      title="Kota saat ini"
      text={
        status
          ? "Jumlah warga dari bot Discord kota."
          : "Data kota belum bisa dibaca. Cek pengumuman di Discord."
      }
      action={<a className="btn btn-ghost" href={site.discord}>Join Discord</a>}
    >
      <div className="wrap section-body">
        <div className={`city ${status ? "is-online" : "is-offline"}`}>
          {status && <p className="city-state">Online</p>}
          <p className="city-updated">
            {updated && (
              <span>
                Diperbarui <TimeAgo time={updated} fallback={clock.format(updated)} />
              </span>
            )}
            <NextUpdate readAt={status?.readAt ?? null} />
          </p>

          {status ? (
            <p className="city-count">
              <strong>{status.players}</strong>
              <span>warga di kota</span>
            </p>
          ) : (
            <p className="city-count">
              <strong>Offline</strong>
            </p>
          )}

          {status && updated && (
            <dl className="city-facts">
              <div>
                <dt>Slot tersisa</dt>
                <dd>{Math.max(0, status.slots - status.players)} dari {status.slots}</dd>
              </div>
              <div>
                <dt>Terisi</dt>
                <dd>{Math.round(share * 100)}%</dd>
              </div>
              <div>
                <dt>Terakhir diperbarui</dt>
                <dd>{clock.format(updated)} WIB</dd>
              </div>
            </dl>
          )}

          <div
            className="city-meter"
            role="meter"
            aria-label="Slot terisi"
            aria-valuemin={0}
            aria-valuemax={status?.slots ?? 1}
            aria-valuenow={status?.players ?? 0}
          >
            {Array.from({ length: SEGMENTS }, (_, i) => (
              <i key={i} className={i < filled ? "on" : undefined} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
