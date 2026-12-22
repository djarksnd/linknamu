import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <>
      <ThemeToggle />
      <main className="mx-auto flex w-full max-w-md flex-col px-6 pb-12 pt-16">
        <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
        <LinkList links={profile.links} />
        <footer className="mt-12 text-center text-xs text-stone-400 dark:text-stone-500">
          🌳 링크나무
        </footer>
      </main>
    </>
  );
}
