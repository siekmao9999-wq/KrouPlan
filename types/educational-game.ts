export interface EducationalGameData {
  id: string;
  title: string;
  subtitle: string;
  subject: string;
  grade: string;
  conceptFormula: string;
  expandedResult: string;
  modelType: 'grid3x3' | 'grid2x2' | 'pythagoras' | 'cube3d' | 'physics_vector' | 'fill_blanks' | 'science_model';
  chalkboardTheme: boolean;
  gridHeaders?: {
    rowLabels: string[];
    colLabels: string[];
  };
  gridCells?: Array<{
    id: string;
    row: number;
    col: number;
    expectedTerm: string;
    displayTerm: string;
    color: string;
    isInitialBlank?: boolean;
    explanation: string;
  }>;
  pythagorasData?: {
    a: number;
    b: number;
    c: number;
    arrangement: 1 | 2;
    labels: {
      aSquare: string;
      bSquare: string;
      cSquare: string;
      triangle: string;
    };
  };
  threeDModel?: {
    shapeType: 'blocks' | 'cube3d' | 'molecule' | 'vectors' | 'cylinder' | 'pyramid' | 'science_model';
    title: string;
    description: string;
    items: Array<{
      id: string;
      label: string;
      subLabel?: string;
      color: string;
      x: number; // 3D coordinates (-100 to 100)
      y: number;
      z: number;
      sizeX?: number;
      sizeY?: number;
      sizeZ?: number;
      shape?: 'box' | 'sphere' | 'cylinder';
      description?: string;
    }>;
  };
  equationBlanks: Array<{
    id: string;
    prefixText?: string;
    expectedAnswer: string;
    suffixText?: string;
    placeholder?: string;
  }>;
  availableAnswerOptions: string[];
  videoAnimationSteps: Array<{
    stepNumber: number;
    title: string;
    caption: string;
    narration: string;
    highlightedElements: string[];
    diagramNote?: string;
  }>;
  realWorldPisaContext: string;
}

