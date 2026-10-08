'use client';

import React, { useState } from 'react';
import {
  X,
  Sparkles,
  BookOpen,
  School,
  Clock,
  Layers,
  Lightbulb,
  Check,
  ChevronDown,
  ArrowRight,
  FilePlus,
  HelpCircle,
} from 'lucide-react';
import {
  ALL_GRADES,
  PRIMARY_GRADES,
  LOWER_SECONDARY_GRADES,
  UPPER_SECONDARY_GRADES,
  getSubjectsForGrade,
  getLessonsForGradeAndSubject,
} from '@/lib/curriculum';
import { LessonPlanData, LessonGeneralInfo, TeacherInfo } from '@/types/lesson-plan';

interface NewTopicModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlan: LessonPlanData;
  onSubmitNewTopic: (
    newGeneralInfo: LessonGeneralInfo,
    newTeacherInfo?: Partial<TeacherInfo>,
    customPrompt?: string,
    generateNow?: boolean
  ) => void;
  isGenerating?: boolean;
}

const COMMON_DURATIONS = [
  '៤៥ នាទី (១ ម៉ោងសិក្សា)',
  '៤០ នាទី (បឋមសិក្សា)',
  '៥០ នាទី',
  '៩០ នាទី (២ ម៉ោងសិក្សាជាប់គ្នា)',
  '១០០ នាទី',
];

const COMMON_METHODS = [
  'វិធីសាស្ត្របង្រៀនតាមបែបសហការ (Collaborative Learning)',
  'វិធីសាស្ត្របង្រៀនតាមបែបសិស្សមជ្ឈមណ្ឌល (Student-Centered Learning)',
  'វិធីសាស្ត្របង្រៀនតាមបែបពិសោធន៍ និងរិះរក (Inquiry-Based Learning)',
  'វិធីសាស្ត្របង្រៀនផ្អែកលើការដោះស្រាយបញ្ហា (Problem-Based Learning)',
  'វិធីសាស្ត្របង្រៀនផ្អែកលើគម្រោង (Project-Based Learning / STEM)',
  'វិធីសាស្ត្របង្រៀនតាមបែបស្ថាបនានិយម (Constructivism)',
  'វិធីសាស្ត្របង្រៀនគណិតវិទ្យាតាមបែប CPA (Concrete-Pictorial-Abstract)',
  'វិធីសាស្ត្របង្រៀនអំណានដំបូងតាមបែបសូរសំឡេង (Early Phonics)',
];

const COMMON_STRATEGIES = [
  'យុទ្ធវិធីបង្រៀនតាមបែបពិព័រណ៍វិចិត្រសាល (Gallery Walk)',
  'យុទ្ធវិធីគិត-ផ្គូផ្គង-ចែករំលែក (Think-Pair-Share)',
  'យុទ្ធវិធីបំណែករូបផ្គុំ (Jigsaw Strategy)',
  'យុទ្ធវិធី "ខ្ញុំធ្វើ - យើងធ្វើ - អ្នកធ្វើ" (I Do, We Do, You Do)',
  'យុទ្ធវិធីតារាង KWL (ដឹង-ចង់ដឹង-បានរៀន)',
  'យុទ្ធវិធីកន្ត្រកគំនិតបំផុស (Brainstorming / Concept Mapping)',
  'យុទ្ធវិធីបង្វិលស្ថានីយសិក្សា (Station Rotation)',
  'យុទ្ធវិធីសំណួររហ័ស និងប័ណ្ណឆ្លើយ (Exit Ticket)',
];

