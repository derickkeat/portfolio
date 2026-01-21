import { Section, SectionHeader } from "@/components/section";

export function AboutSection() {
  return (
    <Section id="about">
      <SectionHeader
        title="About Me"
        subtitle="Get to know me a little better"
      />
      <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
        <p>
          I fell in love with programming before fully understanding what 
          &quot;software engineering&quot; even meant. Moving to Taiwan for 
          college later on opened my mind, not just to new places and people, 
          but to new ways of thinking about learning and building.
        </p>
        <p>
          Back in high school, I started coding through competitive programming 
          and even gave Google Kick Start a try. What began as curiosity quickly 
          turned into a puzzle addiction. I loved the process of thinking, 
          failing, and slowly making things work.
        </p>
        <p>
          Around the same time, &quot;day in the life of a software engineer&quot; 
          videos on YouTube made building software feel real and achievable. That 
          was when programming stopped being just an interest and started becoming 
          a direction.
        </p>
        <p>
          Today, I enjoy turning abstract ideas into real systems and learning 
          how things work under the hood. When I am not coding, I am usually 
          at the gym or playing badminton to reset before the next problem.
        </p>
        <p>
          I am still learning, still building, and enjoying the process along the way.
        </p>
      </div>
    </Section>
  );
}



