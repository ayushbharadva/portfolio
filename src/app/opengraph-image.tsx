import { profile } from "@/data/content";
import { shareImage } from "./brand";

export const alt = `${profile.name}, ${profile.headline}. ${profile.statement}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareImage(profile.name, profile.headline, profile.statement);
}
