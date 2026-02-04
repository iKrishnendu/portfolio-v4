import { experiences, skills } from "@/lib/data";

export default function SkillsExperience() {
  return (
    <section className="max-w-6xl mx-auto">
      {/* -- SKILLS -- */}
      <div id="skills" className=" px-4 py-24 space-y-20">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold tracking-tight">Skills</h2>
          <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
        </div>

        <div className="space-y-5">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="mb-4 text-lg font-medium text-foreground">
                {category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {items.map(({ name, Icon }) => (
                  <div
                    key={name}
                    className="
                      flex items-center gap-2 px-4 py-2
                      rounded-lg border border-border
                      bg-background/70 backdrop-blur-md
                      text-sm text-muted-foreground
                      hover:border-orange-500/40
                      hover:text-foreground
                      transition-all
                    "
                  >
                    <Icon className="text-orange-500 text-base" />
                    {name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* -- EXPERIENCE -- */}
      <div id="experience" className="px-4 py-24 space-y-20">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold tracking-tight">Experience</h2>
          <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
        </div>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="
          relative rounded-xl border border-border
          bg-background/70 backdrop-blur-md
          p-6 pl-8
          hover:border-orange-500/40
          transition-all
        "
            >
              <span className="absolute left-0 top-6 h-10 w-1 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{exp.title}</h3>
                  <p className="text-muted-foreground">{exp.company}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-muted/50 text-muted-foreground">
                    {exp.duration}
                  </span>

                  {exp.duration.toLowerCase().includes("present") && (
                    <span
                      className="
                            inline-flex items-center gap-1
                            px-2 py-1 rounded-full text-xs font-medium
                            bg-orange-500/10 text-orange-600
                            border border-orange-500/30
                          "
                    >
                      <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                      Current
                    </span>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {exp.highlights.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-md text-muted-foreground"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    <p>{point}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
