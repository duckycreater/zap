export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  avatar: string;
  bio: string;
  level: number;
  totalScore: number;
  aiTokens: number;
  maxAiTokens: number;
  tokenResetDate: Date;
  tokenMultiplier: number;
  dailyTokenBonus: number;
  tokenStreakDays: number;
  lastTokenClaimDate?: Date;
  badges: Badge[];
  learningProgress: LearningProgress;
  streakDays: number;
  lastActiveDate?: Date;
  createdAt: Date;
  language: 'en' | 'zh' | 'vi';
  accountType: 'student' | 'teacher';
  investments: Investment[];
  subscriptionStatus: 'free' | 'starter' | 'pro' | 'enterprise';
  subscriptionExpiry?: Date;
  subscriptionFeatures: SubscriptionFeatures;
  gamificationStats: GamificationStats;
  achievements: Achievement[];
  skillPoints: SkillPoints;
}

export interface GamificationStats {
  totalXP: number;
  currentLevelXP: number;
  nextLevelXP: number;
  completedChallenges: number;
  perfectScores: number;
  consecutiveDays: number;
  totalPlayTime: number;
  favoriteCategory: string;
  masteredSkills: string[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'learning' | 'gaming' | 'social' | 'milestone';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earned: boolean;
  dateEarned?: Date;
  progress: number;
  maxProgress: number;
  rewards: {
    tokens: number;
    xp: number;
    badges?: string[];
  };
}

export interface SkillPoints {
  business: number;
  marketing: number;
  finance: number;
  technology: number;
  creativity: number;
  leadership: number;
  communication: number;
  analytics: number;
}

export interface TokenTransaction {
  id: string;
  userId: string;
  type: 'earn' | 'spend' | 'bonus' | 'refund';
  amount: number;
  source: string;
  description: string;
  timestamp: Date;
  metadata?: any;
}

export interface SubscriptionFeatures {
  maxPitchesPerMonth: number;
  aiTokensPerMonth: number;
  advancedAnalytics: boolean;
  prioritySupport: boolean;
  customBranding: boolean;
  teamCollaboration: boolean;
  exportData: boolean;
  aiCoaching: boolean;
  competitorAnalysis: boolean;
  marketInsights: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  features: SubscriptionFeatures;
  popular?: boolean;
  description: string;
  stripePriceId?: string;
}

export interface AITokenUsage {
  id: string;
  userId: string;
  action: 'pitch_analysis' | 'ai_coaching' | 'market_insights' | 'competitor_analysis' | 'pitch_generation';
  tokensUsed: number;
  timestamp: Date;
  pitchId?: string;
  result?: any;
}

export interface Investment {
  id: string;
  pitchId: string;
  amount: number;
  dateInvested: Date;
  expectedReturn: number;
  actualReturn?: number;
  status: 'active' | 'completed' | 'failed';
  returnDate?: Date;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}

export interface LearningProgress {
  completedLessons: string[];
  totalLessonsCompleted: number;
  currentModule: string;
  pointsFromLearning: number;
  quizScores: { [lessonId: string]: number };
  perfectQuizzes: number;
  gameScores: { [gameId: string]: number };
  unlockedGames: string[];
  dailyChallengeStreak: number;
  weeklyGoalProgress: number;
  monthlyGoalProgress: number;
  skillMastery: { [skill: string]: number };
  learningPath: string[];
  customGoals: LearningGoal[];
}

export interface LearningGoal {
  id: string;
  title: string;
  description: string;
  targetValue: number;
  currentValue: number;
  deadline: Date;
  rewards: {
    tokens: number;
    xp: number;
    badges?: string[];
  };
  completed: boolean;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
  pointsRequired?: number;
  dateEarned?: Date;
  image?: string;
}

export interface Pitch {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  targetAudience: string;
  problemSolved: string;
  solution: string;
  uniqueFeature: string;
  revenueProjection: string;
  operationsCost: string;
  benefits: string;
  pointsRequested: number;
  createdAt: Date;
  scores?: SharkScore[];
  totalScore?: number;
  averageScore?: number;
  detailedAnalysis?: PitchAnalysis;
  isPrototype?: boolean;
  authorName?: string;
  pointsEarned?: number;
  rejected?: boolean;
  rejectionReason?: string;
  images?: string[];
  video?: string;
  fundingGoal?: number;
  currentFunding?: number;
  investors?: string[];
}

export interface PitchAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  marketPotential: number;
  innovationScore: number;
  feasibilityScore: number;
  presentationScore: number;
  overallRecommendation: string;
  businessViability: number;
  competitiveAdvantage: number;
  riskAssessment: string;
}

