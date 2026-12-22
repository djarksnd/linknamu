export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로(예: "/avatar.jpg") 또는 URL. 비우면 이름 첫 글자 표시 */
  avatar: string;
  links: LinkItem[];
};

// ===== 내 정보는 여기서 수정 =====
// 지금은 보여 주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "김클로",
  bio: "최강 바이브코더",
  avatar: "/avatar-dummy.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "blog", title: "블로그", url: "https://example.com/" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com/" },
  ],
};
// ================================

export const linkIds = profile.links.map((l) => l.id);
