export type LinkItem = {
  id: string;
  title: string;
  url: string;
  /** 제목 앞에 표시할 이모지(선택) */
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로(예: "/avatar.jpg") 또는 URL. 비우면 이름 첫 글자 표시 */
  avatar: string;
  links: LinkItem[];
};

// ===== 내 정보는 여기서 수정 =====
export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자| 요즘에는 AI 개발에 관심이 많아요",
  // 파일명 대소문자 주의: Vercel(Linux)은 대소문자를 구분함
  avatar: "/Profile.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/djarksnd", emoji: "🐙" },
    { id: "facebook", title: "Facebook", url: "https://www.facebook.com/djarksnd/?locale=ko_KR", emoji: "📘" },
    { id: "email", title: "이메일", url: "mailto:djarksnd@naver.com", emoji: "✉️" },
  ],
};
// ================================

export const linkIds = profile.links.map((l) => l.id);
