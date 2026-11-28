import ProjectCard from "../projects/ProjectCard";
import Reveal from "../Reveal";
import { FaGithub } from "react-icons/fa";

export type ProjectTypes = {
   imageUrl: string;
}

export default function ProjectsGrid() {
  return (
    <section id="projects" className="relative w-full h-auto bg-[#131313] text-[#f5f5f5] pt-15">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-24 pt-50 md:pt-40 lg:pt-40 pb-25">
        <Reveal>
          <h1 className="text-white/20 mb-2 text-2xl sm:text-3xl md:text-4xl leading-[1.15] font-semibold tracking-tight pointer-events-none select-none">
            Selected Work
          </h1>
        </Reveal>

        <Reveal delay={100} className="mt-50 flex flex-col items-center">
          <ProjectCard imageUrl="/images/ato.png" />
          <a
            href="https://github.com/Stefan1400/ato"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#131313] px-6 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:border-white/40 hover:bg-white/10 hover:cursor-pointer active:scale-[0.99]"
          >
            <span>View GitHub</span>
            <FaGithub
              size={18}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}