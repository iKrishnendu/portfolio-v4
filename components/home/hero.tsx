import Image from "next/image";
import Link from "next/link";
import ProfileAvatar from "@/public/images/krishnendu-sahoo.jpeg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-24 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 py-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            Full Stack Developer
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              Krishnendu Sahoo
            </span>
            <br />I build modern web apps
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            MERN & Next.js developer crafting fast, scalable, and user-friendly
            applications with clean code and modern UI.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-amber-400 text-white hover:opacity-90 transition"
            >
              View Projects
            </Link>

            <a
              href="/Krishnendu_Sahoo_Resume.pdf"
              target="_blank"
              className="px-6 py-3 rounded-lg border border-border hover:bg-muted transition"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="relative flex justify-center">
          {/* <div className="absolute inset-0 bg-gradient-to-r from-orange-100 to-amber-100 rounded-full blur-2xl opacity-30" /> */}

          <div className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden border border-border">
            <Image
              src={ProfileAvatar}
              alt="Krishnendu Sahoo"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
