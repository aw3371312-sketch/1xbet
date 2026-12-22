import { useEffect } from 'react';
import { X, ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../data/defaultProfile';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#111110]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] rounded-2xl border border-[#E4E4E0] shadow-2xl drawer-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E4E4E0]">
          <div className="flex items-center gap-2 text-xs text-[#5C5C58] truncate">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{project.year}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline truncate">{project.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق عرض المشروع"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#111110] hover:bg-[#F7F7F5] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image */}
        <SafeImage
          src={project.image}
          alt={project.title}
          fallbackTitle={project.title}
          className="w-full aspect-[16/9] border-b border-[#E4E4E0]"
          imgClassName="w-full h-full object-cover"
        />

        {/* Body */}
        <div className="p-6 md:p-10 space-y-8">
          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="font-display text-2xl md:text-3xl font-bold text-[#111110] tracking-tight text-balance"
            >
              {project.title}
            </h2>
            <p className="text-base md:text-lg text-[#5C5C58] leading-relaxed max-w-2xl">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#E4E4E0]">
            <div>
              <p className="text-xs text-[#5C5C58] mb-1">العميل</p>
              <p className="text-sm font-medium text-[#111110]">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-[#5C5C58] mb-1">الدور</p>
              <p className="text-sm font-medium text-[#111110]">{project.role}</p>
            </div>
            <div>
              <p className="text-xs text-[#5C5C58] mb-1">السنة</p>
              <p className="text-sm font-medium text-[#111110] font-mono-num">{project.year}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="md:col-span-3 space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#111110]">نظرة عامة على العمل</h3>
              <p className="text-[15px] text-[#5C5C58] leading-7">{project.details}</p>
            </div>
            <div className="md:col-span-2 space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#111110]">النتيجة والأثر</h3>
              <p className="text-[15px] text-[#111110] leading-7 font-medium">{project.outcome}</p>
            </div>
          </div>

          {project.link && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                <span>زيارة رابط المشروع</span>
                <ArrowUpLeft className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 min-h-[44px] text-sm font-medium text-[#5C5C58] hover:text-[#111110] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                العودة إلى المعرض
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