export interface SharkScore {
  sharkId: string;
  score: number;
  feedback: string;
  detailedFeedback: DetailedFeedback;
}

export interface DetailedFeedback {
  problemClarity: {
    score: number;
    comment: string;
  };
  solutionInnovation: {
    score: number;
    comment: string;
  };
  marketPotential: {
    score: number;
    comment: string;
  };
  feasibility: {
    score: number;
    comment: string;
  };
  presentation: {
    score: number;
    comment: string;
  };
  uniqueness: {
    score: number;
    comment: string;
  };
  targetAudienceFit: {
    score: number;
    comment: string;
  };
  scalability: {
    score: number;
    comment: string;
  };
  overallImpression: string;
  specificSuggestions: string[];
  questionsForPitcher: string[];
}

export interface Shark {
  id: string;
  name: string;
  avatar: string;
  personality: string;
  expertise: string[];
  scoreRange: [number, number];
  feedback: string[];
  evaluationCriteria: {
    problemClarity: number;
    solutionInnovation: number;
    marketPotential: number;
    feasibility: number;
    presentation: number;
    uniqueness: number;
    targetAudienceFit: number;
    scalability: number;
  };
  strictnessLevel: number;
  image: string;
  bio: string;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
  pointsReward: number;
  requiredLevel: number;
  image: string;
  video?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  prerequisites?: string[];
  authorId?: string;
  authorName?: string;
  isUserGenerated?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  type: 'reading' | 'video' | 'quiz' | 'interactive';
  pointsReward: number;
  quiz?: Quiz;
  duration: number;
  image?: string;
  video?: string;
  interactiveElements?: InteractiveElement[];
}

export interface InteractiveElement {
  id: string;
  type: 'drag-drop' | 'click-reveal' | 'slider' | 'matching' | 'dnd' | 'memory-game' | 'word-puzzle' | 'business-sim' | 'market-game' | 'pitch-builder';
  title: string;
  description: string;
  data: any;
  correctAnswer: any;
  points: number;
  tokenReward: number;
  xpReward: number;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  timeLimit?: number;
  hints?: string[];
  onComplete?: (isCorrect: boolean) => void;
}

export interface LearningGame {
  id: string;
  name: string;
  description: string;
  category: 'business' | 'marketing' | 'finance' | 'creativity' | 'strategy';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  type: 'memory' | 'puzzle' | 'simulation' | 'strategy' | 'quiz' | 'creative';
  icon: string;
  thumbnail: string;
  estimatedTime: number;
  maxScore: number;
  tokenReward: number;
  xpReward: number;
  skillPoints: Partial<SkillPoints>;
  unlockRequirements: {
    level?: number;
    completedLessons?: string[];
    achievements?: string[];
    skillLevel?: { [skill: string]: number };
  };
  gameData: any;
  leaderboard: GameScore[];
}

export interface GameScore {
  userId: string;
  userName: string;
  score: number;
  completionTime: number;
  difficulty: string;
  date: Date;
  achievements: string[];
}

export interface DailyChallenge {
  id: string;
  date: Date;
  title: string;
  description: string;
  type: 'quiz' | 'game' | 'creative' | 'social';
  difficulty: 'easy' | 'medium' | 'hard';
  requirements: any;
  rewards: {
    tokens: number;
    xp: number;
    multiplier: number;
  };
  participants: number;
  completionRate: number;
}

export interface LearningAnalytics {
  userId: string;
  totalStudyTime: number;
  averageSessionTime: number;
  preferredLearningTime: string;
  strongestSkills: string[];
  weakestSkills: string[];
  learningVelocity: number;
  retentionRate: number;
  engagementScore: number;
  recommendedContent: string[];
}

export interface Quiz {
  questions: QuizQuestion[];
  passingScore: number;
  maxAttempts: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  image?: string;
  points: number;
}

export interface PrototypePitch extends Pitch {
  isPrototype: true;
  authorName: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  learningObjectives: string[];
  keyTakeaways: string[];
  images: string[];
  video: string;
  authorImage: string;
  fundingGoal: number;
  currentFunding: number;
  investors: string[];
  investmentReturns: {
    [userId: string]: {
      amount: number;
      returnRate: number;
      dateInvested: Date;
    };
  };
}

