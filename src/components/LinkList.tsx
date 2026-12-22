"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = {
  links: LinkItem[];
};

export default function LinkList({ links }: Props) {
  // null = 아직 불러오지 못함(또는 DB 오류) → 카드에 숫자를 표시하지 않음
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setCounts(data))
      .catch(() => setCounts(null));
  }, []);

  function handleClick(id: string) {
    // 새 탭으로 이동하는 동안에도 전송되도록 sendBeacon 우선 사용
    const body = JSON.stringify({ id });
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }

    // 화면의 숫자는 바로 올려서 보여줌
    setCounts((prev) => (prev ? { ...prev, [id]: (prev[id] ?? 0) + 1 } : prev));
  }

  return (
    <ul className="mt-10 flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts ? counts[link.id] ?? 0 : undefined}
            onClick={handleClick}
          />
        </li>
      ))}
    </ul>
  );
}
