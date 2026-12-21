import { Schema } from "@/components/Schema";
import Journal from "@/components/Journal";
import { Hero } from "@/components/Hero";
import Work from "@/components/Work";
import Intro from "@/components/Intro";

export default function Home() {
  return (
    <>
      <Schema />
      <Hero />
      <Intro />
      <Work />
      <Journal />
    </>
  );
}
