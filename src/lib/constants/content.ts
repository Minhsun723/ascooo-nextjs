import type { NewsItem, WorkItem } from "@/types/content";

export const works: WorkItem[] = [
  {
    slug: "1",
    title: "麥當勞盲盒模擬器",
    release: "2025年05月",
    image: "/assets/img/mc_mine.jpg",
    description: [
      "以「Minecraft x 麥當勞」聯名活動為主題的盲盒抽獎模擬器。",
      "麥塊公仔盲盒全套6款，包括大鳥姊姊鞘翅、漢堡神偷殭屍、薯條頭盔、奶昔大哥龍蛋、蘇打藥水及大麥克方塊等角色，每款角色皆以《Minecraft》特有的像素造型設計，生動還原遊戲經典元素。",
    ],
    externalUrl: "https://mcbox.ascooo.com/",
  },
  ...[2, 3, 4, 5, 6].map((number) => {
    const letter = String.fromCharCode(64 + number);
    const isPublished = number < 4;
    return {
      slug: String(number),
      title: `作品標題 ${letter}`,
      release: isPublished ? "2026年公開" : "Coming Soon",
      image: `https://placehold.co/1200x800/${number}a${number}a${number}a/f0f0f0?text=Title+${letter}`,
      description: [
        `這是關於「作品標題 ${letter}」的詳細介紹。Ascooo 致力於為這部作品提供最佳的發行與宣傳策略。`,
      ],
    } satisfies WorkItem;
  }),
];

export const workCards: WorkItem[] = [
  ...works,
  {
    slug: "7",
    title: "作品標題 G",
    release: "Coming Soon",
    image: "https://placehold.co/400x530/7a7a7a/f0f0f0?text=Title+G",
    description: [],
  },
];

export const newsItems: NewsItem[] = [
  {
    slug: "ascooo-accounts-registration",
    title: "Ascooo Accounts 即日起開放註冊",
    date: "2026.12.20",
    paragraphs: ["Ascooo Accounts 即日起開放註冊，歡迎前往帳號中心建立帳號。"],
    image: {
      src: "/assets/img/ascooo-accounts.svg",
      alt: "Ascooo Accounts",
      width: 670,
      height: 260,
    },
    externalUrl: "https://accounts.ascooo.com/register",
  },
  {
    slug: "ascooo-music-launch",
    title: "Ascooo Music 正式上線",
    date: "2026.10.12",
    paragraphs: [
      "Ascooo Music 網頁版正式上線。",
      "預計 2027/01/01 開放申請測試。",
    ],
    image: {
      src: "/assets/img/related/ascooo-music.png",
      alt: "Ascooo Music Logo",
      width: 670,
      height: 260,
    },
    externalUrl: "https://music.ascooo.com",
  },
  {
    slug: "1",
    title: "網站正式上線",
    date: "2026.06.01",
    paragraphs: [
      "感謝各位對 Ascooo 的支持與愛護，我們的官方網站於今日正式上線了。",
      "我們將透過這個平台，為大家帶來更多關於我們的最新消息、作品與服務。未來也將陸續增加更多功能，提供更完善的使用體驗。",
      "敬請期待，並歡迎隨時給予我們寶貴的意見與指教。",
    ],
  },
];
