import { useEffect, useState } from 'react';
import { X, Plus, Trash2, RotateCcw, Download, Check } from 'lucide-react';
import {
  ACCENT_PRESETS,
  type AccentKey,
  type ProfileData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/defaultProfile';

type EditorTab = 'identity' | 'projects' | 'services' | 'contact';

interface EditorDrawerProps {
  isOpen: boolean;
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
  onReset: () => void;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

const TABS: Array<{ id: EditorTab; label: string }> = [
  { id: 'identity', label: 'الهوية' },
  { id: 'projects', label: 'الأعمال' },
  { id: 'services', label: 'الخدمات' },
  { id: 'contact', label: 'التواصل' },
];

export function EditorDrawer({
  isOpen,
  profile,
  onChange,
  onReset,
  onClose,
  onNotify,
}: EditorDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('identity');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    onChange({ ...profile, [key]: value });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, onDone: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      onNotify('يرجى اختيار صورة أصغر من 2.5 ميجابايت');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onDone(reader.result);
        onNotify('تم تحديث الصورة بنجاح');
      }
    };
    reader.readAsDataURL(file);
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    updateField(
      'projects',
      profile.projects.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  };

  const addProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'مشروع جديد',
      category: 'تطوير ويب',
      year: String(new Date().getFullYear()),
      client: 'اسم العميل',
      role: 'دورك في المشروع',
      summary: 'وصف مختصر يوضح فكرة المشروع وأهم ما يميزه.',
      details: 'اكتب هنا تفاصيل التحدي، طريقة التنفيذ، والأدوات المستخدمة في المشروع.',
      outcome: 'أضف النتيجة أو الأثر الذي حققه المشروع.',
      link: '',
    };
    updateField('projects', [newProj, ...profile.projects]);
    onNotify('تمت إضافة مشروع جديد في أعلى القائمة');
  };

  const deleteProject = (id: string) => {
    updateField(
      'projects',
      profile.projects.filter((p) => p.id !== id)
    );
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-${profile.name.trim().replace(/\s+/g, '-') || 'profile'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('تم تنزيل نسخة من بيانات موقعك');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-[#111110]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="تخصيص بيانات الموقع"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-[#FFFFFF] border-l border-[#E4E4E0] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E4E4E0] shrink-0">
          <div>
            <h2 className="font-display text-lg font-bold text-[#111110]">تخصيص موقعي</h2>
            <p className="text-xs text-[#5C5C58] mt-0.5">التعديلات تُحفظ تلقائياً في متصفحك</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق لوحة التخصيص"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#111110] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 py-3 border-b border-[#E4E4E0] bg-[#F7F7F5]/60 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-[#ECECE7] rounded-lg">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#FFFFFF] text-[#111110] shadow-xs'
                    : 'text-[#5C5C58] hover:text-[#111110]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 drawer-scroll">
          {activeTab === 'identity' && (
            <>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#111110] mb-1.5">الاسم الكامل</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#111110] mb-1.5">التخصص والمدينة</label>
                  <input
                    type="text"
                    value={profile.kicker}
                    onChange={(e) => updateField('kicker', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#111110] mb-1.5">العنوان الرئيسي</label>
                  <textarea
                    rows={2}
                    value={profile.headline}
                    onChange={(e) => updateField('headline', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#111110] mb-1.5">نبذة تعريفية مختصرة</label>
                  <textarea
                    rows={3}
                    value={profile.subheadline}
                    onChange={(e) => updateField('subheadline', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#111110] mb-1.5">صورتك الشخصية</label>
                  <div className="flex items-center gap-3">
                    <label className="px-4 py-2 min-h-[40px] inline-flex items-center text-xs font-medium bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg text-[#111110] hover:bg-[#F7F7F5] transition-colors cursor-pointer whitespace-nowrap shrink-0">
                      رفع صورة من جهازك
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handlePhotoUpload(e, (url) => updateField('portraitUrl', url))}
                      />
                    </label>
                    <span className="text-xs text-[#5C5C58] truncate">يفضل صورة عمودية واضحة</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E4E4E0] space-y-3">
                <p className="text-xs font-medium text-[#111110]">اللون المميز للموقع</p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(ACCENT_PRESETS) as AccentKey[]).map((key) => {
                    const preset = ACCENT_PRESETS[key];
                    const selected = profile.accent === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => updateField('accent', key)}
                        className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#111110] bg-[#F7F7F5] text-[#111110]'
                            : 'border-[#E4E4E0] bg-[#FFFFFF] text-[#5C5C58] hover:text-[#111110]'
                        }`}
                      >
                        <span className="flex items-center gap-2 whitespace-nowrap">
                          <span
                            className="w-3.5 h-3.5 rounded-full shrink-0"
                            style={{ backgroundColor: preset.hex }}
                          />
                          {preset.label}
                        </span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#111110]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-[#E4E4E0] space-y-3">
                <p className="text-xs font-medium text-[#111110]">الأرقام البارزة (أسفل الغلاف)</p>
                <div className="grid grid-cols-2 gap-3">
                  {profile.stats.map((st, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <input
                        type="text"
                        value={st.value}
                        onChange={(e) => {
                          const next = [...profile.stats];
                          next[idx] = { ...next[idx], value: e.target.value };
                          updateField('stats', next);
                        }}
                        placeholder="مثال: +5"
                        className="w-full px-3 py-2 text-sm font-mono-num bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                      />
                      <input
                        type="text"
                        value={st.label}
                        onChange={(e) => {
                          const next = [...profile.stats];
                          next[idx] = { ...next[idx], label: e.target.value };
                          updateField('stats', next);
                        }}
                        placeholder="الوصف"
                        className="w-full px-3 py-1.5 text-xs bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg text-[#5C5C58]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#E4E4E0] space-y-3">
                <div>
                  <label className="block text-xs font-medium text-[#111110] mb-1.5">جملة افتتاحية (قسم عني)</label>
                  <textarea
                    rows={2}
                    value={profile.aboutLead}
                    onChange={(e) => updateField('aboutLead', e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#111110] mb-1.5">تفاصيل السيرة الذاتية</label>
                  <textarea
                    rows={4}
                    value={profile.aboutBody}
                    onChange={(e) => updateField('aboutBody', e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] resize-none"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-5">
              <button
                type="button"
                onClick={addProject}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة مشروع جديد</span>
              </button>

              <div className="divide-y divide-[#E4E4E0]">
                {profile.projects.map((proj) => (
                  <div key={proj.id} className="py-5 first:pt-1 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#5C5C58] truncate">{proj.title}</span>
                      <button
                        type="button"
                        onClick={() => deleteProject(proj.id)}
                        aria-label={`حذف ${proj.title}`}
                        className="p-2 text-[#5C5C58] hover:text-[#BE123C] rounded-md transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => updateProject(proj.id, { title: e.target.value })}
                      placeholder="عنوان المشروع"
                      className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <select
                        value={proj.category}
                        onChange={(e) =>
                          updateProject(proj.id, { category: e.target.value as ProjectCategory })
                        }
                        className="px-3 py-2 text-xs bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                      >
                        <option value="تصميم واجهات">تصميم واجهات</option>
                        <option value="تطوير ويب">تطوير ويب</option>
                        <option value="هوية بصرية">هوية بصرية</option>
                      </select>
                      <input
                        type="text"
                        value={proj.year}
                        onChange={(e) => updateProject(proj.id, { year: e.target.value })}
                        placeholder="السنة"
                        className="px-3 py-2 text-xs font-mono-num bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                      />
                    </div>
                    <input
                      type="text"
                      value={proj.client}
                      onChange={(e) => updateProject(proj.id, { client: e.target.value })}
                      placeholder="اسم العميل"
                      className="w-full px-3 py-2 text-xs bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                    />
                    <textarea
                      rows={2}
                      value={proj.summary}
                      onChange={(e) => updateProject(proj.id, { summary: e.target.value })}
                      placeholder="وصف مختصر"
                      className="w-full px-3 py-2 text-xs bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] resize-none"
                    />
                    <div className="flex items-center gap-3">
                      <label className="px-3 py-1.5 text-xs font-medium bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg text-[#111110] hover:bg-[#F7F7F5] cursor-pointer whitespace-nowrap shrink-0">
                        تغيير الصورة
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) =>
                            handlePhotoUpload(e, (url) => updateProject(proj.id, { image: url }))
                          }
                        />
                      </label>
                      <input
                        type="url"
                        value={proj.link || ''}
                        onChange={(e) => updateProject(proj.id, { link: e.target.value })}
                        placeholder="رابط المشروع (اختياري)"
                        className="flex-1 min-w-0 px-3 py-1.5 text-xs bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="divide-y divide-[#E4E4E0]">
              {profile.services.map((srv, idx) => (
                <div key={srv.id} className="py-5 first:pt-1 space-y-2.5">
                  <span className="font-mono-num text-xs text-[#5C5C58]">{srv.index}</span>
                  <input
                    type="text"
                    value={srv.title}
                    onChange={(e) => {
                      const next = [...profile.services];
                      next[idx] = { ...next[idx], title: e.target.value };
                      updateField('services', next);
                    }}
                    className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                  />
                  <textarea
                    rows={2}
                    value={srv.description}
                    onChange={(e) => {
                      const next = [...profile.services];
                      next[idx] = { ...next[idx], description: e.target.value };
                      updateField('services', next);
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] resize-none"
                  />
                  <input
                    type="text"
                    value={srv.deliverables}
                    onChange={(e) => {
                      const next = [...profile.services];
                      next[idx] = { ...next[idx], deliverables: e.target.value };
                      updateField('services', next);
                    }}
                    placeholder="المخرجات"
                    className="w-full px-3 py-1.5 text-xs bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg text-[#5C5C58]"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#111110] mb-1.5">البريد الإلكتروني</label>
                <input
                  type="email"
                  dir="ltr"
                  value={profile.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] text-left"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#111110] mb-1.5">رقم الهاتف أو واتساب</label>
                <input
                  type="text"
                  dir="ltr"
                  value={profile.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-mono-num bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] text-left"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#111110] mb-1.5">الموقع الجغرافي</label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#111110] mb-1.5">حالة التفرغ</label>
                <input
                  type="text"
                  value={profile.availability}
                  onChange={(e) => updateField('availability', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                />
              </div>

              <div className="pt-4 border-t border-[#E4E4E0] space-y-3">
                <p className="text-xs font-medium text-[#111110]">روابط التواصل الاجتماعي</p>
                {profile.socials.map((soc, idx) => (
                  <div key={soc.id} className="grid grid-cols-5 gap-2">
                    <input
                      type="text"
                      value={soc.platform}
                      onChange={(e) => {
                        const next = [...profile.socials];
                        next[idx] = { ...next[idx], platform: e.target.value };
                        updateField('socials', next);
                      }}
                      className="col-span-2 px-3 py-2 text-xs bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110]"
                    />
                    <input
                      type="url"
                      dir="ltr"
                      value={soc.url}
                      onChange={(e) => {
                        const next = [...profile.socials];
                        next[idx] = { ...next[idx], url: e.target.value };
                        updateField('socials', next);
                      }}
                      className="col-span-3 px-3 py-2 text-xs bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#111110] text-left"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-[#E4E4E0] bg-[#F7F7F5]/60 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-[#111110] bg-[#FFFFFF] border border-[#E4E4E0] rounded-lg hover:bg-[#ECECE7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>تصدير</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onReset();
                onNotify('تمت استعادة البيانات الافتراضية');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-[#5C5C58] hover:text-[#111110] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة ضبط</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 min-h-[38px] text-xs font-medium text-white bg-[#111110] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            تم
          </button>
        </div>
      </div>
    </div>
  );
}
