import type { ReactNode } from 'react';
import { m } from 'motion/react';
import {
  ExternalLink, Github, Landmark, GraduationCap, Home, Building2, Stethoscope, Bot, Lock, Star, CheckCircle2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Gojo3 from '../image/Gojo3.jpg';
import { useLanguage } from '../LanguageContext';
import type { ProjectContent } from '../i18n';
import SectionHeading from './SectionHeading';

interface ProjectMeta {
  icon: LucideIcon;
  /** Repositorio público o de la organización. */
  code?: string;
  /** El repositorio existe pero no es público (requiere acceso). */
  restricted?: boolean;
  /** Demo desplegada (solo si existe). */
  demo?: string;
  featured?: boolean;
}

/** Enlaces e iconos por proyecto. Solo enlaces verificados. */
const projectMeta: Record<ProjectContent['id'], ProjectMeta> = {
  midas: { icon: Building2, code: 'https://github.com/CAMPUS-ESSA-Nodux/G1-MIDAS', restricted: true, featured: true },
  nexus: { icon: Stethoscope, code: 'https://github.com/NexusOdonto', featured: true },
  sdr: { icon: Bot, featured: true },
  bank: { icon: Landmark, code: 'https://github.com/Sergio0973/SistemaBanco' },
  grade: { icon: GraduationCap, code: 'https://github.com/Samuek2006/MakingTheGrade' },
  lms: { icon: Home, code: 'https://github.com/Sergio0973/Proyecto-LMS' },
};

const cardBase =
  'bg-black/60 rounded-2xl border border-jjk-purple/40 shadow-lg shadow-jjk-purple/20 backdrop-blur-sm relative overflow-hidden group transition-[border-color,box-shadow] duration-300 hover:border-jjk-purple/70 hover:shadow-jjk-purple/30';

function TagList({ tags, label }: { tags: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="px-3 py-1 bg-black/50 text-xs font-mono text-jjk-blue border border-jjk-blue/30 rounded-full"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ meta }: { meta: ProjectMeta }) {
  const { content } = useLanguage();
  const p = content.projects;
  const linkClass = 'inline-flex items-center gap-2 text-sm font-bold transition-colors';

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {meta.demo && (
        <a href={meta.demo} target="_blank" rel="noopener noreferrer" className={`${linkClass} hover:text-jjk-purple`}>
          <ExternalLink className="w-4 h-4" aria-hidden="true" /> {p.viewDemo}
        </a>
      )}
      {meta.code ? (
        <a href={meta.code} target="_blank" rel="noopener noreferrer" className={`${linkClass} hover:text-jjk-blue`}>
          <Github className="w-4 h-4" aria-hidden="true" /> {p.viewCode}
          {meta.restricted && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400">
              <Lock className="w-3 h-3" aria-hidden="true" /> {p.restrictedRepo}
            </span>
          )}
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 text-sm text-gray-400">
          <Lock className="w-4 h-4" aria-hidden="true" />
          <span>
            <span className="font-bold text-gray-300">{p.privateRepo}</span> · {p.privateRepoNote}
          </span>
        </span>
      )}
    </div>
  );
}

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-widest text-jjk-purple mb-2">{title}</h4>
      {children}
    </div>
  );
}

