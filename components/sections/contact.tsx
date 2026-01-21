import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/derickkeat",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/derickkeat",
    icon: Linkedin,
  },
  {
    name: "X (Previously Twitter)",
    href: "https://x.com/derickkeat",
    icon: Twitter,
  },
];

export function ContactSection() {
  return (
    <Section id="contact">
      <div className="text-center">
        <SectionHeader
          title="Get in Touch"
          subtitle="Have a project in mind? Let's work together"
        />
        <div className="mx-auto max-w-md">
          <p className="mb-8 text-lg text-muted-foreground">
            I&apos;m always open to new opportunities and interesting
            projects. Whether you have a question or just want to say hi,
            I&apos;ll do my best to get back to you!
          </p>

          <Button
            asChild
            size="lg"
            className="mb-8 h-14 rounded-full px-10 text-base"
          >
            <a href="mailto:hi@derickkeat.com">
              <Mail className="mr-2 h-5 w-5" />
              Say Hello
            </a>
          </Button>

          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label={link.name}
              >
                <link.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

