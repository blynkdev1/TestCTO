"use client";

import { useState } from "react";

type ProjectCategory = "Web" | "App" | "Social" | "All";

interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  industry: string;
  description: string;
  metrics: {
    label: string;
    value: string;
  }[];
  image: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "EcoCommerce Platform",
    category: "Web",
    industry: "E-commerce",
    description: "A sustainable marketplace connecting eco-conscious consumers with verified green brands.",
    metrics: [
      { label: "Conversion Rate", value: "+156%" },
      { label: "User Retention", value: "+89%" },
      { label: "Page Load Time", value: "-40%" },
    ],
    image: "🌱",
    tags: ["Next.js", "Stripe", "GraphQL"],
  },
  {
    id: 2,
    title: "FitTrack Mobile",
    category: "App",
    industry: "Health & Fitness",
    description: "AI-powered fitness companion that adapts workout plans based on user progress and biometrics.",
    metrics: [
      { label: "Daily Active Users", value: "+230%" },
      { label: "Session Duration", value: "+145%" },
      { label: "Premium Conversion", value: "+67%" },
    ],
    image: "💪",
    tags: ["React Native", "TensorFlow", "Firebase"],
  },
  {
    id: 3,
    title: "Connecto Social Hub",
    category: "Social",
    industry: "Social Networking",
    description: "Community-first platform empowering local businesses to engage authentically with their audience.",
    metrics: [
      { label: "User Engagement", value: "+312%" },
      { label: "Content Shares", value: "+198%" },
      { label: "Time on Platform", value: "+78%" },
    ],
    image: "🤝",
    tags: ["Vue.js", "WebSocket", "Redis"],
  },
  {
    id: 4,
    title: "FinanceFlow Dashboard",
    category: "Web",
    industry: "FinTech",
    description: "Intuitive financial management system for SMBs with real-time analytics and automated insights.",
    metrics: [
      { label: "Processing Speed", value: "+420%" },
      { label: "User Satisfaction", value: "4.8/5" },
      { label: "Cost Reduction", value: "-35%" },
    ],
    image: "📊",
    tags: ["React", "D3.js", "PostgreSQL"],
  },
];

const categories: ProjectCategory[] = ["All", "Web", "App", "Social"];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = 
    activeCategory === "All" 
      ? projects 
      : projects.filter(p => p.category === activeCategory);

  return (
    <section className="w-full bg-white dark:bg-black py-24 px-6 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 fade-in">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-4 tracking-tight">
            Case Studies
          </h2>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl">
            Transforming visions into measurable results through strategic design and innovative technology.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap gap-3 fade-in" style={{ animationDelay: "0.1s" }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-black dark:bg-white text-white dark:text-black scale-105"
                  : "bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-zinc-50 dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 slide-up"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {project.image}
                  </div>
                  <span className="px-3 py-1 text-xs font-medium bg-white dark:bg-black text-zinc-700 dark:text-zinc-300 rounded-full border border-zinc-200 dark:border-zinc-800">
                    {project.industry}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-black dark:text-white mb-3 tracking-tight">
                  {project.title}
                </h3>
                
                <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-black dark:text-white mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-500 leading-tight">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs font-mono text-zinc-600 dark:text-zinc-400 bg-white dark:bg-black rounded-md border border-zinc-200 dark:border-zinc-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
