import { projects } from "@/lib/data";
import Link from "next/link";
import ProjectCard from "../project/projectCard";
import { GoArrowRight } from "react-icons/go";

export default function Projects() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 py-24">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Projects</h2>
          <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
        </div>

        <Link
          href="/projects"
          className="text-sm font-medium text-orange-500 hover:text-orange-600 flex items-center gap-2 transition"
        >
          <span
            className="
              relative transition-colors duration-300
              hover:text-orange-600 text-orange-500
              after:absolute after:left-0 after:-bottom-1
              after:h-[2px] after:w-0
              after:bg-gradient-to-r after:from-orange-500 after:to-amber-400
              after:transition-all after:duration-300
              hover:after:w-full
            "
          >
            View all
          </span>
          <GoArrowRight />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 isolate">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
