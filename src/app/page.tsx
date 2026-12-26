import { Schema } from "@/components/Schema";
import Journal from "@/components/Journal";
import { Hero } from "@/components/Hero";
import Work from "@/components/Work";
import Intro from "@/components/Intro";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <>
      <Schema />
      <Hero hasProjects={projects.length > 0} />
      <Intro />
      <Journal>
        <Work />
      </Journal>
    </>
  );
}
