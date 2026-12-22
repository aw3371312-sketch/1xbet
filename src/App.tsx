import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from 'react';
import { ArrowDownLeft, ArrowUpLeft, Check, Copy } from 'lucide-react';
import {
  ACCENT_PRESETS,
  CATEGORIES,
  DEFAULT_PROFILE,
  type ProfileData,
  type ProjectCategory,
  type ProjectItem,
} from './data/defaultProfile';
import { Header } from './components/Header';
import { SafeImage } from './components/SafeImage';
import { ProjectModal } from './components/ProjectModal';
import { EditorDrawer } from './components/EditorDrawer';

const STORAGE_KEY = 'personal_site_profile_v1';

function loadInitialProfile(): ProfileData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      stats: Array.isArray(parsed.stats) && parsed.stats.length ? parsed.stats : DEFAULT_PROFILE.stats,
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length
          ? parsed.projects
          : DEFAULT_PROFILE.projects,
      services:
        Array.isArray(parsed.services) && parsed.services.length
          ? parsed.services
          : DEFAULT_PROFILE.services,
      experience:
        Array.isArray(parsed.experience) && parsed.experience.length
          ? parsed.experience
          : DEFAULT_PROFILE.experience,
      socials:
        Array.isArray(parsed.socials) && parsed.socials.length
          ? parsed.socials
          : DEFAULT_PROFILE.socials,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => loadInitialProfile());
  const [activeCategory, setActiveCategory] = useState<'الكل' | ProjectCategory>('الكل');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Sync profile changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota issues quietly
    }
  }, [profile]);

  // Keep document title updated with user's customized name
  useEffect(() => {
    document.title = `${profile.name} — موقع شخصي ومعرض أعمال`;
  }, [profile.name]);

  // Auto-hide toast notifications
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const accent = ACCENT_PRESETS[profile.accent] || ACCENT_PRESETS.cobalt;
  const themeStyle = useMemo(
    () =>
      ({
        '--accent': accent.hex,
        '--accent-hover': accent.hover,
        '--accent-soft': accent.soft,
      }) as CSSProperties,
    [accent]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'الكل') return profile.projects;
    return profile.projects.filter((p) => p.category === activeCategory);
  }, [profile.projects, activeCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setToastMessage('تم نسخ البريد الإلكتروني');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setToastMessage(profile.email);
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) {
      setFormError('يرجى تعبئة الاسم والبريد الإلكتروني والرسالة قبل الإرسال.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setFormError('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }
    setFormError(null);
    setFormSubmitted(true);
    setToastMessage('تم تجهيز رسالتك وحفظها بنجاح');
    setSenderName('');
    setSenderEmail('');
    setSenderMessage('');
  };

  const marqueeItems = [
    'أعمال مختارة',
    'تصميم واجهات',
    'تطوير ويب',
    'هوية بصرية',
    'تجربة مستخدم',
    'أنظمة تصميم',
  ];

  return (
    <div id="top" style={themeStyle} className="min-h-screen bg-[#F7F7F5] text-[#111110]">
      <Header name={profile.name} onOpenEditor={() => setIsEditorOpen(true)} />

      <main>
        {/* Split-Screen Hero */}
        <section className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10 pb-14 md:pt-16 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Leading Column (Right in RTL): Typographic Hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-10 py-2">
              <div className="space-y-6">
                <p className="text-sm font-medium text-[#5C5C58]">{profile.kicker}</p>
                <h1
                  className="font-display font-bold tracking-tight text-[#111110] leading-[1.2] text-balance"
                  style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.5rem)' }}
                >
                  {profile.headline}
                </h1>
                <p className="text-base md:text-lg text-[#5C5C58] leading-relaxed max-w-[60ch]">
                  {profile.subheadline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] text-sm font-medium text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)]"
                >
                  <span>تواصل معي</span>
                  <ArrowDownLeft className="w-4 h-4" />
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 py-2 min-h-[44px] text-sm font-medium text-[#111110] hover:text-[var(--accent)] underline underline-offset-8 decoration-[#E4E4E0] hover:decoration-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>استعراض الأعمال</span>
                </a>
              </div>
            </div>

            {/* Trailing Column (Left in RTL): Architectural Portrait */}
            <div className="lg:col-span-5">
              <SafeImage
                src={profile.portraitUrl}
                alt={`صورة ${profile.name}`}
                fallbackTitle={profile.name}
                className="w-full h-[380px] sm:h-[440px] lg:h-full lg:min-h-[440px] rounded-2xl border border-[#E4E4E0]"
                imgClassName="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Full-width 4-column Stats Strip below the split */}
          <div className="mt-12 md:mt-16 pt-8 border-t border-[#E4E4E0] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {profile.stats.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <p className="font-mono-num text-3xl md:text-4xl font-medium tracking-tight text-[#111110]">
                  {item.value}
                </p>
                <p className="text-sm text-[#5C5C58]">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Ribbon Divider */}
        <div
          aria-hidden="true"
          className="border-y border-[#E4E4E0] bg-[#FFFFFF] py-3.5 overflow-hidden select-none"
        >
          <div className="animate-marquee-rtl">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (label, i) => (
                <div
                  key={i}
                  className="flex items-center gap-6 px-3 text-sm font-medium text-[#5C5C58] whitespace-nowrap"
                >
                  <span>{label}</span>
                  <span className="text-[#C8C8C2]">·</span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Selected Works Bento Grid */}
        <section id="work" className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2.5">
              <p className="text-sm font-medium text-[#5C5C58]">معرض الأعمال</p>
              <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-[#111110] text-balance">
                مشاريع مختارة
              </h2>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="تصفية المشاريع حسب التخصص"
              className="flex items-center gap-1 p-1 bg-[#ECECE7] rounded-lg overflow-x-auto max-w-full"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 min-h-[38px] text-xs md:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#111110] shadow-xs'
                        : 'text-[#5C5C58] hover:text-[#111110]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="py-20 text-center bg-[#FFFFFF] rounded-2xl border border-[#E4E4E0]">
              <p className="text-base text-[#5C5C58] mb-4">
                لا توجد مشاريع في هذا التصنيف حالياً.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('الكل')}
                className="px-4 py-2 text-sm font-medium text-[var(--accent)] hover:underline cursor-pointer"
              >
                عرض جميع المشاريع
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project, index) => {
                const isHeroTile = activeCategory === 'الكل' && index === 0;
                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#E4E4E0] overflow-hidden transition-colors hover:border-[#C8C8C2] ${
                      isHeroTile ? 'md:col-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-right flex flex-col h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
                    >
                      <SafeImage
                        src={project.image}
                        alt={project.title}
                        fallbackTitle={project.title}
                        className={`w-full border-b border-[#E4E4E0] ${
                          isHeroTile ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[4/3]'
                        }`}
                        imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="p-6 md:p-7 flex flex-col justify-between flex-1 gap-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 text-xs text-[#5C5C58]">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-num">{project.year}</span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{project.client}</span>
                          </div>
                          <h3 className="font-display text-lg md:text-2xl font-bold text-[#111110] group-hover:text-[var(--accent)] transition-colors text-balance">
                            {project.title}
                          </h3>
                          <p className="text-sm md:text-[15px] text-[#5C5C58] leading-relaxed max-w-2xl">
                            {project.summary}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 text-sm font-medium text-[#111110]">
                          <span className="group-hover:text-[var(--accent)] transition-colors">
                            قراءة تفاصيل المشروع
                          </span>
                          <ArrowUpLeft className="w-4 h-4 text-[#5C5C58] group-hover:text-[var(--accent)] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Services & Capabilities */}
        <section id="services" className="border-t border-[#E4E4E0] bg-[#FFFFFF]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-sm font-medium text-[#5C5C58]">الخدمات والقدرات</p>
                <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-[#111110] text-balance">
                  كيف يمكنني مساعدتك؟
                </h2>
                <p className="text-[15px] text-[#5C5C58] leading-relaxed pt-1">
                  أعمل مع الأفراد والشركات على مشاريع متكاملة من التخطيط وحتى الإطلاق الفعلي.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#E4E4E0] border-t lg:border-t-0 border-[#E4E4E0]">
                {profile.services.map((service) => (
                  <div
                    key={service.id}
                    className="py-7 first:pt-6 lg:first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-4"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono-num text-sm text-[#5C5C58] shrink-0">
                        {service.index}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#111110]">
                        {service.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-7 space-y-2.5">
                      <p className="text-[15px] text-[#5C5C58] leading-relaxed">
                        {service.description}
                      </p>
                      <p className="text-xs text-[#5C5C58]">{service.deliverables}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About & Experience */}
        <section id="about" className="border-t border-[#E4E4E0]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-sm font-medium text-[#5C5C58]">عني</p>
                <h2 className="font-display text-2xl md:text-3xl font-bold leading-snug tracking-tight text-[#111110] text-balance">
                  {profile.aboutLead}
                </h2>
                <p className="text-[15px] md:text-base text-[#5C5C58] leading-8 max-w-[60ch]">
                  {profile.aboutBody}
                </p>
                <p className="text-sm text-[#5C5C58] pt-2">{profile.location}</p>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <p className="text-sm font-medium text-[#5C5C58]">الخبرات المهنية</p>
                <div className="divide-y divide-[#E4E4E0] border-y border-[#E4E4E0]">
                  {profile.experience.map((exp) => (
                    <div key={exp.id} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                      <p className="sm:col-span-4 font-mono-num text-xs md:text-sm text-[#5C5C58] pt-0.5">
                        {exp.period}
                      </p>
                      <div className="sm:col-span-8 space-y-1">
                        <h3 className="font-display text-base font-bold text-[#111110]">
                          {exp.role}
                        </h3>
                        <p className="text-xs font-medium text-[#5C5C58]">{exp.company}</p>
                        <p className="text-sm text-[#5C5C58] leading-relaxed pt-1">{exp.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="border-t border-[#E4E4E0] bg-[#FFFFFF]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-[#5C5C58]">تواصل معي</p>
                  <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-[#111110] text-balance">
                    لديك مشروع أو فكرة تريد تنفيذها؟
                  </h2>
                  <p className="text-[15px] text-[#5C5C58] leading-relaxed">
                    {profile.availability}. أرسل تفاصيل مختصرة وسأرد عليك خلال يوم عمل.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-[#E4E4E0]">
                  <div className="flex items-center justify-between gap-4 pt-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#5C5C58] mb-1">البريد الإلكتروني</p>
                      <a
                        href={`mailto:${profile.email}`}
                        dir="ltr"
                        className="text-base font-medium text-[#111110] hover:text-[var(--accent)] transition-colors truncate block text-right"
                      >
                        {profile.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#111110] bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg hover:bg-[#ECECE7] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <p className="text-xs text-[#5C5C58] mb-1">الهاتف / واتساب</p>
                    <p dir="ltr" className="text-base font-mono-num text-[#111110] text-right">
                      {profile.phone}
                    </p>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#5C5C58]">
                    {profile.socials.map((soc) => (
                      <a
                        key={soc.id}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#111110] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                      >
                        {soc.platform}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="bg-[#F7F7F5] border border-[#E4E4E0] rounded-2xl p-6 md:p-8 space-y-5"
                  noValidate
                >
                  {formSubmitted ? (
                    <div className="py-10 text-center space-y-4">
                      <div className="w-11 h-11 mx-auto rounded-full bg-[var(--accent)] text-white flex items-center justify-center">
                        <Check className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#111110]">
                        شكراً لتواصلك
                      </h3>
                      <p className="text-sm text-[#5C5C58] max-w-md mx-auto leading-relaxed">
                        تم تسجيل رسالتك بنجاح في هذه النسخة التجريبية. يمكنك أيضاً مراسلتي مباشرة عبر
                        البريد الإلكتروني {profile.email}.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormSubmitted(false)}
                        className="px-5 py-2.5 min-h-[42px] text-sm font-medium text-[#111110] bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg hover:bg-[#ECECE7] transition-colors cursor-pointer"
                      >
                        إرسال رسالة أخرى
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-[#111110] mb-1.5"
                          >
                            الاسم
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder="اسمك الكامل"
                            className="w-full px-4 py-2.5 min-h-[44px] text-sm bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg text-[#111110] placeholder:text-[#8E8E88] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-[#111110] mb-1.5"
                          >
                            البريد الإلكتروني
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            dir="ltr"
                            value={senderEmail}
                            onChange={(e) => setSenderEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="w-full px-4 py-2.5 min-h-[44px] text-sm bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg text-[#111110] placeholder:text-[#8E8E88] text-left focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-medium text-[#111110] mb-1.5"
                        >
                          تفاصيل الرسالة أو المشروع
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={senderMessage}
                          onChange={(e) => setSenderMessage(e.target.value)}
                          placeholder="أخبرني باختصار عن مشروعك والمدة المتوقعة..."
                          className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg text-[#111110] placeholder:text-[#8E8E88] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                        />
                      </div>

                      {formError && (
                        <p className="text-xs font-medium text-[#BE123C]" role="alert">
                          {formError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <button
                          type="submit"
                          className="px-6 py-3 min-h-[46px] text-sm font-medium text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)]"
                        >
                          إرسال الرسالة
                        </button>
                        <span className="text-xs text-[#5C5C58]">متوسط الرد خلال 24 ساعة</span>
                      </div>
                    </>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E4E4E0] bg-[#F7F7F5]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#5C5C58]">
          <p>
            © <span className="font-mono-num">{new Date().getFullYear()}</span> {profile.name} —
            جميع الحقوق محفوظة
          </p>
          <div className="flex items-center gap-6">
            <a href="#work" className="hover:text-[#111110] transition-colors whitespace-nowrap">
              أعمالي
            </a>
            <a href="#services" className="hover:text-[#111110] transition-colors whitespace-nowrap">
              خدماتي
            </a>
            <a href="#about" className="hover:text-[#111110] transition-colors whitespace-nowrap">
              عني
            </a>
            <button
              type="button"
              onClick={() => setIsEditorOpen(true)}
              className="hover:text-[#111110] transition-colors cursor-pointer whitespace-nowrap"
            >
              تخصيص موقعي
            </button>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Project Details */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Live Personalization Drawer */}
      <EditorDrawer
        isOpen={isEditorOpen}
        profile={profile}
        onChange={setProfile}
        onReset={handleResetProfile}
        onClose={() => setIsEditorOpen(false)}
        onNotify={(msg) => setToastMessage(msg)}
      />

      {/* Quiet Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#111110] text-white text-sm font-medium shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
