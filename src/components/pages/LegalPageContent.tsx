import Link from "next/link";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizeHref } from "@/lib/i18n/config";
import type { Locale } from "@/types/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ScrollToTopLink } from "@/components/ui/ScrollToTopLink";

const legalLastUpdated = {
  privacy: "2026-08-26",
  musicPrivacy: "2026-12-25",
  terms: "2026-08-26",
} as const;

const privacyChanges = {
  "zh-TW": ["隱私權政策的變更", "本隱私權政策可能會不時更新。變更後的政策將在本頁面公布，自公布之日起生效。"],
  en: ["Changes to This Policy", "We may update this Privacy Policy from time to time. Changes take effect when published on this page."],
} as const;

const privacy = {
  "zh-TW": [
    ["個人資訊的收集", "本網站可能在您使用服務時收集必要的個人資訊。收集的資訊將僅用於提供服務及改善使用體驗。"],
    ["個人資訊的使用", "我們收集的個人資訊將用於以下目的：回覆您的諮詢、提供服務相關資訊、改善服務品質。未經您的同意，不會向第三方提供您的個人資訊。"],
    ["Cookie 的使用", "本網站可能使用 Cookie 來改善使用體驗。Cookie 不包含可識別個人身份的資訊，您可以在瀏覽器設定中停用 Cookie。"],
  ],
  en: [
    ["Collection of Personal Information", "This website may collect personal information necessary to provide services and improve your experience."],
    ["Use of Personal Information", "We use collected information to answer inquiries, provide service information, and improve service quality. We do not share it with third parties without your consent."],
    ["Use of Cookies", "This website may use cookies to improve your experience. Cookies do not contain personally identifying information, and you can disable them in your browser settings."],
  ],
} as const;

const musicPrivacy = {
  "zh-TW": [
    ["Ascooo Music 的伺服器與登入", "Ascooo Music 會將登入及播放請求送到您輸入的伺服器。App 會在裝置上記住伺服器網址與播放偏好，並使用系統鑰匙圈保存登入權杖。自架伺服器的資料由該伺服器的管理者處理。"],
    ["Ascooo 營運的音樂伺服器", "為維持登入、播放和裝置管理，我們會處理帳號識別資訊、登入工作階段、裝置資訊、IP 位址和概略地區。我們也會保存與帳號關聯的播放紀錄、收藏及播放清單，以提供個人曲庫和繼續播放等功能。加入 Cooo 時，房內成員會看到您的帳號名稱和共用播放狀態。這些服務由 Cloudflare 代管。"],
    ["外部服務與資料管理", "選用需要另行下載的歌詞字型時，App 會向 Google Fonts 請求字型。啟用 Google Cast 時，App 會在區域網路上尋找裝置並連線到您選擇的接收裝置；曲庫提供的遠端影片則由素材來源傳送。您可以在 App 中移除收藏和播放清單、登出裝置。若要查詢或要求刪除 Ascooo 營運伺服器上的個人資料，請透過下方聯絡方式提出。"],
  ],
  en: [
    ["Ascooo Music servers and sign-in", "Ascooo Music sends sign-in and playback requests to the server you enter. The app remembers the server address and playback preferences on your device and stores your session token in the system Keychain. The operator of a self-hosted server handles data sent to that server."],
    ["Music servers operated by Ascooo", "We process account identifiers, sign-in sessions, device information, IP addresses, and approximate regions to support sign-in, playback, and device management. We store account-linked listening history, favorites, and playlists to provide library and playback features. When you join a Cooo room, other members can see your account name and shared playback state. These services are hosted by Cloudflare."],
    ["External services and managing your data", "If you select a lyrics font that requires a download, the app requests it from Google Fonts. When you use Google Cast, the app discovers devices on your local network and connects to the receiver you select. Remote videos supplied by your library are streamed from their source. You can remove favorites and playlists and sign out devices in the app. To request access to or deletion of personal data on an Ascooo-operated server, use the contact link below."],
  ],
} as const;

export function LegalPageContent({ locale, type }: { locale: Locale; type: keyof typeof legalLastUpdated }) {
  const dictionary = getDictionary(locale);
  const musicTitle = locale === "en" ? "Ascooo Music Privacy Policy" : "Ascooo Music 隱私權政策";
  const page = type === "musicPrivacy"
    ? { title: musicTitle, cap: "Privacy Policy" }
    : type === "privacy" ? dictionary.privacy_page : dictionary.terms_page;
  const lastUpdated = legalLastUpdated[type];
  const formattedLastUpdated = new Intl.DateTimeFormat(locale === "en" ? "en-US" : locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(lastUpdated));
  const sections = type === "terms"
    ? Array.from({ length: 6 }, (_, index) => [dictionary.terms_page[`section${index + 1}_title` as keyof typeof dictionary.terms_page], dictionary.terms_page[`section${index + 1}_text` as keyof typeof dictionary.terms_page]] as const)
    : [...(type === "musicPrivacy" ? musicPrivacy[locale] : privacy[locale]), privacyChanges[locale]];
  const contactTitle = type === "terms" ? dictionary.terms_page.section7_title : locale === "en" ? "Contact" : "聯絡方式";
  const contactText = type === "terms"
    ? locale === "en" ? "If you have any questions regarding these Terms, please reach us via our contact page." : "如對本條款有任何疑問，請透過聯絡我們頁面與我們聯繫。"
    : locale === "en" ? "If you have questions about this Privacy Policy, please contact us." : "如果您對本隱私權政策有任何疑問，請透過聯絡我們頁面與我們聯繫。";
  return (
    <section className="p-privacy"><div className="p-privacy__container">
      <SectionTitle
        title={page.title}
        backgroundTitle={type === "musicPrivacy" ? dictionary.privacy_page.title : undefined}
        caption={page.cap}
        as="h1"
      />
      <div className="p-privacy__body">
      <p className="p-privacy__last-updated">
        {locale === "en" ? "Last updated: " : "最後更新日期："}
        <time dateTime={lastUpdated}>{formattedLastUpdated}</time>
      </p>
      {sections.map(([title, text]) => <section className="p-privacy__section js-reveal" key={title}><h2 className="p-privacy__section-title">{title}</h2><p className="p-privacy__text">{text}</p></section>)}
      <section className="p-privacy__section js-reveal"><h2 className="p-privacy__section-title">{contactTitle}</h2><p className="p-privacy__text">{contactText} <Link href={localizeHref("/contact", locale)} style={{ textDecoration: "underline" }}>{dictionary.nav.contact}</Link></p></section>
      {type === "privacy" && <p className="p-privacy__text js-reveal"><ScrollToTopLink href={localizeHref("/privacy/music", locale)} style={{ textDecoration: "underline" }}>{musicTitle}</ScrollToTopLink></p>}
      {type === "musicPrivacy" && <p className="p-privacy__text js-reveal"><ScrollToTopLink href={localizeHref("/privacy", locale)} style={{ textDecoration: "underline" }}>{locale === "en" ? "Back to Ascooo Privacy Policy" : "返回 Ascooo 隱私權政策"}</ScrollToTopLink></p>}
    </div></div></section>
  );
}
