import { Section, SectionHeader } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiCplusplus,
  SiHtml5,
  SiCss,
  SiPostgresql,
  SiSolidity,
  SiLatex,
  SiLangchain,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiFlask,
  SiMongodb,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiNumpy,
  SiPandas,
  SiPytest,
  SiSelenium,
  SiGit,
  SiDocker,
  SiLinux,
} from "@icons-pack/react-simple-icons";
import type { ComponentType } from "react";

// Map skill names to their icons
const skillIcons: Record<string, ComponentType<{ className?: string; size?: number }>> = {
  Python: SiPython,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "C++": SiCplusplus,
  HTML: SiHtml5,
  CSS: SiCss,
  SQL: SiPostgresql,
  Solidity: SiSolidity,
  LaTeX: SiLatex,
  LangChain: SiLangchain,
  LangGraph: SiLangchain,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  Express: SiExpress,
  Flask: SiFlask,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  "scikit-learn": SiScikitlearn,
  NumPy: SiNumpy,
  pandas: SiPandas,
  pytest: SiPytest,
  Selenium: SiSelenium,
  Git: SiGit,
  Docker: SiDocker,
  Linux: SiLinux,
};

const skillCategories = [
  {
    name: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "C++", "Java", "HTML", "CSS", "SQL", "Solidity", "LaTeX"],
  },
  {
    name: "Frameworks, Libraries & Databases",
    skills: [
      "LangChain",
      "LangGraph",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Express",
      "Flask",
      "PostgreSQL",
      "MongoDB",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "NumPy",
      "pandas",
      "pytest",
      "Selenium",
    ],
  },
  {
    name: "Development Tools & Others",
    skills: ["Git", "Docker", "AWS", "Linux"],
  },
];

export function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeader
        title="Skills & Technologies"
        subtitle="Tools and technologies I work with"
      />
      <div className="space-y-10">
        {skillCategories.map((category) => (
          <div key={category.name}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => {
                const Icon = skillIcons[skill];
                return (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    {skill}
                  </Badge>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