export const DEFAULT_ALGEBRA_GRID_GAME: EducationalGameData = {
  id: 'game-algebra-abc-square',
  title: '(a+b+c)²',
  subtitle: 'ពន្លាត (a+b+c)² តាមម៉ូដែលតារាងក្រឡាដូចខាងក្រោម',
  subject: 'គណិតវិទ្យា',
  grade: 'ថ្នាក់ទី៩-១០',
  conceptFormula: '(a + b + c)²',
  expandedResult: '= a² + b² + c² + 2ab + 2ac + 2bc',
  modelType: 'grid3x3',
  chalkboardTheme: true,
  gridHeaders: {
    rowLabels: ['a', 'b', 'c'],
    colLabels: ['a', 'b', 'c'],
  },
  gridCells: [
    { id: 'cell-0-0', row: 0, col: 0, expectedTerm: 'a²', displayTerm: 'a²', color: '#e11d48', isInitialBlank: false, explanation: 'a × a = a² (ការ៉េពណ៌ក្រហម)' },
    { id: 'cell-0-1', row: 0, col: 1, expectedTerm: 'ab', displayTerm: 'ab', color: '#eab308', isInitialBlank: true, explanation: 'a × b = ab (ចតុកោណកែងពណ៌លឿង)' },
    { id: 'cell-0-2', row: 0, col: 2, expectedTerm: 'ac', displayTerm: 'ac', color: '#a855f7', isInitialBlank: true, explanation: 'a × c = ac (ចតុកោណកែងពណ៌ស្វាយ)' },
    { id: 'cell-1-0', row: 1, col: 0, expectedTerm: 'ab', displayTerm: 'ab', color: '#eab308', isInitialBlank: false, explanation: 'b × a = ab (ចតុកោណកែងពណ៌លឿង)' },
    { id: 'cell-1-1', row: 1, col: 1, expectedTerm: 'b²', displayTerm: 'b²', color: '#22c55e', isInitialBlank: true, explanation: 'b × b = b² (ការ៉េពណ៌បៃតង)' },
    { id: 'cell-1-2', row: 1, col: 2, expectedTerm: 'bc', displayTerm: 'bc', color: '#06b6d4', isInitialBlank: true, explanation: 'b × c = bc (ចតុកោណកែងពណ៌ផ្ទៃមេឃ)' },
    { id: 'cell-2-0', row: 2, col: 0, expectedTerm: 'ac', displayTerm: 'ac', color: '#a855f7', isInitialBlank: false, explanation: 'c × a = ac (ចតុកោណកែងពណ៌ស្វាយ)' },
    { id: 'cell-2-1', row: 2, col: 1, expectedTerm: 'bc', displayTerm: 'bc', color: '#06b6d4', isInitialBlank: false, explanation: 'c × b = bc (ចតុកោណកែងពណ៌ផ្ទៃមេឃ)' },
    { id: 'cell-2-2', row: 2, col: 2, expectedTerm: 'c²', displayTerm: 'c²', color: '#0284c7', isInitialBlank: true, explanation: 'c × c = c² (ការ៉េពណ៌ខៀវ)' },
  ],
  threeDModel: {
    shapeType: 'blocks',
    title: 'ម៉ូដែល 3D កម្រាលក្រឡា ៩ ផ្ទាំង',
    description: 'បំបែកជា ៩ ផ្ទាំង 3D៖ a², b², c² និង 2ab, 2ac, 2bc',
    items: [
      { id: '3d-1', label: 'a²', color: '#e11d48', x: -1, y: -1, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ការ៉េ a² (ក្រហម)' },
      { id: '3d-2', label: 'ab', color: '#eab308', x: 0, y: -1, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ចតុកោណកែង ab (លឿង)' },
      { id: '3d-3', label: 'ac', color: '#a855f7', x: 1, y: -1, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ចតុកោណកែង ac (ស្វាយ)' },
      { id: '3d-4', label: 'ab', color: '#eab308', x: -1, y: 0, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ចតុកោណកែង ab (លឿង)' },
      { id: '3d-5', label: 'b²', color: '#22c55e', x: 0, y: 0, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ការ៉េ b² (បៃតង)' },
      { id: '3d-6', label: 'bc', color: '#06b6d4', x: 1, y: 0, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ចតុកោណកែង bc (ផ្ទៃមេឃ)' },
      { id: '3d-7', label: 'ac', color: '#a855f7', x: -1, y: 1, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ចតុកោណកែង ac (ស្វាយ)' },
      { id: '3d-8', label: 'bc', color: '#06b6d4', x: 0, y: 1, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ចតុកោណកែង bc (ផ្ទៃមេឃ)' },
      { id: '3d-9', label: 'c²', color: '#0284c7', x: 1, y: 1, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ការ៉េ c² (ខៀវ)' },
    ],
  },
  equationBlanks: [
    { id: 'eq-1', prefixText: '(a+b+c)² =', expectedAnswer: 'a²', suffixText: '+' },
    { id: 'eq-2', prefixText: '', expectedAnswer: 'b²', suffixText: '+' },
    { id: 'eq-3', prefixText: '', expectedAnswer: 'c²', suffixText: '+' },
    { id: 'eq-4', prefixText: '', expectedAnswer: '2ab', suffixText: '+' },
    { id: 'eq-5', prefixText: '', expectedAnswer: '2ac', suffixText: '+' },
    { id: 'eq-6', prefixText: '', expectedAnswer: '2bc', suffixText: '' },
  ],
  availableAnswerOptions: ['a²', 'b²', 'c²', 'ab', 'ac', 'bc', '2ab', '2ac', '2bc', '3abc', 'abc'],
  videoAnimationSteps: [
    {
      stepNumber: 1,
      title: '១. ការ៉េធំប្រវែងជ្រុង (a+b+c)',
      caption: 'ចាប់ផ្តើមពីការ៉េធំមួយដែលមានរង្វាស់ជ្រុងសរុបស្មើ (a + b + c) ដូច្នេះផ្ទៃសរុបគឺ (a+b+c)²',
      narration: 'ចូរពិនិត្យការ៉េធំដែលមានជ្រុងបណ្តោយស្មើ a + b + c',
      highlightedElements: ['board-outline', '3d-1', '3d-2', '3d-3'],
    },
    {
      stepNumber: 2,
      title: '២. បែងចែកជ្រុងជា ៣ កំណាត់ a, b, c',
      caption: 'បែងចែកជ្រុងទាំងសងខាងជា ៣ ផ្នែករៀងគ្នា៖ ប្រវែង a, ប្រវែង b, និងប្រវែង c',
      narration: 'បំបែកជ្រុងតាមបណ្តោយ និងទទឹងជាកូនជ្រុង a, b, c បង្កើតបានជា ៩ ក្រឡា',
      highlightedElements: ['headers-row', 'headers-col'],
    },
    {
      stepNumber: 3,
      title: '៣. គណនាផ្ទៃការ៉េ ៣ ផ្ទាំង៖ a², b², c²',
      caption: 'នៅតាមអង្កត់ទ្រូង យើងទទួលបានការ៉េ ៣ ផ្ទាំង៖ a² (ក្រហម), b² (បៃតង), c² (ខៀវ)',
      narration: 'ផ្ទៃការ៉េទាំងបីនៅតាមអង្កត់ទ្រូងគឺ a² បូក b² បូក c²',
      highlightedElements: ['cell-0-0', 'cell-1-1', 'cell-2-2', '3d-1', '3d-5', '3d-9'],
    },
    {
      stepNumber: 4,
      title: '៤. ផ្គុំចតុកោណកែងស្មើគ្នា៖ 2ab + 2ac + 2bc',
      caption: 'ផ្ទៃសេសសល់ជាគូស្មើគ្នា៖ ab ចំនួន ២, ac ចំនួន ២, និង bc ចំនួន ២',
      narration: 'យើងឃើញថា ab មានពីរផ្ទាំង ac មានពីរផ្ទាំង និង bc មានពីរផ្ទាំង',
      highlightedElements: ['cell-0-1', 'cell-1-0', 'cell-0-2', 'cell-2-0', 'cell-1-2', 'cell-2-1', '3d-2', '3d-4', '3d-3', '3d-7', '3d-6', '3d-8'],
    },
    {
      stepNumber: 5,
      title: '៥. រូបមន្តពន្លាតពេញលេញ (Conclusion)',
      caption: 'សរុបផ្ទៃក្រឡាទាំងអស់៖ (a+b+c)² = a² + b² + c² + 2ab + 2ac + 2bc',
      narration: 'ដូច្នេះ រូបមន្តពន្លាតគឺ (a+b+c)² = a² + b² + c² + 2ab + 2ac + 2bc!',
      highlightedElements: ['formula-banner'],
    },
  ],
  realWorldPisaContext: 'ការគណនាផ្ទៃក្រឡាដីឡូតិ៍សាងសង់អាគារពហុមុខងារនៅកម្ពុជា ដែលបែងចែកជា ៣ តំបន់៖ តំបន់លំនៅឋាន (a), តំបន់សួនច្បារ (b), និងចំណតរថយន្ត (c)។',
};

export const DEFAULT_PYTHAGORAS_GAME: EducationalGameData = {
  id: 'game-pythagoras-proof',
  title: 'WHY DOES a² + b² = c²?',
  subtitle: 'SAME 4 TRIANGLES • TWO ARRANGEMENTS (ទ្រឹស្តីបទពីតាក័រ)',
  subject: 'គណិតវិទ្យា',
  grade: 'ថ្នាក់ទី៨-៩',
  conceptFormula: 'a² + b² = c²',
  expandedResult: 'ផ្ទៃការ៉េលើអ៊ីប៉ូតេនុស = ផលបូកផ្ទៃការ៉េលើជ្រុងជាប់មុំកែង',
  modelType: 'pythagoras',
  chalkboardTheme: true,
  pythagorasData: {
    a: 3,
    b: 4,
    c: 5,
    arrangement: 1,
    labels: {
      aSquare: 'a²',
      bSquare: 'b²',
      cSquare: 'c²',
      triangle: '½ab',
    },
  },
  threeDModel: {
    shapeType: 'blocks',
    title: 'ទ្រឹស្តីបទពីតាក័រក្នុងលំហ',
    description: 'ការ៉េលើអ៊ីប៉ូតេនុស c² ស្មើផលបូកការ៉េលើជ្រុងជាប់មុំកែង a² + b²',
    items: [
      { id: 'pyth-3d-1', label: 'c²', color: '#0284c7', x: 0, y: 0, z: 20, sizeX: 120, sizeY: 120, sizeZ: 40, description: 'ការ៉េលើអ៊ីប៉ូតេនុស c²' },
      { id: 'pyth-3d-2', label: 'a²', color: '#e11d48', x: -1, y: 1, z: 0, sizeX: 80, sizeY: 80, sizeZ: 30, description: 'ការ៉េ a² លើជ្រុងជាប់មុំកែង' },
      { id: 'pyth-3d-3', label: 'b²', color: '#10b981', x: 1, y: 1, z: 0, sizeX: 100, sizeY: 100, sizeZ: 30, description: 'ការ៉េ b² លើជ្រុងជាប់មុំកែង' },
    ],
  },
  equationBlanks: [
    { id: 'pyth-1', prefixText: 'ផ្ទៃការ៉េធំ (a+b)² = 4 × (½ab) +', expectedAnswer: 'c²', suffixText: '' },
    { id: 'pyth-2', prefixText: 'ពេលតម្រៀបឡើងវិញ ផ្ទៃសេសសល់គឺ', expectedAnswer: 'a²', suffixText: '+' },
    { id: 'pyth-3', prefixText: '', expectedAnswer: 'b²', suffixText: '' },
    { id: 'pyth-4', prefixText: 'សន្និដ្ឋានចុងក្រោយ៖ a² + b² =', expectedAnswer: 'c²', suffixText: '✓' },
  ],
  availableAnswerOptions: ['c²', 'a²', 'b²', '2ab', 'ab', 'c', 'a+b', '4ab'],
  videoAnimationSteps: [
    {
      stepNumber: 1,
      title: '១. ការ៉េធំទំហំ (a+b) × (a+b)',
      caption: 'ពិនិត្យការ៉េធំដែលមានប្រវែងជ្រុងសរុប (a+b)។ ផ្ទៃក្រឡាសរុបគឺ (a+b)²។',
      narration: 'ការ៉េធំមានប្រវែងជ្រុង a+b ផ្ទៃសរុបគឺ (a+b) ការ៉េ',
      highlightedElements: ['outer-box', 'pyth-3d-1'],
    },
    {
      stepNumber: 2,
      title: '២. រៀបត្រីកោណកែងដូចគ្នាទាំង ៤ នៅជ្រុងនីមួយៗ',
      caption: 'ដាក់ត្រីកោណកែងដូចគ្នា ៤ (ពណ៌ខៀវ ផ្កាឈូក លឿង បៃតង) នៅតាមជ្រុងទាំង ៤។',
      narration: 'ត្រីកោណកែង ៤ មានជ្រុង a, b និងអ៊ីប៉ូតេនុស c',
      highlightedElements: ['tri-1', 'tri-2', 'tri-3', 'tri-4'],
    },
    {
      stepNumber: 3,
      title: '៣. ផ្ទៃកណ្តាលដែលនៅសល់គឺការ៉េ c²',
      caption: 'ចន្លោះប្រហោងនៅចំកណ្តាលគឺជាការ៉េមានជ្រុង c ដែលមានផ្ទៃក្រឡាស្មើ c²។',
      narration: 'ចន្លោះកណ្តាលគឺជាការ៉េជ្រុង c ដែលមានផ្ទៃ c²',
      highlightedElements: ['center-c2', 'pyth-3d-1'],
    },
    {
      stepNumber: 4,
      title: '៤. បំប្លែងទីតាំងត្រីកោណទាំង ៤ (Arrangement 2)',
      caption: 'រៀបត្រីកោណទាំង ៤ ផ្គុំជាចតុកោណកែង ២ ផ្ទាំង។ ផ្ទៃនៅសល់បែកជាការ៉េ a² និង b²!',
      narration: 'ពេលរំកិលត្រីកោណទាំង ៤ ផ្ទៃសេសសល់បែកចេញជា a² និង b²',
      highlightedElements: ['square-a2', 'square-b2', 'pyth-3d-2', 'pyth-3d-3'],
    },
    {
      stepNumber: 5,
      title: '៥. សេចក្តីសន្និដ្ឋានទ្រឹស្តីបទពីតាក័រ',
      caption: 'ដោយសារផ្ទៃសរុប និងត្រីកោណទាំង ៤ ដូចគ្នា នាំឱ្យ៖ a² + b² = c²!',
      narration: 'ដូច្នេះ a² បូក b² ស្មើនឹង c² យ៉ាងពិតប្រាកដ!',
      highlightedElements: ['conclusion-banner'],
    },
  ],
  realWorldPisaContext: 'ការវាស់កម្ពស់ប្រាសាទអង្គរវត្ត និងការវាស់ខ្នាតសាងសង់ជម្រាលដំបូលផ្ទះប្រពៃណីខ្មែរ ដោយប្រើទ្រឹស្តីបទពីតាក័រ ដើម្បីធានាលំនឹងសំណង់រឹងមាំ។',
};

export const DEFAULT_AB_SQUARE_GAME: EducationalGameData = {
  id: 'game-ab-square',
  title: '(a+b)²',
  subtitle: 'ពន្លាត (a+b)² តាមម៉ូដែលតារាងក្រឡា ២x២',
  subject: 'គណិតវិទ្យា',
  grade: 'ថ្នាក់ទី៨-៩',
  conceptFormula: '(a + b)²',
  expandedResult: '= a² + 2ab + b²',
  modelType: 'grid2x2',
  chalkboardTheme: true,
  gridHeaders: {
    rowLabels: ['a', 'b'],
    colLabels: ['a', 'b'],
  },
  gridCells: [
    { id: 'cell-0-0', row: 0, col: 0, expectedTerm: 'a²', displayTerm: 'a²', color: '#e11d48', isInitialBlank: false, explanation: 'a × a = a²' },
    { id: 'cell-0-1', row: 0, col: 1, expectedTerm: 'ab', displayTerm: 'ab', color: '#eab308', isInitialBlank: true, explanation: 'a × b = ab' },
    { id: 'cell-1-0', row: 1, col: 0, expectedTerm: 'ab', displayTerm: 'ab', color: '#eab308', isInitialBlank: true, explanation: 'b × a = ab' },
    { id: 'cell-1-1', row: 1, col: 1, expectedTerm: 'b²', displayTerm: 'b²', color: '#22c55e', isInitialBlank: false, explanation: 'b × b = b²' },
  ],
  threeDModel: {
    shapeType: 'blocks',
    title: 'ម៉ូដែល 3D កម្រាល ២x២',
    description: 'បំបែកជា ៤ ដុំ 3D៖ a², b², និង ab ចំនួន ២',
    items: [
      { id: '3d-ab-1', label: 'a²', color: '#e11d48', x: -0.6, y: -0.6, z: 0, sizeX: 90, sizeY: 90, sizeZ: 35, description: 'ការ៉េ a² (ក្រហម)' },
      { id: '3d-ab-2', label: 'ab', color: '#eab308', x: 0.6, y: -0.6, z: 0, sizeX: 90, sizeY: 90, sizeZ: 35, description: 'ចតុកោណកែង ab (លឿង)' },
      { id: '3d-ab-3', label: 'ab', color: '#eab308', x: -0.6, y: 0.6, z: 0, sizeX: 90, sizeY: 90, sizeZ: 35, description: 'ចតុកោណកែង ab (លឿង)' },
      { id: '3d-ab-4', label: 'b²', color: '#22c55e', x: 0.6, y: 0.6, z: 0, sizeX: 90, sizeY: 90, sizeZ: 35, description: 'ការ៉េ b² (បៃតង)' },
    ],
  },
  equationBlanks: [
    { id: 'eq-ab-1', prefixText: '(a+b)² =', expectedAnswer: 'a²', suffixText: '+' },
    { id: 'eq-ab-2', prefixText: '', expectedAnswer: '2ab', suffixText: '+' },
    { id: 'eq-ab-3', prefixText: '', expectedAnswer: 'b²', suffixText: '' },
  ],
  availableAnswerOptions: ['a²', 'b²', '2ab', 'ab', 'a+b', '2a', '2b', 'a²b'],
  videoAnimationSteps: [
    { stepNumber: 1, title: '១. ការ៉េជ្រុង (a+b)', caption: 'ការ៉េធំមានប្រវែងជ្រុង (a+b) ផ្ទៃសរុប (a+b)²', narration: 'ការ៉េធំមានប្រវែងជ្រុង a+b', highlightedElements: ['cell-0-0', '3d-ab-1'] },
    { stepNumber: 2, title: '២. បែងចែកជ្រុង a និង b', caption: 'បែងចែកជា ២ ផ្នែក a និង b ទទួលបាន ៤ ក្រឡា', narration: 'បែងចែកជាពីរចំណែក a និង b', highlightedElements: ['cell-0-1', 'cell-1-0', '3d-ab-2', '3d-ab-3'] },
    { stepNumber: 3, title: '៣. គណនាផ្ទៃក្រឡានីមួយៗ', caption: 'a² (ក្រហម), b² (បៃតង), និង ab ២ ផ្ទាំង (លឿង)', narration: 'ផ្ទៃគឺ a² បូក 2ab បូក b²', highlightedElements: ['cell-1-1', '3d-ab-4'] },
    { stepNumber: 4, title: '៤. សន្និដ្ឋានរូបមន្ត', caption: '(a+b)² = a² + 2ab + b²', narration: 'ដូច្នេះ (a+b)² = a² + 2ab + b²', highlightedElements: ['formula'] },
  ],
  realWorldPisaContext: 'ការវាស់ខ្នាតផ្ទៃក្រឡាកម្រាលឥដ្ឋការ៉ូសាលារៀន ដែលផ្គុំពីការ៉ូទំហំ a និង b។',
};

export const DEFAULT_CUBE_3D_GAME: EducationalGameData = {
  id: 'game-cube-3d',
  title: '(a+b)³ ម៉ូដែលគូប 3D',
  subtitle: 'ពន្លាត (a+b)³ ជា ៨ ដុំធរណីមាត្រក្នុងលំហ 3D (Solid Geometry)',
  subject: 'គណិតវិទ្យា',
  grade: 'ថ្នាក់ទី៩-១០',
  conceptFormula: '(a + b)³',
  expandedResult: '= a³ + 3a²b + 3ab² + b³',
  modelType: 'cube3d',
  chalkboardTheme: true,
  threeDModel: {
    shapeType: 'cube3d',
    title: 'គូប 3D បំបែកជា ៨ ដុំក្នុងលំហ',
    description: 'មាឌគូបធំ (a+b)³ = a³ (១ដុំ) + 3a²b (៣ដុំ) + 3ab² (៣ដុំ) + b³ (១ដុំ)',
    items: [
      { id: 'cube-a3', label: 'a³', color: '#e11d48', x: -0.6, y: -0.6, z: -0.6, sizeX: 80, sizeY: 80, sizeZ: 80, description: 'គូបតូច a³ (ក្រហម)' },
      { id: 'cube-a2b-1', label: 'a²b', color: '#f59e0b', x: 0.6, y: -0.6, z: -0.6, sizeX: 80, sizeY: 80, sizeZ: 50, description: 'ប្រលេពីប៉ែត a²b (ទឹកក្រូច ១)' },
      { id: 'cube-a2b-2', label: 'a²b', color: '#f59e0b', x: -0.6, y: 0.6, z: -0.6, sizeX: 80, sizeY: 80, sizeZ: 50, description: 'ប្រលេពីប៉ែត a²b (ទឹកក្រូច ២)' },
      { id: 'cube-a2b-3', label: 'a²b', color: '#f59e0b', x: -0.6, y: -0.6, z: 0.6, sizeX: 80, sizeY: 80, sizeZ: 50, description: 'ប្រលេពីប៉ែត a²b (ទឹកក្រូច ៣)' },
      { id: 'cube-ab2-1', label: 'ab²', color: '#06b6d4', x: 0.6, y: 0.6, z: -0.6, sizeX: 50, sizeY: 50, sizeZ: 80, description: 'ប្រលេពីប៉ែត ab² (ផ្ទៃមេឃ ១)' },
      { id: 'cube-ab2-2', label: 'ab²', color: '#06b6d4', x: 0.6, y: -0.6, z: 0.6, sizeX: 50, sizeY: 50, sizeZ: 80, description: 'ប្រលេពីប៉ែត ab² (ផ្ទៃមេឃ ២)' },
      { id: 'cube-ab2-3', label: 'ab²', color: '#06b6d4', x: -0.6, y: 0.6, z: 0.6, sizeX: 50, sizeY: 50, sizeZ: 80, description: 'ប្រលេពីប៉ែត ab² (ផ្ទៃមេឃ ៣)' },
      { id: 'cube-b3', label: 'b³', color: '#10b981', x: 0.6, y: 0.6, z: 0.6, sizeX: 50, sizeY: 50, sizeZ: 50, description: 'គូបតូច b³ (បៃតង)' },
    ],
  },
  equationBlanks: [
    { id: 'eq-cube-1', prefixText: '(a+b)³ =', expectedAnswer: 'a³', suffixText: '+' },
    { id: 'eq-cube-2', prefixText: '', expectedAnswer: '3a²b', suffixText: '+' },
    { id: 'eq-cube-3', prefixText: '', expectedAnswer: '3ab²', suffixText: '+' },
    { id: 'eq-cube-4', prefixText: '', expectedAnswer: 'b³', suffixText: '' },
  ],
  availableAnswerOptions: ['a³', 'b³', '3a²b', '3ab²', 'a²b', 'ab²', '3abc', '6ab', 'a+b'],
  videoAnimationSteps: [
    { stepNumber: 1, title: '១. គូបធំមាឌ (a+b)³', caption: 'គូបធំមួយមានប្រវែងជ្រុង (a+b) មាឌសរុបគឺ (a+b)³', narration: 'គូបធំជ្រុង a+b មាឌសរុបស្មើ (a+b) ស្វ័យគុណ ៣', highlightedElements: ['cube-a3', 'cube-b3'] },
    { stepNumber: 2, title: '២. បំបែកជា ៨ ដុំ 3D', caption: 'កាត់គូបជា ៨ ដុំធរណីមាត្រតូចៗក្នុងលំហ', narration: 'កាត់គូបធំជា ៨ ដុំតូចៗ', highlightedElements: ['cube-a2b-1', 'cube-ab2-1'] },
    { stepNumber: 3, title: '៣. កំណត់មាឌគូបតូចៗ a³ និង b³', caption: 'គូបតូច a³ ចំនួន ១ ដុំ និងគូបតូច b³ ចំនួន ១ ដុំ', narration: 'មាឌគូបតូច a³ និង b³', highlightedElements: ['cube-a3', 'cube-b3'] },
    { stepNumber: 4, title: '៤. កំណត់មាឌប្រលេពីប៉ែត 3a²b និង 3ab²', caption: 'ប្រលេពីប៉ែតកែង a²b ចំនួន ៣ ដុំ និង ab² ចំនួន ៣ ដុំ', narration: 'មាន 3a²b ចំនួន ៣ ដុំ និង 3ab² ចំនួន ៣ ដុំ', highlightedElements: ['cube-a2b-1', 'cube-a2b-2', 'cube-a2b-3', 'cube-ab2-1', 'cube-ab2-2', 'cube-ab2-3'] },
    { stepNumber: 5, title: '៥. សរុបមាឌ (a+b)³', caption: '(a+b)³ = a³ + 3a²b + 3ab² + b³', narration: 'សរុបគឺ a³ បូក 3a²b បូក 3ab² បូក b³', highlightedElements: ['formula'] },
  ],
  realWorldPisaContext: 'ការគណនាមាឌធុងស្តុកទឹកភ្លៀង និងអាងចម្រោះទឹកស្អាតតាមបែបវិស្វកម្មសំណង់។',
};

export const DEFAULT_PHYSICS_NEWTON_GAME: EducationalGameData = {
  id: 'game-physics-newton',
  title: 'ច្បាប់ញូតុនទី២៖ F = m × a',
  subtitle: 'ទំនាក់ទំនងរវាង កម្លាំង (F), ម៉ាស (m) និង សំទុះ (a) ក្នុងរូបវិទ្យា',
  subject: 'រូបវិទ្យា',
  grade: 'ថ្នាក់ទី១០',
  conceptFormula: 'F = m × a',
  expandedResult: 'កម្លាំងផ្គួប F (N) = ម៉ាស m (kg) × សំទុះ a (m/s²)',
  modelType: 'physics_vector',
  chalkboardTheme: true,
  threeDModel: {
    shapeType: 'vectors',
    title: 'វ៉ិចទ័រកម្លាំង និងចលនាក្នុងលំហ',
    description: 'វ៉ិចទ័រកម្លាំង F, ម៉ាសរថយន្ត m និងវ៉ិចទ័រសំទុះ a',
    items: [
      { id: 'vec-f', label: 'F (កម្លាំង)', color: '#ef4444', x: 1, y: 0, z: 0, sizeX: 120, sizeY: 40, sizeZ: 40, description: 'វ៉ិចទ័រកម្លាំង F (ញូតុន N)' },
      { id: 'vec-m', label: 'm (ម៉ាស)', color: '#3b82f6', x: 0, y: 0, z: 0, sizeX: 80, sizeY: 80, sizeZ: 80, description: 'ម៉ាសអង្គធាតុ m (kg)' },
      { id: 'vec-a', label: 'a (សំទុះ)', color: '#10b981', x: 0.8, y: 0, z: 0.3, sizeX: 100, sizeY: 30, sizeZ: 30, description: 'វ៉ិចទ័រសំទុះ a (m/s²)' },
      { id: 'vec-n', label: 'N (កម្លាំងប្រតិកម្ម)', color: '#a855f7', x: 0, y: 1, z: 0, sizeX: 40, sizeY: 100, sizeZ: 40, description: 'កម្លាំងប្រតិកម្មកែង' },
      { id: 'vec-p', label: 'P (ទម្ងន់ P=mg)', color: '#f59e0b', x: 0, y: -1, z: 0, sizeX: 40, sizeY: 100, sizeZ: 40, description: 'ទម្ងន់ទាញចុះក្រោម P=mg' },
    ],
  },
  equationBlanks: [
    { id: 'eq-newton-1', prefixText: 'កម្លាំង F =', expectedAnswer: 'm', suffixText: '×' },
    { id: 'eq-newton-2', prefixText: '', expectedAnswer: 'a', suffixText: '' },
    { id: 'eq-newton-3', prefixText: 'ពេលទាញរកសំទុះ៖ a =', expectedAnswer: 'F / m', suffixText: '' },
    { id: 'eq-newton-4', prefixText: 'ខ្នាតអន្តរជាតិ (SI) នៃ F គឺ', expectedAnswer: 'N', suffixText: '(Newton)' },
  ],
  availableAnswerOptions: ['m', 'a', 'F / m', 'N', 'm / F', 'kg', 'm/s²', 'v', 'P'],
  videoAnimationSteps: [
    { stepNumber: 1, title: '១. អង្គធាតុមានម៉ាស m នៅលើប្លង់ដេក', caption: 'រថយន្ត ឬប្រអប់មានម៉ាស m (គិតជា kg) ស្ថិតនៅលើផ្លូវ', narration: 'អង្គធាតុមានម៉ាស m ស្ថិតនៅលើប្លង់', highlightedElements: ['vec-m'] },
    { stepNumber: 2, title: '២. មានកម្លាំង F អូសទាញទៅមុខ', caption: 'កម្លាំង F មានទិសដៅទៅមុខ ធ្វើឱ្យអង្គធាតុផ្លាស់ប្តូរចលនា', narration: 'កម្លាំង F មានទិសដៅរុញទៅមុខ', highlightedElements: ['vec-f'] },
    { stepNumber: 3, title: '៣. កើតមានសំទុះ a ស្របតាមទិសដៅ F', caption: 'សំទុះ a មានទិសដៅដូចគ្នាជាមួយកម្លាំង F ជានិច្ច', narration: 'សំទុះ a កើតឡើងស្របតាមទិសដៅកម្លាំង F', highlightedElements: ['vec-a'] },
    { stepNumber: 4, title: '៤. ផលធៀបរវាង F, m និង a', caption: 'បើ F កើនឡើង a កើនឡើង; បើ m កើនឡើង a ថយចុះ', narration: 'កម្លាំងកាន់តែខ្លាំង សំទុះកាន់តែធំ', highlightedElements: ['vec-f', 'vec-m', 'vec-a'] },
    { stepNumber: 5, title: '៥. សន្និដ្ឋានរូបមន្ត F = m × a', caption: 'ច្បាប់ទី២ញូតុន៖ F = m × a ឬ ΣF = ma', narration: 'ដូច្នេះ កម្លាំងផ្គួប F ស្មើ ម៉ាស m គុណនឹងសំទុះ a', highlightedElements: ['formula'] },
  ],
  realWorldPisaContext: 'ការគណនាចម្ងាយជាន់ហ្វ្រាំង និងប្រព័ន្ធសុវត្ថិភាពរថយន្តក្នុងការបើកបរតាមផ្លូវជាតិនៅកម្ពុជា។',
};

export const DEFAULT_CHEMISTRY_H2O_GAME: EducationalGameData = {
  id: 'game-chemistry-h2o',
  title: 'ម៉ូលេគុលទឹក H₂O & ចំណងកូវ៉ាឡង់ 3D',
  subtitle: 'រចនាសម្ព័ន្ធអាតូម 3D និងចំណងគីមីរវាង H និង O',
  subject: 'គីមីវិទ្យា',
  grade: 'ថ្នាក់ទី៩-១១',
  conceptFormula: '2H₂ + O₂ → 2H₂O',
  expandedResult: 'អាតូមអុកស៊ីសែន O (១) + អាតូមអ៊ីដ្រូសែន H (២) មុំ ១០៤.៥°',
  modelType: 'science_model',
  chalkboardTheme: true,
  threeDModel: {
    shapeType: 'molecule',
    title: 'រចនាសម្ព័ន្ធម៉ូលេគុល H₂O 3D',
    description: 'អាតូម Oxygen (ក្រហម) នៅចំកណ្តាល និង Hydrogen (ស/ផ្ទៃមេឃ) ២ នៅសងខាងមុំ ១០៤.៥°',
    items: [
      { id: 'mol-o', label: 'O (Oxygen)', color: '#ef4444', x: 0, y: 0.2, z: 0, sizeX: 90, sizeY: 90, sizeZ: 90, shape: 'sphere', description: 'អាតូម Oxygen (បន្ទុកអវិជ្ជមានបន្តិច δ-)' },
      { id: 'mol-h1', label: 'H (Hydrogen 1)', color: '#38bdf8', x: -0.7, y: -0.5, z: 0, sizeX: 55, sizeY: 55, sizeZ: 55, shape: 'sphere', description: 'អាតូម Hydrogen ១ (បន្ទុកវិជ្ជមាន δ+)' },
      { id: 'mol-h2', label: 'H (Hydrogen 2)', color: '#38bdf8', x: 0.7, y: -0.5, z: 0, sizeX: 55, sizeY: 55, sizeZ: 55, shape: 'sphere', description: 'អាតូម Hydrogen ២ (បន្ទុកវិជ្ជមាន δ+)' },
      { id: 'mol-bond1', label: 'ចំណង O-H', color: '#cbd5e1', x: -0.35, y: -0.15, z: 0, sizeX: 30, sizeY: 30, sizeZ: 30, description: 'ចំណងកូវ៉ាឡង់ប៉ូលែរ' },
      { id: 'mol-bond2', label: 'ចំណង O-H', color: '#cbd5e1', x: 0.35, y: -0.15, z: 0, sizeX: 30, sizeY: 30, sizeZ: 30, description: 'ចំណងកូវ៉ាឡង់ប៉ូលែរ' },
    ],
  },
  equationBlanks: [
    { id: 'eq-chem-1', prefixText: 'សមីការប្រតិកម្ម៖ 2H₂ +', expectedAnswer: 'O₂', suffixText: '→' },
    { id: 'eq-chem-2', prefixText: '', expectedAnswer: '2H₂O', suffixText: '' },
    { id: 'eq-chem-3', prefixText: 'មុំរវាងចំណង H-O-H គឺប្រហែល', expectedAnswer: '104.5°', suffixText: '' },
    { id: 'eq-chem-4', prefixText: 'ប្រភេទចំណងរវាង H និង O គឺចំណង', expectedAnswer: 'កូវ៉ាឡង់', suffixText: '' },
  ],
  availableAnswerOptions: ['O₂', '2H₂O', '104.5°', 'កូវ៉ាឡង់', 'អ៊ីយ៉ុង', 'CO₂', '180°', 'H₂O'],
  videoAnimationSteps: [
    { stepNumber: 1, title: '១. ឧស្ម័នអ៊ីដ្រូសែន H₂ និងអុកស៊ីសែន O₂', caption: 'ម៉ូលេគុល H₂ ចំនួន ២ និង O₂ ចំនួន ១ ត្រៀមប្រតិកម្ម', narration: 'អ៊ីដ្រូសែន និងអុកស៊ីសែនជួបគ្នា', highlightedElements: ['mol-o'] },
    { stepNumber: 2, title: '២. ការបំបែកចំណងចាស់', caption: 'ចំណង H-H និង O=O ត្រូវបំបែកក្រោមឥទ្ធិពលថាមពល', narration: 'ចំណងម៉ូលេគុលដើមត្រូវបំបែក', highlightedElements: ['mol-h1', 'mol-h2'] },
    { stepNumber: 3, title: '៣. បង្កើតចំណងកូវ៉ាឡង់ថ្មី O-H', caption: 'អាតូម O ចែករំលែកអេឡិចត្រុងជាមួយអាតូម H ទាំងពីរ', narration: 'បង្កើតចំណងកូវ៉ាឡង់ថ្មីរវាង O និង H', highlightedElements: ['mol-bond1', 'mol-bond2'] },
    { stepNumber: 4, title: '៤. ទម្រង់ធរណីមាត្រកោង (Bent Shape 104.5°)', caption: 'គូអេឡិចត្រុងសេរីលើ O រុញច្រានចំណងឱ្យកោងមុំ ១០៤.៥°', narration: 'មុំចំណងកោង ១០៤.៥ ដឺក្រេ', highlightedElements: ['mol-o', 'mol-h1', 'mol-h2'] },
    { stepNumber: 5, title: '៥. ម៉ូលេគុលទឹកពេញលេញ 2H₂O', caption: '2H₂ + O₂ → 2H₂O ផ្ដល់សារធាតុរាវទឹកទ្រទ្រង់ជីវិត', narration: 'ទទួលបានម៉ូលេគុលទឹកបរិសុទ្ធ H2O', highlightedElements: ['formula'] },
  ],
  realWorldPisaContext: 'ដំណើរការចម្រោះ និងការបន្សុទ្ធទឹកស្អាតទន្លេមេគង្គ សម្រាប់ការផ្គត់ផ្គង់ប្រជាពលរដ្ឋទូទាំងប្រទេសកម្ពុជា។',
};
