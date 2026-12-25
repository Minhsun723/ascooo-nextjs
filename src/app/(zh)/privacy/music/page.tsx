import { LegalPageContent } from "@/components/pages/LegalPageContent";
import { getPageMetadata } from "@/lib/seo/pages";

export const metadata = getPageMetadata("zh-TW", "/privacy/music");

export default function MusicPrivacyPage() {
  return <LegalPageContent locale="zh-TW" type="musicPrivacy" />;
}
