import { LegalPageContent } from "@/components/pages/LegalPageContent";
import { getPageMetadata } from "@/lib/seo/pages";

export const metadata = getPageMetadata("en", "/privacy/music");

export default function EnglishMusicPrivacyPage() {
  return <LegalPageContent locale="en" type="musicPrivacy" />;
}
