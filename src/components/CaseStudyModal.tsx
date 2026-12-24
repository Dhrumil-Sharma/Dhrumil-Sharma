import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { CaseStudyData } from '../data/portfolio';

interface CaseStudyModalProps {
  study: CaseStudyData | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!study) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-4 md:p-6 backdrop-blur-[2px]"
    >
      <div className="modal-panel-enter relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-outline bg-surface-elevated p-6 md:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-outline pb-4 mb-6">
          <div>
            <span className="font-mono text-mono-sm text-primary">{study.category}</span>
            <h3
              id="case-study-modal-title"
              className="mt-1 font-headline text-headline-md text-on-surface"
            >
              {study.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 font-body text-body-md text-on-surface-muted">
          <div>
            <h4 className="font-title text-title-md text-on-surface mb-1">Project Overview</h4>
            <p className="text-pretty">{study.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded border border-outline bg-surface p-4">
              <h4 className="font-label text-label-lg text-on-surface mb-1">Problem</h4>
              <p className="text-body-sm text-pretty">{study.problem}</p>
            </div>
            <div className="rounded border border-outline bg-surface p-4">
              <h4 className="font-label text-label-lg text-on-surface mb-1">Approach</h4>
              <p className="text-body-sm text-pretty">{study.approach}</p>
            </div>
          </div>

          <div>
            <h4 className="font-title text-title-md text-on-surface mb-2">
              Key Features &amp; Focus
            </h4>
            <ul className="list-disc pl-5 space-y-1">
              {study.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-title text-title-md text-on-surface mb-1">My Contribution</h4>
            <p className="text-pretty">{study.contribution}</p>
          </div>

          <div className="rounded border border-outline bg-primary-soft/50 p-4">
            <h4 className="font-label text-label-lg text-on-surface mb-1">Lessons Learned</h4>
            <p className="text-body-sm text-pretty">{study.lessons}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
