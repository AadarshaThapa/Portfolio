import Link from "next/link";
import { profile } from "@/content/profile";

export function Roll({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {[...text].map((c, i) => (
          <span key={i} className="roll-letter" style={{ transitionDelay: i * 18 + "ms" }} data-copy={c}>
            {c === " " ? "\u00a0" : c}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\*\*[^*]+\*\*)/g)
        .map((part, i) => (i % 2 ? <strong key={i}>{part.slice(2, -2)}</strong> : part))}
    </>
  );
}
const angles = { right: 0, "up-right": -45, up: -90, down: 90, left: 180, "down-right": 45 };
export function Arrow({ direction = "right" }: { direction?: keyof typeof angles }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={{ transform: "rotate(" + angles[direction] + "deg)" }}
      aria-hidden="true"
    >
      <path d="M1 8h13M8 2l6 6-6 6" />
    </svg>
  );
}
export function Mark() {
  return (
    <Link className="mark" href="/">
      <span>
        {profile.firstName}
        <br />
        {profile.lastName}
      </span>
    </Link>
  );
}
export const pad = (n: number) => String(n).padStart(2, "0");