export interface AIAssistant {
  id: string;
  name: string;
  avatar: string;
  personality: string;
  expertise: string[];
  languages: ('en' | 'zh' | 'vi')[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  language: 'en' | 'zh' | 'vi';
  type: 'user' | 'assistant';
}

export interface TeacherSubmission {
  id: string;
  teacherId: string;
  teacherName: string;
  title: string;
  description: string;
  content: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  images: string[];
  video?: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: Date;
  reviewedAt?: Date;
  reviewNotes?: string;
}

// Business Simulation Types
export interface BusinessSimulation {
  id: string;
  userId: string;
  companyName: string;
  businessType: 'tech-startup' | 'manufacturing' | 'service' | 'import-export';
  industry: string;
  difficulty: 'easy' | 'medium' | 'hard';
  initialCapital: number;
  location: 'big-city' | 'small-city' | 'international';
  gameMode: 'sandbox' | 'campaign' | 'multiplayer';
  currentPhase: 'startup' | 'growth' | 'expansion' | 'corporation';
  daysPassed: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  
  // Game State
  finances: BusinessFinances;
  employees: Employee[];
  products: Product[];
  marketingCampaigns: MarketingCampaign[];
  competitors: AICompetitor[];
  events: BusinessEvent[];
  achievements: BusinessAchievement[];
  ceoLevel: number;
  ceoSkills: CEOSkills;
}

export interface BusinessFinances {
  cash: number;
  revenue: number;
  expenses: number;
  netProfit: number;
  debt: number;
  assets: number;
  marketValue: number;
  
  // Revenue streams
  productSales: number;
  stockInvestments: number;
  franchising: number;
  partnerships: number;
  
  // Operating costs
  salaries: number;
  rent: number;
  marketing: number;
  research: number;
  maintenance: number;
  taxes: number;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: 'engineering' | 'marketing' | 'sales' | 'hr' | 'finance' | 'operations';
  skills: {
    technical: number;
    creativity: number;
    leadership: number;
    communication: number;
  };
  motivation: number;
  loyalty: number;
  salary: number;
  experience: number;
  cultureFit: number;
  hiredDate: Date;
  performance: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  phase: 'idea' | 'research' | 'development' | 'production' | 'launch' | 'peak' | 'decline' | 'obsolete';
  quality: number;
  price: number;
  productionCost: number;
  marketShare: number;
  customerSatisfaction: number;
  developmentProgress: number;
  launchDate?: Date;
  totalSales: number;
  monthlyRevenue: number;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  type: 'social-media' | 'tv' | 'events' | 'influencer' | 'print' | 'radio';
  budget: number;
  duration: number;
  targetAudience: string;
  effectiveness: number;
  reach: number;
  conversions: number;
  isActive: boolean;
  startDate: Date;
  endDate: Date;
}

export interface AICompetitor {
  id: string;
  name: string;
  businessType: string;
  strategy: 'aggressive' | 'defensive' | 'innovative' | 'cost-leader';
  marketShare: number;
  strength: number;
  products: string[];
  recentActions: CompetitorAction[];
}

export interface CompetitorAction {
  type: 'price-war' | 'new-product' | 'marketing-blitz' | 'talent-poaching' | 'partnership';
  impact: number;
  description: string;
  date: Date;
}

export interface BusinessEvent {
  id: string;
  type: 'positive' | 'negative' | 'neutral' | 'crisis' | 'opportunity';
  title: string;
  description: string;
  impact: {
    finances?: number;
    reputation?: number;
    employees?: number;
    market?: number;
  };
  choices?: EventChoice[];
  date: Date;
  resolved: boolean;
}

export interface EventChoice {
  id: string;
  text: string;
  consequences: {
    finances?: number;
    reputation?: number;
    employees?: number;
    market?: number;
  };
  requirements?: {
    cash?: number;
    ceoLevel?: number;
    employees?: number;
  };
}

export interface BusinessAchievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'financial' | 'growth' | 'innovation' | 'leadership' | 'market' | 'special';
  earned: boolean;
  dateEarned?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface CEOSkills {
  negotiation: number;
  crisisManagement: number;
  innovation: number;
  leadership: number;
  finance: number;
  marketing: number;
  operations: number;
  strategy: number;
}

export interface MarketConditions {
  inflation: number;
  interestRate: number;
  consumerConfidence: number;
  economicGrowth: number;
  industryTrends: { [industry: string]: number };
  regulations: BusinessRegulation[];
}

export interface BusinessRegulation {
  id: string;
  name: string;
  description: string;
  impact: {
    costs?: number;
    restrictions?: string[];
    benefits?: string[];
  };
  effectiveDate: Date;
}