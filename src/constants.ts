import { 
  ShoppingBag, 
  Code, 
  TrendingUp, 
  Database, 
  Smartphone, 
  Bot, 
  FileText, 
  Calculator,
  Layout,
  Terminal,
  Layers
} from 'lucide-react';

export const PROJECTS = [
  {
    id: 'glam-audit',
    name: 'Glam Audit Pro',
    tagline: 'Cosmetics Shop Management Ecosystem',
    description: 'A robust inventory and sales platform featuring role-based PIN access, expense tracking, and real-time debtor management.',
    tech: ['React', 'Node.js', 'Firebase', 'Tailwind'],
    features: ['Inventory & Expiry Alerts', 'Sales Analytics', 'Staff Attendance', 'Debtor Tracking'],
    icon: ShoppingBag,
    color: 'from-pink-500 to-rose-600'
  },
  {
    id: 'crypto-bot',
    name: 'Crypto Trading Bot',
    tagline: 'Binance Arbitrage & Risk Engine',
    description: 'Automated trading platform built for Binance arbitrage opportunities with a real-time React dashboard.',
    tech: ['Python', 'React', 'WebSockets', 'Binance API'],
    features: ['Automated Trade Execution', 'Risk Management Layer', 'Real-time Dashboards', 'Performance Logs'],
    icon: Bot,
    color: 'from-orange-500 to-amber-600'
  },
  {
    id: 'cashew-calc',
    name: 'Cashew Purchase Calculator',
    tagline: 'Precision Trading Tool',
    description: 'A glassmorphism-designed calculator for cashew merchants to track purchases, moisture content, and pricing.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    features: ['Moisture Shrinkage Calc', 'Live Stats', 'Export to PDF', 'Modern Glass UI'],
    icon: Calculator,
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'balance-tracker',
    name: 'Balance Tracker',
    tagline: 'Nigerian Personal Finance Tool',
    description: 'Finance management with ₦ (Naira) formatting, category filtering, and mobile-responsive charts.',
    tech: ['React', 'LocalStorage', 'Chart.js'],
    features: ['Naira Formatting (₦)', 'Category Spending', 'Mobile-First UI', 'Monthly Recaps'],
    icon: TrendingUp,
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'nexus-ai',
    name: 'NEXUS AI Studio',
    tagline: 'Multi-Prompt Generative Platform',
    description: 'Advanced interface for multi-prompt image generation and collection management.',
    tech: ['Next.js', 'OpenAI/Gemini', 'Cloudinary'],
    features: ['Multi-Prompt Support', 'Batch Generation', 'Style Presets', 'Gallery View'],
    icon: Layers,
    color: 'from-purple-500 to-violet-600'
  },
  {
    id: 'ledger-asset',
    name: 'Ledger/Asset Tracker',
    tagline: 'Professional Financial Logging',
    description: 'High-fidelity financial tracking with dark/light modes and professional export capabilities.',
    tech: ['TypeScript', 'Tailwind', 'PDF-Lib'],
    features: ['CSV/PDF Export', 'Dark Mode Default', 'Asset Appreciation Tracking', 'Audit Logs'],
    icon: FileText,
    color: 'from-stone-500 to-stone-700'
  },
  {
    id: 'mtn-analysis',
    name: 'MTN Analysis Tools',
    tagline: 'Network & Config Utilities',
    description: 'Specialized utilities for network configuration analysis and optimization tasks.',
    tech: ['Python', 'Shell', 'React'],
    features: ['Config Parsing', 'Optimization Logs', 'Network Health Dash', 'CLI + Web Interface'],
    icon: Terminal,
    color: 'from-yellow-500 to-amber-700'
  }
];

export const SERVICES = [
  {
    title: 'Web Application Development',
    description: 'Building scalable full-stack applications using modern frameworks like React and Node.js.',
    icon: Code,
    client: 'Ideal for tech startups and businesses needing custom digital tools.'
  },
  {
    title: 'E-commerce & Inventory Systems',
    description: 'Specialized management solutions for shops, focusing on sales, stock, and staff productivity.',
    icon: ShoppingBag,
    client: 'Ideal for retail shop owners and inventory-based businesses.'
  },
  {
    title: 'Trading & Fintech Solutions',
    description: 'Development of trading bots, arbitrage tools, and financial calculators.',
    icon: TrendingUp,
    client: 'Ideal for crypto traders and commodity merchants (Cashew/Agric).'
  },
  {
    title: 'Business Data Analytics',
    description: 'Turning raw sales and purchase data into actionable business insights.',
    icon: Database,
    client: 'Ideal for SMEs looking to optimize their operational efficiency.'
  }
];

export const EXPERTISE_BADGES = [
  'React', 'Node.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Firebase', 'Python', 'Trading Systems', 'Inventory Management', 'Agri-Tech'
];
