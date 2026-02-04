import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background/70 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} Krishnendu Sahoo
          <span className="ml-2 text-xs text-muted-foreground/70">
            v4 (stable)
          </span>
        </p>

        <div className="flex items-center gap-6">
          <Link
            href="/projects"
            className="
              relative text-muted-foreground transition-colors duration-300
              hover:text-orange-500
              after:absolute after:left-0 after:-bottom-1
              after:h-[2px] after:w-0
              after:bg-gradient-to-r after:from-orange-500 after:to-amber-400
              after:transition-all after:duration-300
              hover:after:w-full
            "
          >
            Projects
          </Link>

          <a
            href="/Krishnendu_Sahoo_Resume.pdf"
            target="_blank"
            className="
              relative text-muted-foreground transition-colors duration-300
              hover:text-orange-500
              after:absolute after:left-0 after:-bottom-1
              after:h-[2px] after:w-0
              after:bg-gradient-to-r after:from-orange-500 after:to-amber-400
              after:transition-all after:duration-300
              hover:after:w-full
            "
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