export function NewTopicModal({
  isOpen,
  onClose,
  currentPlan,
  onSubmitNewTopic,
  isGenerating = false,
}: NewTopicModalProps) {
  const [grade, setGrade] = useState<string>(currentPlan.generalInfo.grade || 'ថ្នាក់ទី១០');
  const [subject, setSubject] = useState<string>(currentPlan.generalInfo.subject || 'រូបវិទ្យា');
  const [chapter, setChapter] = useState<string>('');
  const [lessonTitle, setLessonTitle] = useState<string>('');
  const [subTopic, setSubTopic] = useState<string>('');
  const [duration, setDuration] = useState<string>(currentPlan.generalInfo.duration || '៤៥ នាទី (១ ម៉ោងសិក្សា)');
  const [methodology, setMethodology] = useState<string>(
    currentPlan.generalInfo.methodology || COMMON_METHODS[0]
  );
  const [strategy, setStrategy] = useState<string>(
    currentPlan.generalInfo.strategy || COMMON_STRATEGIES[0]
  );
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  if (!isOpen) return null;

  const availableSubjects = getSubjectsForGrade(grade);
  const availableLessons = getLessonsForGradeAndSubject(grade, subject);

  const handleGradeChange = (newGrade: string) => {
    setGrade(newGrade);
    const newSubjects = getSubjectsForGrade(newGrade);
    if (!newSubjects.includes(subject)) {
      setSubject(newSubjects[0] || 'គណិតវិទ្យា');
    }
  };

  const handleQuickLessonPick = (l: (typeof availableLessons)[0]) => {
    setChapter(l.chapter);
    setLessonTitle(l.lessonTitle);
    setSubTopic(l.subTopic);
  };

  const validateAndSubmit = (generateNow: boolean) => {
    const trimmedTopic = subTopic.trim();
    if (!trimmedTopic && !lessonTitle.trim()) {
      setErrorMessage('សូមបញ្ចូលប្រធានបទ ឬចំណងជើងមេរៀនដែលលោកគ្រូអ្នកគ្រូចង់បង្រៀន!');
      return;
    }

    setErrorMessage('');
    const newInfo: LessonGeneralInfo = {
      grade,
      subject: subject.trim() || 'គណិតវិទ្យា',
      chapter: chapter.trim() || 'ជំពូកទី១',
      lessonTitle: lessonTitle.trim() || trimmedTopic || 'មេរៀនថ្មី',
      subTopic: trimmedTopic || lessonTitle.trim() || 'ខ្លឹមសារមេរៀនថ្មី',
      duration,
      methodology,
      strategy,
    };

    onSubmitNewTopic(newInfo, undefined, customPrompt, generateNow);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-700 via-sky-800 to-indigo-900 text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-xs border border-white/20 flex items-center justify-center text-amber-300">
              <FilePlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white flex items-center gap-2">
                <span>បង្កើតប្រធានបទថ្មី / កិច្ចតែងការថ្មី</span>
                <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full font-bold">
                  ស្តង់ដារ ៥ ជំហាន
                </span>
              </h3>
              <p className="text-xs text-sky-100/90 mt-0.5">
                បំពេញប្រធានបទមេរៀនដែលចង់បង្រៀន រួចចុចបង្កើតដោយ AI ភ្លាមៗ
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
            title="បិទ"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs text-slate-700 dark:text-slate-200">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <span>⚠️</span>
              <span>{errorMessage}</span>
            </div>
          )}

          {/* 1. Grade Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              ១. កម្រិតថ្នាក់ទី <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
              {ALL_GRADES.map((g) => {
                const isSelected = grade === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => handleGradeChange(g)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition cursor-pointer text-center border ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-700 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Subject Selection */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                ២. មុខវិជ្ជា / ឯកទេស <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-slate-400">
                (ជ្រើសរើសខាងក្រោម ឬវាយបញ្ចូលដោយសេរី)
              </span>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="ឧ. គណិតវិទ្យា, រូបវិទ្យា, ភាសាខ្មែរ, ជីវវិទ្យា..."
                className="w-full text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px]">
                {availableSubjects.map((sub) => {
                  const isSel = subject === sub;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSubject(sub)}
                      className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer shrink-0 border ${
                        isSel
                          ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border-sky-300 dark:border-sky-700'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-200'
                      }`}
                    >
                      {sub}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Curriculum Lesson Suggestion Pills if available */}
          {availableLessons.length > 0 && (
            <div className="bg-sky-50/70 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 rounded-xl p-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-sky-900 dark:text-sky-200 mb-1.5">
                <span>💡 គំរូមេរៀនតាមកម្មវិធីសិក្សាក្រសួង ({availableLessons.length} មេរៀន)៖</span>
                <span className="text-[10px] text-sky-600 dark:text-sky-400 font-normal">
                  ចុចលើមេរៀនដើម្បីបំពេញស្វ័យប្រវត្តិ
                </span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {availableLessons.slice(0, 6).map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => handleQuickLessonPick(l)}
                    className="px-2 py-1 bg-white dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900 text-slate-800 dark:text-slate-200 rounded-md text-[10.5px] font-medium border border-sky-200 dark:border-sky-700 shrink-0 cursor-pointer shadow-2xs"
                  >
                    {l.lessonTitle}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Chapter & Lesson Title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                ៣. ជំពូកទី (Chapter)
              </label>
              <input
                type="text"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
                placeholder="ឧ. ជំពូកទី១៖ ចំនួន និងប្រមាណវិធី ឬ ទែម៉ូឌីណាមិច"
                className="w-full text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                ៤. មេរៀនទី (Lesson Title)
              </label>
              <input
                type="text"
                value={lessonTitle}
                onChange={(e) => setLessonTitle(e.target.value)}
                placeholder="ឧ. មេរៀនទី១៖ ការបូកនិងដកប្រភាគ"
                className="w-full text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* 5. SubTopic / Main Topic (Crucial field) */}
          <div className="bg-amber-50/60 dark:bg-amber-950/30 p-3 sm:p-3.5 rounded-xl border-2 border-amber-300/80 dark:border-amber-700/80">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                ៥. ប្រធានបទរង / ខ្លឹមសារមេរៀនជាក់ស្តែង <span className="text-red-500">*</span>
              </label>
              <span className="text-[10px] text-amber-800 dark:text-amber-300 font-semibold bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded-full">
                សំខាន់បំផុត
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">
              សរសេរប្រធានបទជាក់លាក់ដែលលោកគ្រូអ្នកគ្រូចង់បង្រៀននៅក្នុងម៉ោងនេះ
            </p>
            <input
              type="text"
              value={subTopic}
              onChange={(e) => {
                setSubTopic(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="ឧ. វិធីបូកប្រភាគដែលមានភាគបែងខុសគ្នា ឬ ច្បាប់ទី២ញូតុន ឬ ការវិភាគអត្ថបទកំណាព្យ..."
              className="w-full text-xs sm:text-sm rounded-xl border-2 border-amber-400/80 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-slate-950 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-xs"
            />
          </div>

          {/* 6. Duration & Methodology */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                ៦. រយៈពេលបង្រៀន
              </label>
              <select
                aria-label="ជ្រើសរើសរយៈពេលបង្រៀន"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
              >
                {COMMON_DURATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                ៧. វិធីសាស្ត្របង្រៀន
              </label>
              <select
                aria-label="ជ្រើសរើសវិធីសាស្ត្របង្រៀន"
                value={methodology}
                onChange={(e) => setMethodology(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
              >
                {COMMON_METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 8. Additional Note / Custom Prompt */}
          <div>
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
              ៨. ការណែនាំបន្ថែមទៅកាន់ AI (ស្រេចចិត្ត)
            </label>
            <textarea
              rows={2}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="ឧ. សូមបន្ថែមលំហាត់អនុវត្តជាក់ស្តែងងាយៗ និងសំណួរបំផុសគំនិតច្រើន..."
              className="w-full text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="bg-slate-50 dark:bg-slate-800/80 p-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => validateAndSubmit(false)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition cursor-pointer flex items-center justify-center gap-2"
          >
            <span>📝 បើកក្នុងទម្រង់កែសម្រួលលម្អិត</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium transition cursor-pointer"
            >
              បោះបង់
            </button>
            <button
              type="button"
              onClick={() => validateAndSubmit(true)}
              disabled={isGenerating}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-gradient-to-r from-sky-600 via-sky-700 to-indigo-700 hover:from-sky-700 hover:to-indigo-800 text-white rounded-xl text-xs font-bold transition shadow-md cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95"
            >
              <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'កំពុងបង្កើត...' : '🚀 បង្កើតកិច្ចតែងការឥឡូវនេះ'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
