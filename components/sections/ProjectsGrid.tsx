import ProjectCard from "../projects/ProjectCard";
import Reveal from "../Reveal";

export default function ProjectsGrid() {
  return (
    <section id="projects" className="relative w-full bg-[#131313] pt-15 text-[#f5f5f5]">
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-50 sm:px-10 md:px-16 md:pt-40 lg:px-24 lg:pt-40">
        <Reveal>
          <h1 className="mb-2 select-none text-2xl font-semibold leading-[1.15] tracking-tight text-white/20 pointer-events-none sm:text-3xl md:text-4xl">
            Selected Work
          </h1>
        </Reveal>
      </div>
      <Reveal className="w-full" delay={100}>
        <ProjectCard />
      </Reveal>
    </section>
  );
}