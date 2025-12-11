"use client";

interface TeamMember {
  name: string;
  role: string;
  avatar: string;
}

interface Value {
  icon: string;
  title: string;
  description: string;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const teamMembers: TeamMember[] = [
  { name: "Alex Chen", role: "Founder & CEO", avatar: "👤" },
  { name: "Sam Rivera", role: "Creative Director", avatar: "👤" },
  { name: "Jordan Lee", role: "Tech Lead", avatar: "👤" },
  { name: "Casey Morgan", role: "Strategy", avatar: "👤" },
];

const values: Value[] = [
  {
    icon: "🎯",
    title: "Purpose-Driven",
    description: "Every project starts with understanding your goals and ends with measurable impact.",
  },
  {
    icon: "🚀",
    title: "Innovation First",
    description: "We embrace cutting-edge technology and creative solutions to stay ahead of the curve.",
  },
  {
    icon: "🤝",
    title: "Collaborative",
    description: "Your vision, our expertise—together we build something extraordinary.",
  },
  {
    icon: "⚡",
    title: "Agile & Adaptive",
    description: "Fast iterations, continuous improvement, and flexibility to evolve with your needs.",
  },
];

const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description: "Deep dive into your business, audience, and objectives to define success.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "Craft a roadmap that aligns technology, design, and business goals.",
  },
  {
    number: "03",
    title: "Design & Build",
    description: "Iterative development with regular check-ins and transparent progress.",
  },
  {
    number: "04",
    title: "Launch & Grow",
    description: "Deploy with confidence and optimize based on real-world performance.",
  },
];

export default function AboutSection() {
  return (
    <section className="w-full bg-zinc-50 dark:bg-zinc-950 py-24 px-6 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 fade-in">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 tracking-tight">
            About HeyBlynk
          </h2>
          <div className="max-w-4xl">
            <p className="text-xl sm:text-2xl text-black dark:text-white leading-relaxed mb-6 font-medium">
              We&apos;re a design-driven digital studio that turns ambitious ideas into remarkable digital experiences.
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Founded on the belief that great products come from the intersection of thoughtful design, 
              solid engineering, and genuine collaboration. We partner with forward-thinking brands to 
              create digital solutions that don&apos;t just look good—they perform, scale, and drive real results.
            </p>
          </div>
        </div>

        <div className="mb-20 fade-in" style={{ animationDelay: "0.1s" }}>
          <h3 className="text-2xl sm:text-3xl font-bold text-black dark:text-white mb-8 tracking-tight">
            Our Team
          </h3>
          <div className="flex flex-wrap gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group flex items-center gap-4 px-6 py-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 slide-up"
                style={{ animationDelay: `${0.15 + index * 0.05}s` }}
              >
                <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                  {member.avatar}
                </div>
                <div>
                  <div className="font-semibold text-black dark:text-white">
                    {member.name}
                  </div>
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">
                    {member.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20 fade-in" style={{ animationDelay: "0.2s" }}>
          <h3 className="text-2xl sm:text-3xl font-bold text-black dark:text-white mb-8 tracking-tight">
            Our Values
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 slide-up"
                style={{ animationDelay: `${0.25 + index * 0.05}s` }}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="text-lg font-bold text-black dark:text-white mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="fade-in" style={{ animationDelay: "0.3s" }}>
          <h3 className="text-2xl sm:text-3xl font-bold text-black dark:text-white mb-8 tracking-tight">
            Our Process
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="relative p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 slide-up"
                style={{ animationDelay: `${0.35 + index * 0.05}s` }}
              >
                <div className="text-5xl font-bold text-zinc-200 dark:text-zinc-800 mb-3">
                  {step.number}
                </div>
                <h4 className="text-xl font-bold text-black dark:text-white mb-2">
                  {step.title}
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
