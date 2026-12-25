import { TelegramPage } from "@/components/site/TelegramPage";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("contact", "/contact");
}

export default function Page() {
  return <TelegramPage title="Contact" />;
}
