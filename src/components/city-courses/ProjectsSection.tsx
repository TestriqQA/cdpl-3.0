import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Briefcase, Code2, Zap } from "lucide-react";
import { CARD, CourseSection, GRID_GAP, IconTile, SPACE, SectionHeader } from "@/components/course-page/parts/Section";
import { tileColour } from "@/components/course-page/parts/icons";

interface Project {
  name: string;
  description: string;
  difficulty: string;
  skills: string[];
}

interface ProjectsContent {
  title: string;
  description: string;
  subtitle?: string;
  projects: Project[];
}

interface ProjectsSectionProps {
  data: { projectsContent: ProjectsContent };
}

const DIFFICULTY: Record<string, string> = {
  Beginner: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Intermediate: "bg-amber-50 text-amber-700 ring-amber-200",
  Advanced: "bg-rose-50 text-rose-700 ring-rose-200",
};

const BENEFITS = [
  {
    Icon: Briefcase,
    title: "Portfolio Ready",
    description: "Build high-quality, deployable projects that will impress employers and make your portfolio stand out.",
  },
  {
    Icon: Award,
    title: "Real-World Skills",
    description: "Gain practical, in-demand experience using industry-standard tools, frameworks, and modern workflows.",
  },
  {
    Icon: Zap,
    title: "Accelerated Learning",
    description: "Master complex concepts faster through hands-on coding, immediate feedback, and guided problem-solving.",
  },
];

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ data }) => {
  const { projectsContent } = data;
  const id = "projects";

  return (
    <CourseSection id={id} tone="muted">
      <SectionHeader id={id} eyebrow="Hands-On Projects" heading={projectsContent.title} intro={projectsContent.description} />

      <ul className={`${SPACE.body} grid grid-cols-1 ${GRID_GAP} md:grid-cols-2 lg:grid-cols-3`}>
        {projectsContent.projects.map((project, index) => (
          <li key={index} className={`${CARD} flex flex-col p-6 transition-colors hover:border-orange-200`}>
            <div className="flex items-start justify-between gap-3">
              <IconTile className={tileColour(index)}>
                <Code2 className="h-5 w-5" />
              </IconTile>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ring-1 ${DIFFICULTY[project.difficulty] ?? DIFFICULTY.Intermediate}`}
              >
                {project.difficulty}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">{project.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.description}</p>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Key Skills</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.skills.map((skill, i) => (
                  <li key={i} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/contact-us"
              className="group mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-slate-700 hover:text-brand"
            >
              View Project Details
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>

      {/* Why build with us */}
      <div className={SPACE.block}>
        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-900">Why Build With Us?</h3>
          <p className="mt-2 text-base text-slate-600">The benefits of completing these hands-on projects.</p>
        </div>
        <ul className={`mt-8 grid grid-cols-1 ${GRID_GAP} md:grid-cols-3`}>
          {BENEFITS.map(({ Icon, title, description }, i) => (
            <li key={title} className={`${CARD} flex items-start gap-4 p-6`}>
              <IconTile className={tileColour(i + 3)}>
                <Icon className="h-5 w-5" />
              </IconTile>
              <div>
                <h4 className="text-base font-bold text-slate-900">{title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </CourseSection>
  );
};

export default ProjectsSection;
