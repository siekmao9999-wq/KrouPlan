'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Download,
  Share2,
  CheckCircle,
  HelpCircle,
  Layers,
  Maximize2,
  Minimize2,
  Printer,
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  Award,
  Zap,
  Grid3X3,
  Box,
  Video,
  Gamepad2,
  FileText,
  Lightbulb,
  Check,
  RefreshCw,
  Sliders,
  Eye,
  EyeOff,
  Send,
  Atom,
  Flame,
  Orbit,
  Dna,
  Compass,
  Cpu,
  Bookmark,
  Plus,
} from 'lucide-react';
import { LessonPlanData } from '@/types/lesson-plan';
import {
  EducationalGameData,
  DEFAULT_ALGEBRA_GRID_GAME,
  DEFAULT_PYTHAGORAS_GAME,
  DEFAULT_AB_SQUARE_GAME,
  DEFAULT_CUBE_3D_GAME,
  DEFAULT_PHYSICS_NEWTON_GAME,
  DEFAULT_CHEMISTRY_H2O_GAME,
} from '@/types/educational-game';

interface EducationalGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlan: LessonPlanData;
  onInsertToLessonPlan?: (gameItem: {
    title: string;
    description: string;
    formula: string;
    diagramSvg: string;
  }) => void;
}

// Quick STEM Prompt Templates categorized by subject
interface PromptSuggestion {
  subject: string;
  topic: string;
  prompt: string;
  grade: string;
  modelType: string;
  icon: string;
}

const STEM_PROMPT_SUGGESTIONS: PromptSuggestion[] = [
  {
    subject: 'គណិតវិទ្យា',
    topic: '(a+b+c)² តារាងក្រឡា ៣x៣',
    prompt: 'ផលិត Game ពន្លាត (a+b+c)² តាមម៉ូដែលតារាងក្រឡា ៣x៣ ជាមួយការ៉េ a², b², c² និងចតុកោណកែង 2ab, 2ac, 2bc ក្នុងកម្រាល 3D',
    grade: 'ថ្នាក់ទី៩-១០',
    modelType: 'grid3x3',
    icon: '📐',
  },
  {
    subject: 'គណិតវិទ្យា',
    topic: 'ទ្រឹស្តីបទពីតាក័រ a²+b²=c²',
    prompt: 'ផលិត Game និងរូបភាព 3D បញ្ជាក់ទ្រឹស្តីបទពីតាក័រ a² + b² = c² ដោយប្រើត្រីកោណកែង ៤ និងការប្តូរទីតាំងធរណីមាត្រ',
    grade: 'ថ្នាក់ទី៨-៩',
    modelType: 'pythagoras',
    icon: '🔺',
  },
  {
    subject: 'គណិតវិទ្យា',
    topic: '(a+b)³ គូប 3D ៨ដុំ',
    prompt: 'ផលិត Game និងម៉ូដែលគូប 3D ពន្លាត (a+b)³ = a³ + 3a²b + 3ab² + b³ បំបែកជា ៨ ដុំធរណីមាត្រក្នុងលំហ',
    grade: 'ថ្នាក់ទី៩-១០',
    modelType: 'cube3d',
    icon: '🧊',
  },
  {
    subject: 'គណិតវិទ្យា',
    topic: 'សមីការដឺក្រេទី២ ax²+bx+c=0',
    prompt: 'ផលិត Game បំពេញចន្លោះរូបមន្តឌីសគ្រីមីណង់ Δ = b² - 4ac និងឫសសមីការដឺក្រេទី២ ជាមួយម៉ូដែលប៉ារ៉ាបូល 3D',
    grade: 'ថ្នាក់ទី១០',
    modelType: 'fill_blanks',
    icon: '📊',
  },
  {
    subject: 'រូបវិទ្យា',
    topic: 'ច្បាប់ញូតុនទី២ F = m × a',
    prompt: 'ផលិត Game និងវ៉ិចទ័រ 3D បង្ហាញទំនាក់ទំនង កម្លាំង F, ម៉ាស m និងសំទុះ a ជាមួយវីដេអូចលនារថយន្តរត់លើផ្លូវ',
    grade: 'ថ្នាក់ទី១០',
    modelType: 'physics_vector',
    icon: '⚡',
  },
  {
    subject: 'រូបវិទ្យា',
    topic: 'ច្បាប់អូម V = I × R (អគ្គិសនី)',
    prompt: 'ផលិត Game និងម៉ូដែល 3D សៀគ្វីអគ្គិសនី ច្បាប់អូម តង់ស្យុង V (Volt), ចរន្ត I (Ampere) និងរេស៊ីស្តង់ R (Ohm)',
    grade: 'ថ្នាក់ទី៩-១១',
    modelType: 'physics_vector',
    icon: '💡',
  },
  {
    subject: 'រូបវិទ្យា',
    topic: 'ថាមពលស៊ីនេទិច E_k = ½mv²',
    prompt: 'ផលិត Game បំពេញចន្លោះ និងម៉ូដែល 3D អំពីថាមពលស៊ីនេទិច E_k = 1/2 m v² និងការបម្លែងថាមពលប៉ូតង់ស្យែល',
    grade: 'ថ្នាក់ទី១០',
    modelType: 'physics_vector',
    icon: '🚀',
  },
  {
    subject: 'គីមីវិទ្យា',
    topic: 'ម៉ូលេគុលទឹក H₂O 3D & មុំ ១០៤.៥°',
    prompt: 'ផលិត Game និងម៉ូដែលម៉ូលេគុល 3D ទឹក H₂O ចំណងកូវ៉ាឡង់រវាងអាតូម Oxygen (១) និង Hydrogen (២) មុំ ១០៤.៥ ដឺក្រេ',
    grade: 'ថ្នាក់ទី៩-១១',
    modelType: 'science_model',
    icon: '💧',
  },
  {
    subject: 'គីមីវិទ្យា',
    topic: 'សមីការតុល្យភាព CH₄ + 2O₂ → CO₂ + 2H₂O',
    prompt: 'ផលិត Game បំពេញចន្លោះមេគុណសមីការគីមីចំហេះមេតាន ជាមួយម៉ូដែលអាតូម 3D បង្ហាញការបំបែក និងបង្កើតចំណងថ្មី',
    grade: 'ថ្នាក់ទី៩-១០',
    modelType: 'science_model',
    icon: '🧪',
  },
  {
    subject: 'ជីវវិទ្យា',
    topic: 'រចនាសម្ព័ន្ធកោសិកា (Cell Structure) 3D',
    prompt: 'ផលិត Game បំពេញចន្លោះ និងម៉ូដែលកោសិកា 3D បង្ហាញភ្នាសកោសិកា ស៊ីតូប្លាស ណ្វៃយ៉ូ និងមីតូកុងឌ្រី',
    grade: 'ថ្នាក់ទី៨-១០',
    modelType: 'science_model',
    icon: '🧬',
  },
  {
    subject: 'ផែនដីវិទ្យា',
    topic: 'ស្រទាប់ផែនដី (Earth Crust & Core) 3D',
    prompt: 'ផលិត Game បំពេញចន្លោះ និងម៉ូដែល 3D នៃស្រទាប់ផែនដី៖ សំបកផែនដី (Crust), ម៉ង់តូ (Mantle), និងស្នូល (Core)',
    grade: 'ថ្នាក់ទី៧-៩',
    modelType: 'cube3d',
    icon: '🌍',
  },
];

