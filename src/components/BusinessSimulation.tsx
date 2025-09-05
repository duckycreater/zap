import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, TrendingUp, Users, Package, Megaphone, DollarSign, Target, Award, Settings, Play, Pause, RotateCcw, Calendar, BarChart3, Briefcase, Globe, Zap, AlertTriangle, CheckCircle, XCircle, Star, Crown, Lightbulb, Shield, Rocket, BarChart2, Wrench, MessageSquare, Palette, TestTube, Handshake, Trophy, Cpu, Layers, Wind, Leaf, BedDouble, HeartPulse, BookOpen, CreditCard, ShoppingCart, Utensils, Film, Home, Truck, Battery, Sprout, Plane } from "lucide-react";
import { ClipboardCheck } from "lucide-react";
import { ClipboardList } from "lucide-react";





interface User {
  id: string;
  name: string;
}

interface BusinessEvent {
  id: string;
  type: 'positive' | 'negative' | 'opportunity' | 'crisis';
  title: string;
  description: string;
  date: Date;
  resolved: boolean;
  impact?: {
    finances?: number;
    reputation?: number;
    marketShare?: number;
    employeeMorale?: number;
  };
  choices?: {
    id: string;
    text: string;
    consequences: {
      finances?: number;
      reputation?: number;
      marketShare?: number;
      employeeMorale?: number;
      ceoSkill?: keyof CeoSkills;
      skillBoost?: number;
    };
  }[];
}

interface Employee {
  id: string;
  name: string;
  position: string;
  department: 'operations' | 'marketing' | 'finance' | 'hr' | 'r&d' | 'design' | 'production' | 'sales' | 'legal' | 'it';
  skills: {
    technical: number;
    creativity: number;
    leadership: number;
    communication: number;
    industrySpecific: number;
    problemSolving: number;
    teamwork: number;
    adaptability: number;
  };
  motivation: number;
  loyalty: number;
  salary: number;
  experience: number;
  cultureFit: number;
  hiredDate: Date;
  performance: number;
  currentTasks: string[];
  roleplayHistory: { message: string; response: string; date: Date }[];
}

interface ProductComponent {
  id: string;
  name: string;
  cost: number;
  qualityImpact: number;
  innovationImpact: number;
  industrySpecific: string;
}

interface Product {
  id: string;
  name: string;
  category: string;
  phase: 'idea' | 'design' | 'prototype' | 'testing' | 'launch' | 'peak' | 'maturity' | 'decline';
  quality: number;
  price: number;
  monthlyRevenue: number;
  developmentCost: number;
  launchDate?: Date;
  innovationLevel: number;
  components: ProductComponent[];
  designSpecs: { [key: string]: any };
  testResults: { passed: boolean; score: number; feedback: string }[];
}

interface MarketingCampaign {
  id: string;
  name: string;
  type: 'social' | 'tv' | 'online' | 'print' | 'influencer' | 'event' | 'partnership' | 'content';
  budget: number;
  duration: number;
  isActive: boolean;
  effectiveness: number;
  startDate: Date;
  targetAudience: 'local' | 'national' | 'global' | 'niche' | 'premium';
  analytics: { impressions: number; conversions: number; roi: number };
}

interface Competitor {
  id: string;
  name: string;
  businessType: string;
  strategy: 'aggressive' | 'defensive' | 'innovative' | 'cost-leader' | 'niche' | 'disruptive' | 'sustainable';
  marketShare: number;
  strength: number;
  products: string[];
  recentActions: string[];
  aiIntelligence: number;
  collaborations: string[];
  industryFocus: string;
}

interface CeoSkills {
  negotiation: number;
  crisisManagement: number;
  innovation: number;
  leadership: number;
  finance: number;
  marketing: number;
  operations: number;
  strategy: number;
  design: number;
  engineering: number;
  sales: number;
  legal: number;
  sustainability: number;
  technology: number;
  healthcare: number;
  education: number;
  retail: number;
  food: number;
  entertainment: number;
  realEstate: number;
  transportation: number;
  energy: number;
  agriculture: number;
  tourism: number;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockDate?: Date;
}

interface Task {
  id: string;
  title: string;
  description: string;
  assignedEmployees: string[];
  progress: number;
  deadline: Date;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  impact: {
    finances?: number;
    reputation?: number;
    marketShare?: number;
    employeeMorale?: number;
    innovation?: number;
  };
  industrySpecific: boolean;
  roleplayRequired: boolean;
}

interface RoleplayMessage {
  id: string;
  from: 'player' | string;
  text: string;
  date: Date;
  effects: {
    motivationChange?: number;
    loyaltyChange?: number;
    performanceChange?: number;
  };
}

interface BusinessSimulation {
  id: string;
  userId: string;
  companyName: string;
  businessType: 'tech-startup' | 'manufacturing' | 'service' | 'import-export' | 'retail-chain' | 'consulting-firm';
  industry: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert' | 'legendary';
  initialCapital: number;
  location: 'big-city' | 'small-city' | 'international' | 'rural' | 'coastal';
  gameMode: 'campaign' | 'endless' | 'roleplay' | 'competitive';
  currentPhase: 'startup' | 'growth' | 'mature' | 'enterprise' | 'global' | 'legacy';
  daysPassed: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  finances: {
    cash: number;
    revenue: number;
    expenses: number;
    netProfit: number;
    debt: number;
    assets: number;
    marketValue: number;
    productSales: number;
    stockInvestments: number;
    franchising: number;
    partnerships: number;
    salaries: number;
    rent: number;
    marketing: number;
    research: number;
    maintenance: number;
    taxes: number;
    investments: number;
    rAndD: number;
    legalFees: number;
    insurance: number;
    utilities: number;
    supplyChain: number;
  };
  employees: Employee[];
  products: Product[];
  marketingCampaigns: MarketingCampaign[];
  competitors: Competitor[];
  events: BusinessEvent[];
  achievements: Achievement[];
  ceoLevel: number;
  ceoSkills: CeoSkills;
  marketShare: number;
  reputation: number;
  innovationScore: number;
  employeeMorale: number;
  customerSatisfaction: number;
  tasks: Task[];
  roleplayMessages: RoleplayMessage[];
  industryMetrics: { [key: string]: number };
  collaborations: { partner: string; type: string; benefits: any }[];
}

interface BusinessSimulationProps {
  user: User;
  onUserUpdate: (user: User) => void;
}

