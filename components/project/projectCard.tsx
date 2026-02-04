import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  madeAt: string;
  duration: string;
  icon: string;
  isUpcoming?: boolean;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="
    group rounded-xl border border-border
    bg-background/70 backdrop-blur-md
    p-5 flex flex-col

    transition-transform transition-shadow duration-300
    hover:border-orange-500/40 hover:shadow-lg

    transform-gpu will-change-transform backface-hidden
  "
    >
      <div>
        <div className="flex items-start justify-between w-full">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <span>{project.icon}</span>
              {project.title}
            </h3>
          </div>
        </div>

        <p className="text-sm text-muted-foreground my-1 mb-3 flex justify-between">
          <span>{project.madeAt}</span>
          <span>{project.duration}</span>
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-sm px-2 py-1 rounded-md bg-muted/50 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center gap-4 text-sm font-medium">
        {project.liveUrl && (
          <Link
            href={project.liveUrl}
            target="_blank"
            className="text-orange-500 hover:text-orange-600 transition flex items-center gap-1"
          >
            <FaExternalLinkAlt />
            Live
          </Link>
        )}

        {project.githubUrl && (
          <Link
            href={project.githubUrl}
            target="_blank"
            className="text-muted-foreground hover:text-foreground transition flex gap-1 items-center"
          >
            <FaGithub />
            GitHub
          </Link>
        )}

        {project.isUpcoming && (
          <span
            className="
        inline-flex items-center gap-1
        px-2 py-1 rounded-full text-xs font-medium
        bg-orange-500/10 text-orange-600
        border border-orange-500/30
      "
          >
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            Upcoming
          </span>
        )}
      </div>
    </div>
  );
}
