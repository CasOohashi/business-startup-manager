// 開業準備タスクのデータ構造とサンプルデータ

export const businessTasks = [
  // 12ヶ月前から行うべきタスク
  {
    id: 'task-12-1',
    title: '事業計画書の作成',
    description: '詳細な事業計画書を作成し、資金調達や融資申請の準備をする',
    monthsBeforeOpening: 12,
    category: '事業計画',
    priority: 'high',
    completed: false,
    estimatedDuration: '2週間'
  },
  {
    id: 'task-12-2',
    title: '資金調達計画の策定',
    description: '開業資金の調達方法を検討し、融資や投資家への相談を開始する',
    monthsBeforeOpening: 12,
    category: '資金調達',
    priority: 'high',
    completed: false,
    estimatedDuration: '1ヶ月'
  },
  {
    id: 'task-11-1',
    title: '市場調査・競合分析',
    description: 'ターゲット市場の分析と競合他社の調査を実施する',
    monthsBeforeOpening: 11,
    category: '市場調査',
    priority: 'medium',
    completed: false,
    estimatedDuration: '3週間'
  },
  {
    id: 'task-10-1',
    title: '法人設立準備',
    description: '会社形態の決定、定款の作成、設立登記の準備を行う',
    monthsBeforeOpening: 10,
    category: '法的手続き',
    priority: 'high',
    completed: false,
    estimatedDuration: '2週間'
  },
  {
    id: 'task-9-1',
    title: '会社設立登記',
    description: '法務局での設立登記手続きを完了する',
    monthsBeforeOpening: 9,
    category: '法的手続き',
    priority: 'high',
    completed: false,
    estimatedDuration: '1週間'
  },
  {
    id: 'task-8-1',
    title: '税務署への届出',
    description: '法人設立届出書、青色申告承認申請書等を税務署に提出する',
    monthsBeforeOpening: 8,
    category: '税務',
    priority: 'high',
    completed: false,
    estimatedDuration: '3日'
  },
  {
    id: 'task-8-2',
    title: '社会保険関連手続き',
    description: '健康保険・厚生年金保険新規適用届等を年金事務所に提出する',
    monthsBeforeOpening: 8,
    category: '労務',
    priority: 'high',
    completed: false,
    estimatedDuration: '1週間'
  },
  {
    id: 'task-7-1',
    title: '銀行口座開設',
    description: '法人名義の銀行口座を開設し、資金管理の準備をする',
    monthsBeforeOpening: 7,
    category: '金融',
    priority: 'medium',
    completed: false,
    estimatedDuration: '1週間'
  },
  {
    id: 'task-6-1',
    title: '事業所・店舗の確保',
    description: 'オフィスや店舗の契約を完了し、内装工事の準備をする',
    monthsBeforeOpening: 6,
    category: '物件',
    priority: 'high',
    completed: false,
    estimatedDuration: '1ヶ月'
  },
  {
    id: 'task-5-1',
    title: '営業許可・資格取得',
    description: '事業に必要な営業許可証や資格の取得手続きを行う',
    monthsBeforeOpening: 5,
    category: '許認可',
    priority: 'high',
    completed: false,
    estimatedDuration: '2週間'
  },
  {
    id: 'task-4-1',
    title: '設備・備品の調達',
    description: '必要な設備や備品の購入・リース契約を完了する',
    monthsBeforeOpening: 4,
    category: '設備',
    priority: 'medium',
    completed: false,
    estimatedDuration: '3週間'
  },
  {
    id: 'task-3-1',
    title: 'スタッフ採用',
    description: '従業員の募集・選考・採用を行い、労働契約を締結する',
    monthsBeforeOpening: 3,
    category: '人事',
    priority: 'medium',
    completed: false,
    estimatedDuration: '1ヶ月'
  },
  {
    id: 'task-2-1',
    title: 'マーケティング準備',
    description: 'ウェブサイト作成、広告宣伝の準備、プロモーション計画を立てる',
    monthsBeforeOpening: 2,
    category: 'マーケティング',
    priority: 'medium',
    completed: false,
    estimatedDuration: '3週間'
  },
  {
    id: 'task-1-1',
    title: '最終準備・リハーサル',
    description: 'オープン前の最終確認、スタッフ研修、テスト営業を実施する',
    monthsBeforeOpening: 1,
    category: '最終準備',
    priority: 'high',
    completed: false,
    estimatedDuration: '2週間'
  },
  {
    id: 'task-1-2',
    title: '開業届の提出',
    description: '個人事業主の場合は開業届を税務署に提出する',
    monthsBeforeOpening: 1,
    category: '税務',
    priority: 'high',
    completed: false,
    estimatedDuration: '1日'
  }
];

// カテゴリー別の色分け
export const categoryColors = {
  '事業計画': '#3B82F6', // Blue
  '資金調達': '#10B981', // Green
  '市場調査': '#8B5CF6', // Purple
  '法的手続き': '#EF4444', // Red
  '税務': '#F59E0B', // Amber
  '労務': '#06B6D4', // Cyan
  '金融': '#84CC16', // Lime
  '物件': '#F97316', // Orange
  '許認可': '#EC4899', // Pink
  '設備': '#6B7280', // Gray
  '人事': '#14B8A6', // Teal
  'マーケティング': '#A855F7', // Violet
  '最終準備': '#DC2626' // Red-600
};

// 優先度レベル
export const priorityLevels = {
  high: '高',
  medium: '中',
  low: '低'
};

// タスクをカテゴリー別にグループ化する関数
export const groupTasksByCategory = (tasks) => {
  return tasks.reduce((groups, task) => {
    const category = task.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(task);
    return groups;
  }, {});
};

// 月別にタスクをグループ化する関数
export const groupTasksByMonth = (tasks) => {
  return tasks.reduce((groups, task) => {
    const month = task.monthsBeforeOpening;
    if (!groups[month]) {
      groups[month] = [];
    }
    groups[month].push(task);
    return groups;
  }, {});
};

// 進捗率を計算する関数
export const calculateProgress = (tasks) => {
  if (tasks.length === 0) return 0;
  const completedTasks = tasks.filter(task => task.completed).length;
  return Math.round((completedTasks / tasks.length) * 100);
};