export function EducationalGameModal({
  isOpen,
  onClose,
  currentPlan,
  onInsertToLessonPlan,
}: EducationalGameModalProps) {
  // Modal active tabs: 'game' | 'video' | '3d' | 'worksheet'
  const [activeTab, setActiveTab] = useState<'game' | 'video' | '3d' | 'worksheet'>('game');

  // Selected game preset: 'abc_square' | 'pythagoras' | 'ab_square' | 'cube3d' | 'newton' | 'h2o' | 'custom'
  const [selectedPreset, setSelectedPreset] = useState<string>('abc_square');

  // Current game data
  const [gameData, setGameData] = useState<EducationalGameData>(DEFAULT_ALGEBRA_GRID_GAME);

  // Custom AI generated games history stored in session / local state
  const [customGeneratedGames, setCustomGeneratedGames] = useState<EducationalGameData[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('krouplan_custom_educational_games');
        if (saved) return JSON.parse(saved);
      } catch {
        // ignore
      }
    }
    return [];
  });

  // Prompt Studio Modal / Drawer state
  const [showPromptStudio, setShowPromptStudio] = useState<boolean>(false);
  const [customPromptInput, setCustomPromptInput] = useState<string>('');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('all');
  const [targetGrade, setTargetGrade] = useState<string>(currentPlan.generalInfo.grade || 'ថ្នាក់ទី១០');
  const [targetSubject, setTargetSubject] = useState<string>(currentPlan.generalInfo.subject || 'គណិតវិទ្យា');
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);

  // Fast bottom prompt input
  const [bottomQuickPrompt, setBottomQuickPrompt] = useState<string>('');

  // Game gameplay state
  const [userCellAnswers, setUserCellAnswers] = useState<Record<string, string>>({});
  const [userEquationAnswers, setUserEquationAnswers] = useState<Record<string, string>>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [gameCompleted, setGameCompleted] = useState<boolean>(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Video Animation Player state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [videoStep, setVideoStep] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const videoTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 3D Visualizer state
  const [yaw, setYaw] = useState<number>(25);
  const [pitch, setPitch] = useState<number>(35);
  const [explodeFactor, setExplodeFactor] = useState<number>(0); // 0 (flat) to 100 (exploded)
  const [depthExtrusion, setDepthExtrusion] = useState<number>(24);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(false);
  const [selected3DItem, setSelected3DItem] = useState<any | null>(null);

  // Pythagoras arrangement toggle (1: center c², 2: side a² & b²)
  const [pythArrangement, setPythArrangement] = useState<1 | 2>(1);

  // Toast Notice
  const [toastNotice, setToastNotice] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef<NodeJS.Timeout | null>(null);

  const showNotification = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 4000);
  };

  // Play simple synth sound effect if enabled
  const playSoundEffect = (type: 'correct' | 'wrong' | 'win') => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'correct') {
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
      } else if (type === 'wrong') {
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.25);
      } else if (type === 'win') {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.connect(g);
          g.connect(audioCtx.destination);
          o.frequency.value = freq;
          g.gain.setValueAtTime(0.1, audioCtx.currentTime + i * 0.1);
          g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.1 + 0.2);
          o.start(audioCtx.currentTime + i * 0.1);
          o.stop(audioCtx.currentTime + i * 0.1 + 0.2);
        });
      }
    } catch {
      // Audio not supported
    }
  };

  // Auto-rotate 3D scene when enabled
  useEffect(() => {
    if (isAutoRotating && activeTab === '3d') {
      autoRotateRef.current = setInterval(() => {
        setYaw((prev) => (prev >= 60 ? -60 : prev + 2));
      }, 50);
    } else {
      if (autoRotateRef.current) clearInterval(autoRotateRef.current);
    }
    return () => {
      if (autoRotateRef.current) clearInterval(autoRotateRef.current);
    };
  }, [isAutoRotating, activeTab]);

  // Reset or load game based on preset or custom
  const handleLoadGame = (presetKey: string, customGame?: EducationalGameData, diff = difficulty) => {
    let baseGame: EducationalGameData = DEFAULT_ALGEBRA_GRID_GAME;

    if (customGame) {
      baseGame = customGame;
    } else if (presetKey === 'abc_square') {
      baseGame = DEFAULT_ALGEBRA_GRID_GAME;
    } else if (presetKey === 'pythagoras') {
      baseGame = DEFAULT_PYTHAGORAS_GAME;
    } else if (presetKey === 'ab_square') {
      baseGame = DEFAULT_AB_SQUARE_GAME;
    } else if (presetKey === 'cube3d') {
      baseGame = DEFAULT_CUBE_3D_GAME;
    } else if (presetKey === 'newton') {
      baseGame = DEFAULT_PHYSICS_NEWTON_GAME;
    } else if (presetKey === 'h2o') {
      baseGame = DEFAULT_CHEMISTRY_H2O_GAME;
    } else {
      const foundCustom = customGeneratedGames.find((g) => g.id === presetKey);
      if (foundCustom) {
        baseGame = foundCustom;
      }
    }

    // Apply difficulty blanks to cells if it has a grid
    if (baseGame.gridCells) {
      const updatedCells = baseGame.gridCells.map((c, idx) => {
        let isBlank = false;
        if (diff === 'easy') {
          isBlank = idx % 3 === 1;
        } else if (diff === 'medium') {
          isBlank = idx % 2 === 1 || idx === 8;
        } else {
          isBlank = true;
        }
        return {
          ...c,
          isInitialBlank: isBlank,
        };
      });
      baseGame = { ...baseGame, gridCells: updatedCells };
    }

    setSelectedPreset(presetKey);
    setGameData(baseGame);
    setUserCellAnswers({});
    setUserEquationAnswers({});
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setGameCompleted(false);
    setVideoStep(0);
    setIsPlaying(false);
    setSelected3DItem(null);
  };

  useEffect(() => {
    if (isOpen) {
      handleLoadGame(selectedPreset, undefined, difficulty);
    }
  }, [isOpen]);

  // Video Animation Playback Loop
  useEffect(() => {
    if (isPlaying) {
      const stepsCount = gameData.videoAnimationSteps.length;
      videoTimerRef.current = setInterval(() => {
        setVideoStep((prev) => {
          if (prev >= stepsCount - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 3500 / playbackSpeed);
    } else {
      if (videoTimerRef.current) clearInterval(videoTimerRef.current);
    }

    return () => {
      if (videoTimerRef.current) clearInterval(videoTimerRef.current);
    };
  }, [isPlaying, gameData.videoAnimationSteps.length, playbackSpeed]);

  // Handle cell click / placement in Grid Game
  const handleCellClick = (cellId: string, expectedTerm: string) => {
    if (!selectedOption) {
      showNotification('💡 សូមជ្រើសរើសចម្លើយពីជួរខាងក្រោមជាមុនសិន!');
      return;
    }

    if (selectedOption === expectedTerm) {
      setUserCellAnswers((prev) => ({ ...prev, [cellId]: selectedOption }));
      setScore((prev) => prev + 10);
      setStreak((prev) => prev + 1);
      playSoundEffect('correct');
      showNotification('🎉 ត្រឹមត្រូវ! ល្អណាស់ (+10 ពិន្ទុ)');

      // Check if all cells filled correctly
      const totalBlanks = gameData.gridCells?.filter((c) => c.isInitialBlank).length || 0;
      const currentFilled = Object.keys(userCellAnswers).length + 1;
      if (currentFilled >= totalBlanks) {
        setGameCompleted(true);
        playSoundEffect('win');
        showNotification('🏆 អបអរសាទរ! អ្នកបានបំពេញតារាងក្រឡាបានត្រឹមត្រូវ ១០០%!');
      }
    } else {
      setStreak(0);
      playSoundEffect('wrong');
      showNotification(`❌ មិនទាន់ត្រឹមត្រូវទេ! "${selectedOption}" មិនត្រូវនឹងក្រឡានេះទេ។ សាកល្បងម្តងទៀត!`);
    }
  };

  // Handle Equation blank placement
  const handleEquationBlankClick = (blankId: string, expectedAnswer: string) => {
    if (!selectedOption) {
      showNotification('💡 សូមជ្រើសរើសចម្លើយពីជួរខាងក្រោមជាមុនសិន!');
      return;
    }

    if (selectedOption.trim() === expectedAnswer.trim()) {
      setUserEquationAnswers((prev) => ({ ...prev, [blankId]: selectedOption }));
      setScore((prev) => prev + 15);
      setStreak((prev) => prev + 1);
      playSoundEffect('correct');
      showNotification('🎉 បំពេញរូបមន្តត្រឹមត្រូវ! (+15 ពិន្ទុ)');

      if (Object.keys(userEquationAnswers).length + 1 >= gameData.equationBlanks.length) {
        playSoundEffect('win');
        showNotification('⭐ អស្ចារ្យណាស់! អ្នកបានសរសេររូបមន្តពន្លាតពេញលេញបានជោគជ័យ!');
      }
    } else {
      setStreak(0);
      playSoundEffect('wrong');
      showNotification(`❌ មិនត្រឹមត្រូវ! គិតម្តងទៀត៖ ត្រូវជ្រើសរើស "${expectedAnswer}"!`);
    }
  };

  // Generate Custom AI Game from Prompt
  const handleGenerateFromPrompt = async (promptText: string) => {
    if (!promptText.trim()) {
      showNotification('⚠️ សូមបញ្ចូល Prompt ឬជ្រើសរើសប្រធានបទមួយជាមុនសិន!');
      return;
    }

    setIsGeneratingAI(true);
    showNotification('✨ AI កំពុងផលិត Game បំពេញចន្លោះ, រូបភាព 3D និង Video ចលនាបង្រៀនថ្មី...');

    try {
      const res = await fetch('/api/generate-educational-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: promptText,
          subject: targetSubject || currentPlan.generalInfo.subject,
          grade: targetGrade || currentPlan.generalInfo.grade,
          lessonTitle: currentPlan.generalInfo.lessonTitle,
          subTopic: currentPlan.generalInfo.subTopic,
          customPrompt: promptText,
        }),
      });

      const data = await res.json();
      if (data.success && data.game) {
        const newGame: EducationalGameData = data.game;
        // Save to custom generated games list
        const updatedList = [newGame, ...customGeneratedGames.filter((g) => g.id !== newGame.id)];
        setCustomGeneratedGames(updatedList);
        try {
          localStorage.setItem('krouplan_custom_educational_games', JSON.stringify(updatedList.slice(0, 15)));
        } catch {
          // ignore
        }

        // Load new game directly
        handleLoadGame(newGame.id, newGame);
        setShowPromptStudio(false);
        setCustomPromptInput('');
        setBottomQuickPrompt('');
        showNotification(`🎉 ជោគជ័យ! Game "${newGame.title}" ត្រូវបានផលិតដោយ AI រួចរាល់!`);
      } else {
        showNotification('មិនអាចផលិតបានទេ សូមសាកល្បងជាមួយ Prompt ផ្សេងទៀត។');
      }
    } catch (err: any) {
      console.error(err);
      showNotification('ប្រព័ន្ធ AI កំពុងមមាញឹក បានប្រើប្រាស់គំរូឆ្លាតវៃជំនួស។');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  // Standalone SVG Generator for 3D/Grid
  const generateDiagramSVG = (): string => {
    if (gameData.modelType === 'pythagoras') {
      return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <rect width="500" height="500" fill="#0f172a" rx="20"/>
  <text x="250" y="45" fill="#f8fafc" font-size="22" font-weight="bold" text-anchor="middle" font-family="system-ui">WHY DOES a² + b² = c²?</text>
  <text x="250" y="70" fill="#94a3b8" font-size="12" text-anchor="middle" font-family="system-ui">SAME 4 TRIANGLES • TWO ARRANGEMENTS</text>
  <g transform="translate(75, 100)">
    <rect width="350" height="350" fill="#1e293b" stroke="#ffffff" stroke-width="4"/>
    <polygon points="0,0 200,0 0,150" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>
    <polygon points="200,0 350,0 350,200" fill="#e11d48" stroke="#ffffff" stroke-width="2"/>
    <polygon points="350,200 350,350 150,350" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
    <polygon points="150,350 0,350 0,150" fill="#eab308" stroke="#ffffff" stroke-width="2"/>
    <polygon points="200,0 350,200 150,350 0,150" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
    <text x="175" y="185" fill="#38bdf8" font-size="28" font-weight="bold" text-anchor="middle">c²</text>
  </g>
</svg>`.trim();
    }

    if (gameData.threeDModel?.items && gameData.threeDModel.items.length > 0) {
      const itemsSvg = gameData.threeDModel.items
        .map((it, idx) => {
          const x = 250 + (it.x || 0) * 110;
          const y = 260 + (it.y || 0) * 100;
          return `
          <g transform="translate(${x}, ${y})">
            <rect x="-40" y="-35" width="80" height="70" rx="12" fill="${it.color}" stroke="#ffffff" stroke-width="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.5))"/>
            <text x="0" y="8" fill="#ffffff" font-size="18" font-weight="bold" text-anchor="middle" font-family="system-ui">${it.label}</text>
          </g>`;
        })
        .join('');

      return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 540" width="540" height="540">
  <rect width="540" height="540" fill="#0f172a" rx="20"/>
  <text x="270" y="45" fill="#fef08a" font-size="24" font-weight="bold" text-anchor="middle" font-family="system-ui">${gameData.title}</text>
  <text x="270" y="75" fill="#94a3b8" font-size="13" text-anchor="middle" font-family="system-ui">${gameData.subtitle}</text>
  <text x="270" y="105" fill="#38bdf8" font-size="16" font-weight="bold" text-anchor="middle" font-family="system-ui">${gameData.conceptFormula} ${gameData.expandedResult}</text>
  <g transform="translate(0, 40)">
    ${itemsSvg}
  </g>
</svg>`.trim();
    }

    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 540" width="520" height="540">
  <rect width="520" height="540" fill="#142820" rx="20"/>
  <text x="260" y="45" fill="#fef08a" font-size="28" font-weight="bold" text-anchor="middle" font-family="system-ui">${gameData.title}</text>
  <text x="260" y="75" fill="#cbd5e1" font-size="13" text-anchor="middle" font-family="system-ui">${gameData.subtitle}</text>
  <text x="260" y="105" fill="#38bdf8" font-size="15" font-weight="bold" text-anchor="middle" font-family="system-ui">${gameData.conceptFormula} ${gameData.expandedResult}</text>
</svg>`.trim();
  };

  // Download SVG
  const handleDownloadSVG = () => {
    const svgContent = generateDiagramSVG();
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Game_Visual_${gameData.title.replace(/[^a-zA-Z0-9]/g, '_')}.svg`;
    link.click();
    URL.revokeObjectURL(url);
    showNotification('📸 បានទាញយកដ្យាក្រាម SVG ជោគជ័យ!');
  };

  // Insert to Lesson Plan
  const handleInsertToPlan = () => {
    if (onInsertToLessonPlan) {
      onInsertToLessonPlan({
        title: `ល្បែងសិក្សា និងម៉ូដែល 3D៖ ${gameData.title}`,
        description: `${gameData.subtitle} (កិច្ចការបំពេញចន្លោះ & ម៉ូដែល 3D ស្វ័យប្រវត្ត)`,
        formula: `${gameData.conceptFormula} ${gameData.expandedResult}`,
        diagramSvg: generateDiagramSVG(),
      });
      showNotification('✅ បានបញ្ចូលល្បែងសិក្សា និងដ្យាក្រាមទៅក្នុងកិច្ចតែងការបង្រៀន!');
    }
  };

  // Filter prompt suggestions by subject
  const filteredSuggestions = useMemo(() => {
    if (selectedSubjectFilter === 'all') return STEM_PROMPT_SUGGESTIONS;
    return STEM_PROMPT_SUGGESTIONS.filter((s) => s.subject === selectedSubjectFilter);
  }, [selectedSubjectFilter]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 no-print overflow-y-auto">
      <div
        ref={containerRef}
        className={`bg-slate-900 border border-slate-700 text-white rounded-2xl shadow-2xl flex flex-col transition-all duration-200 overflow-hidden ${
          isFullscreen ? 'w-full h-full max-w-none rounded-none m-0' : 'w-full max-w-5xl max-h-[96vh] my-auto'
        }`}
      >
        {/* Top Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 flex items-center justify-center text-slate-950 font-bold shadow-md">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base text-white tracking-wide">
                  ផលិត Game បំពេញចន្លោះ, រូបភាព 3D & វីដេអូចលនាបង្រៀន
                </h3>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Interactive STEM
                </span>
              </div>
              <p className="text-xs text-slate-400">
                ផ្ដល់ភាពងាយស្រួលដល់ការបង្រៀន និងរៀនតាមរយៈការមើលឃើញជាក់ស្តែង (Visual Learning)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Open Prompt Studio Button */}
            <button
              type="button"
              onClick={() => setShowPromptStudio(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition transform active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              <span>សរសេរ Prompt បង្កើតថ្មី</span>
            </button>

            {/* Fullscreen Button */}
            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title={isFullscreen ? 'ចាកចេញពីពេញអេក្រង់' : 'ពេញអេក្រង់'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title={soundEnabled ? 'បិទសំឡេង' : 'បើកសំឡេង'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-rose-900/60 rounded-lg transition"
              title="បិទ"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-bar: Preset Selector & Main Feature Tabs */}
        <div className="px-5 py-2.5 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* Preset Buttons & Custom AI Models List */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs py-1 max-w-full sm:max-w-2xl scrollbar-none">
            <span className="text-[11px] text-slate-400 mr-1 shrink-0 font-medium">ជ្រើសរើសម៉ូដែល៖</span>
            
            <button
              type="button"
              onClick={() => handleLoadGame('abc_square')}
              className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 cursor-pointer flex items-center gap-1.5 ${
                selectedPreset === 'abc_square'
                  ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5 text-yellow-400" />
              <span>(a+b+c)² តារាងក្រឡា</span>
            </button>

            <button
              type="button"
              onClick={() => handleLoadGame('pythagoras')}
              className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 cursor-pointer flex items-center gap-1.5 ${
                selectedPreset === 'pythagoras'
                  ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Box className="w-3.5 h-3.5 text-sky-400" />
              <span>a²+b²=c² ពីតាក័រ</span>
            </button>

            <button
              type="button"
              onClick={() => handleLoadGame('cube3d')}
              className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 cursor-pointer flex items-center gap-1.5 ${
                selectedPreset === 'cube3d'
                  ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Box className="w-3.5 h-3.5 text-emerald-400" />
              <span>(a+b)³ គូប 3D</span>
            </button>

            <button
              type="button"
              onClick={() => handleLoadGame('newton')}
              className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 cursor-pointer flex items-center gap-1.5 ${
                selectedPreset === 'newton'
                  ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>F=ma ញូតុន</span>
            </button>

            <button
              type="button"
              onClick={() => handleLoadGame('h2o')}
              className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 cursor-pointer flex items-center gap-1.5 ${
                selectedPreset === 'h2o'
                  ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Atom className="w-3.5 h-3.5 text-cyan-400" />
              <span>H₂O ទឹក 3D</span>
            </button>

            {/* Custom AI Generated Models */}
            {customGeneratedGames.map((custom) => (
              <button
                key={custom.id}
                type="button"
                onClick={() => handleLoadGame(custom.id, custom)}
                className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 cursor-pointer flex items-center gap-1.5 border ${
                  selectedPreset === custom.id
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-400 shadow-sm'
                    : 'bg-slate-800/80 text-purple-200 border-purple-800/50 hover:bg-slate-700'
                }`}
              >
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span className="max-w-[120px] truncate">{custom.title}</span>
              </button>
            ))}
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('game')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
                activeTab === 'game' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>លេង Game បំពេញចន្លោះ</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('video');
                setIsPlaying(true);
              }}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
                activeTab === 'video' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>វីដេអូចលនាបង្រៀន</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('3d')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
                activeTab === '3d' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>រូបភាព 3D</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('worksheet')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
                activeTab === 'worksheet' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>សន្លឹកកិច្ចការ</span>
            </button>
          </div>
        </div>

        {/* Toast Alert */}
        {toastNotice && (
          <div className="bg-emerald-600 text-white text-xs font-semibold py-2 px-4 text-center animate-in fade-in slide-in-from-top-1 shrink-0 flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{toastNotice}</span>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PROMPT STUDIO DRAWER / MODAL: WRITE CUSTOM PROMPTS & CHOOSE TEMPLATES    */}
        {/* ========================================================================= */}
        {showPromptStudio && (
          <div className="bg-slate-900 border-b border-slate-700 p-5 shrink-0 animate-in slide-in-from-top-2">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">
                    សរសេរ Prompt បង្កើត Game បំពេញចន្លោះ, រូបភាព 3D & វីដេអូចលនាបង្រៀនថ្មីៗ
                  </h4>
                  <p className="text-xs text-slate-400">
                    បញ្ចូលប្រធានបទមេរៀនដែលលោកគ្រូ-អ្នកគ្រូចង់បង្រៀន ឬចុចលើគំរូ Prompt រហ័សខាងក្រោម៖
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPromptStudio(false)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Custom Prompt Input Box */}
            <div className="space-y-3 mb-4">
              <div className="relative">
                <textarea
                  rows={3}
                  value={customPromptInput}
                  onChange={(e) => setCustomPromptInput(e.target.value)}
                  placeholder="ឧទាហរណ៍៖ សូមផលិត Game បំពេញចន្លោះ រូបភាព 3D និងវីដេអូចលនាបង្រៀន អំពី 'ច្បាប់ញូតុនទី២ F=ma', 'សមីការតុល្យភាពគីមី', 'រចនាសម្ព័ន្ធម៉ូលេគុល H2O', 'រូបមន្តដឺក្រេទី២ ax²+bx+c=0', 'មាឌស៊ីឡាំង V=πr²h'..."
                  className="w-full bg-slate-950 border border-slate-700 text-sm text-white rounded-xl p-3 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-sans"
                />
              </div>

              {/* Subject, Grade, and Generate Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <div className="flex items-center gap-1 bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800">
                    <span className="text-slate-400">មុខវិជ្ជា៖</span>
                    <select
                      value={targetSubject}
                      onChange={(e) => setTargetSubject(e.target.value)}
                      className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="គណិតវិទ្យា" className="bg-slate-900">គណិតវិទ្យា</option>
                      <option value="រូបវិទ្យា" className="bg-slate-900">រូបវិទ្យា</option>
                      <option value="គីមីវិទ្យា" className="bg-slate-900">គីមីវិទ្យា</option>
                      <option value="ជីវវិទ្យា" className="bg-slate-900">ជីវវិទ្យា</option>
                      <option value="ផែនដីវិទ្យា" className="bg-slate-900">ផែនដីវិទ្យា</option>
                      <option value="STEM ទូទៅ" className="bg-slate-900">STEM ទូទៅ</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-1 bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800">
                    <span className="text-slate-400">កម្រិតថ្នាក់៖</span>
                    <select
                      value={targetGrade}
                      onChange={(e) => setTargetGrade(e.target.value)}
                      className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="ថ្នាក់ទី៧" className="bg-slate-900">ថ្នាក់ទី៧</option>
                      <option value="ថ្នាក់ទី៨" className="bg-slate-900">ថ្នាក់ទី៨</option>
                      <option value="ថ្នាក់ទី៩" className="bg-slate-900">ថ្នាក់ទី៩</option>
                      <option value="ថ្នាក់ទី១០" className="bg-slate-900">ថ្នាក់ទី១០</option>
                      <option value="ថ្នាក់ទី១១" className="bg-slate-900">ថ្នាក់ទី១១</option>
                      <option value="ថ្នាក់ទី១២" className="bg-slate-900">ថ្នាក់ទី១២</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleGenerateFromPrompt(customPromptInput)}
                  disabled={isGeneratingAI || !customPromptInput.trim()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white rounded-xl text-xs font-bold transition shadow-lg cursor-pointer disabled:opacity-40 active:scale-95"
                >
                  <Sparkles className={`w-4 h-4 ${isGeneratingAI ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingAI ? 'AI កំពុងផលិត Game & 3D...' : '🚀 ផលិត Game, 3D & Video ភ្លាមៗ'}</span>
                </button>
              </div>
            </div>

            {/* Quick Prompt Category Tabs */}
            <div className="pt-3 border-t border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-amber-400" />
                  <span>គំរូ Prompt ណែនាំរហ័ស (ចុចដើម្បីជ្រើសរើសយកភ្លាមៗ)៖</span>
                </span>

                <div className="flex items-center gap-1 text-[11px]">
                  {['all', 'គណិតវិទ្យា', 'រូបវិទ្យា', 'គីមីវិទ្យា', 'ជីវវិទ្យា', 'ផែនដីវិទ្យា'].map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setSelectedSubjectFilter(filter)}
                      className={`px-2 py-0.5 rounded-md transition ${
                        selectedSubjectFilter === filter
                          ? 'bg-emerald-600 text-white font-bold'
                          : 'text-slate-400 hover:text-white bg-slate-800/60'
                      }`}
                    >
                      {filter === 'all' ? 'ទាំងអស់' : filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                {filteredSuggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCustomPromptInput(sug.prompt);
                      setTargetSubject(sug.subject);
                      setTargetGrade(sug.grade);
                    }}
                    className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/50 text-left transition group cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-bold text-xs text-emerald-300 flex items-center gap-1">
                          <span>{sug.icon}</span>
                          <span>{sug.topic}</span>
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">{sug.grade}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                        {sug.prompt}
                      </p>
                    </div>
                    <div className="mt-1.5 pt-1 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400 group-hover:text-amber-300">
                      <span>{sug.subject}</span>
                      <span className="font-semibold text-emerald-400">ជ្រើសរើស ➔</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* MAIN MODAL CONTENT BODY                                                  */}
        {/* ========================================================================= */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950">
          {/* ============================================================== */}
          {/* TAB 1: INTERACTIVE FILL-IN-THE-BLANK GAME                       */}
          {/* ============================================================== */}
          {activeTab === 'game' && (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Score / Stats Header */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-5 h-5 text-amber-400" />
                    <div>
                      <div className="text-[10px] text-slate-400">ពិន្ទុបច្ចុប្បន្ន</div>
                      <div className="text-base font-bold text-amber-400">{score} ពិន្ទុ</div>
                    </div>
                  </div>

                  <div className="h-7 w-px bg-slate-800" />

                  <div className="flex items-center gap-1.5">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    <div>
                      <div className="text-[10px] text-slate-400">ត្រឹមត្រូវជាប់ៗគ្នា</div>
                      <div className="text-base font-bold text-emerald-400">{streak} លើក 🔥</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Difficulty selector */}
                  <span className="text-xs text-slate-400">កម្រិត៖</span>
                  <div className="inline-flex bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-xs">
                    {(['easy', 'medium', 'hard'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          setDifficulty(lvl);
                          handleLoadGame(selectedPreset, undefined, lvl);
                        }}
                        className={`px-2.5 py-1 rounded-md font-medium capitalize ${
                          difficulty === lvl ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {lvl === 'easy' ? 'ងាយ (3)' : lvl === 'medium' ? 'មធ្យម (6)' : 'ពិបាក (9)'}
                      </button>
                    ))}
                  </div>

                  {/* Reset button */}
                  <button
                    type="button"
                    onClick={() => handleLoadGame(selectedPreset)}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
                    title="លេងឡើងវិញ"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Main Game Blackboard Board */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-emerald-950 bg-[#162e24] p-6 sm:p-8 text-center text-white">
                {/* Board Chalk Title */}
                <h2 className="text-3xl sm:text-4xl font-extrabold text-amber-300 tracking-wider mb-2 font-mono drop-shadow">
                  {gameData.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 mb-2 font-medium">
                  {gameData.subtitle}
                </p>

                {/* Equation result banner */}
                <div className="inline-block bg-emerald-950/80 border border-emerald-700/60 px-5 py-2 rounded-xl text-base sm:text-lg font-bold text-cyan-300 font-mono mb-6 shadow-inner">
                  {gameData.conceptFormula} {gameData.expandedResult}
                </div>

                {/* ====================================================== */}
                {/* SUB-VIEW A: 3x3 or 2x2 Geometric Grid Area Model       */}
                {/* ====================================================== */}
                {gameData.gridCells && gameData.gridHeaders && (
                  <div className="max-w-md mx-auto my-4">
                    {/* Column Headers */}
                    <div className="grid grid-cols-4 gap-2 mb-2 items-center text-center">
                      <div className="text-xs font-bold text-emerald-400">×</div>
                      {gameData.gridHeaders.colLabels.map((col, idx) => (
                        <div
                          key={`col-${idx}`}
                          className="text-lg sm:text-xl font-bold italic text-emerald-300 font-mono"
                        >
                          {col}
                        </div>
                      ))}
                    </div>

                    {/* Rows */}
                    {gameData.gridHeaders.rowLabels.map((rowLabel, rIdx) => (
                      <div key={`row-${rIdx}`} className="grid grid-cols-4 gap-2 mb-2 items-center">
                        {/* Row Header */}
                        <div className="text-lg sm:text-xl font-bold italic text-emerald-300 font-mono text-center">
                          {rowLabel}
                        </div>

                        {/* Cells in this row */}
                        {gameData.gridCells!
                          .filter((c) => c.row === rIdx)
                          .map((cell) => {
                            const isUserFilled = !!userCellAnswers[cell.id];
                            const isCurrentlyBlank = cell.isInitialBlank && !isUserFilled;
                            const cellValue = isUserFilled ? userCellAnswers[cell.id] : cell.expectedTerm;

                            return (
                              <button
                                key={cell.id}
                                type="button"
                                onClick={() => {
                                  if (isCurrentlyBlank) {
                                    handleCellClick(cell.id, cell.expectedTerm);
                                  }
                                }}
                                style={{
                                  backgroundColor: isCurrentlyBlank ? '#1e3a2f' : cell.color,
                                }}
                                className={`h-16 sm:h-20 rounded-xl flex flex-col items-center justify-center font-bold font-mono transition-all duration-150 transform shadow-md relative ${
                                  isCurrentlyBlank
                                    ? 'border-2 border-dashed border-amber-400/80 hover:scale-105 hover:border-amber-300 cursor-pointer animate-pulse'
                                    : 'border border-white/20 active:scale-95'
                                }`}
                              >
                                {isCurrentlyBlank ? (
                                  <span className="text-amber-300 text-2xl font-black">?</span>
                                ) : (
                                  <span className="text-white text-xl sm:text-2xl font-extrabold drop-shadow-md">
                                    {cellValue}
                                  </span>
                                )}

                                {isUserFilled && (
                                  <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-emerald-400 text-slate-950 rounded-full flex items-center justify-center text-[9px] font-black">
                                    ✓
                                  </span>
                                )}
                              </button>
                            );
                          })}
                      </div>
                    ))}
                  </div>
                )}

                {/* ====================================================== */}
                {/* SUB-VIEW B: Pythagorean 4-Triangle Geometric Proof     */}
                {/* ====================================================== */}
                {gameData.modelType === 'pythagoras' && (
                  <div className="max-w-md mx-auto my-4 space-y-4">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <button
                        type="button"
                        onClick={() => setPythArrangement(1)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          pythArrangement === 1
                            ? 'bg-sky-600 text-white shadow-md'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        Arrangement 1 (ផ្ចិត c²)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPythArrangement(2)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          pythArrangement === 2
                            ? 'bg-sky-600 text-white shadow-md'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        Arrangement 2 (ជ្រុង a² + b²)
                      </button>
                    </div>

                    {/* SVG Geometry Graphic */}
                    <div className="bg-slate-900 border-2 border-white/40 rounded-xl p-3 flex items-center justify-center">
                      <svg viewBox="0 0 320 320" className="w-64 h-64 sm:w-72 sm:h-72">
                        <rect width="320" height="320" fill="#0f172a" stroke="#ffffff" strokeWidth="3" />
                        {pythArrangement === 1 ? (
                          <>
                            <polygon points="0,0 200,0 0,120" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
                            <polygon points="200,0 320,0 320,200" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
                            <polygon points="320,200 320,320 120,320" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                            <polygon points="120,320 0,320 0,120" fill="#eab308" stroke="#ffffff" strokeWidth="2" />
                            <polygon points="200,0 320,200 120,320 0,120" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
                            <text x="160" y="170" fill="#38bdf8" fontSize="28" fontWeight="bold" textAnchor="middle">
                              c²
                            </text>
                          </>
                        ) : (
                          <>
                            <polygon points="120,0 320,0 320,120" fill="#e11d48" stroke="#ffffff" strokeWidth="1" />
                            <polygon points="120,0 120,120 320,120" fill="#0284c7" stroke="#ffffff" strokeWidth="1" />
                            <polygon points="0,120 200,120 0,320" fill="#eab308" stroke="#ffffff" strokeWidth="1" />
                            <polygon points="200,120 200,320 0,320" fill="#10b981" stroke="#ffffff" strokeWidth="1" />
                            <rect x="0" y="0" width="120" height="120" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
                            <text x="60" y="70" fill="#ffffff" fontSize="22" fontWeight="bold" textAnchor="middle">
                              a²
                            </text>
                            <rect x="120" y="120" width="200" height="200" fill="#a855f7" stroke="#ffffff" strokeWidth="2" />
                            <text x="220" y="230" fill="#ffffff" fontSize="26" fontWeight="bold" textAnchor="middle">
                              b²
                            </text>
                          </>
                        )}
                      </svg>
                    </div>
                  </div>
                )}

                {/* ====================================================== */}
                {/* SUB-VIEW C: 3D Blocks / Physics Vectors / Science Model */}
                {/* ====================================================== */}
                {gameData.threeDModel?.items && !gameData.gridCells && gameData.modelType !== 'pythagoras' && (
                  <div className="max-w-lg mx-auto my-4 p-4 rounded-xl bg-slate-900/90 border border-emerald-800/60">
                    <div className="text-xs text-emerald-300 font-bold mb-3">
                      ម៉ូដែលគរុកោសល្យ៖ {gameData.threeDModel.title}
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      {gameData.threeDModel.items.map((it) => (
                        <div
                          key={it.id}
                          style={{ backgroundColor: it.color }}
                          className="px-4 py-2.5 rounded-xl font-bold font-mono text-white text-base shadow-lg border border-white/30 flex items-center gap-1.5 transition transform hover:scale-105"
                        >
                          <span>{it.label}</span>
                          {it.subLabel && <span className="text-[11px] opacity-80">({it.subLabel})</span>}
                        </div>
                      ))}
                    </div>
                    {gameData.threeDModel.description && (
                      <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                        {gameData.threeDModel.description}
                      </p>
                    )}
                  </div>
                )}

                {/* Equation Fill-in-the-Blank Section */}
                <div className="mt-6 pt-5 border-t border-emerald-900/60">
                  <div className="text-xs font-semibold text-emerald-300 mb-2.5 flex items-center justify-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                    <span>បំពេញចន្លោះក្នុងរូបមន្ត (ចុចលើប្រអប់ "?" ដើម្បីដាក់ចម្លើយដែលបានជ្រើសរើស):</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-base sm:text-lg">
                    {gameData.equationBlanks.map((blank) => {
                      const isAnswered = !!userEquationAnswers[blank.id];
                      return (
                        <div key={blank.id} className="inline-flex items-center gap-1.5">
                          {blank.prefixText && (
                            <span className="text-white font-bold">{blank.prefixText}</span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleEquationBlankClick(blank.id, blank.expectedAnswer)}
                            className={`min-w-[50px] px-3 py-1 rounded-lg text-sm font-extrabold transition border-2 cursor-pointer ${
                              isAnswered
                                ? 'bg-emerald-600 text-white border-emerald-400 shadow-md'
                                : 'bg-slate-900/90 text-amber-300 border-dashed border-amber-400/80 hover:bg-slate-800 animate-pulse'
                            }`}
                          >
                            {isAnswered ? userEquationAnswers[blank.id] : '?'}
                          </button>
                          {blank.suffixText && (
                            <span className="text-white font-bold">{blank.suffixText}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Answer Choices Pool */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>ជ្រើសរើសចម្លើយដើម្បីបំពេញក្នុងប្រអប់ "?" ខាងលើ៖</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {selectedOption ? `បានជ្រើសរើស៖ "${selectedOption}"` : 'ចុចលើចម្លើយមួយ'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5 items-center justify-center pt-1">
                  {gameData.availableAnswerOptions.map((opt) => {
                    const isSelected = selectedOption === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOption(opt)}
                        className={`px-4 py-2 rounded-xl text-base font-extrabold font-mono transition-all transform cursor-pointer shadow-md ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-300/60 scale-110 font-black'
                            : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-500 hover:scale-105'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Real World PISA STEM Application Box */}
              <div className="bg-gradient-to-r from-sky-950/60 to-indigo-950/60 border border-sky-800/40 rounded-xl p-4 text-xs text-sky-200">
                <div className="font-bold text-sky-300 mb-1 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>ការអនុវត្តជាក់ស្តែងក្នុងជីវិត (STEM / PISA Context):</span>
                </div>
                <p className="leading-relaxed">{gameData.realWorldPisaContext}</p>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: ANIMATED VIDEO DEMONSTRATION PLAYER                     */}
          {/* ============================================================== */}
          {activeTab === 'video' && (
            <div className="max-w-4xl mx-auto space-y-5">
              {/* Video Player Display Container */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 border-4 border-slate-800 shadow-2xl aspect-video flex flex-col justify-between p-6 sm:p-8 text-center text-white">
                {/* Chalkboard Background Simulation */}
                <div className="absolute inset-0 bg-[#162e24] opacity-95" />

                {/* Top Video Header */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="text-left flex items-center">
                    <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse mr-2">
                      LIVE ANIMATION
                    </span>
                    <span className="text-sm font-bold text-amber-300">{gameData.title}</span>
                  </div>
                  <div className="text-xs text-slate-300 font-mono">
                    ជំហាន {videoStep + 1} / {gameData.videoAnimationSteps.length}
                  </div>
                </div>

                {/* Central Animation Stage */}
                <div className="relative z-10 my-auto py-4">
                  {/* Step Title Animation */}
                  <h3 className="text-xl sm:text-2xl font-bold text-amber-300 mb-2 transition-all">
                    {gameData.videoAnimationSteps[videoStep]?.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-100 max-w-xl mx-auto font-medium mb-4">
                    {gameData.videoAnimationSteps[videoStep]?.caption}
                  </p>

                  {/* Render Visual Graphic matching active step */}
                  <div className="max-w-md mx-auto p-4 bg-emerald-950/70 border border-emerald-700/50 rounded-2xl shadow-xl transition-all">
                    {gameData.threeDModel?.items && gameData.threeDModel.items.length > 0 ? (
                      <div className="flex flex-wrap items-center justify-center gap-2 p-2">
                        {gameData.threeDModel.items.map((it, idx) => {
                          const isHighlighted =
                            gameData.videoAnimationSteps[videoStep]?.highlightedElements?.includes(it.id) ||
                            idx === videoStep % gameData.threeDModel!.items.length;
                          return (
                            <div
                              key={it.id}
                              style={{ backgroundColor: it.color }}
                              className={`px-3 py-2 rounded-xl font-bold font-mono text-sm transition-all duration-300 ${
                                isHighlighted
                                  ? 'scale-110 ring-4 ring-amber-300 text-white shadow-xl opacity-100'
                                  : 'opacity-40 scale-95 text-white/80'
                              }`}
                            >
                              {it.label}
                            </div>
                          );
                        })}
                      </div>
                    ) : gameData.modelType === 'pythagoras' ? (
                      <div className="flex items-center justify-center">
                        <svg viewBox="0 0 240 240" className="w-48 h-48">
                          <rect width="240" height="240" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
                          <polygon points="0,0 150,0 0,90" fill="#0284c7" />
                          <polygon points="150,0 240,0 240,150" fill="#e11d48" />
                          <polygon points="240,150 240,240 90,240" fill="#10b981" />
                          <polygon points="90,240 0,240 0,90" fill="#eab308" />
                          <polygon points="150,0 240,150 90,240 0,90" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                          <text x="120" y="130" fill="#38bdf8" fontSize="22" fontWeight="bold" textAnchor="middle">
                            c²
                          </text>
                        </svg>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-1.5 p-1 max-w-[240px] mx-auto">
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-rose-600 text-white transition-all ${videoStep >= 1 ? 'scale-100 opacity-100' : 'opacity-30'}`}>a²</div>
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-yellow-500 text-slate-950 transition-all ${videoStep >= 2 ? 'scale-100 opacity-100' : 'opacity-30'}`}>ab</div>
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-purple-600 text-white transition-all ${videoStep >= 2 ? 'scale-100 opacity-100' : 'opacity-30'}`}>ac</div>
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-yellow-500 text-slate-950 transition-all ${videoStep >= 2 ? 'scale-100 opacity-100' : 'opacity-30'}`}>ab</div>
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-emerald-600 text-white transition-all ${videoStep >= 1 ? 'scale-100 opacity-100' : 'opacity-30'}`}>b²</div>
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-cyan-600 text-white transition-all ${videoStep >= 2 ? 'scale-100 opacity-100' : 'opacity-30'}`}>bc</div>
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-purple-600 text-white transition-all ${videoStep >= 2 ? 'scale-100 opacity-100' : 'opacity-30'}`}>ac</div>
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-cyan-600 text-white transition-all ${videoStep >= 2 ? 'scale-100 opacity-100' : 'opacity-30'}`}>bc</div>
                        <div className={`h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-sky-600 text-white transition-all ${videoStep >= 1 ? 'scale-100 opacity-100' : 'opacity-30'}`}>c²</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Narration Captions */}
                <div className="relative z-10 bg-slate-950/85 backdrop-blur-xs border border-white/10 rounded-xl p-3 text-xs sm:text-sm text-amber-200 font-medium">
                  🎙️ {gameData.videoAnimationSteps[videoStep]?.narration}
                </div>
              </div>

              {/* Video Player Controls Bar */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-md">
                {/* Play / Pause & Prev / Next */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVideoStep((prev) => Math.max(0, prev - 1))}
                    disabled={videoStep <= 0}
                    className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white rounded-lg transition cursor-pointer"
                    title="ជំហានមុន"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center gap-2 shadow-md transition cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                    <span>{isPlaying ? 'ផ្អាក (Pause)' : 'ចាក់ (Play)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVideoStep((prev) => Math.min(gameData.videoAnimationSteps.length - 1, prev + 1))}
                    disabled={videoStep >= gameData.videoAnimationSteps.length - 1}
                    className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white rounded-lg transition cursor-pointer"
                    title="ជំហានបន្ទាប់"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setVideoStep(0);
                      setIsPlaying(true);
                    }}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
                    title="ចាក់ឡើងវិញពីដើម"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* Step Indicators */}
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {gameData.videoAnimationSteps.map((s, idx) => (
                    <button
                      key={s.stepNumber}
                      type="button"
                      onClick={() => setVideoStep(idx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        videoStep === idx ? 'w-8 bg-emerald-400' : 'w-2.5 bg-slate-700 hover:bg-slate-600'
                      }`}
                      title={s.title}
                    />
                  ))}
                </div>

                {/* Speed Controls */}
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-slate-400 text-[11px]">ល្បឿន៖</span>
                  {([0.5, 1, 1.5, 2] as const).map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                        playbackSpeed === spd ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3: DYNAMIC 3D ISOMETRIC VISUALIZER & EXPORT                */}
          {/* ============================================================== */}
          {activeTab === '3d' && (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* 3D Visualizer Canvas Screen */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-4 border-slate-800 p-6 sm:p-10 text-center shadow-2xl flex flex-col items-center justify-center min-h-[420px]">
                {/* 3D Perspective Container with dynamic CSS isometric transforms */}
                <div
                  className="transition-transform duration-150 py-10"
                  style={{
                    transform: `perspective(900px) rotateX(${pitch}deg) rotateZ(${yaw}deg)`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Dynamic Render of 3D Model Elements */}
                  <div className="flex flex-wrap items-center justify-center gap-4 max-w-lg p-6 bg-slate-950/40 rounded-3xl border-2 border-white/20 shadow-2xl">
                    {(gameData.threeDModel?.items && gameData.threeDModel.items.length > 0
                      ? gameData.threeDModel.items
                      : [
                          { id: 'def-1', label: 'a²', color: '#e11d48', x: -1, y: -1, z: 0 },
                          { id: 'def-2', label: 'ab', color: '#eab308', x: 0, y: -1, z: 0 },
                          { id: 'def-3', label: 'ac', color: '#a855f7', x: 1, y: -1, z: 0 },
                          { id: 'def-4', label: 'ab', color: '#eab308', x: -1, y: 0, z: 0 },
                          { id: 'def-5', label: 'b²', color: '#22c55e', x: 0, y: 0, z: 0 },
                          { id: 'def-6', label: 'bc', color: '#06b6d4', x: 1, y: 0, z: 0 },
                          { id: 'def-7', label: 'ac', color: '#a855f7', x: -1, y: 1, z: 0 },
                          { id: 'def-8', label: 'bc', color: '#06b6d4', x: 0, y: 1, z: 0 },
                          { id: 'def-9', label: 'c²', color: '#0284c7', x: 1, y: 1, z: 0 },
                        ]
                    ).map((item, idx) => {
                      const explosionOffset = (explodeFactor / 100) * 45;
                      const offsetX = (item.x ?? ((idx % 3) - 1)) * (40 + explosionOffset);
                      const offsetY = (item.y ?? (Math.floor(idx / 3) - 1)) * (40 + explosionOffset);
                      const offsetZ = ((item.z ?? 0) * 30) + depthExtrusion;

                      const isSelected = selected3DItem?.id === item.id;

                      return (
                        <div
                          key={`3d-${item.id || idx}`}
                          onClick={() => setSelected3DItem(item)}
                          style={{
                            backgroundColor: item.color,
                            transform: `translate(${offsetX}px, ${offsetY}px) translateZ(${offsetZ}px)`,
                            boxShadow: `0 ${depthExtrusion / 2}px 0 rgba(0,0,0,0.5), 0 20px 25px -5px rgba(0,0,0,0.6)`,
                          }}
                          className={`min-w-20 min-h-20 sm:min-w-24 sm:min-h-24 p-2 rounded-2xl flex flex-col items-center justify-center font-bold text-white text-lg sm:text-xl font-mono border-t-2 border-l-2 border-white/50 transition-all duration-150 cursor-pointer hover:scale-110 active:scale-95 ${
                            isSelected ? 'ring-4 ring-amber-300 ring-offset-2 ring-offset-slate-900 scale-110' : ''
                          }`}
                        >
                          <span className="drop-shadow-md">{item.label}</span>
                          {item.subLabel && (
                            <span className="text-[10px] opacity-80 font-sans mt-0.5">{item.subLabel}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Item Inspector Box */}
                {selected3DItem && (
                  <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-xl p-3 text-left max-w-xs text-xs shadow-xl animate-in fade-in">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-amber-300 font-mono text-sm">{selected3DItem.label}</span>
                      <button
                        type="button"
                        onClick={() => setSelected3DItem(null)}
                        className="text-slate-400 hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {selected3DItem.description && (
                      <p className="text-slate-200 leading-relaxed mb-1">{selected3DItem.description}</p>
                    )}
                    <div className="text-[10px] text-slate-400 font-mono">
                      Coordinates: X={selected3DItem.x ?? 0}, Y={selected3DItem.y ?? 0}, Z={selected3DItem.z ?? 0}
                    </div>
                  </div>
                )}

                {/* 3D Live Legend Bar */}
                <div className="mt-8 text-xs text-slate-300 font-mono flex flex-wrap items-center justify-center gap-4 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
                  <span>Yaw: {yaw}°</span>
                  <span>Pitch: {pitch}°</span>
                  <span>Exploded: {explodeFactor}%</span>
                  <span>Extrusion: {depthExtrusion}px</span>
                  <span className="text-emerald-400 font-sans">
                    {gameData.threeDModel?.title || gameData.title}
                  </span>
                </div>
              </div>

              {/* 3D Interactive Controls Panel */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-sm text-slate-200 flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-emerald-400" />
                    <span>ឧបករណ៍បញ្ជាមុំមើល 3D និងការបំបែកដុំ (3D Interactive Controls)</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Auto-Rotate toggle */}
                    <button
                      type="button"
                      onClick={() => setIsAutoRotating(!isAutoRotating)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                        isAutoRotating
                          ? 'bg-amber-500 text-slate-950 font-black'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <RotateCcw className={`w-3.5 h-3.5 ${isAutoRotating ? 'animate-spin' : ''}`} />
                      <span>{isAutoRotating ? 'បង្វិលស្វ័យប្រវត្ត On' : 'បង្វិលស្វ័យប្រវត្ត'}</span>
                    </button>

                    {/* Reset Camera */}
                    <button
                      type="button"
                      onClick={() => {
                        setYaw(25);
                        setPitch(35);
                        setExplodeFactor(0);
                        setDepthExtrusion(24);
                        setIsAutoRotating(false);
                      }}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium cursor-pointer"
                    >
                      Reset Camera
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                  {/* Rotation Yaw */}
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium">
                      បង្វិលឆ្វេង-ស្តាំ (Yaw): {yaw}°
                    </label>
                    <input
                      type="range"
                      min="-60"
                      max="60"
                      value={yaw}
                      onChange={(e) => setYaw(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>

                  {/* Pitch */}
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium">
                      ផ្អៀងលើ-ក្រោម (Pitch): {pitch}°
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="75"
                      value={pitch}
                      onChange={(e) => setPitch(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>

                  {/* Exploded View Slider */}
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium text-amber-300">
                      បំបែកដុំ 3D (Exploded View): {explodeFactor}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={explodeFactor}
                      onChange={(e) => setExplodeFactor(Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>

                  {/* Depth Extrusion */}
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium text-sky-300">
                      កម្រាស់ 3D (Depth): {depthExtrusion}px
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="60"
                      value={depthExtrusion}
                      onChange={(e) => setDepthExtrusion(Number(e.target.value))}
                      className="w-full accent-sky-400 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Export / Insert Actions */}
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadSVG}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold transition cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-sky-400" />
                    <span>ទាញយករូបភាព SVG / Image</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleInsertToPlan}
                    className="inline-flex items-center gap-1.5 px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs font-bold transition shadow-md cursor-pointer active:scale-95"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>បញ្ចូលដ្យាក្រាមនេះទៅក្នុងកិច្ចតែងការបង្រៀន</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 4: PRINTABLE STUDENT WORKSHEET                             */}
          {/* ============================================================== */}
          {activeTab === 'worksheet' && (
            <div className="max-w-3xl mx-auto space-y-5">
              {/* Printable Sheet Preview Card */}
              <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-300 space-y-6">
                {/* Header */}
                <div className="border-b-2 border-slate-800 pb-4 text-center">
                  <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    ព្រះរាជាណាចក្រកម្ពុជា • ជាតិ សាសនា ព្រះមហាក្សត្រ
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold font-moul text-slate-900 mt-1">
                    សន្លឹកល្បែងសិក្សា៖ {gameData.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {gameData.subtitle} (កម្រិត៖ {gameData.grade} • មុខវិជ្ជា៖ {gameData.subject})
                  </p>
                </div>

                {/* Student Info Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs border border-slate-300 p-2.5 rounded-lg bg-slate-50 font-medium">
                  <div>ឈ្មោះសិស្ស៖ ........................................</div>
                  <div>ថ្នាក់ទី៖ ................ លេខតុ៖ ........</div>
                  <div>ពិន្ទុ៖ ............ / ១០</div>
                </div>

                {/* Activity 1: Missing Equation or Grid */}
                <div className="space-y-3">
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                    សកម្មភាពទី១៖ ចូរសរសេរពាក្យ ឬកន្សោមត្រឹមត្រូវបំពេញក្នុងប្រអប់ទទេនៃរូបមន្តខាងក្រោម៖
                  </h4>

                  <div className="border-2 border-slate-800 p-4 rounded-xl flex flex-wrap items-center justify-center gap-2 font-mono font-bold text-base bg-slate-50">
                    {gameData.equationBlanks.map((b) => (
                      <span key={b.id} className="inline-flex items-center gap-1">
                        {b.prefixText && <span>{b.prefixText}</span>}
                        <span className="border-2 border-dashed border-slate-800 px-3 py-1 rounded bg-white min-w-[50px] text-center">
                          ......
                        </span>
                        {b.suffixText && <span>{b.suffixText}</span>}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Activity 2: PISA Context Question */}
                <div className="space-y-2">
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                    សកម្មភាពទី២៖ ការអនុវត្តជាក់ស្តែងក្នុងជីវភាពប្រចាំថ្ងៃ (PISA Context)
                  </h4>
                  <div className="border border-slate-300 p-3 rounded-lg text-xs text-slate-700 leading-relaxed bg-slate-50">
                    <p className="mb-2"><strong>សំណួរ៖</strong> {gameData.realWorldPisaContext}</p>
                    <p className="font-semibold text-slate-800">ចម្លើយរបស់សិស្ស៖</p>
                    <div className="h-16 border-b border-dashed border-slate-400 mt-2"></div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition shadow-md cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>បោះពុម្ពសន្លឹកកិច្ចការ (Print A4)</span>
                </button>

                <button
                  type="button"
                  onClick={handleInsertToPlan}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition shadow-md cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>ដាក់ចូលកិច្ចតែងការបង្រៀន</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* FAST BOTTOM AI PROMPT BAR                                                */}
        {/* ========================================================================= */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex-1 min-w-[260px] flex items-center gap-2">
            <span className="text-xs text-slate-400 shrink-0 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>សរសេរ Prompt បង្កើតថ្មី៖</span>
            </span>
            <input
              type="text"
              value={bottomQuickPrompt}
              onChange={(e) => setBottomQuickPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleGenerateFromPrompt(bottomQuickPrompt);
                }
              }}
              placeholder="ឧ. (a+b+c)², ច្បាប់ញូតុន F=ma, ពីតាក័រ, ម៉ូលេគុល H2O, មាឌគូប..."
              className="flex-1 bg-slate-900 border border-slate-700 text-xs text-white rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleGenerateFromPrompt(bottomQuickPrompt)}
              disabled={isGeneratingAI || !bottomQuickPrompt.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs font-bold transition shadow-md cursor-pointer disabled:opacity-40 active:scale-95"
            >
              <Send className={`w-3.5 h-3.5 ${isGeneratingAI ? 'animate-spin' : ''}`} />
              <span>{isGeneratingAI ? 'កំពុងផលិត...' : 'ផលិតដោយ AI'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPromptStudio(true)}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold transition cursor-pointer"
              title="បើកផ្ទាំងជ្រើសរើស Prompt លម្អិត"
            >
              ផ្ទាំង Prompt ពេញលេញ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
