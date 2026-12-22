type Props = {
  name: string;
  bio: string;
  avatar: string;
};

export default function ProfileHeader({ name, bio, avatar }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자 두 겹으로 살짝 떠 있는 느낌 */}
      <div className="relative h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-brand-light to-brand shadow-[0_2px_4px_rgba(120,60,30,0.08),0_18px_40px_-12px_rgba(150,80,40,0.45)] ring-4 ring-white/80 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] dark:ring-white/15 sm:h-36 sm:w-36">
        {avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatar} alt={`${name} 프로필 사진`} className="h-full w-full object-cover object-[center_30%]" />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-4xl font-bold text-white"
          >
            {name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
