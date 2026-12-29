import { redirect } from "next/navigation";
import { links } from "@/shared/links";

export default function SettingsPage() {
  redirect(links.profileSettings);
}
