type Props = {
  name: string;
  bio: string;
  avatar: string;
};

export default function ProfileHeader({ name, bio, avatar }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="flex h-52 w-52 items-center justify-center overflow-hidden rounded-full border-2 border-stone-800 bg-brand text-5xl font-bold text-white shadow-md dark:border-stone-200 dark:bg-brand-light dark:text-stone-900 sm:h-56 sm:w-56">
        {avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatar} alt={`${name} 프로필 사진`} className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden="true">{name.charAt(0)}</span>
        )}
      </div>
      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-1 text-stone-600 dark:text-stone-400">{bio}</p>
    </header>
  );
}
