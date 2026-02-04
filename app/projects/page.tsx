import { projects } from "@/lib/data";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export const metadata = {
  title: "Projects",
  description:
    "A complete archive of projects built by Krishnendu Sahoo including full stack, MERN, Next.js, and real-world applications.",
};

export default function ProjectsPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-24">
      <div className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight">
          Project Archive
        </h1>
        <p className="mt-2 text-muted-foreground">
          A complete list of my professional, personal, and hackathon projects.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-background/70 backdrop-blur-md">
        <table className="w-full border-collapse">
          <thead className="bg-muted/30">
            <tr className="text-left">
              <th className="px-6 py-4 font-medium border-r border-border">
                Project
              </th>
              <th className="px-6 py-4 font-medium border-r border-border">
                Type
              </th>
              <th className="px-6 py-4 font-medium border-r border-border">
                Duration
              </th>
              <th className="px-6 py-4 font-medium border-r border-border">
                Tech
              </th>
              <th className="px-6 py-4 font-medium">Links</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr
                key={project.title}
                className="border-t border-border hover:bg-muted/40 transition-colors"
              >
                <td className="px-6 py-5 border-r border-border align-top">
                  <div className="font-medium flex items-center gap-2">
                    <span className="text-lg">{project.icon}</span>
                    {project.title}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground max-w-md leading-relaxed">
                    {project.description}
                  </p>
                </td>

                <td className="px-6 py-5 border-r border-border text-muted-foreground align-top">
                  {project.madeAt}
                </td>

                <td className="px-6 py-5 border-r border-border text-muted-foreground align-top">
                  {project.duration}
                </td>

                <td className="px-6 py-5 border-r border-border align-top">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="
                          text-sm px-2.5 py-1 rounded-md bg-muted/50 text-muted-foreground
                        "
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-sm text-gray-600">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </td>

                <td className="px-6 py-5 pr-8 align-top">
                  <div className="flex flex-col gap-2">
                    <div>
                      {project.liveUrl ? (
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 transition"
                        >
                          <FaExternalLinkAlt className="text-xs" />
                          Live
                        </Link>
                      ) : (
                        <span className="opacity-0 select-none">Live</span>
                      )}
                    </div>

                    <div>
                      {project.githubUrl ? (
                        <Link
                          href={project.githubUrl}
                          target="_blank"
                          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition"
                        >
                          <FaGithub className="text-sm" />
                          GitHub
                        </Link>
                      ) : (
                        <span className="opacity-0 select-none">GitHub</span>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
