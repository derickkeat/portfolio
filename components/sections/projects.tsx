import { Section, SectionHeader } from "@/components/section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Agentic AI Trading System",
    description:
      "An AI-powered cryptocurrency trading bot using LangGraph. Features autonomous market analysis, real-time market data, and paper trading with PostgreSQL.",
    tags: ["LangGraph", "Python", "PostgreSQL", "Docker", "AWS"],
    liveUrl: "",
    githubUrl: "https://github.com/derickkeat/ai-quant-arena",
  },
  {
    title: "Blockchain Tracing Tool",
    description:
      "A blockchain tracing tool with a data pipeline and incremental analysis system, allowing users to track transactions of a blockchain wallet.",
    tags: ["TypeScript", "Express", "React", "PostgreSQL", "Docker", "Solana RPC API"],
    liveUrl: "",
    githubUrl: "https://github.com/derickkeat/solana-tracer",
  },
  {
    title: "Bitcoin Price Predictor",
    description:
      "A Bitcoin price predictor using LSTM models, predicting daily price movements of Bitcoin.",
    tags: ["Python", "Tensorflow", "NumPy", "pandas", "Matplotlib"],
    liveUrl: "",
    githubUrl: "https://github.com/derickkeat/lstm-btc-price",
  },
];

export function ProjectsSection() {
  return (
    <Section id="projects" className="bg-muted/30">
      <SectionHeader
        title="Featured Projects"
        subtitle="Some of my recent work that I'm proud of"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card
            key={project.title}
            className="group flex h-full flex-col overflow-hidden border-border/50 transition-all duration-300 hover:border-border hover:shadow-lg"
          >
            <CardHeader className="flex-1">
              <CardTitle className="font-serif text-xl">
                {project.title}
              </CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    target="_blank"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  target="_blank"
                >
                  <Github className="h-4 w-4" />
                  Code
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

