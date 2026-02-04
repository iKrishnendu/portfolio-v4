import Image from "next/image";
import Profilephoto from "@/public/images/krishnendu-sahoo.webp";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-4 py-24 rounded-xl hover:bg-muted/50 transition-colors"
    >
      <div className="grid md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-2 order-1 md:order-2">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold tracking-tight">About Me</h2>
            <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
          </div>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I’m a{" "}
              <span className="text-foreground font-medium">
                Full Stack Developer
              </span>{" "}
              focused on building clean, scalable, and user-friendly web
              applications. I enjoy working across the stack and turning complex
              ideas into simple, effective solutions.
            </p>

            <p>
              I primarily work with{" "}
              <span className="text-foreground font-medium">
                React, Next.js, TypeScript, Node.js, and MongoDB
              </span>
              , with strong attention to performance, maintainability, and
              thoughtful UI.
            </p>

            <p>
              Currently, I’m sharpening my skills by building real-world
              projects and improving my understanding of system design and
              architecture.
            </p>
          </div>
        </div>

        <div className="md:col-span-1 flex justify-center md:justify-start order-2 md:order-1">
          <div className="relative w-60 h-60 sm:w-90 sm:h-90 transition-transform hover:scale-[1.01]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 blur-2xl opacity-20" />
            <div className="relative w-full h-full rounded-xl overflow-hidden border border-border">
              <Image
                src={Profilephoto}
                alt="Krishnendu Sahoo"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