function FeaturedCard({ project, index }: { project: ProjectContent; index: number }) {
  const { content } = useLanguage();
  const p = content.projects;
  const meta = projectMeta[project.id];
  const Icon = meta.icon;
  const hasAside = Boolean(project.features?.length || project.contribution);

  return (
    <m.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.08 }}
      className={`${cardBase} p-6 sm:p-8 md:p-10`}
      aria-labelledby={`project-${project.id}`}
    >
      <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-25 transition-opacity" aria-hidden="true">
        <Icon className="w-16 h-16" />
      </div>

      <header className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 mb-6">
        <div className="p-3 bg-jjk-purple/20 rounded-lg w-fit text-jjk-purple">
          <Icon className="w-7 h-7" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-full bg-jjk-purple/20 text-purple-200 border border-jjk-purple/40">
              <Star className="w-3 h-3" aria-hidden="true" /> {p.featuredLabel}
            </span>
            {project.status && (
              <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-full bg-jjk-blue/15 text-indigo-200 border border-jjk-blue/40">
                {p.labels.status}: {project.status}
              </span>
            )}
          </div>
          <h3
            id={`project-${project.id}`}
            className="text-2xl md:text-3xl font-bold group-hover:text-jjk-blue transition-colors"
          >
            {project.title}
          </h3>
          <p className="text-sm text-gray-400">{project.category}</p>
        </div>
      </header>

      <div className={`grid grid-cols-1 ${hasAside ? 'lg:grid-cols-5' : ''} gap-8 mb-8`}>
        <div className={`${hasAside ? 'lg:col-span-3' : ''} space-y-5`}>
          <p className="text-gray-200/90 leading-relaxed">{project.description}</p>
          {project.problem && (
            <DetailBlock title={p.labels.problem}>
              <p className="text-sm text-gray-300/80 leading-relaxed">{project.problem}</p>
            </DetailBlock>
          )}
          {project.value && (
            <DetailBlock title={p.labels.value}>
              <p className="text-sm text-gray-300/80 leading-relaxed">{project.value}</p>
            </DetailBlock>
          )}
        </div>

        {hasAside && (
          <div className="lg:col-span-2 space-y-5 lg:border-l lg:border-gray-800 lg:pl-8">
            {project.features && project.features.length > 0 && (
              <DetailBlock title={p.labels.features}>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm text-gray-300/80 leading-snug">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-jjk-blue" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </DetailBlock>
            )}
            {project.contribution && (
              <DetailBlock title={p.labels.contribution}>
                <p className="text-sm text-gray-300/80 leading-relaxed">{project.contribution}</p>
              </DetailBlock>
            )}
          </div>
        )}
      </div>

      <footer className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 pt-6 border-t border-gray-800">
        <TagList tags={project.tags} label={p.labels.stack} />
        <div className="shrink-0">
          <ProjectLinks meta={meta} />
        </div>
      </footer>
    </m.article>
  );
}

function ProjectCard({ project, index }: { project: ProjectContent; index: number }) {
  const { content } = useLanguage();
  const meta = projectMeta[project.id];
  const Icon = meta.icon;

  return (
    <m.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className={`${cardBase} p-8 flex flex-col h-full`}
      aria-labelledby={`project-${project.id}`}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity" aria-hidden="true">
        <Icon className="w-6 h-6" />
      </div>

      <div className="mb-6 p-3 bg-jjk-purple/20 rounded-lg w-fit text-jjk-purple">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>

      <h3 id={`project-${project.id}`} className="text-2xl font-bold mb-1 group-hover:text-jjk-blue transition-colors">
        {project.title}
      </h3>
      <p className="text-xs text-gray-400 uppercase tracking-wider mb-4">{project.category}</p>

      <p className="text-gray-300/80 mb-6 text-sm leading-relaxed flex-1">{project.description}</p>

      <div className="mb-8">
        <TagList tags={project.tags} label={content.projects.labels.stack} />
      </div>

      <ProjectLinks meta={meta} />
    </m.article>
  );
}

export default function Projects() {
  const { content } = useLanguage();
  const p = content.projects;
  const [featured, others] = [
    p.projects.filter((project) => projectMeta[project.id].featured),
    p.projects.filter((project) => !projectMeta[project.id].featured),
  ];

  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-title"
      className="section-lazy relative py-24 px-6 overflow-hidden"
    >
      <img
        src={Gojo3}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute inset-0 bg-black/75" />
      <div className="relative container mx-auto max-w-6xl">
        <SectionHeading id="proyectos-title" start={p.titleStart} accent={p.titleAccent} subtitle={p.subtitle} />

        <div className="space-y-8 mb-8">
          {featured.map((project, index) => (
            <FeaturedCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
