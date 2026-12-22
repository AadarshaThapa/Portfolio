import { profile } from "@/content/profile";
import { words } from "@/content/labels";

export default function Intro() {
  if (!profile.pitch.trim()) return null;
  return (
    <section id="intro">
      <div className="eyebrow">{words.background}</div>
      <p>{profile.pitch}</p>
    </section>
  );
}
