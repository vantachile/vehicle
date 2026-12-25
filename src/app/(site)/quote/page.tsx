import { TelegramPage } from "@/components/site/TelegramPage";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("quote", "/quote");
}

export default function Page() {
  return <TelegramPage title="Get a quote" />;
}
