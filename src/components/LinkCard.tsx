import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** undefined면 클릭 수를 아직 못 불러온 상태 → 표시하지 않음 */
  count?: number;
  onClick: (id: string) => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onClick(link.id)}
      className="group relative flex min-h-[60px] items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-14 py-4 text-[15px] font-semibold text-stone-800 shadow-[0_1px_2px_rgba(120,60,30,0.06),0_8px_24px_-12px_rgba(150,80,40,0.25)] backdrop-blur-md transition duration-200 ease-out hover:border-white/90 hover:bg-white/65 hover:shadow-[0_1px_2px_rgba(120,60,30,0.06),0_12px_28px_-12px_rgba(150,80,40,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-safe:hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:border-white/20 dark:hover:bg-white/[0.1]"
    >
      {link.emoji && (
        <span aria-hidden="true" className="absolute left-5 text-lg leading-none">
          {link.emoji}
        </span>
      )}
      <span className="truncate">{link.title}</span>
      {count !== undefined && (
        <span
          className="absolute right-4 rounded-full bg-white/70 px-2 py-0.5 text-xs font-medium tabular-nums text-stone-500 dark:bg-white/10 dark:text-stone-400"
          aria-label={`클릭 ${count}회`}
        >
          {count}
        </span>
      )}
    </a>
  );
}
