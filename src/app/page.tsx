import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <>
      <ThemeToggle />
      <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-7 pb-14 pt-20 sm:px-8 sm:pt-24">
        <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
        <LinkList links={profile.links} />
        <footer className="mt-auto pt-16 text-center text-xs tracking-wide text-stone-400 dark:text-stone-500">
          🌳 링크나무
        </footer>
      </main>
    </>
  );
}
