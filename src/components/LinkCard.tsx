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
      className="relative flex min-h-[58px] items-center justify-center rounded-xl border-2 border-stone-800 bg-white px-14 py-4 font-semibold shadow-sm transition hover:-translate-y-0.5 hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-stone-300 dark:bg-stone-900 dark:hover:bg-stone-800"
    >
      <span className="truncate">{link.title}</span>
      {count !== undefined && (
        <span
          className="absolute right-4 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-normal text-stone-500 dark:bg-stone-800 dark:text-stone-400"
          aria-label={`클릭 ${count}회`}
        >
          {count}
        </span>
      )}
    </a>
  );
}
