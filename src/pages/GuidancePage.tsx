import React from 'react';
import { Compass, ExternalLink, ListTree } from 'lucide-react';
import {
  guidanceIntro,
  guidanceSections,
  GuidanceBlock,
} from '../data/guidanceAndTimeline';
import { Phase4Flowchart } from '../components/guidance/Phase4Flowchart';
import { ContinuousLearningFlowchart } from '../components/guidance/ContinuousLearningFlowchart';

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-navy-900 dark:text-cream-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const BlockRenderer: React.FC<{ block: GuidanceBlock }> = ({ block }) => {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="text-sm leading-relaxed text-navy-700 dark:text-cream-200/90">
          {renderInlineBold(block.text)}
        </p>
      );

    case 'subheading':
      return (
        <h4 className="pt-1 font-serif text-base font-bold text-navy-900 dark:text-cream-100">
          {block.text}
        </h4>
      );

    case 'callout':
      return (
        <div className="rounded-2xl border border-cream-300/80 bg-cream-100/80 p-4 dark:border-navy-700 dark:bg-navy-850/70">
          <div className="text-xs font-bold uppercase tracking-wider text-coral-600 dark:text-coral-400 mb-1">
            {block.label}
          </div>
          <p className="text-sm leading-relaxed text-navy-800 dark:text-cream-100">
            {renderInlineBold(block.text)}
          </p>
        </div>
      );

    case 'list':
      if (block.ordered) {
        return (
          <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed text-navy-700 dark:text-cream-200/90">
            {block.items.map((item, idx) => (
              <li key={idx}>
                {item.lead && (
                  <strong className="font-bold text-navy-900 dark:text-cream-100">
                    {item.lead} —{' '}
                  </strong>
                )}
                {renderInlineBold(item.text)}
              </li>
            ))}
          </ol>
        );
      }
      return (
        <ul className="space-y-2 text-sm leading-relaxed text-navy-700 dark:text-cream-200/90">
          {block.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-500" />
              <span>
                {item.lead && (
                  <strong className="font-bold text-navy-900 dark:text-cream-100">
                    {item.lead} —{' '}
                  </strong>
                )}
                {renderInlineBold(item.text)}
              </span>
            </li>
          ))}
        </ul>
      );

    case 'table':
      return (
        <div className="overflow-x-auto rounded-2xl border border-cream-300/80 dark:border-navy-800">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-cream-100 dark:bg-navy-850 border-b border-cream-300/80 dark:border-navy-800">
                {block.headers.map((header, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-cream-200"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200 dark:divide-navy-800 bg-white/60 dark:bg-navy-900/50">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-cream-100/60 dark:hover:bg-navy-850/40 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 align-top leading-relaxed ${
                        cIdx === 0
                          ? 'font-semibold text-navy-900 dark:text-cream-100 whitespace-nowrap sm:whitespace-normal'
                          : 'text-navy-700 dark:text-cream-200/90'
                      }`}
                    >
                      {renderInlineBold(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'links':
      return (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {block.items.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-cream-100 px-3 py-1.5 text-xs font-semibold text-navy-800 hover:border-coral-400 hover:text-coral-600 dark:border-navy-700 dark:bg-navy-850 dark:text-cream-200 dark:hover:border-coral-500 transition"
            >
              <span>{link.label}</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          ))}
        </div>
      );

    case 'phase4Flowchart':
      return <Phase4Flowchart />;

    case 'continuousLearningFlowchart':
      return <ContinuousLearningFlowchart />;
  }
};

export const GuidancePage: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-coral-100 px-3 py-0.5 text-xs font-semibold text-coral-600 dark:bg-coral-950/60 dark:text-coral-300">
          <Compass className="h-3.5 w-3.5" />
          <span>Engineering Reference Guide</span>
        </div>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 dark:text-cream-100">
          Guidance
        </h1>
        <p className="mt-1 text-sm text-navy-600/80 dark:text-cream-300/60">
          {guidanceIntro}
        </p>
      </div>

      {/* Linked Section Headings Index */}
      <nav
        aria-label="Guidance sections"
        className="rounded-3xl border border-cream-300/80 bg-cream-50 p-5 shadow-soft dark:border-navy-800 dark:bg-navy-900"
      >
        <div className="flex items-center gap-2 mb-3">
          <ListTree className="h-4 w-4 text-coral-500" />
          <h2 className="font-serif text-base font-bold text-navy-900 dark:text-cream-100">
            In This Guide
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {guidanceSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex items-start gap-2.5 rounded-xl border border-cream-200 bg-cream-100/70 px-3 py-2 text-xs font-semibold text-navy-800 hover:border-coral-400 hover:text-coral-600 dark:border-navy-800 dark:bg-navy-850/70 dark:text-cream-200 dark:hover:border-coral-500 transition"
              >
                <span className="shrink-0 font-mono text-coral-500">{section.number}.</span>
                <span className="leading-snug">{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Guidance Sections */}
      <div className="space-y-6">
        {guidanceSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-3xl border border-cream-300/80 bg-cream-50 p-6 sm:p-8 shadow-soft dark:border-navy-800 dark:bg-navy-900 transition-colors space-y-4"
          >
            <div className="pb-3 border-b border-cream-200 dark:border-navy-800">
              <span className="text-[11px] font-bold uppercase tracking-wider text-coral-500">
                Section {section.number}
              </span>
              <h2 className="mt-0.5 font-serif text-xl sm:text-2xl font-bold text-navy-900 dark:text-cream-100">
                {section.number}. {section.title}
              </h2>
            </div>

            {section.blocks && (
              <div className="space-y-4">
                {section.blocks.map((block, idx) => (
                  <BlockRenderer key={idx} block={block} />
                ))}
              </div>
            )}

            {section.subsections && (
              <div className="space-y-6 pt-1">
                {section.subsections.map((sub) => (
                  <div
                    key={sub.id}
                    id={sub.id}
                    className="scroll-mt-24 space-y-3 border-l-2 border-coral-300/70 pl-4 sm:pl-5 dark:border-coral-800/60"
                  >
                    <h3 className="font-serif text-lg font-bold text-navy-900 dark:text-cream-100">
                      {sub.title}
                    </h3>
                    <div className="space-y-3">
                      {sub.blocks.map((block, idx) => (
                        <BlockRenderer key={idx} block={block} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};
