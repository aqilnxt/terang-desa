import { cx } from "@/lib/cx";

type Props = {
  size?: 24 | 36;
  /** Logo di atas latar gelap: atap memakai on-primary. */
  diAtasGelap?: boolean;
  /** Tampilkan teks "Terang Desa" di samping ikon. */
  denganNama?: boolean;
  className?: string;
};

// Logo "Matahari desa" (DESIGN.md Components > Logo); geometri sama dengan docs/design/logo-drafts.
export function Logo({ size = 24, diAtasGelap = false, denganNama = false, className }: Props) {
  return (
    <span className={cx("inline-flex items-center gap-2", className)}>
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden={denganNama} role={denganNama ? undefined : "img"} aria-label={denganNama ? undefined : "Terang Desa"}>
        <circle cx="32" cy="34" r="14" className="fill-secondary" />
        <g className="stroke-secondary" strokeWidth="4" strokeLinecap="round">
          <line x1="32" y1="6" x2="32" y2="12" />
          <line x1="12.2" y1="14.2" x2="16.4" y2="18.4" />
          <line x1="51.8" y1="14.2" x2="47.6" y2="18.4" />
          <line x1="4" y1="34" x2="10" y2="34" />
          <line x1="54" y1="34" x2="60" y2="34" />
        </g>
        <path d="M8 58 L32 36 L56 58 Z" className={diAtasGelap ? "fill-on-primary" : "fill-primary"} />
        <rect x="27" y="47" width="10" height="11" rx="1.5" className="fill-secondary" />
      </svg>
      {denganNama && (
        <span className={cx("text-body-lg font-semibold", diAtasGelap ? "text-on-primary" : "text-text-primary")}>Terang Desa</span>
      )}
    </span>
  );
}
