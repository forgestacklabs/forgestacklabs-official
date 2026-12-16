import { permanentRedirect } from "next/navigation";

export default function LegacyPewalPrivacyPage() {
  permanentRedirect("/products/pewal/privacy");
}