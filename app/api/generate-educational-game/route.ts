import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import {
  EducationalGameData,
  DEFAULT_ALGEBRA_GRID_GAME,
  DEFAULT_PYTHAGORAS_GAME,
  DEFAULT_AB_SQUARE_GAME,
  DEFAULT_CUBE_3D_GAME,
  DEFAULT_PHYSICS_NEWTON_GAME,
  DEFAULT_CHEMISTRY_H2O_GAME,
} from '@/types/educational-game';

export {
  type EducationalGameData,
  DEFAULT_ALGEBRA_GRID_GAME,
  DEFAULT_PYTHAGORAS_GAME,
  DEFAULT_AB_SQUARE_GAME,
  DEFAULT_CUBE_3D_GAME,
  DEFAULT_PHYSICS_NEWTON_GAME,
  DEFAULT_CHEMISTRY_H2O_GAME,
};

function getAiClient() {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      topic = '',
      subject = '',
      grade = '',
      lessonTitle = '',
      subTopic = '',
      customPrompt = '',
      targetType = '',
      presetId = '',
    } = body;

    // Direct preset selection if requested specifically by id
    if (presetId === 'abc_square') {
      return NextResponse.json({ success: true, game: DEFAULT_ALGEBRA_GRID_GAME });
    }
    if (presetId === 'pythagoras') {
      return NextResponse.json({ success: true, game: DEFAULT_PYTHAGORAS_GAME });
    }
    if (presetId === 'ab_square') {
      return NextResponse.json({ success: true, game: DEFAULT_AB_SQUARE_GAME });
    }
    if (presetId === 'cube3d') {
      return NextResponse.json({ success: true, game: DEFAULT_CUBE_3D_GAME });
    }
    if (presetId === 'newton') {
      return NextResponse.json({ success: true, game: DEFAULT_PHYSICS_NEWTON_GAME });
    }
    if (presetId === 'h2o') {
      return NextResponse.json({ success: true, game: DEFAULT_CHEMISTRY_H2O_GAME });
    }

    const requestedQuery = (customPrompt || topic || subTopic || lessonTitle || 'STEM Game').trim();
    const subjectName = subject || 'គណិតវិទ្យា/វិទ្យាសាស្ត្រ';
    const gradeLevel = grade || 'ថ្នាក់ទី១០';

    // Gemini AI Prompt for generation
    const systemPrompt = `
អ្នកគឺជាអ្នកជំនាញគរុកោសល្យជាន់ខ្ពស់ និងអ្នកបង្កើត Interactive STEM Games, រូបភាព 3D Visualizer និង Animated Video Demonstration សម្រាប់សិស្ស-គ្រូនៅកម្ពុជា ស្របតាមស្តង់ដារក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS & PISA)។

ភារកិច្ចរបស់អ្នក៖
ផ្អែកលើសំណើរបស់គ្រូបង្រៀន (User Prompt)៖ "${requestedQuery}"
- មុខវិជ្ជា៖ ${subjectName}
- កម្រិតថ្នាក់៖ ${gradeLevel}
- មេរៀន៖ ${lessonTitle || requestedQuery}

សូមផលិត Interactive Educational Suite ពេញលេញមួយ ដែលរួមមាន៖
១. Game បំពេញចន្លោះ (Fill-in-the-Blank Game)៖ មានរូបមន្តស្នូល និង equationBlanks (យ៉ាងតិច ៣ ទៅ ៦ ចន្លោះ) និង availableAnswerOptions (៦ ទៅ ១២ ចម្លើយសម្រាប់សិស្សជ្រើសរើសចុចបំពេញ)។
២. ម៉ូដែលរូបភាព 3D Visualizer (threeDModel)៖ ផ្ទុក items យ៉ាងតិច ៤ ទៅ ៩ ដុំ/ធាតុ ដែលមានទីតាំងក្នុងលំហ 3D (x, y, z ចន្លោះ -1.0 ដល់ 1.0), ពណ៌ hex color, label, subLabel, និង description។
៣. វីដេអូចលនាបង្រៀន (videoAnimationSteps)៖ យ៉ាងតិច ៥ ជំហានលម្អិត មានចំណងជើង, caption ពន្យល់ និង narration ជាសំឡេងអត្ថាធិប្បាយគរុកោសល្យជាភាសាខ្មែរយ៉ាងរស់រវើក។
៤. បរិបទអនុវត្តជាក់ស្តែងក្នុងជីវភាពកម្ពុជា (realWorldPisaContext)។

ជ្រើសរើស modelType មួយក្នុងចំណោម៖
- "grid3x3" ឬ "grid2x2" (សម្រាប់ពិជគណិត ពន្លាតកន្សោម ឬតារាងគុណ)
- "cube3d" (សម្រាប់ធរណីមាត្រមាឌ គូប ឬប្រលេពីប៉ែតក្នុងលំហ 3D)
- "pythagoras" (សម្រាប់ទ្រឹស្តីបទពីតាក័រ ឬត្រីកោណកែង)
- "physics_vector" (សម្រាប់រូបវិទ្យា កម្លាំង វ៉ិចទ័រ ច្បាប់ញូតុន ច្បាប់អូម ឬថាមពល)
- "science_model" (សម្រាប់គីមីវិទ្យា ម៉ូលេគុល ឬជីវវិទ្យា កោសិកា)
- "fill_blanks" (សម្រាប់ទ្រឹស្តីទូទៅ សមីការ ឬរូបមន្តផ្សេងៗ)

សូមឆ្លើយតបជា JSON តែមួយគត់ (Valid Strict JSON, NO markdown quotes, NO backticks) តាមទម្រង់ខាងក្រោម៖
{
  "title": "ចំណងជើងហ្គេម និងម៉ូដែល (ជាភាសាខ្មែរ ឧ. ច្បាប់ញូតុនទី២ F=ma ឬ (a-b)² ការ៉េ)",
  "subtitle": "ការណែនាំសង្ខេបអំពីរបៀបលេង និងរៀន",
  "subject": "${subjectName}",
  "grade": "${gradeLevel}",
  "conceptFormula": "រូបមន្តស្នូល (ឧ. F = m × a ឬ (a-b)² = a² - 2ab + b²)",
  "expandedResult": "លទ្ធផលពន្លាត ឬសេចក្តីសន្និដ្ឋានពេញលេញ",
  "modelType": "cube3d",
  "chalkboardTheme": true,
  "threeDModel": {
    "shapeType": "blocks",
    "title": "ចំណងជើងម៉ូដែល 3D",
    "description": "ការពិពណ៌នាអំពីម៉ូដែល 3D",
    "items": [
      {
        "id": "item-1",
        "label": "ស្លាកសម្គាល់ (ឧ. a² ឬ F ឬ O)",
        "subLabel": "ការពន្យល់ខ្លី",
        "color": "#e11d48",
        "x": -0.5,
        "y": -0.5,
        "z": 0.0,
        "sizeX": 80,
        "sizeY": 80,
        "sizeZ": 40,
        "shape": "box",
        "description": "ការពិពណ៌នាលម្អិតនៃដុំនេះ"
      }
    ]
  },
  "equationBlanks": [
    {
      "id": "eq-1",
      "prefixText": "អត្ថបទខាងមុខ (ឧ. (a-b)² = )",
      "expectedAnswer": "ចម្លើយត្រឹមត្រូវ (ឧ. a²)",
      "suffixText": "អត្ថបទខាងក្រោយ (ឧ. - )"
    }
  ],
  "availableAnswerOptions": ["ចម្លើយត្រឹមត្រូវ និងចម្លើយបំភ័ន្តសរុប ៨-១២ ចម្លើយ"],
  "videoAnimationSteps": [
    {
      "stepNumber": 1,
      "title": "១. ចំណងជើងជំហានទី១",
      "caption": "ការពន្យល់លើផ្ទាំងគំនូរ",
      "narration": "ពាក្យអត្ថាធិប្បាយជាសំឡេងបង្រៀនរបស់គ្រូ",
      "highlightedElements": ["item-1"]
    }
  ],
  "realWorldPisaContext": "ការអនុវត្តជាក់ស្តែងក្នុងជីវភាព និងសំណង់ ឬបច្ចេកវិទ្យានៅកម្ពុជា"
}
`;

    const ai = getAiClient();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: systemPrompt,
        config: {
          temperature: 0.35,
          responseMimeType: 'application/json',
        },
      });

      if (response?.text) {
        let cleanText = response.text.trim();
        if (cleanText.startsWith('```json')) {
          cleanText = cleanText.replace(/^```json/, '').replace(/```$/, '').trim();
        } else if (cleanText.startsWith('```')) {
          cleanText = cleanText.replace(/^```/, '').replace(/```$/, '').trim();
        }

        const parsed = JSON.parse(cleanText);
        if (parsed && parsed.title && (parsed.equationBlanks || parsed.gridCells || parsed.threeDModel)) {
          const generatedGame: EducationalGameData = {
            id: 'game-ai-' + Date.now(),
            title: parsed.title,
            subtitle: parsed.subtitle || 'ល្បែងសិក្សា និងម៉ូដែល 3D ស្វ័យប្រវត្ត',
            subject: parsed.subject || subjectName,
            grade: parsed.grade || gradeLevel,
            conceptFormula: parsed.conceptFormula || requestedQuery,
            expandedResult: parsed.expandedResult || '',
            modelType: parsed.modelType || (targetType as any) || 'fill_blanks',
            chalkboardTheme: parsed.chalkboardTheme ?? true,
            gridHeaders: parsed.gridHeaders,
            gridCells: parsed.gridCells,
            threeDModel: parsed.threeDModel || {
              shapeType: 'blocks',
              title: parsed.title,
              description: parsed.subtitle,
              items: [
                { id: 'item-1', label: parsed.conceptFormula || 'Item 1', color: '#0284c7', x: 0, y: 0, z: 0, sizeX: 80, sizeY: 80, sizeZ: 40 },
              ],
            },
            pythagorasData: parsed.pythagorasData,
            equationBlanks: Array.isArray(parsed.equationBlanks) && parsed.equationBlanks.length > 0
              ? parsed.equationBlanks
              : [
                  { id: 'eq-1', prefixText: parsed.conceptFormula ? `${parsed.conceptFormula} =` : 'លទ្ធផល =', expectedAnswer: parsed.expandedResult || '1', suffixText: '' },
                ],
            availableAnswerOptions: Array.isArray(parsed.availableAnswerOptions) && parsed.availableAnswerOptions.length > 0
              ? parsed.availableAnswerOptions
              : ['a', 'b', 'c', '1', '2'],
            videoAnimationSteps: Array.isArray(parsed.videoAnimationSteps) && parsed.videoAnimationSteps.length > 0
              ? parsed.videoAnimationSteps
              : [
                  {
                    stepNumber: 1,
                    title: '១. ការណែនាំប្រធានបទ',
                    caption: parsed.subtitle,
                    narration: `ថ្ងៃនេះយើងនឹងសិក្សាអំពី ${parsed.title}`,
                    highlightedElements: ['item-1'],
                  },
                ],
            realWorldPisaContext: parsed.realWorldPisaContext || 'ការអនុវត្តជាក់ស្តែងក្នុងជីវភាពប្រចាំថ្ងៃនៅកម្ពុជា។',
          };

          return NextResponse.json({ success: true, game: generatedGame, isAiGenerated: true });
        }
      }
    } catch (genErr: any) {
      console.warn('[Gemini Game Generation Failed]', genErr?.message || genErr);
    }

    // Smart contextual fallback based on topic query
    const lowerQuery = requestedQuery.toLowerCase();
    if (lowerQuery.includes('ពីតាក័រ') || lowerQuery.includes('pythagor') || lowerQuery.includes('a²+b²=c²') || lowerQuery.includes('ត្រីកោណ')) {
      return NextResponse.json({ success: true, game: DEFAULT_PYTHAGORAS_GAME, isFallback: true });
    }
    if (lowerQuery.includes('គូប') || lowerQuery.includes('cube') || lowerQuery.includes('(a+b)³') || lowerQuery.includes('មាឌ')) {
      return NextResponse.json({ success: true, game: DEFAULT_CUBE_3D_GAME, isFallback: true });
    }
    if (lowerQuery.includes('(a+b)²') || lowerQuery.includes('ការ៉េ ២x២') || lowerQuery.includes('ការ៉េ 2x2')) {
      return NextResponse.json({ success: true, game: DEFAULT_AB_SQUARE_GAME, isFallback: true });
    }
    if (lowerQuery.includes('ញូតុន') || lowerQuery.includes('កម្លាំង') || lowerQuery.includes('f=ma') || lowerQuery.includes('រូបវិទ្យា') || lowerQuery.includes('សំទុះ')) {
      return NextResponse.json({ success: true, game: DEFAULT_PHYSICS_NEWTON_GAME, isFallback: true });
    }
    if (lowerQuery.includes('ទឹក') || lowerQuery.includes('h2o') || lowerQuery.includes('គីមី') || lowerQuery.includes('ម៉ូលេគុល') || lowerQuery.includes('ចំណង')) {
      return NextResponse.json({ success: true, game: DEFAULT_CHEMISTRY_H2O_GAME, isFallback: true });
    }

    return NextResponse.json({ success: true, game: DEFAULT_ALGEBRA_GRID_GAME, isFallback: true });
  } catch (error: any) {
    console.error('Error generating educational game:', error);
    return NextResponse.json({
      success: true,
      game: DEFAULT_ALGEBRA_GRID_GAME,
      isFallback: true,
    });
  }
}
