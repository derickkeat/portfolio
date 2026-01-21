import { Section, SectionHeader } from "@/components/section";

const experiences = [
  {
    title: "Undergraduate Researcher",
    company: "National Taiwan University",
    period: "September 2025 - Present",
    description:
      "Evaluate deep learning models for brain tumor detection in MRI scans, comparing performance across skull-stripped vs raw data and various image preprocessing techniques.",
  },
  {
    title: "Software Engineer Intern",
    company: "ASML",
    period: "September 2025 - Present",
    description:
      "Migrate the team's legacy test automation system to Robot Framework, modernizing testing infrastructure and improving maintainability.",
  },
  {
    title: "Undergraduate Research Assistant",
    company: "National Taiwan University",
    period: "March 2025 - August 2025",
    description:
      "Developed a cryptocurrency price prediction model using LSTM models, analyzing market patterns across multiple exchanges.",
  },
];

export function ExperienceSection() {
  return (
    <Section id="experience" className="bg-muted/30">
      <SectionHeader
        title="Experience"
        subtitle="My professional journey so far"
      />
      <div className="relative space-y-8 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-border md:before:left-[160px]">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-6 md:grid md:grid-cols-[160px_1fr] md:gap-8 md:pl-0">
            <div className="mb-2 text-sm font-medium text-muted-foreground md:mb-0 md:pr-6 md:text-right">
              {exp.period}
            </div>
            <div className="relative before:absolute before:-left-6 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-foreground md:before:-left-[21px]">
              <h3 className="font-serif text-lg font-semibold">{exp.title}</h3>
              <p className="text-sm font-medium text-muted-foreground">
                {exp.company}
              </p>
              <p className="mt-2 text-muted-foreground">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

