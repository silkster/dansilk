import { SectionHeading } from '@/components/ui/SectionHeading';

export function About() {
  return (
    <section id="about" className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading>About</SectionHeading>

      <div className="flex flex-col sm:flex-row gap-10">
        {/* Headshot */}
        <div className="shrink-0">
          <img
            src="/img/avatar-2027.png"
            alt="Dan Silk"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border border-[var(--color-border)]"
          />
        </div>

        <div className="space-y-4 text-[var(--color-muted)] leading-relaxed">
          <p>
            I've been building software for more than 25 years. I've watched plenty of
            technologies, frameworks, and "next big things" come and go. Through all of it, I've
            developed a strong preference for systems that are easy to understand, code that's
            straightforward to maintain, and tools that make people more productive instead of
            adding process for its own sake.
          </p>
          <p>
            By day, I'm a Staff Engineer at Warner Bros. Discovery. I help build the editorial
            and content management tools behind HBO Max, Discovery+, and more.
          </p>
          <p>
            Outside of work, I run{' '}
            <a
              href="https://silkster.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent)] hover:underline"
            >
              Silkster
            </a>, a founder-focused advisory and build studio. I help
            entrepreneurs, businesses, and community organizations get a real web presence
            fast. My main focus is custom design, hosting, and ongoing management,
            built on a CMS I developed in React and Vite. Behind the scenes it runs on my own
            automation toolkit and a client Hub app. Work that used to take agencies weeks, I turn
            around in days. I build for businesses, non-profits, creators, professional  
            services and trades. I also run{' '}
            <a
              href="https://ideas.silkster.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent)] hover:underline"
            >
              Silkster Ideas
            </a>, which helps founders discover and 
            validate startup ideas before they build.
          </p>
          <p>
            I'm based in the Washington, DC area. I spend a lot of my time on AI-assisted development, 
            automation, investing, and the occasional project that's more ambitious than it needs to be.
          </p>
        </div>
      </div>
    </section>
  );
}