const BusinessSimulation: React.FC<BusinessSimulationProps> = ({ user, onUserUpdate }) => {
  const [currentSimulation, setCurrentSimulation] = useState<BusinessSimulation | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameSpeed, setGameSpeed] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'finances' | 'employees' | 'products' | 'marketing' | 'events' | 'competitors' | 'achievements' | 'tasks' | 'roleplay' | 'designlab' | 'collaborations'>('overview');
  const [pendingEvents, setPendingEvents] = useState<BusinessEvent[]>([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<BusinessEvent | null>(null);
  const [showHireModal, setShowHireModal] = useState(false);
  const [candidatePool, setCandidatePool] = useState<Employee[]>([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', category: '', quality: 50, price: 1000000, developmentCost: 50000000, innovationLevel: 50, components: [] as ProductComponent[], designSpecs: {} as { [key: string]: any } });
  const [productDesignStep, setProductDesignStep] = useState(0);
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [newCampaign, setNewCampaign] = useState({ name: '', type: 'social' as 'social' | 'tv' | 'online' | 'print' | 'influencer' | 'event' | 'partnership' | 'content', budget: 100000000, duration: 30, effectiveness: 50, targetAudience: 'local' as 'local' | 'national' | 'global' | 'niche' | 'premium' });
  const [showInvestmentModal, setShowInvestmentModal] = useState(false);
  const [investmentAmount, setInvestmentAmount] = useState(0);
  const [showTrainEmployeeModal, setShowTrainEmployeeModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', deadline: new Date(), impact: {} });
  const [showRoleplayModal, setShowRoleplayModal] = useState(false);
  const [roleplayEmployee, setRoleplayEmployee] = useState<Employee | null>(null);
  const [roleplayInput, setRoleplayInput] = useState('');
  const [showCollaborationModal, setShowCollaborationModal] = useState(false);
  const [newCollaboration, setNewCollaboration] = useState({ partner: '', type: '', benefits: {} });

  const [newGame, setNewGame] = useState({
    companyName: '',
    businessType: 'tech-startup' as 'tech-startup' | 'manufacturing' | 'service' | 'import-export' | 'retail-chain' | 'consulting-firm',
    industry: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard' | 'expert' | 'legendary',
    location: 'big-city' as 'big-city' | 'small-city' | 'international' | 'rural' | 'coastal',
    gameMode: 'campaign' as 'campaign' | 'endless' | 'roleplay' | 'competitive'
  });

  const businessTypes = [
    { id: 'tech-startup', name: 'Tech Startup', icon: '💻', description: 'High growth, innovation-driven, high risk' },
    { id: 'manufacturing', name: 'Manufacturing', icon: '🏭', description: 'Production-focused, supply chain management' },
    { id: 'service', name: 'Service Company', icon: '🤝', description: 'Customer-oriented, low capital start' },
    { id: 'import-export', name: 'Import/Export', icon: '🚢', description: 'Global trade, logistics and currency risks' },
    { id: 'retail-chain', name: 'Retail Chain', icon: '🛒', description: 'Consumer-facing, inventory management' },
    { id: 'consulting-firm', name: 'Consulting Firm', icon: '📊', description: 'Expertise-based, client relationships' }
  ];

  const difficulties = [
    { id: 'easy', name: 'Easy', capital: 10000000000, color: 'text-success-600', description: '10B VND - Forgiving mechanics' },
    { id: 'medium', name: 'Medium', capital: 2000000000, color: 'text-warning-600', description: '2B VND - Balanced challenge' },
    { id: 'hard', name: 'Hard', capital: 500000000, color: 'text-error-600', description: '500M VND - Ruthless competition' },
    { id: 'expert', name: 'Expert', capital: 100000000, color: 'text-purple-600', description: '100M VND - Extreme realism' },
    { id: 'legendary', name: 'Legendary', capital: 10000000, color: 'text-orange-600', description: '10M VND - Impossible odds' }
  ];

  const locations = [
    { id: 'big-city', name: 'Big City', icon: '🏙️', pros: ['Talent abundance', 'Large market', 'Networking'], cons: ['High costs', 'Fierce competition', 'High taxes'] },
    { id: 'small-city', name: 'Small City', icon: '🏘️', pros: ['Low overhead', 'Loyal workforce', 'Community support'], cons: ['Limited growth', 'Talent scarcity', 'Logistics issues'] },
    { id: 'international', name: 'International', icon: '🌍', pros: ['Global reach', 'Diverse markets', 'Tax advantages'], cons: ['Complex regulations', 'Currency fluctuations', 'Cultural barriers'] },
    { id: 'rural', name: 'Rural', icon: '🌳', pros: ['Low cost land', 'Natural resources', 'Government incentives'], cons: ['Poor infrastructure', 'Limited talent', 'Isolation'] },
    { id: 'coastal', name: 'Coastal', icon: '🌊', pros: ['Trade advantages', 'Tourism potential', 'Port access'], cons: ['Weather risks', 'Environmental regulations', 'High insurance'] }
  ];

  const industries = [
    'Technology', 'Healthcare', 'Education', 'Finance', 'Retail', 'Food & Beverage',
    'Entertainment', 'Real Estate', 'Transportation', 'Energy', 'Agriculture', 'Tourism'
  ];

  const achievementsList: Achievement[] = [
    { id: '1', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '3', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '4', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '5', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '6', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '7', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '8', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '9', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '10', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '11', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '12', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '13', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '14', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '15', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '16', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '17', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '18', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '19', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '20', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '21', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '22', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '23', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '24', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '25', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '26', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '27', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '28', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '29', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '30', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '31', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '32', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '33', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '34', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '35', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '36', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '37', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '38', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '39', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '40', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '41', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '42', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '43', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '44', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '45', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '46', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '47', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '48', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '49', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '50', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '51', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '52', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '53', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '54', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '55', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '56', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '57', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '58', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '59', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '60', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '61', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '62', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '63', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '64', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '65', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '66', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '67', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '68', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '69', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '70', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '71', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '72', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '73', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '74', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '75', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '76', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '77', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '78', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '79', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '80', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '81', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '82', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '83', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '84', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '85', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '86', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '87', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '88', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '89', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '90', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '91', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '92', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '93', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '94', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '95', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '96', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '97', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '98', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '99', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '100', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '101', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '102', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '103', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '104', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '105', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '106', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '107', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '108', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '109', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '110', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '111', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '112', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '113', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '114', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '115', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '116', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '117', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '118', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '119', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '120', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '121', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '122', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '123', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '124', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '125', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '126', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '127', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '128', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '129', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '130', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '131', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '132', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '133', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '134', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '135', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '136', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '137', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '138', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '139', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '140', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '141', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '142', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '143', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '144', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '145', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '146', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '147', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '148', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '149', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '150', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '151', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '152', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '153', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '154', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '155', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '156', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '157', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '158', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '159', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '160', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '161', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '162', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '163', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '164', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '165', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '166', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '167', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '168', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '169', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '170', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '171', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '172', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '173', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '174', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '175', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '176', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '177', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '178', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '179', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '180', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '181', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '182', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '183', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '184', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '185', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '186', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '187', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '188', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '189', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '190', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '191', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '192', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '193', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '194', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '195', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '196', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '197', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '198', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '199', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '200', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '201', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '202', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '203', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '204', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '205', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '206', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '207', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '208', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '209', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '210', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '211', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '212', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '213', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '214', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '215', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '216', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '217', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '218', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '219', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '220', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '221', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '222', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '223', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '224', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '225', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '226', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '227', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '228', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '229', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '230', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '231', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '232', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '233', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '234', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '235', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '236', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '237', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '238', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '239', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '240', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '241', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '242', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '243', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '244', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '245', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '246', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '247', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '248', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '249', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '250', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '251', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '252', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '253', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '254', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '255', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '256', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '257', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '258', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '259', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '260', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '261', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '262', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '263', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '264', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '265', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '266', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '267', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '268', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '269', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '270', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '271', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '272', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '273', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '274', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '275', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '276', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '277', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '278', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '279', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '280', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '281', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '282', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '283', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '284', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '285', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '286', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '287', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '288', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '289', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '290', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '291', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '292', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '293', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '294', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '295', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '296', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '297', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '298', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '299', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '300', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '301', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '302', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '303', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '304', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '305', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '306', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '307', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '308', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '309', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '310', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '311', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '312', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '313', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '314', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '315', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '316', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '317', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '318', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '319', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '320', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '321', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '322', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '323', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '324', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '325', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '326', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '327', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '328', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '329', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '330', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '331', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '332', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '333', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '334', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '335', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '336', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '337', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '338', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '339', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '340', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '341', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '342', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '343', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '344', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '345', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '346', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '347', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '348', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '349', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '350', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '351', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '352', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '353', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '354', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '355', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '356', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '357', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '358', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '359', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '360', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '361', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '362', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '363', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '364', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '365', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '366', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '367', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '368', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '369', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '370', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '371', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '372', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '373', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '374', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '375', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '376', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '377', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '378', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '379', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '380', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '381', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '382', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '383', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '384', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '385', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '386', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '387', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '388', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '389', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '390', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '391', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '392', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '393', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '394', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '395', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '396', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '397', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '398', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '399', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '400', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '401', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '402', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '403', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '404', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '405', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '406', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '407', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '408', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '409', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '410', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '411', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '412', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '413', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '414', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '415', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '416', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '417', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '418', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '419', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '420', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '421', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '422', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '423', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '424', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '425', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '426', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '427', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '428', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '429', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '430', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '431', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '432', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '433', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '434', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '435', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '436', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '437', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '438', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '439', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '440', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '441', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '442', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '443', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '444', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '445', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '446', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '447', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '448', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '449', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '450', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '451', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '452', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '453', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '454', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '455', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '456', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '457', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '458', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '459', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '460', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '461', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '462', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '463', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '464', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '465', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '466', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '467', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '468', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '469', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '470', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '471', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '472', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '473', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '474', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '475', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '476', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '477', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '478', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '479', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '480', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '481', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '482', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '483', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '484', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '485', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '486', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '487', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '488', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '489', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '490', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '491', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '492', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '493', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '494', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '495', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '496', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '497', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '498', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '499', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '500', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '501', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '502', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '503', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '504', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '505', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '506', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '507', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '508', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '509', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '510', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '511', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '512', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '513', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '514', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '515', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '516', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '517', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '518', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '519', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '520', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '521', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '522', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '523', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '524', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '525', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '526', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '527', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '528', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '529', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '530', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '531', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '532', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '533', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '534', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '535', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '536', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '537', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '538', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '539', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '540', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '541', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '542', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '543', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '544', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '545', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '546', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '547', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '548', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '549', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '550', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '551', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '552', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '553', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '554', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '555', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '556', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '557', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '558', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '559', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '560', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '561', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '562', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '563', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '564', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '565', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '566', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '567', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '568', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '569', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '570', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '571', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '572', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '573', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '574', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '575', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '576', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '577', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '578', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '579', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '580', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '581', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '582', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '583', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '584', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '585', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '586', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '587', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '588', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '589', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '590', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '591', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '592', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '593', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '594', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '595', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '596', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '597', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '598', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '599', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '600', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '601', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '602', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '603', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '604', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '605', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '606', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '607', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '608', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '609', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '610', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '611', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '612', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '613', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '614', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '615', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '616', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '617', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '618', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '619', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '620', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '621', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '622', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '623', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '624', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '625', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '626', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '627', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '628', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '629', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '630', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '631', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '632', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '633', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '634', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '635', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '636', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '637', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '638', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '639', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '640', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '641', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '642', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '643', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '644', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '645', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '646', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '647', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '648', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '649', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '650', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '651', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '652', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '653', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '654', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '655', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '656', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '657', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '658', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '659', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '660', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '661', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '662', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '663', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '664', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '665', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '666', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '667', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '668', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '669', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '670', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '671', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '672', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '673', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '674', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '675', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '676', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '677', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '678', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '679', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '680', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '681', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '682', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '683', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '684', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '685', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '686', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '687', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '688', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '689', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '690', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '691', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '692', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '693', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '694', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '695', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '696', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '697', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '698', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '699', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '700', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '701', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '702', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '703', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '704', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '705', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '706', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '707', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '708', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '709', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '710', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '711', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '712', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '713', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '714', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '715', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '716', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '717', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '718', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '719', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '720', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '721', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '722', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '723', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '724', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '725', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '726', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '727', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '728', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '729', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '730', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '731', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '732', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '733', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '734', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '735', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '736', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '737', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '738', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '739', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '740', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '741', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '742', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '743', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '744', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '745', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '746', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '747', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '748', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '749', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '750', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '751', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '752', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '753', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '754', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '755', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '756', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '757', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '758', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '759', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '760', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '761', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '762', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '763', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '764', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '765', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '766', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '767', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '768', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '769', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '770', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '771', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '772', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '773', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '774', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '775', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '776', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '777', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '778', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '779', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '780', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '781', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '782', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '783', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '784', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '785', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '786', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '787', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '788', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '789', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '790', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '791', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '792', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '793', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '794', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '795', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '796', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '797', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '798', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '799', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '800', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '801', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '802', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '803', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '804', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '805', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '806', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '807', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '808', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '809', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '810', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '811', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '812', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '813', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '814', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '815', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '816', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '817', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '818', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '819', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '820', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '821', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '822', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '823', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '824', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '825', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '826', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '827', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '828', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '829', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '830', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '831', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '832', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '833', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '834', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '835', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '836', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '837', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '838', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '839', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '840', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '841', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '842', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '843', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '844', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '845', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '846', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '847', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '848', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '849', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '850', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '851', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '852', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '853', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '854', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '855', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '856', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '857', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '858', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '859', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '860', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '861', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '862', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '863', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '864', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '865', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '866', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '867', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '868', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '869', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '870', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '871', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '872', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '873', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '874', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '875', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '876', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '877', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '878', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '879', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '880', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '881', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '882', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '883', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '884', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '885', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '886', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '887', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '888', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '889', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '890', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '891', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '892', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '893', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '894', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '895', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '896', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '897', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '898', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '899', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '900', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '901', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '902', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '903', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '904', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '905', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '906', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '907', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '908', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '909', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '910', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '911', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '912', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '913', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '914', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '915', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '916', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '917', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '918', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '919', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '920', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '921', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '922', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '923', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '924', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '925', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '926', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '927', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '928', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '929', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '930', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '931', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '932', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '933', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '934', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '935', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '936', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '937', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '938', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '939', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '940', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '941', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '942', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '943', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '944', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '945', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '946', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '947', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '948', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '949', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '950', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '951', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '952', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '953', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '954', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '955', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '956', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '957', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '958', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '959', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '960', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '961', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '962', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '963', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '964', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '965', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '966', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '967', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '968', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '969', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '970', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '971', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '972', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '973', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '974', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '975', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '976', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '977', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '978', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '979', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '980', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '981', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '982', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '983', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '984', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '985', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '986', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '987', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '988', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '989', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '990', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '991', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '992', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '993', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '994', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '995', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '996', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '997', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '998', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '999', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1000', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1001', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1002', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1003', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1004', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1005', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1006', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1007', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1008', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1009', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1010', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1011', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1012', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1013', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1014', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1015', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1016', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1017', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1018', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1019', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1020', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1021', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1022', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1023', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1024', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1025', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1026', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1027', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1028', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1029', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1030', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1031', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1032', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1033', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1034', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1035', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1036', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1037', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1038', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1039', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1040', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1041', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1042', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1043', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1044', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1045', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1046', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1047', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1048', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1049', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1050', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1051', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1052', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1053', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1054', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1055', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1056', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1057', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1058', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1059', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1060', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1061', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1062', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1063', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1064', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1065', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1066', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1067', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1068', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1069', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1070', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1071', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1072', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1073', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1074', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1075', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1076', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1077', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1078', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1079', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1080', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1081', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1082', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1083', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1084', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1085', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1086', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1087', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1088', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1089', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1090', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1091', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1092', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1093', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1094', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1095', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1096', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1097', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1098', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1099', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1100', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1101', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1102', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1103', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1104', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1105', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1106', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1107', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1108', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1109', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1110', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1111', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1112', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1113', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1114', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1115', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1116', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1117', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1118', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1119', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1120', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1121', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1122', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1123', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1124', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1125', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1126', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1127', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1128', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1129', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1130', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1131', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1132', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1133', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1134', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1135', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1136', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1137', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1138', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1139', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1140', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1141', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1142', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1143', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1144', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1145', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1146', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1147', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1148', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1149', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1150', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1151', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1152', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1153', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1154', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1155', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1156', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1157', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1158', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1159', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1160', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1161', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1162', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1163', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1164', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1165', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1166', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1167', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1168', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1169', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1170', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1171', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1172', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1173', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1174', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1175', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1176', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1177', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1178', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1179', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1180', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1181', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1182', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1183', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1184', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1185', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1186', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1187', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1188', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1189', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1190', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1191', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1192', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1193', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1194', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1195', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1196', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1197', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1198', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1199', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1200', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1201', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1202', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1203', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1204', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1205', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1206', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1207', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1208', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1209', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1210', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1211', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1212', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1213', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1214', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1215', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1216', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1217', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1218', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1219', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1220', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1221', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1222', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1223', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1224', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1225', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1226', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1227', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1228', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1229', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1230', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1231', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1232', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1233', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1234', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1235', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1236', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1237', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1238', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1239', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1240', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1241', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1242', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1243', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1244', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1245', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1246', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1247', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1248', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1249', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1250', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1251', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1252', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1253', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1254', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1255', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1256', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1257', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1258', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1259', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1260', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1261', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1262', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1263', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1264', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1265', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1266', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1267', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1268', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1269', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1270', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1271', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1272', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1273', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1274', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1275', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1276', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1277', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1278', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1279', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1280', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1281', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1282', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1283', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1284', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1285', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1286', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1287', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1288', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1289', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1290', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1291', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1292', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1293', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1294', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1295', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1296', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1297', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1298', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1299', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1300', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1301', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1302', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1303', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1304', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1305', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1306', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1307', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1308', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1309', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1310', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1311', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1312', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1313', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1314', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1315', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1316', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1317', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1318', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1319', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1320', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1321', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1322', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1323', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1324', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1325', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1326', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1327', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1328', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1329', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1330', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1331', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1332', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1333', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1334', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1335', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1336', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1337', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1338', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1339', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1340', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1341', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1342', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1343', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1344', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1345', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1346', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1347', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1348', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1349', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1350', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1351', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1352', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1353', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1354', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1355', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1356', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1357', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1358', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1359', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1360', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1361', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1362', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1363', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1364', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1365', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1366', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1367', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1368', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1369', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1370', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1371', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1372', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1373', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1374', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1375', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1376', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1377', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1378', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1379', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1380', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1381', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1382', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1383', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1384', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1385', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1386', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1387', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1388', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1389', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1390', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1391', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1392', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1393', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1394', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1395', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1396', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1397', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1398', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1399', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1400', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1401', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1402', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1403', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1404', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1405', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1406', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1407', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1408', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1409', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1410', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1411', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1412', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1413', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1414', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1415', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1416', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1417', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1418', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1419', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1420', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1421', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1422', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1423', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1424', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1425', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1426', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1427', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1428', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1429', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1430', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1431', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1432', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1433', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1434', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1435', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1436', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1437', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1438', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1439', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1440', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1441', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1442', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1443', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1444', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1445', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1446', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1447', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1448', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1449', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1450', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1451', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1452', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1453', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1454', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1455', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1456', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1457', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1458', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1459', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1460', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1461', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1462', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1463', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1464', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1465', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1466', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1467', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1468', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1469', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1470', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1471', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1472', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1473', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1474', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1475', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1476', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1477', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1478', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1479', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1480', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1481', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1482', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1483', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1484', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1485', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1486', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1487', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1488', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1489', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1490', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1491', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1492', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1493', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1494', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1495', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1496', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1497', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1498', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1499', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1500', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1501', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1502', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1503', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1504', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1505', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1506', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1507', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1508', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1509', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1510', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1511', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1512', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1513', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1514', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1515', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1516', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1517', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1518', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1519', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1520', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1521', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1522', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1523', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1524', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1525', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1526', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1527', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1528', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1529', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1530', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1531', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1532', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1533', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1534', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1535', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1536', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1537', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1538', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1539', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1540', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1541', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1542', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1543', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1544', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1545', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1546', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1547', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1548', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1549', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1550', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1551', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1552', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1553', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1554', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1555', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1556', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1557', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1558', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1559', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1560', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1561', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1562', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1563', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1564', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1565', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1566', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1567', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1568', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1569', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1570', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1571', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1572', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1573', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1574', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1575', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1576', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1577', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1578', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1579', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1580', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1581', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1582', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1583', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1584', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1585', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1586', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1587', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1588', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1589', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1590', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1591', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1592', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1593', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1594', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1595', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1596', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1597', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1598', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1599', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1600', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1601', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1602', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1603', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1604', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1605', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1606', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1607', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1608', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1609', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1610', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1611', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1612', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1613', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1614', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1615', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1616', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1617', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1618', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1619', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1620', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1621', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1622', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1623', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1624', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1625', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1626', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1627', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1628', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1629', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1630', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1631', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1632', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1633', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1634', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1635', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1636', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1637', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1638', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1639', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1640', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1641', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1642', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1643', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1644', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1645', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1646', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1647', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1648', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1649', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1650', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1651', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1652', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1653', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1654', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1655', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1656', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1657', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1658', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1659', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1660', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1661', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1662', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1663', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1664', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1665', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1666', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1667', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1668', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1669', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1670', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1671', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1672', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1673', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1674', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1675', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1676', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1677', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1678', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1679', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1680', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1681', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1682', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1683', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1684', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1685', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1686', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1687', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1688', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1689', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1690', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1691', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1692', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1693', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1694', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1695', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1696', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1697', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1698', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1699', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1700', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1701', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1702', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1703', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1704', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1705', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1706', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1707', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1708', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1709', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1710', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1711', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1712', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1713', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1714', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1715', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1716', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1717', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1718', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1719', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1720', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1721', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1722', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1723', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1724', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1725', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1726', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1727', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1728', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1729', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1730', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1731', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1732', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1733', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1734', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1735', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1736', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1737', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1738', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1739', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1740', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1741', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1742', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1743', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1744', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1745', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1746', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1747', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1748', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1749', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1750', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1751', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1752', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1753', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1754', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1755', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1756', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1757', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1758', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1759', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1760', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1761', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1762', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1763', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1764', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1765', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1766', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1767', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1768', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1769', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1770', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1771', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1772', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1773', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1774', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1775', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1776', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1777', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1778', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1779', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1780', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1781', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1782', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1783', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1784', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1785', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1786', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1787', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1788', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1789', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1790', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1791', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1792', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1793', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1794', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1795', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1796', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1797', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1798', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1799', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1800', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1801', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1802', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1803', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1804', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1805', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1806', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1807', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1808', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1809', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1810', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1811', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1812', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1813', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1814', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1815', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1816', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1817', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1818', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1819', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1820', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1821', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1822', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1823', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1824', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1825', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1826', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1827', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1828', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1829', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1830', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1831', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1832', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1833', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1834', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1835', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1836', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1837', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1838', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1839', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1840', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1841', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1842', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1843', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1844', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1845', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1846', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1847', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1848', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1849', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1850', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1851', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1852', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1853', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1854', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1855', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1856', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1857', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1858', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1859', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1860', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1861', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1862', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1863', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1864', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1865', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1866', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1867', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1868', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1869', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1870', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1871', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1872', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1873', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1874', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1875', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1876', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1877', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1878', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1879', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1880', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1881', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1882', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1883', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1884', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1885', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1886', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1887', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1888', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1889', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '1890', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '1891', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '1892', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '1893', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '1894', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '1895', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '1896', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '1897', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '1898', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '1899', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '1900', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '1901', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '1902', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '1903', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '1904', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '1905', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '1906', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '1907', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '1908', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '1909', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '1910', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '1911', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '1912', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '1913', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '1914', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '1915', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '1916', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '1917', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '1918', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '1919', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '1920', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '1921', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '1922', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '1923', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '1924', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '1925', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '1926', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '1927', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '1928', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '1929', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '1930', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '1931', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '1932', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '1933', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '1934', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '1935', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '1936', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '1937', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '1938', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '1939', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '1940', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '1941', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '1942', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '1943', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '1944', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '1945', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '1946', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '1947', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '1948', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '1949', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '1950', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '1951', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '1952', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '1953', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '1954', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '1955', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '1956', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '1957', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '1958', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '1959', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '1960', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '1961', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '1962', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '1963', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '1964', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '1965', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '1966', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '1967', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '1968', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '1969', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '1970', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '1971', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '1972', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '1973', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '1974', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '1975', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '1976', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '1977', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '1978', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '1979', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '1980', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '1981', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '1982', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '1983', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '1984', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '1985', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '1986', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '1987', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '1988', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '1989', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '1990', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '1991', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '1992', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '1993', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '1994', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '1995', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '1996', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '1997', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '1998', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '1999', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2000', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2001', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2002', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2003', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2004', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2005', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2006', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2007', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2008', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2009', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2010', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2011', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2012', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2013', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2014', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2015', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2016', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2017', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2018', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2019', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2020', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2021', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2022', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2023', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2024', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2025', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2026', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2027', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2028', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2029', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2030', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2031', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2032', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2033', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2034', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2035', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2036', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2037', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2038', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2039', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2040', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2041', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2042', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2043', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2044', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2045', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2046', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2047', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2048', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2049', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2050', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2051', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2052', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2053', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2054', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2055', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2056', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2057', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2058', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2059', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2060', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2061', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2062', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2063', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2064', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2065', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2066', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2067', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2068', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2069', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2070', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2071', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2072', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2073', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2074', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2075', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2076', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2077', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2078', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2079', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2080', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2081', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2082', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2083', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2084', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2085', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2086', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2087', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2088', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2089', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2090', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2091', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2092', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2093', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2094', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2095', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2096', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2097', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2098', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2099', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2100', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2101', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2102', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2103', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2104', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2105', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2106', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2107', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2108', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2109', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2110', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2111', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2112', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2113', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2114', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2115', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2116', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2117', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2118', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2119', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2120', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2121', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2122', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2123', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2124', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2125', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2126', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2127', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2128', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2129', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2130', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2131', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2132', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2133', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2134', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2135', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2136', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2137', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2138', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2139', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2140', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2141', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2142', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2143', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2144', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2145', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2146', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2147', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2148', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2149', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2150', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2151', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2152', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2153', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2154', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2155', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2156', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2157', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2158', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2159', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2160', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2161', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2162', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2163', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2164', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2165', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2166', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2167', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2168', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2169', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2170', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2171', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2172', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2173', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2174', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2175', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2176', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2177', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2178', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2179', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2180', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2181', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2182', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2183', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2184', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2185', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2186', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2187', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2188', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2189', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2190', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2191', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2192', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2193', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2194', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2195', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2196', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2197', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2198', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2199', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2200', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2201', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2202', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2203', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2204', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2205', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2206', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2207', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2208', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2209', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2210', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2211', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2212', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2213', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2214', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2215', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2216', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2217', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2218', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2219', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2220', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2221', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2222', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2223', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2224', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2225', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2226', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2227', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2228', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2229', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2230', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2231', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2232', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2233', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2234', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2235', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2236', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2237', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2238', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2239', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2240', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2241', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2242', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2243', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2244', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2245', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2246', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2247', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2248', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2249', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2250', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2251', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2252', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2253', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2254', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2255', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2256', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2257', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2258', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2259', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2260', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2261', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2262', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2263', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2264', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2265', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2266', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2267', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2268', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2269', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2270', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2271', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2272', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2273', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2274', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2275', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2276', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2277', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2278', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2279', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2280', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2281', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2282', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2283', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2284', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2285', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2286', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2287', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2288', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2289', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2290', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2291', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2292', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2293', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2294', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2295', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2296', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2297', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2298', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2299', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2300', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2301', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2302', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2303', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2304', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2305', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2306', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2307', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2308', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2309', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2310', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2311', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2312', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2313', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2314', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2315', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2316', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2317', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2318', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2319', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2320', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2321', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2322', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2323', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2324', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2325', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2326', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2327', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2328', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2329', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2330', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2331', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2332', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2333', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2334', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2335', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2336', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2337', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2338', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2339', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2340', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2341', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2342', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2343', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2344', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2345', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2346', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2347', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2348', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2349', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2350', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2351', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2352', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2353', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2354', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2355', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2356', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2357', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2358', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2359', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2360', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2361', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2362', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2363', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2364', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2365', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2366', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2367', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2368', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2369', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2370', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2371', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2372', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2373', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2374', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2375', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2376', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2377', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2378', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2379', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2380', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2381', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2382', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2383', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2384', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2385', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2386', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2387', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2388', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2389', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2390', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2391', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2392', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2393', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2394', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2395', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2396', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2397', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2398', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2399', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2400', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2401', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2402', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2403', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2404', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2405', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2406', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2407', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2408', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2409', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2410', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2411', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2412', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2413', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2414', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2415', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2416', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2417', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2418', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2419', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2420', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2421', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2422', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2423', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2424', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2425', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2426', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2427', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2428', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2429', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2430', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2431', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2432', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2433', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2434', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2435', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2436', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2437', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2438', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2439', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2440', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2441', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2442', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2443', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2444', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2445', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2446', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2447', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2448', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2449', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2450', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2451', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2452', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2453', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2454', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2455', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2456', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2457', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2458', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2459', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2460', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2461', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2462', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2463', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2464', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2465', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2466', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2467', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2468', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2469', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2470', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2471', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2472', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2473', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2474', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2475', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2476', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2477', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2478', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2479', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2480', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2481', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2482', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2483', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2484', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2485', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2486', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2487', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2488', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2489', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2490', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2491', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2492', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2493', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2494', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2495', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2496', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2497', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2498', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2499', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2500', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2501', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2502', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2503', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2504', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2505', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2506', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2507', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2508', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2509', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2510', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2511', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2512', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2513', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2514', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2515', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2516', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2517', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2518', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2519', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2520', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2521', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2522', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2523', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2524', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2525', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2526', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2527', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2528', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2529', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2530', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2531', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2532', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2533', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2534', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2535', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2536', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2537', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2538', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2539', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2540', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2541', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2542', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2543', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2544', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2545', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2546', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2547', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2548', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2549', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2550', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2551', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2552', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2553', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2554', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2555', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2556', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2557', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2558', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2559', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2560', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2561', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2562', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2563', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2564', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2565', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2566', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2567', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2568', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2569', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2570', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2571', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2572', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2573', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2574', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2575', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2576', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2577', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2578', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2579', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2580', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2581', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2582', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2583', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2584', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2585', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2586', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2587', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2588', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2589', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2590', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2591', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2592', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2593', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2594', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2595', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2596', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2597', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2598', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2599', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2600', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2601', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2602', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2603', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2604', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2605', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2606', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2607', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2608', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2609', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2610', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2611', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2612', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2613', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2614', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2615', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2616', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2617', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2618', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2619', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2620', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2621', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2622', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2623', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2624', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2625', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2626', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2627', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2628', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2629', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2630', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2631', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2632', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2633', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2634', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2635', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2636', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2637', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2638', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2639', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2640', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2641', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2642', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2643', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2644', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2645', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2646', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2647', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2648', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2649', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2650', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2651', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2652', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2653', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2654', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2655', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2656', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2657', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2658', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2659', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2660', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2661', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2662', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2663', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2664', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2665', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2666', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2667', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2668', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2669', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2670', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2671', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2672', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2673', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2674', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2675', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2676', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2677', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2678', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2679', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2680', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2681', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2682', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2683', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2684', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2685', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2686', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2687', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2688', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2689', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2690', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2691', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2692', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2693', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2694', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2695', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2696', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2697', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2698', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2699', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2700', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2701', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2702', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2703', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2704', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2705', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2706', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2707', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2708', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2709', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2710', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2711', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2712', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2713', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2714', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2715', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2716', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2717', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2718', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2719', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2720', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2721', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2722', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2723', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2724', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2725', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2726', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2727', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2728', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2729', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2730', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2731', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2732', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2733', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2734', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2735', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2736', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2737', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2738', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2739', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2740', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2741', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2742', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2743', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2744', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2745', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2746', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2747', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2748', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2749', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2750', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2751', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2752', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2753', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2754', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2755', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2756', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2757', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2758', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2759', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2760', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2761', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2762', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2763', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2764', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2765', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2766', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2767', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2768', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2769', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2770', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2771', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2772', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2773', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2774', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2775', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2776', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2777', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2778', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2779', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2780', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2781', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2782', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2783', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2784', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2785', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2786', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2787', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2788', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2789', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2790', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2791', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2792', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2793', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2794', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2795', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2796', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2797', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2798', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2799', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2800', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2801', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2802', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2803', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2804', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2805', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2806', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2807', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2808', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2809', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2810', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2811', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2812', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2813', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2814', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2815', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2816', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2817', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2818', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2819', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2820', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2821', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2822', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2823', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2824', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2825', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2826', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2827', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2828', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2829', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2830', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2831', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2832', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2833', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2834', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2835', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2836', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2837', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2838', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2839', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2840', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2841', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2842', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2843', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2844', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2845', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2846', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2847', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2848', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2849', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2850', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2851', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2852', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2853', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2854', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2855', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2856', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2857', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2858', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2859', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2860', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2861', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2862', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2863', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2864', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2865', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2866', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2867', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2868', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2869', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2870', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2871', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2872', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2873', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2874', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2875', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2876', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2877', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2878', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2879', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2880', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2881', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2882', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2883', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2884', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2885', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2886', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2887', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2888', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2889', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '2890', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false },
    { id: '2891', name: 'Drug Developer', description: 'Pass all clinical trials in healthcare', unlocked: false },
    { id: '2892', name: 'Course Creator', description: 'Create 10 education courses', unlocked: false },
    { id: '2893', name: 'Investment Banker', description: 'Earn 1B from investments in finance', unlocked: false },
    { id: '2894', name: 'Store Optimizer', description: 'Optimize retail store layout for max sales', unlocked: false },
    { id: '2895', name: 'Recipe Perfection', description: 'Perfect a food recipe with 100 taste score', unlocked: false },
    { id: '2896', name: 'Script Writer', description: 'Write a hit script in entertainment', unlocked: false },
    { id: '2897', name: 'Property Developer', description: 'Develop luxury real estate project', unlocked: false },
    { id: '2898', name: 'Engine Builder', description: 'Build custom engine for vehicle', unlocked: false },
    { id: '2899', name: 'Solar Pioneer', description: 'Install solar panels for energy efficiency', unlocked: false },
    { id: '2900', name: 'Crop Engineer', description: 'Engineer genetically modified crop', unlocked: false },
    { id: '2901', name: 'Tour Package Designer', description: 'Design ultimate tour package', unlocked: false },
    { id: '2902', name: 'Supply Chain Master', description: 'Optimize supply chain for zero delays', unlocked: false },
    { id: '2903', name: 'Legal Eagle', description: 'Win a legal battle against competitor', unlocked: false },
    { id: '2904', name: 'IT Innovator', description: 'Implement AI in company operations', unlocked: false },
    { id: '2905', name: 'Sales Superstar', description: 'Close 100 major sales deals', unlocked: false },
    { id: '2906', name: 'Production Pro', description: 'Achieve 100% production efficiency', unlocked: false },
    { id: '2907', name: 'Design Diva', description: 'Create award-winning product design', unlocked: false },
    { id: '2908', name: 'Sustainability Star', description: 'Achieve carbon neutral status', unlocked: false },
    { id: '2909', name: 'Global Trader', description: 'Export to 50 countries', unlocked: false },
    { id: '2910', name: 'Franchise Founder', description: 'Franchise your business model', unlocked: false },
    { id: '2911', name: 'Patent Holder', description: 'Secure 10 patents', unlocked: false },
    { id: '2912', name: 'Award Winner', description: 'Win industry award', unlocked: false },
    { id: '2913', name: 'Team Builder', description: 'Build a dream team of 50 employees', unlocked: false },
    { id: '2914', name: 'Market Disruptor', description: 'Disrupt a competitor\'s market', unlocked: false },
    { id: '2915', name: 'Crisis Manager', description: 'Handle a major crisis without loss', unlocked: false },
    { id: '2916', name: 'Innovation Lab Builder', description: 'Build dedicated R&D lab', unlocked: false },
    { id: '2917', name: 'Customer Loyalty King', description: 'Achieve 90% customer retention', unlocked: false },
    { id: '2918', name: 'Employee Retention Expert', description: 'Zero turnover for a year', unlocked: false },
    { id: '2919', name: 'Stock Market Maven', description: 'IPO your company', unlocked: false },
    { id: '2920', name: 'Charity Champion', description: 'Donate 1B to charity', unlocked: false },
    { id: '2921', name: 'Tech Integrator', description: 'Integrate VR in products', unlocked: false },
    { id: '2922', name: 'Health Tech Pioneer', description: 'Develop wearable health device', unlocked: false },
    { id: '2923', name: 'E-Learning Leader', description: 'Launch online university', unlocked: false },
    { id: '2924', name: 'FinTech Founder', description: 'Create cryptocurrency', unlocked: false },
    { id: '2925', name: 'E-Commerce Emperor', description: 'Build online retail empire', unlocked: false },
    { id: '2926', name: 'Organic Farmer', description: 'Certify organic products', unlocked: false },
    { id: '2927', name: 'Film Festival Winner', description: 'Win Cannes with your production', unlocked: false },
    { id: '2928', name: 'Skyscraper Builder', description: 'Build tallest building', unlocked: false },
    { id: '2929', name: 'EV Manufacturer', description: 'Produce electric vehicle fleet', unlocked: false },
    { id: '2930', name: 'Wind Farm Owner', description: 'Build offshore wind farm', unlocked: false },
    { id: '2931', name: 'Drone Farmer', description: 'Use drones for crop monitoring', unlocked: false },
    { id: '2932', name: 'Luxury Resort Developer', description: 'Develop 5-star resort', unlocked: false },
    { id: '2933', name: 'AI Collaborator', description: 'Partner with AI company', unlocked: false },
    { id: '2934', name: 'Race Team Manager', description: 'Manage F1 team', unlocked: false },
    { id: '2935', name: 'Semiconductor Leader', description: 'Produce 3nm chips', unlocked: false },
    { id: '2936', name: 'Vaccine Developer', description: 'Develop vaccine for disease', unlocked: false },
    { id: '2937', name: 'MOOC Creator', description: 'Create massive open online course', unlocked: false },
    { id: '2938', name: 'Blockchain Banker', description: 'Implement blockchain in finance', unlocked: false },
    { id: '2939', name: 'Sustainable Retailer', description: 'Achieve zero waste in retail', unlocked: false },
    { id: '2940', name: 'Gourmet Chef', description: 'Earn Michelin star', unlocked: false },
    { id: '2941', name: 'Oscar Winner', description: 'Win Oscar for film', unlocked: false },
    { id: '2942', name: 'Property Flipper', description: 'Flip 100 properties', unlocked: false },
    { id: '2943', name: 'Autonomous Vehicle Maker', description: 'Develop self-driving car', unlocked: false },
    { id: '2944', name: 'Fusion Researcher', description: 'Research nuclear fusion', unlocked: false },
    { id: '2945', name: 'Vertical Farmer', description: 'Build vertical farm', unlocked: false },
    { id: '2946', name: 'Space Tourist', description: 'Offer space tourism', unlocked: false },
    { id: '2947', name: 'Quantum Computer Builder', description: 'Build quantum chip', unlocked: false },
    { id: '2948', name: 'Telemedicine Provider', description: 'Launch telemedicine platform', unlocked: false },
    { id: '2949', name: 'VR Educator', description: 'Create VR learning experience', unlocked: false },
    { id: '2950', name: 'Robo Advisor', description: 'Develop robo financial advisor', unlocked: false },
    { id: '2951', name: 'Eco Friendly Store', description: 'Open eco retail store', unlocked: false },
    { id: '2952', name: 'Molecular Gastronomist', description: 'Innovate molecular cuisine', unlocked: false },
    { id: '2953', name: 'Metaverse Entertainer', description: 'Create metaverse entertainment', unlocked: false },
    { id: '2954', name: 'Smart City Developer', description: 'Develop smart city project', unlocked: false },
    { id: '2955', name: 'Hyperloop Builder', description: 'Build hyperloop system', unlocked: false },
    { id: '2956', name: 'Geothermal Expert', description: 'Harness geothermal energy', unlocked: false },
    { id: '2957', name: 'GM Crop Creator', description: 'Create drought resistant crop', unlocked: false },
    { id: '2958', name: 'Adventure Tourist', description: 'Offer adventure tourism packages', unlocked: false },
    { id: '2959', name: 'Nanotech Innovator', description: 'Develop nanotech product', unlocked: false },
    { id: '2960', name: 'Gene Editor', description: 'Use CRISPR in healthcare', unlocked: false },
    { id: '2961', name: 'AI Teacher', description: 'Develop AI tutoring system', unlocked: false },
    { id: '2962', name: 'Decentralized Finance', description: 'Launch DeFi platform', unlocked: false },
    { id: '2963', name: '3D Printed Retail', description: 'Use 3D printing in retail', unlocked: false },
    { id: '2964', name: 'Lab Grown Meat', description: 'Produce lab grown meat', unlocked: false },
    { id: '2965', name: 'AR Entertainment', description: 'Create AR games', unlocked: false },
    { id: '2966', name: 'Green Building', description: 'Build LEED certified building', unlocked: false },
    { id: '2967', name: 'Flying Car Maker', description: 'Develop flying car', unlocked: false },
    { id: '2968', name: 'Biofuel Producer', description: 'Produce biofuel from algae', unlocked: false },
    { id: '2969', name: 'Precision Agriculture', description: 'Implement precision farming', unlocked: false },
    { id: '2970', name: 'Eco Tourism Leader', description: 'Lead eco tourism initiative', unlocked: false },
    { id: '2971', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2972', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '2973', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '2974', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '2975', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '2976', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false },
    { id: '2977', name: 'Task Master', description: 'Complete 100 tasks', unlocked: false },
    { id: '2978', name: 'Roleplay Pro', description: 'Conduct 50 roleplay conversations', unlocked: false },
    { id: '2979', name: 'Collaboration King', description: 'Form 10 collaborations', unlocked: false },
    { id: '2980', name: 'Design Genius', description: 'Complete product design with max score', unlocked: false },
    { id: '2981', name: 'Crisis Averter', description: 'Resolve 20 crises successfully', unlocked: false },
    { id: '2982', name: 'Employee Whisperer', description: 'Reach 100% average employee morale', unlocked: false },
    { id: '2983', name: 'Customer Magnet', description: 'Reach 100% customer satisfaction', unlocked: false },
    { id: '2984', name: 'Billionaire Club', description: 'Reach 1B VND net worth', unlocked: false },
    { id: '2985', name: 'Sustainable Pioneer', description: 'Achieve high sustainability score in green industry', unlocked: false },
    { id: '2986', name: 'Tech Titan', description: 'Launch a breakthrough tech product', unlocked: false },
    { id: '2987', name: 'Health Hero', description: 'Develop a life-saving healthcare product', unlocked: false },
    { id: '2988', name: 'Education Emperor', description: 'Educate 1 million virtual students', unlocked: false },
    { id: '2989', name: 'Finance Wizard', description: 'Manage 10B in financial assets', unlocked: false },
    { id: '2990', name: 'Retail Ruler', description: 'Open 100 retail locations', unlocked: false },
    { id: '2991', name: 'Foodie Phenom', description: 'Create a best-selling food product', unlocked: false },
    { id: '2992', name: 'Entertainment Mogul', description: 'Produce a blockbuster hit', unlocked: false },
    { id: '2993', name: 'Real Estate Tycoon', description: 'Build a property empire worth 5B', unlocked: false },
    { id: '2994', name: 'Transport Trailblazer', description: 'Win a virtual race with your vehicle', unlocked: false },
    { id: '2995', name: 'Energy Innovator', description: 'Develop renewable energy solution', unlocked: false },
    { id: '2996', name: 'Agriculture Ace', description: 'Harvest record-breaking crop yield', unlocked: false },
    { id: '2997', name: 'Tourism Titan', description: 'Attract 1 million tourists', unlocked: false },
    { id: '2998', name: 'Collaboration Master', description: 'Secure a major partnership deal', unlocked: false },
    { id: '2999', name: 'Racing Champion', description: 'Win 5 races in transportation industry', unlocked: false },
    { id: '3000', name: 'Chip Designer', description: 'Design a cutting-edge chip with collaborators', unlocked: false }
  ];

  useEffect(() => {
    if (!isPlaying || !currentSimulation) return;
    const interval = setInterval(() => {
      simulateGameDay();
    }, 1000 / gameSpeed);
    return () => clearInterval(interval);
  }, [isPlaying, gameSpeed, currentSimulation]);

  const simulateGameDay = () => {
    if (!currentSimulation) return;

    const dailyRevenue = calculateDailyRevenue();
    const dailyExpenses = calculateDailyExpenses();
    const netDaily = dailyRevenue - dailyExpenses;

    const updatedEmployees = currentSimulation.employees.map(emp => {
      const moraleImpact = currentSimulation.employeeMorale / 100;
      const motivationChange = (Math.random() * 10 - 5) + (emp.loyalty / 20) + (moraleImpact * 5);
      const newMotivation = Math.max(0, Math.min(100, emp.motivation + motivationChange));
      const newPerformance = Object.values(emp.skills).reduce((sum, s) => sum + s, 0) / 8 * (newMotivation / 100) * (emp.experience / 50);
      const turnoverRisk = (100 - newMotivation) / 100 * 0.05;
      if (Math.random() < turnoverRisk && emp.position !== 'Chief Executive Officer') {
        return null;
      }
      return { ...emp, motivation: newMotivation, performance: Math.round(newPerformance), experience: emp.experience + 0.1 };
    }).filter(emp => emp !== null) as Employee[];

    const updatedProducts = currentSimulation.products.map(product => {
      let newPhase = product.phase;
      let newRevenue = product.monthlyRevenue;
      let newInnovation = product.innovationLevel;
      if (product.phase === 'idea' && Math.random() < 0.05 * (currentSimulation.ceoSkills.innovation / 100)) {
        newPhase = 'design';
      } else if (product.phase === 'design' && Math.random() < 0.1 * (updatedEmployees.filter(e => e.department === 'design').length / 10)) {
        newPhase = 'prototype';
      } else if (product.phase === 'prototype' && Math.random() < 0.1 * (updatedEmployees.filter(e => e.department === 'r&d').length / 10)) {
        newPhase = 'testing';
      } else if (product.phase === 'testing' && Math.random() < 0.1 * (updatedEmployees.filter(e => e.department === 'r&d').length / 10)) {
        newPhase = 'launch';
        product.launchDate = new Date();
        checkAchievement('2');
      } else if (product.phase === 'launch' && currentSimulation.daysPassed - (product.launchDate?.getDate() || 0) > 30) {
        newPhase = 'peak';
      } else if (product.phase === 'peak' && Math.random() < 0.01 - (product.innovationLevel / 10000)) {
        newPhase = 'maturity';
        newRevenue *= 0.85;
      } else if (product.phase === 'maturity' && Math.random() < 0.005) {
        newPhase = 'decline';
        newRevenue *= 0.6;
      }
      newInnovation = Math.max(0, newInnovation - 0.1);
      return { ...product, phase: newPhase, monthlyRevenue: newRevenue, innovationLevel: newInnovation };
    });

    const updatedCampaigns = currentSimulation.marketingCampaigns.map(c => {
      if (c.isActive) {
        const daysRunning = currentSimulation.daysPassed - c.startDate.getDate();
        if (daysRunning >= c.duration) {
          return { ...c, isActive: false };
        }
        const effectivenessDecay = 1 - (daysRunning / c.duration) * 0.3;
        const newAnalytics = { ...c.analytics, impressions: c.analytics.impressions + Math.random() * 1000, conversions: c.analytics.conversions + Math.random() * 100, roi: (c.analytics.conversions * 100) / c.budget };
        return { ...c, effectiveness: c.effectiveness * effectivenessDecay, analytics: newAnalytics };
      }
      return c;
    });

    let marketImpact = 0;
    const playerStrength = calculateCompanyStrength();
    const updatedCompetitors = currentSimulation.competitors.map(competitor => {
      const comp = { ...competitor };
      const decisionThreshold = 0.2 + (comp.aiIntelligence / 100) * 0.3;
      if (Math.random() < decisionThreshold) {
        let action: string;
        if (comp.strategy === 'aggressive' && playerStrength > comp.strength) {
          action = 'price-war';
          marketImpact -= 3 + (comp.aiIntelligence / 50);
          comp.marketShare += 1;
        } else if (comp.strategy === 'innovative') {
          action = 'r&d-investment';
          comp.products.push(`Innovative Product ${comp.products.length + 1}`);
          comp.strength += 5;
          if (Math.random() < 0.4) {
            marketImpact -= 2;
            setCurrentSimulation(prev => prev ? {...prev, innovationScore: prev.innovationScore - 2} : null);
          }
        } else if (comp.strategy === 'defensive' && currentSimulation.marketShare > comp.marketShare) {
          action = 'fortify-market';
          comp.strength += 3;
          marketImpact += 1;
        } else if (comp.strategy === 'cost-leader') {
          action = 'efficiency-drive';
          comp.marketShare += 0.5;
          if (currentSimulation.businessType === 'manufacturing') {
            marketImpact -= 1.5;
          }
        } else if (comp.strategy === 'niche') {
          action = 'niche-expansion';
          comp.marketShare += 1;
          if (Math.random() < 0.2) {
            if (updatedEmployees.length > 1) {
              updatedEmployees.splice(Math.floor(Math.random() * updatedEmployees.length), 1);
              action += ' - talent poached';
            }
          }
        } else if (comp.strategy === 'disruptive') {
          action = 'disruptive-innovation';
          comp.innovationLevel += 10;
          marketImpact -= 5;
        } else if (comp.strategy === 'sustainable') {
          action = 'sustainability-campaign';
          comp.reputation += 5;
          if (currentSimulation.industryMetrics.sustainability < comp.strength) {
            marketImpact -= 2;
          }
        }
        comp.recentActions.push(action);
        if (comp.recentActions.length > 5) comp.recentActions.shift();
        if (Math.random() < 0.1) comp.aiIntelligence = Math.min(100, comp.aiIntelligence + 1);
      }
      comp.marketShare = Math.min(100, comp.marketShare + (comp.strength / 100) * 0.2);
      return comp;
    });

    const totalMarketShare = updatedCompetitors.reduce((sum, c) => sum + c.marketShare, currentSimulation.marketShare);
    const normalizedMarketShare = (currentSimulation.marketShare / totalMarketShare) * 100 + marketImpact;
    const newMarketShare = Math.max(0, Math.min(100, normalizedMarketShare));

    if (newMarketShare >= 50) checkAchievement('4');

    if (Math.random() < 0.12) {
      generateRandomEvent();
    }

    if (Math.random() < 0.02 && currentSimulation.currentPhase !== 'startup') {
      generateCrisisEvent();
    }

    const updatedTasks = currentSimulation.tasks.map(task => {
      if (task.status === 'in-progress') {
        const assignedEmps = updatedEmployees.filter(e => task.assignedEmployees.includes(e.id));
        const progressIncrement = assignedEmps.reduce((sum, e) => sum + e.performance / 100, 0) * (Math.random() * 0.1 + 0.05);
        const newProgress = Math.min(100, task.progress + progressIncrement);
        let newStatus = task.status;
        if (newProgress >= 100) {
          newStatus = 'completed';
          applyTaskImpact(task);
        }
        return { ...task, progress: newProgress, status: newStatus };
      }
      return task;
    });

    let newPhase = currentSimulation.currentPhase;
    const phaseThresholds = {
      growth: { days: 180, profit: 500000000 },
      mature: { days: 365, profit: 2000000000 },
      enterprise: { days: 730, profit: 10000000000 },
      global: { days: 1095, profit: 50000000000 },
      legacy: { days: 1825, profit: 100000000000 }
    };
    if (currentSimulation.daysPassed > phaseThresholds.legacy.days && currentSimulation.finances.netProfit > phaseThresholds.legacy.profit) {
      newPhase = 'legacy';
    } else if (currentSimulation.daysPassed > phaseThresholds.global.days && currentSimulation.finances.netProfit > phaseThresholds.global.profit && currentSimulation.location === 'international') {
      newPhase = 'global';
      checkAchievement('6');
    } else if (currentSimulation.daysPassed > phaseThresholds.enterprise.days && currentSimulation.finances.netProfit > phaseThresholds.enterprise.profit) {
      newPhase = 'enterprise';
    } else if (currentSimulation.daysPassed > phaseThresholds.mature.days && currentSimulation.finances.netProfit > phaseThresholds.mature.profit) {
      newPhase = 'mature';
    } else if (currentSimulation.daysPassed > phaseThresholds.growth.days && currentSimulation.finances.netProfit > phaseThresholds.growth.profit) {
      newPhase = 'growth';
    }

    const dailyTaxes = dailyRevenue * (0.05 + (currentSimulation.reputation / 1000) + (currentSimulation.industryMetrics.taxes || 0));
    const investmentReturns = currentSimulation.finances.investments * 0.001 * (currentSimulation.ceoSkills.finance / 100);
    const netAfterTax = netDaily - dailyTaxes + investmentReturns;

    const newMorale = currentSimulation.employeeMorale + (netDaily > 0 ? 1 : -1) + (updatedEmployees.length > 10 ? 0.5 : -0.5) + (updatedTasks.filter(t => t.status === 'completed').length * 0.2);
    const newSatisfaction = currentSimulation.customerSatisfaction + (dailyRevenue > dailyExpenses ? 0.5 : -0.5) + (currentSimulation.innovationScore / 200) + (updatedCampaigns.reduce((sum, c) => sum + c.analytics.conversions, 0) / 1000);

    const newInnovation = currentSimulation.innovationScore + (updatedProducts.reduce((sum, p) => sum + p.innovationLevel, 0) / 1000) - 0.05 + (currentSimulation.tasks.filter(t => t.status === 'completed' && t.industrySpecific).length * 0.5);

    if (currentSimulation.daysPassed % 365 === 0 && currentSimulation.finances.netProfit > 0) {
      checkAchievement('3');
    }

    const updatedSimulation: BusinessSimulation = {
      ...currentSimulation,
      daysPassed: currentSimulation.daysPassed + 1,
      finances: {
        ...currentSimulation.finances,
        cash: currentSimulation.finances.cash + netAfterTax,
        revenue: currentSimulation.finances.revenue + dailyRevenue,
        expenses: currentSimulation.finances.expenses + dailyExpenses,
        netProfit: currentSimulation.finances.netProfit + netAfterTax,
        taxes: currentSimulation.finances.taxes + dailyTaxes,
        assets: currentSimulation.finances.assets + investmentReturns,
        marketValue: currentSimulation.finances.marketValue + (netAfterTax * 0.1),
        rAndD: currentSimulation.finances.rAndD + (updatedProducts.filter(p => p.phase === 'design' || p.phase === 'prototype').length * 1000000),
        legalFees: currentSimulation.finances.legalFees + (Math.random() * 500000),
        insurance: currentSimulation.finances.insurance + (currentSimulation.assets * 0.0001),
        utilities: currentSimulation.finances.utilities + (updatedEmployees.length * 100000),
        supplyChain: currentSimulation.finances.supplyChain + (updatedProducts.length * 500000)
      },
      employees: updatedEmployees,
      products: updatedProducts,
      marketingCampaigns: updatedCampaigns,
      competitors: updatedCompetitors,
      marketShare: newMarketShare,
      currentPhase: newPhase,
      employeeMorale: Math.max(0, Math.min(100, newMorale)),
      customerSatisfaction: Math.max(0, Math.min(100, newSatisfaction)),
      innovationScore: Math.max(0, newInnovation),
      tasks: updatedTasks,
      industryMetrics: updateIndustryMetrics(currentSimulation.industryMetrics, currentSimulation.industry)
    };

    setCurrentSimulation(updatedSimulation);

    if (updatedSimulation.finances.cash < -100000000 || updatedSimulation.marketShare < 1) {
      setIsPlaying(false);
      alert('Game Over: Bankruptcy or market elimination!');
    } else if (updatedSimulation.gameMode === 'campaign' && updatedSimulation.currentPhase === 'global' && updatedSimulation.marketShare > 70) {
      setIsPlaying(false);
      alert('Victory! You\'ve built a global empire dominating the market!');
    }
  };

  const updateIndustryMetrics = (metrics: { [key: string]: number }, industry: string) => {
    const newMetrics = {...metrics};
    switch (industry) {
      case 'Technology':
        newMetrics.techAdoption = (newMetrics.techAdoption || 50) + Math.random() * 2 - 1;
        break;
      case 'Healthcare':
        newMetrics.healthEfficacy = (newMetrics.healthEfficacy || 60) + Math.random() * 3 - 1.5;
        break;
      case 'Education':
        newMetrics.learningImpact = (newMetrics.learningImpact || 70) + Math.random() * 1 - 0.5;
        break;
      case 'Finance':
        newMetrics.financialStability = (newMetrics.financialStability || 80) + Math.random() * 4 - 2;
        break;
      case 'Retail':
        newMetrics.consumerSpending = (newMetrics.consumerSpending || 50) + Math.random() * 2 - 1;
        break;
      case 'Food & Beverage':
        newMetrics.tasteScore = (newMetrics.tasteScore || 60) + Math.random() * 3 - 1.5;
        break;
      case 'Entertainment':
        newMetrics.audienceRating = (newMetrics.audienceRating || 70) + Math.random() * 1 - 0.5;
        break;
      case 'Real Estate':
        newMetrics.propertyValue = (newMetrics.propertyValue || 80) + Math.random() * 4 - 2;
        break;
      case 'Transportation':
        newMetrics.speedEfficiency = (newMetrics.speedEfficiency || 50) + Math.random() * 2 - 1;
        break;
      case 'Energy':
        newMetrics.energyOutput = (newMetrics.energyOutput || 60) + Math.random() * 3 - 1.5;
        break;
      case 'Agriculture':
        newMetrics.cropYield = (newMetrics.cropYield || 70) + Math.random() * 1 - 0.5;
        break;
      case 'Tourism':
        newMetrics.touristAttraction = (newMetrics.touristAttraction || 80) + Math.random() * 4 - 2;
        break;
    }
    return newMetrics;
  };

  const calculateDailyRevenue = (): number => {
    if (!currentSimulation) return 0;
    let total = currentSimulation.products.reduce((sum, product) => {
      let factor = 1;
      switch (product.phase) {
        case 'design': factor = 0; break;
        case 'prototype': factor = 0.2; break;
        case 'testing': factor = 0.5; break;
        case 'launch': factor = 0.7; break;
        case 'peak': factor = 1.5 + (product.innovationLevel / 100); break;
        case 'maturity': factor = 1.0; break;
        case 'decline': factor = 0.4; break;
        default: factor = 0;
      }
      let industryFactor = 1;
      switch (currentSimulation.industry) {
        case 'Technology':
          industryFactor += product.components.filter(c => c.name === 'AI Module').length * 0.2;
          break;
        case 'Transportation':
          industryFactor += product.designSpecs.speed / 100;
          break;
        // Add for other industries
        case 'Healthcare':
          industryFactor += product.testResults.reduce((s, t) => s + t.score, 0) / (product.testResults.length * 100);
          break;
        case 'Education':
          industryFactor += product.designSpecs.interactivity / 50;
          break;
        case 'Finance':
          industryFactor += product.designSpecs.security / 100;
          break;
        case 'Retail':
          industryFactor += product.designSpecs.appeal / 50;
          break;
        case 'Food & Beverage':
          industryFactor += product.designSpecs.taste / 100;
          break;
        case 'Entertainment':
          industryFactor += product.designSpecs.engagement / 50;
          break;
        case 'Real Estate':
          industryFactor += product.designSpecs.luxury / 100;
          break;
        case 'Energy':
          industryFactor += product.designSpecs.efficiency / 50;
          break;
        case 'Agriculture':
          industryFactor += product.designSpecs.yield / 100;
          break;
        case 'Tourism':
          industryFactor += product.designSpecs.attractiveness / 50;
          break;
      }
      return sum + (product.monthlyRevenue / 30) * factor * (currentSimulation.marketShare / 100) * (currentSimulation.customerSatisfaction / 100) * industryFactor;
    }, 0);

    const marketingBoost = currentSimulation.marketingCampaigns.reduce((sum, c) => {
      if (c.isActive) {
        let multiplier = 1;
        if (c.targetAudience === 'global' && currentSimulation.location === 'international') multiplier = 1.5;
        if (c.targetAudience === 'niche' && c.type === 'influencer') multiplier = 1.8;
        return sum + (c.effectiveness / 100) * multiplier;
      }
      return sum;
    }, 0);
    total *= (1 + marketingBoost);

    if (currentSimulation.businessType === 'import-export') total *= 1.1;
    if (currentSimulation.businessType === 'retail-chain') total *= 1.15;
    if (currentSimulation.businessType === 'consulting-firm') total *= 1.2;

    return total;
  };

  const calculateDailyExpenses = (): number => {
    if (!currentSimulation) return 0;
    const salaries = currentSimulation.employees.reduce((total, emp) => total + (emp.salary / 30), 0);
    const rentFactor = currentSimulation.location === 'big-city' ? 1.5 : currentSimulation.location === 'small-city' ? 0.8 : currentSimulation.location === 'international' ? 1.2 : currentSimulation.location === 'rural' ? 0.6 : 1.0;
    const rent = 50000000 * rentFactor / 30;
    const marketing = currentSimulation.marketingCampaigns
      .filter(c => c.isActive)
      .reduce((total, c) => total + (c.budget / c.duration), 0);
    const research = currentSimulation.products.filter(p => p.phase === 'design' || p.phase === 'prototype' || p.phase === 'testing').reduce((sum, p) => sum + (p.developmentCost / 365), 0);
    const maintenance = currentSimulation.assets * 0.001;
    const debtInterest = currentSimulation.finances.debt * 0.0005;
    const rAndD = currentSimulation.finances.rAndD / 30;
    const legal = currentSimulation.finances.legalFees / 30;
    const insurance = currentSimulation.finances.insurance / 30;
    const utilities = currentSimulation.finances.utilities / 30;
    const supply = currentSimulation.finances.supplyChain / 30;
    return salaries + rent + marketing + research + maintenance + debtInterest + rAndD + legal + insurance + utilities + supply;
  };

  const calculateCompanyStrength = (): number => {
    if (!currentSimulation) return 0;
    return (currentSimulation.employees.reduce((sum, e) => sum + e.performance, 0) / 10) +
           (currentSimulation.products.length * 20) +
           (currentSimulation.innovationScore) +
           (Object.values(currentSimulation.ceoSkills).reduce((sum, s) => sum + s, 0) / 24) +
           (currentSimulation.reputation) +
           (currentSimulation.tasks.filter(t => t.status === 'completed').length * 5) +
           (currentSimulation.collaborations.length * 10);
  };

  const generateRandomEvent = () => {
    if (!currentSimulation) return;
    const generalTemplates = [
      { type: 'positive' as const, title: '🏆 Breakthrough Innovation', description: 'Your R&D team made a discovery!', impact: { finances: 200000000, innovationScore: 20, reputation: 15 } },
      { type: 'negative' as const, title: '📉 Market Downturn', description: 'Economic slump affects sales.', impact: { finances: -150000000, marketShare: -5 } },
      { type: 'opportunity' as const, title: '🤝 Merger Proposal', description: 'Acquire a competitor?', choices: [
        { id: 'accept', text: 'Accept Merger', consequences: { finances: -300000000, marketShare: 15, strength: 20 } },
        { id: 'decline', text: 'Decline', consequences: { reputation: 10 } }
      ] },
      { type: 'positive' as const, title: '🌟 Viral Product', description: 'One product goes viral!', impact: { finances: 500000000, marketShare: 10, customerSatisfaction: 20 } },
      { type: 'negative' as const, title: '🔒 Regulatory Fine', description: 'Compliance issue leads to fine.', impact: { finances: -250000000, reputation: -10 } },
      { type: 'opportunity' as const, title: '💡 Patent Opportunity', description: 'Patent a new technology?', choices: [
        { id: 'patent', text: 'File Patent', consequences: { finances: -100000000, innovationScore: 30, ceoSkill: 'innovation', skillBoost: 10 } },
        { id: 'skip', text: 'Open Source It', consequences: { reputation: 20, marketShare: 5 } }
      ] },
      { type: 'crisis' as const, title: '⚡ Supply Chain Disruption', description: 'Suppliers fail, production halts.', impact: { finances: -300000000, employeeMorale: -15 } },
      { type: 'positive' as const, title: '🎉 Award Win', description: 'Your company wins an industry award!', impact: { reputation: 25, marketShare: 5 } },
      { type: 'negative' as const, title: '🛡️ Cyber Attack', description: 'Hackers breach your systems.', impact: { finances: -200000000, reputation: -20 } },
      { type: 'opportunity' as const, title: '📈 Stock Boom', description: 'Invest in rising stocks?', choices: [
        { id: 'invest', text: 'Invest Heavily', consequences: { finances: -500000000, stockInvestments: 500000000 } },
        { id: 'ignore', text: 'Ignore', consequences: { } }
      ] }
    ];

    const industryTemplates: { [key: string]: BusinessEvent[] } = {
      Technology: [
        { type: 'opportunity' as const, title: '🤝 Chip Collaboration', description: 'Partner with Intel for chip design?', choices: [
          { id: 'partner', text: 'Partner', consequences: { finances: -100000000, innovationScore: 50 } },
          { id: 'solo', text: 'Go Solo', consequences: { innovationScore: 20 } }
        ] },
        { type: 'crisis' as const, title: '💻 Software Bug', description: 'Major bug in product.', impact: { customerSatisfaction: -30 } }
      ],
      Healthcare: [
        { type: 'positive' as const, title: '🔬 Medical Breakthrough', description: 'New drug discovery!', impact: { innovationScore: 40, reputation: 30 } },
        { type: 'negative' as const, title: '⚠️ Clinical Trial Fail', description: 'Trial fails, set back.', impact: { finances: -300000000 } }
      ],
      Education: [
        { type: 'opportunity' as const, title: '📚 New Course Launch', description: 'Launch online course?', choices: [
          { id: 'launch', text: 'Launch', consequences: { finances: -50000000, customerSatisfaction: 20 } },
          { id: 'delay', text: 'Delay', consequences: { } }
        ] },
        { type: 'positive' as const, title: '🏆 Education Award', description: 'Win best education provider!', impact: { reputation: 25 } }
      ],
      Finance: [
        { type: 'crisis' as const, title: '📉 Market Crash', description: 'Financial market crashes.', impact: { finances: -400000000 } },
        { type: 'opportunity' as const, title: '💰 Investment Opportunity', choices: [
          { id: 'invest', text: 'Invest', consequences: { finances: -200000000, stockInvestments: 200000000 } },
          { id: 'pass', text: 'Pass', consequences: { } }
        ] }
      ],
      Retail: [
        { type: 'positive' as const, title: '🛍️ Sales Boom', description: 'Holiday sales boom!', impact: { finances: 300000000 } },
        { type: 'negative' as const, title: '🏬 Supply Shortage', description: 'Shortage of goods.', impact: { customerSatisfaction: -20 } }
      ],
      'Food & Beverage': [
        { type: 'opportunity' as const, title: '🍴 Recipe Contest', description: 'Enter recipe contest?', choices: [
          { id: 'enter', text: 'Enter', consequences: { reputation: 15 } },
          { id: 'skip', text: 'Skip', consequences: { } }
        ] },
        { type: 'crisis' as const, title: '🚫 Food Recall', description: 'Product recall due to contamination.', impact: { finances: -250000000, reputation: -25 } }
      ],
      Entertainment: [
        { type: 'positive' as const, title: '🎥 Box Office Hit', description: 'Your film is a hit!', impact: { finances: 400000000 } },
        { type: 'negative' as const, title: '📺 Bad Review', description: 'Negative reviews hurt sales.', impact: { customerSatisfaction: -25 } }
      ],
      'Real Estate': [
        { type: 'opportunity' as const, title: '🏗️ Property Acquisition', description: 'Acquire prime land?', choices: [
          { id: 'acquire', text: 'Acquire', consequences: { finances: -500000000, assets: 700000000 } },
          { id: 'pass', text: 'Pass', consequences: { } }
        ] },
        { type: 'crisis' as const, title: '🏠 Market Slump', description: 'Real estate market slumps.', impact: { marketValue: -200000000 } }
      ],
      Transportation: [
        { type: 'positive' as const, title: '🏎️ Race Victory', description: 'Win a major race!', impact: { reputation: 30, marketShare: 10 } },
        { type: 'opportunity' as const, title: '🔧 Engine Upgrade', description: 'Upgrade engine design?', choices: [
          { id: 'upgrade', text: 'Upgrade', consequences: { innovationScore: 25, finances: -150000000 } },
          { id: 'keep', text: 'Keep Current', consequences: { } }
        ] }
      ],
      Energy: [
        { type: 'crisis' as const, title: '⚡ Power Outage', description: 'Major outage affects operations.', impact: { employeeMorale: -20 } },
        { type: 'positive' as const, title: '🌞 Renewable Breakthrough', description: 'New renewable tech!', impact: { innovationScore: 35 } }
      ],
      Agriculture: [
        { type: 'negative' as const, title: '🌾 Crop Failure', description: 'Bad weather ruins crops.', impact: { finances: -200000000 } },
        { type: 'opportunity' as const, title: '🚜 New Farming Tech', choices: [
          { id: 'adopt', text: 'Adopt', consequences: { finances: -100000000, innovationScore: 20 } },
          { id: 'ignore', text: 'Ignore', consequences: { } }
        ] }
      ],
      Tourism: [
        { type: 'positive' as const, title: '🏖️ Tourism Boom', description: 'Tourism season boom!', impact: { finances: 250000000 } },
        { type: 'crisis' as const, title: '✈️ Travel Ban', description: 'Travel restrictions hit hard.', impact: { marketShare: -15 } }
      ]
    };

    const templates = [...generalTemplates, ...(industryTemplates[currentSimulation.industry] || [])];
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    const event: BusinessEvent = {
      id: Date.now().toString(),
      ...randomTemplate,
      date: new Date(),
      resolved: false
    };
    setPendingEvents(prev => [...prev, event]);
    if (event.choices) {
      setCurrentEvent(event);
      setShowEventModal(true);
    } else {
      applyEventImpact(event);
    }
  };

  const generateCrisisEvent = () => {
    const generalCrisis = [
      { type: 'crisis' as const, title: '🛡️ PR Crisis', description: 'Negative publicity hits reputation.', impact: { reputation: -25, customerSatisfaction: -20 }, choices: [
        { id: 'respond', text: 'Crisis Response (uses CEO skill)', consequences: { finances: -50000000 } },
        { id: 'ignore', text: 'Ignore', consequences: { reputation: -10 } }
      ] },
      { type: 'crisis' as const, title: '👥 Employee Strike', description: 'Employees strike for better pay.', impact: { employeeMorale: -30 }, choices: [
        { id: 'negotiate', text: 'Negotiate (uses negotiation skill)', consequences: { finances: -100000000 } },
        { id: 'suppress', text: 'Suppress', consequences: { reputation: -20 } }
      ] }
    ];

    const industryCrisis: { [key: string]: BusinessEvent[] } = {
      Technology: [
        { type: 'crisis' as const, title: '📱 Data Breach', description: 'Customer data leaked.', impact: { reputation: -35 }, choices: [
          { id: 'fix', text: 'Fix and Compensate', consequences: { finances: -200000000, reputation: 10 } },
          { id: 'deny', text: 'Deny', consequences: { reputation: -50 } }
        ] }
      ],
      Healthcare: [
        { type: 'crisis' as const, title: '💊 Drug Side Effects', description: 'Unexpected side effects reported.', impact: { customerSatisfaction: -40 }, choices: [
          { id: 'recall', text: 'Recall Product', consequences: { finances: -300000000, reputation: 15 } },
          { id: 'continue', text: 'Continue Sales', consequences: { reputation: -60 } }
        ] }
      ],
      // Add similar for other industries
      Education: [
        { type: 'crisis' as const, title: '🎓 Scandal in School', description: 'Academic scandal.', impact: { reputation: -30 }, choices: [
          { id: 'investigate', text: 'Investigate', consequences: { finances: -50000000 } },
          { id: 'cover', text: 'Cover Up', consequences: { reputation: -50 } }
        ] }
      ],
      Finance: [
        { type: 'crisis' as const, title: '💳 Fraud Detection', description: 'Fraud in transactions.', impact: { finances: -250000000 }, choices: [
          { id: 'refund', text: 'Refund Customers', consequences: { finances: -100000000, reputation: 10 } },
          { id: 'deny', text: 'Deny Claims', consequences: { customerSatisfaction: -50 } }
        ] }
      ],
      Retail: [
        { type: 'crisis' as const, title: '🛒 Inventory Theft', description: 'Major theft in stores.', impact: { finances: -150000000 }, choices: [
          { id: 'security', text: 'Increase Security', consequences: { finances: -50000000 } },
          { id: 'ignore', text: 'Ignore', consequences: { finances: -100000000 } }
        ] }
      ],
      'Food & Beverage': [
        { type: 'crisis' as const, title: '🍲 Food Poisoning', description: 'Customers report poisoning.', impact: { reputation: -40 }, choices: [
          { id: 'recall', text: 'Recall', consequences: { finances: -200000000, reputation: 10 } },
          { id: 'deny', text: 'Deny', consequences: { reputation: -60 } }
        ] }
      ],
      Entertainment: [
        { type: 'crisis' as const, title: '🎬 Production Delay', description: 'Production delayed by strikes.', impact: { finances: -180000000 }, choices: [
          { id: 'negotiate', text: 'Negotiate', consequences: { finances: -80000000 } },
          { id: 'replace', text: 'Replace Staff', consequences: { employeeMorale: -30 } }
        ] }
      ],
      'Real Estate': [
        { type: 'crisis' as const, title: '🏗️ Construction Accident', description: 'Accident at site.', impact: { reputation: -25 }, choices: [
          { id: 'compensate', text: 'Compensate Victims', consequences: { finances: -150000000, reputation: 5 } },
          { id: 'legal', text: 'Fight in Court', consequences: { finances: -100000000 } }
        ] }
      ],
      Transportation: [
        { type: 'crisis' as const, title: '🚗 Vehicle Recall', description: 'Safety issue in vehicles.', impact: { customerSatisfaction: -35 }, choices: [
          { id: 'recall', text: 'Recall and Fix', consequences: { finances: -250000000, reputation: 10 } },
          { id: 'ignore', text: 'Ignore', consequences: { reputation: -50 } }
        ] }
      ],
      Energy: [
        { type: 'crisis' as const, title: '🔥 Oil Spill', description: 'Environmental disaster.', impact: { reputation: -45 }, choices: [
          { id: 'cleanup', text: 'Cleanup', consequences: { finances: -400000000, reputation: 15 } },
          { id: 'deny', text: 'Deny Responsibility', consequences: { reputation: -70 } }
        ] }
      ],
      Agriculture: [
        { type: 'crisis' as const, title: '🐛 Pest Infestation', description: 'Pests destroy crops.', impact: { finances: -200000000 }, choices: [
          { id: 'pesticide', text: 'Use Pesticide', consequences: { finances: -50000000, sustainability: -10 } },
          { id: 'organic', text: 'Use Organic Methods', consequences: { finances: -100000000, sustainability: 10 } }

        ] }
      ],
      Tourism: [
  { type: 'crisis' as const, title: '🌪️ Natural Disaster', description: 'Disaster hits tourist spot.', impact: { finances: -300000000 }, choices: [
    { id: 'rebuild', text: 'Rebuild', consequences: { finances: -200000000, reputation: 20 } },
    { id: 'relocate', text: 'Relocate', consequences: { marketShare: -10 } }
  ] }
]

    };

    const templates = [...generalCrisis, ...(industryCrisis[currentSimulation.industry] || [])];
    const event = { ...templates[Math.floor(Math.random() * templates.length)], id: Date.now().toString(), date: new Date(), resolved: false };
    setPendingEvents(prev => [...prev, event]);
    setCurrentEvent(event);
    setShowEventModal(true);
  };

  const applyEventImpact = (event: BusinessEvent) => {
    if (!currentSimulation || !event.impact) return;
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        finances: {
          ...prev.finances,
          cash: prev.finances.cash + (event.impact.finances || 0)
        },
        reputation: prev.reputation + (event.impact.reputation || 0),
        marketShare: prev.marketShare + (event.impact.marketShare || 0),
        employeeMorale: prev.employeeMorale + (event.impact.employeeMorale || 0),
        innovationScore: prev.innovationScore + (event.impact.innovationScore || 0),
        customerSatisfaction: prev.customerSatisfaction + (event.impact.customerSatisfaction || 0)
      };
    });
    setPendingEvents(prev => prev.filter(e => e.id !== event.id));
  };

  const handleEventChoice = (event: BusinessEvent, choiceId: string) => {
    const choice = event.choices?.find(c => c.id === choiceId);
    if (!choice || !currentSimulation) return;
    let additionalImpact = {};
    if (choice.id === 'respond' && event.title === '🛡️ PR Crisis') {
      const mitigation = currentSimulation.ceoSkills.crisisManagement / 2;
      additionalImpact = { reputation: mitigation, customerSatisfaction: mitigation / 2 };
    }
    setCurrentSimulation(prev => {
      if (!prev) return null;
      let newSkills = { ...prev.ceoSkills };
      if (choice.consequences.ceoSkill) {
        newSkills[choice.consequences.ceoSkill] += choice.consequences.skillBoost || 0;
      }
      return {
        ...prev,
        finances: {
          ...prev.finances,
          cash: prev.finances.cash + (choice.consequences.finances || 0)
        },
        reputation: prev.reputation + (choice.consequences.reputation || 0) + (additionalImpact.reputation || 0),
        marketShare: prev.marketShare + (choice.consequences.marketShare || 0),
        employeeMorale: prev.employeeMorale + (choice.consequences.employeeMorale || 0),
        customerSatisfaction: prev.customerSatisfaction + (additionalImpact.customerSatisfaction || 0),
        ceoSkills: newSkills
      };
    });
    setShowEventModal(false);
    setCurrentEvent(null);
    setPendingEvents(prev => prev.filter(e => e.id !== event.id));
  };

  const createNewSimulation = () => {
    const difficulty = difficulties.find(d => d.id === newGame.difficulty)!;
    const competitorCount = newGame.difficulty === 'legendary' ? 6 : newGame.difficulty === 'expert' ? 5 : newGame.difficulty === 'hard' ? 4 : newGame.difficulty === 'medium' ? 3 : 2;
    const competitors: Competitor[] = Array.from({ length: competitorCount }, (_, i) => ({
      id: `${i + 1}`,
      name: `Competitor ${i + 1}`,
      businessType: newGame.businessType,
      strategy: ['aggressive', 'defensive', 'innovative', 'cost-leader', 'niche', 'disruptive', 'sustainable'][Math.floor(Math.random() * 7)] as any,
      marketShare: 20 - (i * 2),
      strength: 50 + Math.random() * 30,
      products: [`Product A${i}`, `Product B${i}`],
      recentActions: [],
      aiIntelligence: 50 + (newGame.difficulty === 'legendary' ? 40 : newGame.difficulty === 'expert' ? 35 : newGame.difficulty === 'hard' ? 30 : newGame.difficulty === 'medium' ? 15 : 0),
      collaborations: [],
      industryFocus: newGame.industry
    }));
    const initialIndustryMetrics = getInitialIndustryMetrics(newGame.industry);
    const simulation: BusinessSimulation = {
      id: Date.now().toString(),
      userId: user.id,
      companyName: newGame.companyName,
      businessType: newGame.businessType,
      industry: newGame.industry,
      difficulty: newGame.difficulty,
      initialCapital: difficulty.capital,
      location: newGame.location,
      gameMode: newGame.gameMode,
      currentPhase: 'startup',
      daysPassed: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      finances: {
        cash: difficulty.capital,
        revenue: 0,
        expenses: 0,
        netProfit: 0,
        debt: 0,
        assets: difficulty.capital,
        marketValue: difficulty.capital,
        productSales: 0,
        stockInvestments: 0,
        franchising: 0,
        partnerships: 0,
        salaries: 0,
        rent: 0,
        marketing: 0,
        research: 0,
        maintenance: 0,
        taxes: 0,
        investments: 0,
        rAndD: 0,
        legalFees: 0,
        insurance: 0,
        utilities: 0,
        supplyChain: 0
      },
      employees: [
        { id: '1', name: 'You (CEO)', position: 'Chief Executive Officer', department: 'operations', skills: { technical: 70, creativity: 80, leadership: 90, communication: 85, industrySpecific: 60, problemSolving: 75, teamwork: 70, adaptability: 80 }, motivation: 100, loyalty: 100, salary: 0, experience: 50, cultureFit: 100, hiredDate: new Date(), performance: 85, currentTasks: [], roleplayHistory: [] }
      ],
      products: getInitialProducts(newGame.industry),
      marketingCampaigns: [],
      competitors,
      events: [],
      achievements: achievementsList,
      ceoLevel: 1,
      ceoSkills: getInitialCeoSkills(newGame.industry),
      marketShare: 10,
      reputation: 50,
      innovationScore: 0,
      employeeMorale: 70,
      customerSatisfaction: 50,
      tasks: [],
      roleplayMessages: [],
      industryMetrics: initialIndustryMetrics,
      collaborations: []
    };
    setCurrentSimulation(simulation);
    setShowCreateModal(false);
    setNewGame({ companyName: '', businessType: 'tech-startup', industry: '', difficulty: 'medium', location: 'big-city', gameMode: 'campaign' });
  };

  const getInitialIndustryMetrics = (industry: string) => {
    switch (industry) {
      case 'Technology':
        return { techAdoption: 50, aiIntegration: 30 };
      case 'Healthcare':
        return { healthEfficacy: 60, patientSatisfaction: 70 };
      case 'Education':
        return { learningImpact: 70, studentEnrollment: 1000 };
      case 'Finance':
        return { financialStability: 80, investmentReturn: 5 };
      case 'Retail':
        return { consumerSpending: 50, storeTraffic: 500 };
      case 'Food & Beverage':
        return { tasteScore: 60, healthRating: 70 };
      case 'Entertainment':
        return { audienceRating: 70, ticketSales: 10000 };
      case 'Real Estate':
        return { propertyValue: 80, occupancyRate: 90 };
      case 'Transportation':
        return { speedEfficiency: 50, safetyScore: 80 };
      case 'Energy':
        return { energyOutput: 60, sustainability: 50 };
      case 'Agriculture':
        return { cropYield: 70, organicCertification: 0 };
      case 'Tourism':
        return { touristAttraction: 80, bookingRate: 75 };
      default:
        return {};
    }
  };

  const getInitialProducts = (industry: string) => {
    switch (industry) {
      case 'Technology':
        return [{ id: 'initial', name: 'Basic App', category: 'Software', phase: 'idea', quality: 50, price: 100000, monthlyRevenue: 0, developmentCost: 10000000, innovationLevel: 30, components: [], designSpecs: {}, testResults: [] }];
      case 'Transportation':
        return [{ id: 'initial', name: 'Standard Vehicle', category: 'Car', phase: 'idea', quality: 50, price: 500000000, monthlyRevenue: 0, developmentCost: 500000000, innovationLevel: 30, components: [], designSpecs: {}, testResults: [] }];
      // Add for other industries
      default:
        return [];
    }
  };

  const getInitialCeoSkills = (industry: string) => {
    const baseSkills = { negotiation: 50, crisisManagement: 40, innovation: 60, leadership: 70, finance: 55, marketing: 45, operations: 50, strategy: 65, design: 50, engineering: 50, sales: 50, legal: 40, sustainability: 50, technology: 60, healthcare: 50, education: 50, retail: 50, food: 50, entertainment: 50, realEstate: 50, transportation: 50, energy: 50, agriculture: 50, tourism: 50 };
    switch (industry) {
      case 'Technology':
        baseSkills.technology += 20;
        baseSkills.innovation += 10;
        break;
      case 'Healthcare':
        baseSkills.healthcare += 20;
        baseSkills.legal += 10;
        break;
      case 'Education':
        baseSkills.education += 20;
        baseSkills.communication += 10;
        break;
      case 'Finance':
        baseSkills.finance += 20;
        baseSkills.strategy += 10;
        break;
      case 'Retail':
        baseSkills.retail += 20;
        baseSkills.marketing += 10;
        break;
      case 'Food & Beverage':
        baseSkills.food += 20;
        baseSkills.creativity += 10;
        break;
      case 'Entertainment':
        baseSkills.entertainment += 20;
        baseSkills.creativity += 10;
        break;
      case 'Real Estate':
        baseSkills.realEstate += 20;
        baseSkills.negotiation += 10;
        break;
      case 'Transportation':
        baseSkills.transportation += 20;
        baseSkills.engineering += 10;
        break;
      case 'Energy':
        baseSkills.energy += 20;
        baseSkills.sustainability += 10;
        break;
      case 'Agriculture':
        baseSkills.agriculture += 20;
        baseSkills.sustainability += 10;
        break;
      case 'Tourism':
        baseSkills.tourism += 20;
        baseSkills.marketing += 10;
        break;
    }
    return baseSkills;
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000000000) return `${(amount / 1000000000000).toFixed(1)}T VND`;
    if (amount >= 1000000000) return `${(amount / 1000000000).toFixed(1)}B VND`;
    if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M VND`;
    if (amount >= 1000) return `${(amount / 1000).toFixed(1)}K VND`;
    return `${amount.toLocaleString()} VND`;
  };

  const checkAchievement = (id: string) => {
    setCurrentSimulation(prev => {
      if (!prev) return null;
      const updatedAchievements = prev.achievements.map(a => 
        a.id === id && !a.unlocked ? { ...a, unlocked: true, unlockDate: new Date() } : a
      );
      return { ...prev, achievements: updatedAchievements };
    });
  };

  const generateCandidates = () => {
    if (!currentSimulation) return;
    const talentMultiplier = currentSimulation.location === 'big-city' ? 1.2 : currentSimulation.location === 'small-city' ? 0.8 : currentSimulation.location === 'international' ? 1.0 : currentSimulation.location === 'rural' ? 0.7 : 0.9;
    const names = ['Alice Nguyen', 'Bob Tran', 'Charlie Le', 'Dana Pham', 'Evan Ho', 'Fiona Kim', 'George Vo', 'Hannah Nguyen', 'Ian Tran', 'Julia Le'];
    const positions = ['Software Engineer', 'Marketing Specialist', 'Financial Analyst', 'HR Manager', 'R&D Scientist', 'Design Lead', 'Production Manager', 'Sales Executive', 'Legal Advisor', 'IT Specialist'];
    const departments = ['operations', 'marketing', 'finance', 'hr', 'r&d', 'design', 'production', 'sales', 'legal', 'it'] as const;
    const candidates: Employee[] = Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i + '',
      name: names[i % names.length],
      position: positions[i % positions.length],
      department: departments[i % departments.length],
      skills: {
        technical: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        creativity: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        leadership: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        communication: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        industrySpecific: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        problemSolving: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        teamwork: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        adaptability: Math.floor((Math.random() * 50 + 50) * talentMultiplier)
      },
      motivation: 80,
      loyalty: 70,
      salary: Math.floor((Math.random() * 50000000 + 20000000) / talentMultiplier),
      experience: Math.floor(Math.random() * 10) + 1,
      cultureFit: Math.floor(Math.random() * 50) + 50,
      hiredDate: new Date(),
      performance: 70,
      currentTasks: [],
      roleplayHistory: []
    }));
    setCandidatePool(candidates);
    setShowHireModal(true);
  };

  const hireEmployee = (candidate: Employee) => {
    if (!currentSimulation || currentSimulation.finances.cash < candidate.salary) return;
    setCurrentSimulation(prev => {
      if (!prev) return null;
      const newEmployees = [...prev.employees, candidate];
      if (newEmployees.length === 2) checkAchievement('1');
      return {
        ...prev,
        employees: newEmployees,
        finances: { ...prev.finances, cash: prev.finances.cash - (candidate.salary / 12) }
      };
    });
    setShowHireModal(false);
  };

  const createProduct = () => {
    if (!currentSimulation || currentSimulation.finances.cash < newProduct.developmentCost / 10) return;
    const product: Product = {
      id: Date.now().toString(),
      ...newProduct,
      phase: 'idea',
      monthlyRevenue: newProduct.price * (newProduct.quality / 10) * (newProduct.innovationLevel / 50),
      testResults: []
    };
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        products: [...prev.products, product],
        finances: { ...prev.finances, cash: prev.finances.cash - (newProduct.developmentCost / 10) },
        innovationScore: prev.innovationScore + (newProduct.innovationLevel / 10)
      };
    });
    if (newProduct.innovationLevel === 100) checkAchievement('5');
    setShowProductModal(false);
    setNewProduct({ name: '', category: '', quality: 50, price: 1000000, developmentCost: 50000000, innovationLevel: 50, components: [], designSpecs: {} });
    setProductDesignStep(0);
  };

  const createCampaign = () => {
    if (!currentSimulation || currentSimulation.finances.cash < newCampaign.budget) return;
    const campaign: MarketingCampaign = {
      id: Date.now().toString(),
      ...newCampaign,
      isActive: true,
      startDate: new Date(),
      analytics: { impressions: 0, conversions: 0, roi: 0 }
    };
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        marketingCampaigns: [...prev.marketingCampaigns, campaign],
        finances: { ...prev.finances, cash: prev.finances.cash - newCampaign.budget / 2 }
      };
    });
    setShowCampaignModal(false);
    setNewCampaign({ name: '', type: 'social', budget: 100000000, duration: 30, effectiveness: 50, targetAudience: 'local' });
  };

  const makeInvestment = () => {
    if (!currentSimulation || currentSimulation.finances.cash < investmentAmount) return;
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        finances: {
          ...prev.finances,
          cash: prev.finances.cash - investmentAmount,
          investments: prev.finances.investments + investmentAmount
        }
      };
    });
    setShowInvestmentModal(false);
    setInvestmentAmount(0);
  };

  const trainEmployee = (employee: Employee, skill: keyof Employee['skills']) => {
    if (!currentSimulation || currentSimulation.finances.cash < 10000000) return;
    setCurrentSimulation(prev => {
      if (!prev) return null;
      const updatedEmployees = prev.employees.map(e => {
        if (e.id === employee.id) {
          return { ...e, skills: { ...e.skills, [skill]: Math.min(100, e.skills[skill] + 10) } };
        }
        return e;
      });
      return {
        ...prev,
        employees: updatedEmployees,
        finances: { ...prev.finances, cash: prev.finances.cash - 10000000 }
      };
    });
    setShowTrainEmployeeModal(false);
    setSelectedEmployee(null);
  };

  const createTask = () => {
    if (!currentSimulation) return;
    const task: Task = {
      id: Date.now().toString(),
      ...newTask,
      assignedEmployees: [],
      progress: 0,
      status: 'pending',
      industrySpecific: true,
      roleplayRequired: Math.random() < 0.3
    };
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        tasks: [...prev.tasks, task]
      };
    });
    setShowTaskModal(false);
    setNewTask({ title: '', description: '', deadline: new Date(), impact: {} });
  };

  const assignTask = (taskId: string, employeeId: string) => {
    setCurrentSimulation(prev => {
      if (!prev) return null;
      const updatedTasks = prev.tasks.map(t => {
        if (t.id === taskId) {
          return { ...t, assignedEmployees: [...t.assignedEmployees, employeeId], status: 'in-progress' };
        }
        return t;
      });
      const updatedEmployees = prev.employees.map(e => {
        if (e.id === employeeId) {
          return { ...e, currentTasks: [...e.currentTasks, taskId] };
        }
        return e;
      });
      return { ...prev, tasks: updatedTasks, employees: updatedEmployees };
    });
  };

  const applyTaskImpact = (task: Task) => {
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        finances: {
          ...prev.finances,
          cash: prev.finances.cash + (task.impact.finances || 0)
        },
        reputation: prev.reputation + (task.impact.reputation || 0),
        marketShare: prev.marketShare + (task.impact.marketShare || 0),
        employeeMorale: prev.employeeMorale + (task.impact.employeeMorale || 0),
        innovationScore: prev.innovationScore + (task.impact.innovation || 0)
      };
    });
  };

  const startRoleplay = (employee: Employee) => {
    setRoleplayEmployee(employee);
    setShowRoleplayModal(true);
  };

  const sendRoleplayMessage = () => {
    if (!currentSimulation || !roleplayEmployee || !roleplayInput) return;
    const message: RoleplayMessage = {
      id: Date.now().toString(),
      from: 'player',
      text: roleplayInput,
      date: new Date(),
      effects: {}
    };
    const responseText = generateRoleplayResponse(roleplayInput, roleplayEmployee);
    const response: RoleplayMessage = {
      id: (Date.now() + 1).toString(),
      from: roleplayEmployee.id,
      text: responseText,
      date: new Date(),
      effects: calculateRoleplayEffects(roleplayInput, roleplayEmployee)
    };
    setCurrentSimulation(prev => {
      if (!prev) return null;
      const updatedMessages = [...prev.roleplayMessages, message, response];
      const updatedEmployees = prev.employees.map(e => {
        if (e.id === roleplayEmployee.id) {
          const newMotivation = e.motivation + (response.effects.motivationChange || 0);
          const newLoyalty = e.loyalty + (response.effects.loyaltyChange || 0);
          const newPerformance = e.performance + (response.effects.performanceChange || 0);
          const newHistory = [...e.roleplayHistory, { message: roleplayInput, response: responseText, date: new Date() }];
          return { ...e, motivation: Math.max(0, Math.min(100, newMotivation)), loyalty: Math.max(0, Math.min(100, newLoyalty)), performance: Math.max(0, Math.min(100, newPerformance)), roleplayHistory: newHistory };
        }
        return e;
      });
      return { ...prev, roleplayMessages: updatedMessages, employees: updatedEmployees };
    });
    setRoleplayInput('');
  };

  const generateRoleplayResponse = (input: string, employee: Employee) => {
    if (input.toLowerCase().includes('raise') || input.toLowerCase().includes('salary')) {
      return employee.motivation < 50 ? 'I appreciate the raise, boss. It means a lot.' : 'Thanks, but I\'m already happy.';
    } else if (input.toLowerCase().includes('task') || input.toLowerCase().includes('assign')) {
      return 'Sure, what task do you have in mind?';
    } else if (input.toLowerCase().includes('feedback') || input.toLowerCase().includes('performance')) {
      return 'My performance is ' + employee.performance + '. How can I improve?';
    } else {
      return 'Interesting point, boss. Let me think about that.';
    }
  };

  const calculateRoleplayEffects = (input: string, employee: Employee) => {
    let effects = {};
    if (input.toLowerCase().includes('raise') || input.toLowerCase().includes('salary')) {
      effects = { motivationChange: 10, loyaltyChange: 5 };
    } else if (input.toLowerCase().includes('praise') || input.toLowerCase().includes('good job')) {
      effects = { motivationChange: 5, performanceChange: 3 };
    } else if (input.toLowerCase().includes('criticize') || input.toLowerCase().includes('bad')) {
      effects = { motivationChange: -5, loyaltyChange: -3 };
    }
    return effects;
  };

  const createCollaboration = () => {
    if (!currentSimulation) return;
    const collaboration = {
      partner: newCollaboration.partner,
      type: newCollaboration.type,
      benefits: newCollaboration.benefits
    };
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        collaborations: [...prev.collaborations, collaboration]
      };
    });
    setShowCollaborationModal(false);
    setNewCollaboration({ partner: '', type: '', benefits: {} });
  };

  if (!currentSimulation) {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="text-6xl mb-4">🏢</div>
          <h1 className="text-4xl font-bold text-duolingo-gray-800 font-display">Business Simulation Pro</h1>
          <p className="text-duolingo-gray-600 text-lg">Forge your path from startup to global tycoon with advanced AI dynamics</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Rocket, title: 'Dynamic Empire Building', desc: 'Evolve with emergent markets and AI rivals', color: 'duolingo-blue' },
            { icon: Users, title: 'Advanced Team Management', desc: 'Train, motivate, and retain top talent', color: 'duolingo-green' },
            { icon: Zap, title: 'Strategic Finance & Innovation', desc: 'Invest, innovate, and conquer crises', color: 'duolingo-orange' },
            { icon: Shield, title: 'Breakthrough Competition', desc: 'Outsmart evolving AI competitors', color: 'duolingo-purple' },
           { icon: Wrench, title: 'Deep Product Creation', desc: 'Design and create products in depth', color: 'duolingo-red' },
            { icon: MessageSquare, title: 'Roleplay Interactions', desc: 'Interact with employees via text roleplay', color: 'duolingo-yellow' },
            { icon: ClipboardCheck, title: 'Task Management', desc: 'Assign and manage detailed tasks', color: 'duolingo-blue' },
          ].map((feature, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }} className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all">
              <div className={`bg-${feature.color}/10 p-3 rounded-xl mb-4 inline-block`}>
                <feature.icon className={`h-6 w-6 text-${feature.color}`} />
              </div>
              <h3 className="font-bold text-duolingo-gray-800 mb-2">{feature.title}</h3>
              <p className="text-duolingo-gray-600 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-center">
          <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} onClick={() => setShowCreateModal(true)} className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-8 py-4 rounded-2xl text-xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all">
            <div className="flex items-center space-x-3">
              <Crown className="h-6 w-6" />
              <span>Embark on Your Tycoon Odyssey</span>
            </div>
          </motion.button>
        </motion.div>
        <AnimatePresence>
          {showCreateModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setShowCreateModal(false)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <h2 className="text-3xl font-bold text-duolingo-gray-800 mb-6 text-center">Forge Your Empire</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">Company Name *</label>
                    <input type="text" value={newGame.companyName} onChange={e => setNewGame({...newGame, companyName: e.target.value})} placeholder="Enter your company name" className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-3">Business Type *</label>
                    <div className="grid grid-cols-2 gap-3">
                      {businessTypes.map(type => (
                        <motion.button key={type.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setNewGame({...newGame, businessType: type.id as any})} className={`p-4 rounded-xl border-2 text-left transition-all ${newGame.businessType === type.id ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'}`}>
                          <div className="text-2xl mb-2">{type.icon}</div>
                          <h3 className="font-bold text-duolingo-gray-800 text-sm">{type.name}</h3>
                          <p className="text-xs text-duolingo-gray-600">{type.description}</p>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">Industry *</label>
                    <select value={newGame.industry} onChange={e => setNewGame({...newGame, industry: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all">
                      <option value="">Select an industry</option>
                      {industries.map(industry => <option key={industry} value={industry}>{industry}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-3">Difficulty Level *</label>
                    <div className="space-y-3">
                      {difficulties.map(diff => (
                        <motion.button key={diff.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => setNewGame({...newGame, difficulty: diff.id as any})} className={`w-full p-4 rounded-xl border-2 text-left transition-all ${newGame.difficulty === diff.id ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'}`}>
                          <div className="flex justify-between items-center">
                            <div>
                              <h3 className={`font-bold ${diff.color} text-lg`}>{diff.name}</h3>
                              <p className="text-duolingo-gray-600 text-sm">{diff.description}</p>
                            </div>
                            <div className="text-2xl">{diff.id === 'easy' ? '😊' : diff.id === 'medium' ? '😐' : diff.id === 'hard' ? '😰' : diff.id === 'expert' ? '🤯' : '🔥'}</div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-3">Headquarters Location *</label>
                    <div className="space-y-3">
                      {locations.map(location => (
                        <motion.button key={location.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => setNewGame({...newGame, location: location.id as any})} className={`w-full p-4 rounded-xl border-2 text-left transition-all ${newGame.location === location.id ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'}`}>
                          <div className="flex items-start space-x-3">
                            <div className="text-2xl">{location.icon}</div>
                            <div className="flex-1">
                              <h3 className="font-bold text-duolingo-gray-800">{location.name}</h3>
                              <div className="flex space-x-4 mt-2 text-xs">
                                <div><span className="text-success-600 font-medium">Pros: </span><span className="text-duolingo-gray-600">{location.pros.join(', ')}</span></div>
                                <div><span className="text-error-600 font-medium">Cons: </span><span className="text-duolingo-gray-600">{location.cons.join(', ')}</span></div>
                              </div>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">Game Mode *</label>
                    <div className="grid grid-cols-2 gap-3">
                      <motion.button onClick={() => setNewGame({...newGame, gameMode: 'campaign'})} className={`p-4 rounded-xl border-2 ${newGame.gameMode === 'campaign' ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200'}`}>
                        <h3 className="font-bold">Campaign</h3>
                        <p className="text-xs">Achieve victory goals</p>
                      </motion.button>
                      <motion.button onClick={() => setNewGame({...newGame, gameMode: 'endless'})} className={`p-4 rounded-xl border-2 ${newGame.gameMode === 'endless' ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200'}`}>
                        <h3 className="font-bold">Endless</h3>
                        <p className="text-xs">Build forever</p>
                      </motion.button>
                      <motion.button onClick={() => setNewGame({...newGame, gameMode: 'roleplay'})} className={`p-4 rounded-xl border-2 ${newGame.gameMode === 'roleplay' ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200'}`}>
                        <h3 className="font-bold">Roleplay</h3>
                        <p className="text-xs">Immersive interactions</p>
                      </motion.button>
                      <motion.button onClick={() => setNewGame({...newGame, gameMode: 'competitive'})} className={`p-4 rounded-xl border-2 ${newGame.gameMode === 'competitive' ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200'}`}>
                        <h3 className="font-bold">Competitive</h3>
                        <p className="text-xs">Vs AI rivals</p>
                      </motion.button>
                    </div>
                  </div>
                  <div className="flex space-x-4 pt-6">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowCreateModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold hover:bg-duolingo-gray-300 transition-colors">Cancel</motion.button>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={createNewSimulation} disabled={!newGame.companyName || !newGame.industry} className={`flex-1 py-3 rounded-xl font-bold transition-all ${newGame.companyName && newGame.industry ? 'bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white shadow-duolingo hover:shadow-duolingo-hover' : 'bg-duolingo-gray-200 text-duolingo-gray-400 cursor-not-allowed'}`}>Launch Empire</motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-duolingo-gray-800 font-display">{currentSimulation.companyName}</h1>
            <div className="flex items-center space-x-4 text-sm text-duolingo-gray-600 mt-2">
              <span className="bg-duolingo-blue/10 text-duolingo-blue px-2 py-1 rounded-full">{currentSimulation.industry}</span>
              <span>Day {currentSimulation.daysPassed}</span>
              <span className="capitalize">{currentSimulation.currentPhase}</span>
              <span>Mode: {currentSimulation.gameMode}</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setIsPlaying(!isPlaying)} className={`p-3 rounded-xl font-bold transition-all ${isPlaying ? 'bg-duolingo-red text-white' : 'bg-duolingo-green text-white'}`}>
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </motion.button>
            <select value={gameSpeed} onChange={e => setGameSpeed(Number(e.target.value))} className="px-3 py-2 rounded-xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green">
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={2}>2x</option>
              <option value={5}>5x</option>
              <option value={10}>10x</option>
              <option value={20}>20x</option>
            </select>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Cash', value: formatCurrency(currentSimulation.finances.cash), icon: DollarSign, color: 'duolingo-green' },
          { label: 'Revenue', value: formatCurrency(currentSimulation.finances.revenue), icon: TrendingUp, color: 'duolingo-blue' },
          { label: 'Market Share', value: `${currentSimulation.marketShare.toFixed(1)}%`, icon: Target, color: 'duolingo-purple' },
          { label: 'Reputation', value: `${currentSimulation.reputation}/100`, icon: Star, color: 'duolingo-yellow' },
          { label: 'Innovation', value: currentSimulation.innovationScore.toFixed(1), icon: Lightbulb, color: 'duolingo-orange' },
          { label: 'Morale', value: `${currentSimulation.employeeMorale.toFixed(1)}%`, icon: Users, color: 'duolingo-green' },
          { label: 'Satisfaction', value: `${currentSimulation.customerSatisfaction.toFixed(1)}%`, icon: CheckCircle, color: 'duolingo-blue' }
        ].map((metric, index) => (
          <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }} className="bg-white rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-duolingo-gray-600 text-sm">{metric.label}</p>
                <p className="text-xl font-bold text-duolingo-gray-800">{metric.value}</p>
              </div>
              <div className={`bg-${metric.color}/10 p-2 rounded-lg`}>
                <metric.icon className={`h-5 w-5 text-${metric.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-2 shadow-card">
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'finances', label: 'Finances', icon: DollarSign },
            { id: 'employees', label: 'Employees', icon: Users },
            { id: 'products', label: 'Products', icon: Package },
            { id: 'marketing', label: 'Marketing', icon: Megaphone },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'competitors', label: 'Competitors', icon: Briefcase },
            { id: 'achievements', label: 'Achievements', icon: Award },
            { id: 'tasks', label: 'Tasks', icon: ClipboardList },
            { id: 'roleplay', label: 'Roleplay', icon: MessageSquare },
            { id: 'designlab', label: 'Design Lab', icon: Palette },
            { id: 'collaborations', label: 'Collaborations', icon: Handshake }
          ].map(tab => (
            <motion.button key={tab.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setActiveTab(tab.id as any)} className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-duolingo-green text-white shadow-duolingo' : 'text-duolingo-gray-600 hover:bg-duolingo-gray-100'}`}>
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
      <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-card min-h-[400px]">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Strategic Overview</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-duolingo-green/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-green mb-2">Revenue Stream</h3>
                <p className="text-2xl font-bold text-duolingo-gray-800">{formatCurrency(currentSimulation.finances.revenue)}</p>
              </div>
              <div className="bg-duolingo-red/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-red mb-2">Operational Expenses</h3>
                <p className="text-2xl font-bold text-duolingo-gray-800">{formatCurrency(currentSimulation.finances.expenses)}</p>
              </div>
              <div className="bg-duolingo-blue/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-blue mb-2">Net Profit Margin</h3>
                <p className="text-2xl font-bold text-duolingo-gray-800">{formatCurrency(currentSimulation.finances.netProfit)}</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-duolingo-gray-800 mb-4">Core Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Business Model:</span><span className="font-medium capitalize">{currentSimulation.businessType.replace('-', ' ')}</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">HQ Location:</span><span className="font-medium capitalize">{currentSimulation.location.replace('-', ' ')}</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Enterprise Value:</span><span className="font-medium">{formatCurrency(currentSimulation.finances.marketValue)}</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Employee Morale:</span><span className="font-medium">{currentSimulation.employeeMorale.toFixed(1)}%</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Customer Satisfaction:</span><span className="font-medium">{currentSimulation.customerSatisfaction.toFixed(1)}%</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Active Tasks:</span><span className="font-medium">{currentSimulation.tasks.filter(t => t.status === 'in-progress').length}</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Collaborations:</span><span className="font-medium">{currentSimulation.collaborations.length}</span></div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-duolingo-gray-800 mb-4">CEO Mastery</h3>
                <div className="space-y-2">
                  {Object.entries(currentSimulation.ceoSkills).map(([skill, level]) => (
                    <div key={skill} className="flex items-center justify-between">
                      <span className="text-duolingo-gray-600 capitalize text-sm">{skill}:</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-duolingo-gray-200 rounded-full h-2">
                          <div className="bg-duolingo-green h-2 rounded-full transition-all" style={{ width: `${level}%` }} />
                        </div>
                        <span className="text-sm font-medium w-8">{level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-duolingo-gray-800 mb-4">Industry Metrics</h3>
              <div className="space-y-2">
                {Object.entries(currentSimulation.industryMetrics).map(([metric, value]) => (
                  <div key={metric} className="flex items-center justify-between">
                    <span className="text-duolingo-gray-600 capitalize text-sm">{metric.replace(/([A-Z])/g, ' $1')}:</span>
                    <span className="text-sm font-medium">{value.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeTab === 'finances' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Financial Command Center</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowInvestmentModal(true)} className="bg-duolingo-orange text-white px-4 py-2 rounded-xl font-medium">Make Investment</motion.button>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-duolingo-blue/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-blue mb-2">Liquid Assets</h3>
                <p className="text-2xl font-bold">{formatCurrency(currentSimulation.finances.cash)}</p>
              </div>
              <div className="bg-duolingo-green/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-green mb-2">Investment Portfolio</h3>
                <p className="text-2xl font-bold">{formatCurrency(currentSimulation.finances.investments)}</p>
              </div>
              <div className="bg-duolingo-red/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-red mb-2">Outstanding Debt</h3>
                <p className="text-2xl font-bold">{formatCurrency(currentSimulation.finances.debt)}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between"><span>Product Sales:</span><span>{formatCurrency(currentSimulation.finances.productSales)}</span></div>
              <div className="flex justify-between"><span>Tax Liabilities:</span><span>{formatCurrency(currentSimulation.finances.taxes)}</span></div>
              <div className="flex justify-between"><span>Asset Base:</span><span>{formatCurrency(currentSimulation.finances.assets)}</span></div>
              <div className="flex justify-between"><span>Market Capitalization:</span><span>{formatCurrency(currentSimulation.finances.marketValue)}</span></div>
              <div className="flex justify-between"><span>R&D Expenditure:</span><span>{formatCurrency(currentSimulation.finances.rAndD)}</span></div>
              <div className="flex justify-between"><span>Legal Fees:</span><span>{formatCurrency(currentSimulation.finances.legalFees)}</span></div>
              <div className="flex justify-between"><span>Insurance:</span><span>{formatCurrency(currentSimulation.finances.insurance)}</span></div>
              <div className="flex justify-between"><span>Utilities:</span><span>{formatCurrency(currentSimulation.finances.utilities)}</span></div>
              <div className="flex justify-between"><span>Supply Chain Costs:</span><span>{formatCurrency(currentSimulation.finances.supplyChain)}</span></div>
            </div>
          </div>
        )}
        {activeTab === 'employees' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Talent Forge</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={generateCandidates} className="bg-duolingo-green text-white px-4 py-2 rounded-xl font-medium">Recruit Talent</motion.button>
            </div>
            <div className="grid gap-4">
              {currentSimulation.employees.map(employee => (
                <div key={employee.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-duolingo-gray-800">{employee.name}</h3>
                      <p className="text-duolingo-gray-600 text-sm">{employee.position}</p>
                      <p className="text-duolingo-gray-500 text-xs capitalize">{employee.department}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-duolingo-green">{formatCurrency(employee.salary)}/mo</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <Star className="h-3 w-3 text-duolingo-yellow fill-current" />
                        <span className="text-xs">{employee.performance}/100</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mt-4">
                    {Object.entries(employee.skills).map(([skill, level]) => (
                      <div key={skill} className="text-center">
                        <p className="text-xs text-duolingo-gray-600 capitalize">{skill}</p>
                        <div className="w-full bg-duolingo-gray-200 rounded-full h-1 mt-1">
                          <div className="bg-duolingo-blue h-1 rounded-full" style={{ width: `${level}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex space-x-4 text-sm">
                    <span>Motivation: {employee.motivation}%</span>
                    <span>Loyalty: {employee.loyalty}%</span>
                    <span>Exp: {employee.experience.toFixed(1)}</span>
                    <span>Tasks: {employee.currentTasks.length}</span>
                  </div>
                  <div className="mt-2 flex space-x-2">
                    <motion.button whileHover={{ scale: 1.05 }} onClick={() => {setSelectedEmployee(employee); setShowTrainEmployeeModal(true);}} className="bg-duolingo-purple text-white px-3 py-1 rounded-lg text-sm">Train</motion.button>
                    <motion.button whileHover={{ scale: 1.05 }} onClick={() => startRoleplay(employee)} className="bg-duolingo-blue text-white px-3 py-1 rounded-lg text-sm">Roleplay</motion.button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Innovation Lab</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowProductModal(true)} className="bg-duolingo-blue text-white px-4 py-2 rounded-xl font-medium">Ideate Product</motion.button>
            </div>
            {currentSimulation.products.length === 0 ? (
              <div className="text-center py-12">
                <Lightbulb className="h-16 w-16 text-duolingo-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-duolingo-gray-600 mb-2">No Innovations Yet</h3>
                <p className="text-duolingo-gray-500">Spark your first idea to revolutionize the market!</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {currentSimulation.products.map(product => (
                  <div key={product.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-duolingo-gray-800">{product.name}</h3>
                        <p className="text-duolingo-gray-600 text-sm">{product.category}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${product.phase === 'peak' ? 'bg-success-100 text-success-700' : product.phase === 'launch' ? 'bg-primary-100 text-primary-700' : product.phase === 'development' ? 'bg-warning-100 text-warning-700' : 'bg-gray-100 text-gray-700'}`}>{product.phase}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-duolingo-green">{formatCurrency(product.price)}</p>
                        <p className="text-duolingo-gray-600 text-sm">Quality: {product.quality}/100</p>
                        <p className="text-duolingo-gray-600 text-sm">Innovation: {product.innovationLevel.toFixed(1)}</p>
                        <p className="text-duolingo-gray-600 text-sm">Rev/mo: {formatCurrency(product.monthlyRevenue)}</p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm font-medium">Components: {product.components.length}</p>
                      <p className="text-sm font-medium">Test Results: {product.testResults.length} tests</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'marketing' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Marketing Arsenal</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowCampaignModal(true)} className="bg-duolingo-purple text-white px-4 py-2 rounded-xl font-medium">Deploy Campaign</motion.button>
            </div>
            {currentSimulation.marketingCampaigns.length === 0 ? (
              <div className="text-center py-12">
                <Megaphone className="h-16 w-16 text-duolingo-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-duolingo-gray-600 mb-2">No Campaigns Active</h3>
                <p className="text-duolingo-gray-500">Launch a targeted assault on the market!</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {currentSimulation.marketingCampaigns.map(campaign => (
                  <div key={campaign.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-duolingo-gray-800">{campaign.name}</h3>
                        <p className="text-duolingo-gray-600 text-sm capitalize">{campaign.type} - {campaign.targetAudience}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${campaign.isActive ? 'bg-success-100 text-success-700' : 'bg-gray-100 text-gray-700'}`}>{campaign.isActive ? 'Deployed' : 'Concluded'}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-duolingo-green">{formatCurrency(campaign.budget)}</p>
                        <p className="text-duolingo-gray-600 text-sm">Duration: {campaign.duration} days</p>
                        <p className="text-duolingo-gray-600 text-sm">Impact: {campaign.effectiveness.toFixed(1)}%</p>
                        <p className="text-duolingo-gray-600 text-sm">ROI: {campaign.analytics.roi.toFixed(2)}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Event Horizon</h2>
            {pendingEvents.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-16 w-16 text-duolingo-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-duolingo-gray-600 mb-2">Calm Waters</h3>
                <p className="text-duolingo-gray-500">No immediate disruptions - but stay vigilant</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingEvents.map(event => (
                  <div key={event.id} className={`border-2 rounded-xl p-4 ${event.type === 'positive' ? 'border-success-200 bg-success-50' : event.type === 'negative' ? 'border-error-200 bg-error-50' : event.type === 'opportunity' ? 'border-warning-200 bg-warning-50' : 'border-primary-200 bg-primary-50'}`}>
                    <h3 className="font-bold text-duolingo-gray-800 mb-2">{event.title}</h3>
                    <p className="text-duolingo-gray-600 mb-3">{event.description}</p>
                    <p className="text-xs text-duolingo-gray-500">{event.date.toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'competitors' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Rival Analysis</h2>
            <div className="grid gap-4">
              {currentSimulation.competitors.map(comp => (
                <div key={comp.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                  <h3 className="font-bold text-duolingo-gray-800">{comp.name}</h3>
                  <p className="text-duolingo-gray-600 text-sm">Strategy: {comp.strategy}</p>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between"><span>Market Share:</span><span>{comp.marketShare.toFixed(1)}%</span></div>
                    <div className="flex justify-between"><span>Strength:</span><span>{comp.strength.toFixed(0)}</span></div>
                    <div className="flex justify-between"><span>AI IQ:</span><span>{comp.aiIntelligence}</span></div>
                    <div><span>Products:</span> {comp.products.join(', ')}</div>
                    <div><span>Recent Moves:</span> {comp.recentActions.join(', ')}</div>
                    <div><span>Collaborations:</span> {comp.collaborations.join(', ')}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Hall of Triumphs</h2>
            <div className="grid gap-4">
              {currentSimulation.achievements.map(ach => (
                <div key={ach.id} className={`border-2 rounded-xl p-4 ${ach.unlocked ? 'border-success-200 bg-success-50' : 'border-gray-200 bg-gray-50'}`}>
                  <div className="flex items-center space-x-3">
                    <Award className={`h-6 w-6 ${ach.unlocked ? 'text-success-600' : 'text-gray-400'}`} />
                    <div>
                      <h3 className="font-bold text-duolingo-gray-800">{ach.name}</h3>
                      <p className="text-duolingo-gray-600 text-sm">{ach.description}</p>
                      {ach.unlocked && <p className="text-xs text-success-600">Unlocked: {ach.unlockDate?.toLocaleDateString()}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Task Management</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowTaskModal(true)} className="bg-duolingo-orange text-white px-4 py-2 rounded-xl font-medium">Create Task</motion.button>
            </div>
            <div className="grid gap-4">
              {currentSimulation.tasks.map(task => (
                <div key={task.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                  <h3 className="font-bold text-duolingo-gray-800">{task.title}</h3>
                  <p className="text-duolingo-gray-600 text-sm">{task.description}</p>
                  <p className="text-duolingo-gray-600 text-sm">Status: {task.status}</p>
                  <p className="text-duolingo-gray-600 text-sm">Progress: {task.progress.toFixed(1)}%</p>
                  <p className="text-duolingo-gray-600 text-sm">Deadline: {task.deadline.toLocaleDateString()}</p>
                  <div className="mt-2">
                    <p className="text-sm font-medium">Assigned: {task.assignedEmployees.length}</p>
                    {task.status === 'pending' && (
                      <select onChange={e => assignTask(task.id, e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-duolingo-gray-200">
                        <option value="">Assign Employee</option>
                        {currentSimulation.employees.filter(e => !task.assignedEmployees.includes(e.id)).map(e => (
                          <option key={e.id} value={e.id}>{e.name}</option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'roleplay' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Roleplay Interactions</h2>
            <div className="space-y-4">
              {currentSimulation.roleplayMessages.map(msg => (
                <div key={msg.id} className="p-4 rounded-xl bg-duolingo-gray-100">
                  <p className="font-medium">{msg.from === 'player' ? 'You' : currentSimulation.employees.find(e => e.id === msg.from)?.name || msg.from}: {msg.text}</p>
                  <p className="text-xs text-duolingo-gray-500">{msg.date.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'designlab' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Design Lab</h2>
            <p className="text-duolingo-gray-600">Design and prototype your products here with deep customization.</p>
            <div className="grid gap-4">
              {currentSimulation.products.filter(p => p.phase === 'design' || p.phase === 'prototype' || p.phase === 'testing').map(product => (
                <div key={product.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                  <h3 className="font-bold">{product.name} - {product.phase}</h3>
                  <p>Specs: {Object.keys(product.designSpecs).length}</p>
                  <p>Components: {product.components.length}</p>
                  <p>Tests: {product.testResults.length}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'collaborations' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Collaborations Hub</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowCollaborationModal(true)} className="bg-duolingo-purple text-white px-4 py-2 rounded-xl font-medium">Form Collaboration</motion.button>
            </div>
            <div className="grid gap-4">
              {currentSimulation.collaborations.map((col, index) => (
                <div key={index} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                  <h3 className="font-bold">Partner: {col.partner}</h3>
                  <p>Type: {col.type}</p>
                  <p>Benefits: {JSON.stringify(col.benefits)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
      <AnimatePresence>
        {showEventModal && currentEvent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">{currentEvent.title}</h3>
              <p className="text-duolingo-gray-600 mb-6">{currentEvent.description}</p>
              {currentEvent.choices && (
                <div className="space-y-3">
                  {currentEvent.choices.map(choice => (
                    <motion.button key={choice.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleEventChoice(currentEvent, choice.id)} className="w-full p-4 text-left rounded-xl border-2 border-duolingo-gray-200 hover:border-duolingo-green hover:bg-duolingo-green/5 transition-all">
                      <p className="font-medium text-duolingo-gray-800">{choice.text}</p>
                      {choice.consequences.finances && <p className={`text-sm mt-1 ${choice.consequences.finances > 0 ? 'text-success-600' : 'text-error-600'}`}>{choice.consequences.finances > 0 ? '+' : ''}{formatCurrency(choice.consequences.finances)}</p>}
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showHireModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-2xl w-full overflow-y-auto">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Talent Acquisition</h3>
              <div className="grid gap-4">
                {candidatePool.map(candidate => (
                  <div key={candidate.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">{candidate.name} - {candidate.position}</h4>
                      <p className="text-sm">Salary: {formatCurrency(candidate.salary)}/mo</p>
                      <p className="text-sm">Experience: {candidate.experience} yrs</p>
                      <p className="text-sm">Fit: {candidate.cultureFit}%</p>
                    </div>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => hireEmployee(candidate)} className="bg-duolingo-green text-white px-4 py-2 rounded-xl">Acquire</motion.button>
                  </div>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowHireModal(false)} className="w-full mt-4 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Dismiss</motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showProductModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Conceive Innovation</h3>
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <motion.button onClick={() => setProductDesignStep(0)} className={`flex-1 py-2 rounded-xl ${productDesignStep === 0 ? 'bg-duolingo-green text-white' : 'bg-duolingo-gray-200'}`}>Idea</motion.button>
                  <motion.button onClick={() => setProductDesignStep(1)} className={`flex-1 py-2 rounded-xl ${productDesignStep === 1 ? 'bg-duolingo-green text-white' : 'bg-duolingo-gray-200'}`}>Design</motion.button>
                  <motion.button onClick={() => setProductDesignStep(2)} className={`flex-1 py-2 rounded-xl ${productDesignStep === 2 ? 'bg-duolingo-green text-white' : 'bg-duolingo-gray-200'}`}>Prototype</motion.button>
                  <motion.button onClick={() => setProductDesignStep(3)} className={`flex-1 py-2 rounded-xl ${productDesignStep === 3 ? 'bg-duolingo-green text-white' : 'bg-duolingo-gray-200'}`}>Test</motion.button>
                </div>
                <input type="text" placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <input type="text" placeholder="Category" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <div>
                  <label>Quality (1-100)</label>
                  <input type="number" min={1} max={100} value={newProduct.quality} onChange={e => setNewProduct({...newProduct, quality: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Innovation (1-100)</label>
                  <input type="number" min={1} max={100} value={newProduct.innovationLevel} onChange={e => setNewProduct({...newProduct, innovationLevel: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Price (VND)</label>
                  <input type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Dev Cost (VND)</label>
                  <input type="number" value={newProduct.developmentCost} onChange={e => setNewProduct({...newProduct, developmentCost: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                {productDesignStep === 1 && (
                  <div className="space-y-4">
                    <h4 className="font-bold">Design Phase</h4>
                    {currentSimulation.industry === 'Technology' ? (
                      <div>
                        <label>Core Count</label>
                        <input type="number" value={newProduct.designSpecs.coreCount || 4} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, coreCount: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Process Node (nm)</label>
                        <input type="number" value={newProduct.designSpecs.processNode || 7} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, processNode: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Architecture</label>
                        <select onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, architecture: e.target.value}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                          <option value="ARM">ARM</option>
                          <option value="x86">x86</option>
                          <option value="RISC-V">RISC-V</option>
                        </select>
                      </div>
                    ) : currentSimulation.industry === 'Transportation' ? (
                      <div>
                        <label>Engine Type</label>
                        <select onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, engineType: e.target.value}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                          <option value="electric">Electric</option>
                          <option value="hybrid">Hybrid</option>
                          <option value="gasoline">Gasoline</option>
                        </select>
                        <label>Top Speed (km/h)</label>
                        <input type="number" value={newProduct.designSpecs.topSpeed || 200} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, topSpeed: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Safety Rating</label>
                        <input type="number" min={1} max={5} value={newProduct.designSpecs.safety || 4} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, safety: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Participate in Race?</label>
                        <select onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, raceReady: e.target.value === 'yes'}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                          <option value="yes">Yes</option>
                          <option value="no">No</option>
                        </select>
                      </div>
                    ) : currentSimulation.industry === 'Healthcare' ? (
                      <div>
                        <label>Efficacy (%)</label>
                        <input type="number" value={newProduct.designSpecs.efficacy || 80} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, efficacy: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Side Effects Level</label>
                        <input type="number" min={1} max={10} value={newProduct.designSpecs.sideEffects || 3} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, sideEffects: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                      </div>
                    ) : currentSimulation.industry === 'Education' ? (
                      <div>
                        <label>Course Duration (hours)</label>
                        <input type="number" value={newProduct.designSpecs.duration || 20} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, duration: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Interactivity Level</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.interactivity || 50} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, interactivity: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                      </div>
                    ) : currentSimulation.industry === 'Finance' ? (
                      <div>
                        <label>Security Level</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.security || 90} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, security: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Compliance Rating</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.compliance || 95} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, compliance: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                      </div>
                    ) : currentSimulation.industry === 'Retail' ? (
                      <div>
                        <label>Appeal Score</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.appeal || 70} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, appeal: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Inventory Size</label>
                        <input type="number" value={newProduct.designSpecs.inventory || 1000} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, inventory: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                      </div>
                    ) : currentSimulation.industry === 'Food & Beverage' ? (
                      <div>
                        <label>Taste Score</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.taste || 80} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, taste: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Health Rating</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.health || 70} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, health: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                      </div>
                    ) : currentSimulation.industry === 'Entertainment' ? (
                      <div>
                        <label>Engagement Level</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.engagement || 85} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, engagement: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Content Type</label>
                        <select onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, contentType: e.target.value}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                          <option value="movie">Movie</option>
                          <option value="game">Game</option>
                          <option value="music">Music</option>
                        </select>
                      </div>
                    ) : currentSimulation.industry === 'Real Estate' ? (
                      <div>
                        <label>Luxury Level</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.luxury || 90} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, luxury: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Amenities Count</label>
                        <input type="number" value={newProduct.designSpecs.amenities || 5} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, amenities: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                      </div>
                    ) : currentSimulation.industry === 'Energy' ? (
                      <div>
                        <label>Efficiency (%)</label>
                        <input type="number" value={newProduct.designSpecs.efficiency || 85} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, efficiency: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Source Type</label>
                        <select onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, sourceType: e.target.value}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                          <option value="solar">Solar</option>
                          <option value="wind">Wind</option>
                          <option value="nuclear">Nuclear</option>
                        </select>
                      </div>
                    ) : currentSimulation.industry === 'Agriculture' ? (
                      <div>
                        <label>Yield Increase (%)</label>
                        <input type="number" value={newProduct.designSpecs.yield || 20} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, yield: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Sustainability Level</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.sustainability || 70} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, sustainability: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                      </div>
                    ) : currentSimulation.industry === 'Tourism' ? (
                      <div>
                        <label>Attractiveness Score</label>
                        <input type="number" min={1} max={100} value={newProduct.designSpecs.attractiveness || 80} onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, attractiveness: Number(e.target.value)}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                        <label>Package Type</label>
                        <select onChange={e => setNewProduct({...newProduct, designSpecs: {...newProduct.designSpecs, packageType: e.target.value}})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                          <option value="adventure">Adventure</option>
                          <option value="luxury">Luxury</option>
                          <option value="cultural">Cultural</option>
                        </select>
                      </div>
                    ) : null}
                  </div>
                )}
                <div className="flex space-x-4">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowProductModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Abort</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={createProduct} className="flex-1 bg-duolingo-green text-white py-3 rounded-xl font-bold">Initiate</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showCampaignModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-mdw-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Orchestrate Campaign</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Campaign Name" value={newCampaign.name} onChange={e => setNewCampaign({...newCampaign, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <select value={newCampaign.type} onChange={e => setNewCampaign({...newCampaign, type: e.target.value as any})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                  <option value="social">Social Media Blitz</option>
                  <option value="tv">TV Spectacle</option>
                  <option value="online">Digital Domination</option>
                  <option value="print">Print Legacy</option>
                  <option value="influencer">Influencer Alliance</option>
                  <option value="event">Event Extravaganza</option>
                  <option value="partnership">Partnership Promotion</option>
                  <option value="content">Content Marketing</option>
                </select>
                <select value={newCampaign.targetAudience} onChange={e => setNewCampaign({...newCampaign, targetAudience: e.target.value as any})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                  <option value="local">Local Focus</option>
                  <option value="national">National Reach</option>
                  <option value="global">Global Conquest</option>
                  <option value="niche">Niche Market</option>
                  <option value="premium">Premium Segment</option>
                </select>
                <div>
                  <label>Budget (VND)</label>
                  <input type="number" value={newCampaign.budget} onChange={e => setNewCampaign({...newCampaign, budget: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Duration (days)</label>
                  <input type="number" value={newCampaign.duration} onChange={e => setNewCampaign({...newCampaign, duration: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Projected Impact (1-100)</label>
                  <input type="number" min={1} max={100} value={newCampaign.effectiveness} onChange={e => setNewCampaign({...newCampaign, effectiveness: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div className="flex space-x-4">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowCampaignModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Abort</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={createCampaign} className="flex-1 bg-duolingo-green text-white py-3 rounded-xl font-bold">Execute</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showInvestmentModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Strategic Investment</h3>
              <div className="space-y-4">
                <p>Available Cash: {formatCurrency(currentSimulation?.finances.cash || 0)}</p>
                <input type="number" value={investmentAmount} onChange={e => setInvestmentAmount(Number(e.target.value))} placeholder="Investment Amount" className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <p className="text-sm text-duolingo-gray-600">Expected ROI based on Finance skill: ~{(currentSimulation.ceoSkills.finance / 10).toFixed(1)}% annual</p>
                <div className="flex space-x-4">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowInvestmentModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Cancel</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={makeInvestment} disabled={investmentAmount <= 0 || investmentAmount > currentSimulation.finances.cash} className="flex-1 bg-duolingo-orange text-white py-3 rounded-xl font-bold">Invest</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showTrainEmployeeModal && selectedEmployee && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Train {selectedEmployee.name}</h3>
              <p className="mb-4">Cost: 10M VND per skill boost</p>
              <div className="grid grid-cols-2 gap-4">
                {Object.keys(selectedEmployee.skills).map(skill => (
                  <motion.button key={skill} whileHover={{ scale: 1.02 }} onClick={() => trainEmployee(selectedEmployee, skill as keyof Employee['skills'])} className="p-4 rounded-xl bg-duolingo-purple/10 text-duolingo-purple font-medium capitalize">
                    Boost {skill}
                  </motion.button>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.02 }} onClick={() => setShowTrainEmployeeModal(false)} className="w-full mt-4 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Close</motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showTaskModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Create Task</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Task Title" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <textarea placeholder="Description" value={newTask.description} onChange={e => setNewTask({...newTask, description: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200 h-24" />
                <input type="date" value={newTask.deadline.toISOString().split('T')[0]} onChange={e => setNewTask({...newTask, deadline: new Date(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <div className="flex space-x-4">
                  <motion.button whileHover={{ scale: 1.02 }} onClick={() => setShowTaskModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Cancel</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} onClick={createTask} className="flex-1 bg-duolingo-orange text-white py-3 rounded-xl font-bold">Create</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showRoleplayModal && roleplayEmployee && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Roleplay with {roleplayEmployee.name}</h3>
              <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
                {roleplayEmployee.roleplayHistory.map((hist, index) => (
                  <div key={index} className="space-y-1">
                    <p><strong>You:</strong> {hist.message}</p>
                    <p><strong>{roleplayEmployee.name}:</strong> {hist.response}</p>
                  </div>
                ))}
              </div>
              <input type="text" value={roleplayInput} onChange={e => setRoleplayInput(e.target.value)} placeholder="Type your message..." className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200 mb-4" />
              <div className="flex space-x-4">
                <motion.button whileHover={{ scale: 1.02 }} onClick={() => setShowRoleplayModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Close</motion.button>
                <motion.button whileHover={{ scale: 1.02 }} onClick={sendRoleplayMessage} className="flex-1 bg-duolingo-blue text-white py-3 rounded-xl font-bold">Send</motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showCollaborationModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Form Collaboration</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Partner Name" value={newCollaboration.partner} onChange={e => setNewCollaboration({...newCollaboration, partner: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <select value={newCollaboration.type} onChange={e => setNewCollaboration({...newCollaboration, type: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                  <option value="">Select Type</option>
                  <option value="r&d">R&D Partnership</option>
                  <option value="marketing">Marketing Alliance</option>
                  <option value="supply">Supply Chain</option>
                  <option value="tech">Technology Transfer</option>
                </select>
                <div className="flex space-x-4">
                  <motion.button whileHover={{ scale: 1.02 }} onClick={() => setShowCollaborationModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Cancel</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} onClick={createCollaboration} className="flex-1 bg-duolingo-purple text-white py-3 rounded-xl font-bold">Form</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BusinessSimulation;