"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = {
  links: LinkItem[];
};

export default function LinkList({ links }: Props) {
  // 데이터를 받기 전(또는 DB 오류 시)에는 비어 있음 → 카드에는 0회로 표시
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: unknown) => {
        if (!data || typeof data !== "object") return;
        const next: Record<string, number> = {};
        for (const [id, value] of Object.entries(data)) {
          if (typeof value === "number") next[id] = value;
        }
        setCounts(next);
      })
      .catch(() => {});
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
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  return (
    <ul className="mt-10 flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onClick={handleClick}
          />
        </li>
      ))}
    </ul>
  );
}
