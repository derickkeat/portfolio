import { Container } from "@/components/container";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center pt-16">
      <Container>
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Welcome to my portfolio
          </p>
          <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
              Derick
            </span>
          </h1>
          <p className="text-muted-foreground">I&apos;m Malaysian. My official name is TerngJiuh Keat.</p>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground md:text-2xl">
            EngSci student interested in SWE, AI, and Web3.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <a
              href="#projects"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border px-8 text-sm font-medium transition-colors hover:bg-accent"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </Container>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
}


