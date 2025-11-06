// AI-powered recommendation generator with realistic, context-aware recommendations

// Project type detection patterns
const projectTypes = {
  'ecommerce': {
    keywords: ['shop', 'store', 'marketplace', 'ecommerce', 'e-commerce', 'buy', 'sell', 'product', 'cart', 'checkout', 'payment', 'order'],
    category: 'E-commerce',
    description: 'Online marketplace or shopping platform'
  },
  'saas': {
    keywords: ['saas', 'software as a service', 'subscription', 'billing', 'enterprise', 'business', 'tool', 'platform', 'dashboard'],
    category: 'SaaS',
    description: 'Software-as-a-Service platform'
  },
  'social': {
    keywords: ['social', 'network', 'community', 'chat', 'messaging', 'feed', 'post', 'share', 'follow', 'friend', 'profile'],
    category: 'Social Media',
    description: 'Social networking or community platform'
  },
  'productivity': {
    keywords: ['task', 'todo', 'project management', 'team', 'collaboration', 'workflow', 'organize', 'schedule', 'calendar', 'kanban'],
    category: 'Productivity',
    description: 'Task management or productivity tool'
  },
  'education': {
    keywords: ['learn', 'course', 'education', 'teaching', 'student', 'tutorial', 'lesson', 'quiz', 'exam', 'school'],
    category: 'Education',
    description: 'Learning or educational platform'
  },
  'entertainment': {
    keywords: ['game', 'music', 'video', 'stream', 'entertainment', 'movie', 'show', 'media', 'content'],
    category: 'Entertainment',
    description: 'Entertainment or media platform'
  },
  'analytics': {
    keywords: ['analytics', 'dashboard', 'data', 'report', 'metrics', 'statistics', 'insight', 'tracking', 'monitor'],
    category: 'Analytics',
    description: 'Data analytics or reporting platform'
  },
  'blog': {
    keywords: ['blog', 'content', 'article', 'publish', 'cms', 'writing', 'news', 'magazine'],
    category: 'Content/Blog',
    description: 'Content management or blogging platform'
  },
  'finance': {
    keywords: ['finance', 'money', 'banking', 'investment', 'wallet', 'budget', 'expense', 'accounting', 'financial'],
    category: 'Finance',
    description: 'Financial management or banking platform'
  },
  'health': {
    keywords: ['health', 'fitness', 'medical', 'wellness', 'doctor', 'patient', 'appointment', 'exercise', 'diet'],
    category: 'Health & Fitness',
    description: 'Health, fitness, or medical platform'
  }
};

// Technology stack recommendations by project type
const techStackByType = {
  'ecommerce': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Shadcn/ui'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    payment: ['Stripe', 'PayPal API'],
    services: ['AWS S3 (media storage)', 'SendGrid (email)', 'Algolia (search)', 'Vercel (hosting)']
  },
  'saas': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    services: ['Stripe (subscriptions)', 'SendGrid (email)', 'AWS (infrastructure)', 'Vercel (hosting)']
  },
  'social': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    realtime: ['Socket.io', 'WebSockets'],
    services: ['AWS S3 (media)', 'Cloudflare (CDN)', 'Vercel (hosting)']
  },
  'productivity': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    realtime: ['Socket.io', 'WebSockets'],
    services: ['Vercel (hosting)', 'AWS S3 (file storage)']
  },
  'education': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    services: ['Vimeo API (video)', 'AWS S3 (course content)', 'SendGrid (notifications)']
  },
  'entertainment': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    services: ['AWS S3/CloudFront (media)', 'Vercel (hosting)']
  },
  'analytics': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Recharts/D3'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'ClickHouse'],
    services: ['Vercel (hosting)', 'AWS (data processing)']
  },
  'blog': {
    frontend: ['Next.js', 'React', 'TypeScript', 'MDX'],
    backend: ['Next.js API Routes', 'PostgreSQL'],
    services: ['Vercel (hosting)', 'AWS S3 (images)']
  },
  'finance': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    services: ['Plaid API (banking)', 'Stripe (payments)', 'AWS (secure hosting)']
  },
  'health': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    services: ['AWS (HIPAA-compliant)', 'Twilio (SMS)', 'SendGrid (email)']
  },
  'default': {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    services: ['Vercel (hosting)', 'AWS (infrastructure)']
  }
};

// Domain-specific improvement recommendations
const improvementTemplates = {
  'ecommerce': [
    'Implement product search with filters (price, category, rating) and sorting options',
    'Add product recommendations engine based on user browsing history and purchase patterns',
    'Integrate customer reviews and ratings system with moderation tools',
    'Set up abandoned cart recovery emails to increase conversion rates',
    'Implement inventory management with low-stock alerts and automated reordering',
    'Add wishlist functionality with shareable lists and price drop notifications',
    'Create admin dashboard for order management, analytics, and customer insights'
  ],
  'saas': [
    'Implement tiered subscription plans with feature gating and upgrade prompts',
    'Add usage analytics dashboard to help users track their activity and ROI',
    'Set up automated onboarding emails and in-app tutorials to improve user activation',
    'Implement API access for enterprise customers with rate limiting and documentation',
    'Add team collaboration features with role-based permissions and workspace management',
    'Create comprehensive admin panel for customer management, billing, and analytics',
    'Implement webhook system for integrations with other tools and services'
  ],
  'social': [
    'Add real-time notifications for interactions (likes, comments, follows)',
    'Implement content moderation system with automated filtering and reporting',
    'Create algorithm-based feed that prioritizes engaging content',
    'Add direct messaging with read receipts and typing indicators',
    'Implement content discovery through hashtags, trending topics, and recommendations',
    'Add user verification badges and profile customization options',
    'Create analytics dashboard for content creators to track engagement metrics'
  ],
  'productivity': [
    'Implement real-time collaboration with live cursors and conflict-free synchronization',
    'Add task dependencies, Gantt charts, and timeline visualization',
    'Create automation workflows with triggers and actions (Zapier-like)',
    'Implement time tracking with detailed reports and productivity insights',
    'Add integrations with popular tools (Slack, Google Calendar, GitHub)',
    'Create team dashboards with customizable widgets and shared views',
    'Implement offline mode with sync when connection is restored'
  ],
  'education': [
    'Add progress tracking with completion certificates and achievement badges',
    'Implement interactive quizzes with immediate feedback and explanations',
    'Create video player with playback speed control, subtitles, and notes',
    'Add discussion forums and peer-to-peer learning features',
    'Implement course recommendations based on user progress and interests',
    'Create instructor dashboard for course analytics and student engagement tracking',
    'Add mobile app support for learning on-the-go with offline access'
  ],
  'entertainment': [
    'Implement recommendation engine based on viewing history and preferences',
    'Add social features (comments, ratings, sharing, playlists)',
    'Create content discovery with categories, trending, and personalized feeds',
    'Implement video playback with quality selection, subtitles, and playback controls',
    'Add user profiles with favorites, watch history, and recommendations',
    'Create content creator dashboard for analytics and monetization',
    'Implement streaming with adaptive bitrate for optimal playback experience'
  ],
  'analytics': [
    'Add custom report builder with drag-and-drop interface',
    'Implement data visualization with interactive charts and drill-down capabilities',
    'Create scheduled reports with email delivery and PDF export',
    'Add data export functionality (CSV, Excel, JSON) with filtering',
    'Implement real-time dashboards with auto-refresh and live updates',
    'Create user access controls with role-based permissions and data sharing',
    'Add data connectors for popular services (Google Analytics, Stripe, etc.)'
  ],
  'blog': [
    'Implement SEO optimization with meta tags, sitemaps, and structured data',
    'Add newsletter subscription with double opt-in and segmentation',
    'Create comment system with moderation, threading, and spam filtering',
    'Implement related posts suggestions based on tags and categories',
    'Add reading time estimates and progress indicators',
    'Create author profiles with bio, social links, and article archives',
    'Implement full-text search with filters by category, tag, and date'
  ],
  'finance': [
    'Implement bank account aggregation with secure authentication (Plaid)',
    'Add expense categorization with machine learning suggestions',
    'Create budget planning with alerts and spending analysis',
    'Implement investment tracking with portfolio visualization',
    'Add bill reminders and payment scheduling',
    'Create financial reports (income, expenses, net worth) with charts',
    'Implement multi-currency support with exchange rate updates'
  ],
  'health': [
    'Add appointment scheduling with calendar integration and reminders',
    'Implement health data tracking with charts and progress visualization',
    'Create medication reminders with dosage tracking',
    'Add telemedicine features with video consultations',
    'Implement workout tracking with exercise libraries and progress photos',
    'Create nutrition logging with calorie counting and meal planning',
    'Add health data export (PDF reports) for sharing with healthcare providers'
  ],
  'default': [
    'Implement user authentication with email verification and password recovery',
    'Add responsive design optimized for mobile, tablet, and desktop',
    'Create admin dashboard for content management and user administration',
    'Implement analytics integration (Google Analytics, Mixpanel)',
    'Add email notifications for important events and updates',
    'Create API documentation for third-party integrations',
    'Implement automated testing and CI/CD pipeline for quality assurance'
  ]
};

// Alternative approaches by project type
const alternativeTemplates = {
  'ecommerce': [
    'Marketplace model: Connect buyers and sellers with commission-based revenue',
    'SaaS e-commerce: White-label solution for businesses to create their own stores',
    'Mobile-first approach: Native iOS/Android apps with in-app purchases',
    'Headless commerce: API-first architecture with multiple frontend options'
  ],
  'saas': [
    'Freemium model: Free tier with premium features to maximize user acquisition',
    'API-first approach: Build core as API, then add web and mobile clients',
    'White-label solution: Allow customers to rebrand and resell your platform',
    'Marketplace integration: Connect with existing platforms (Salesforce, Slack)'
  ],
  'social': [
    'Niche community: Focus on specific interest group rather than broad social network',
    'Content-first: Build around content creation tools before social features',
    'Mobile app: Native apps with better performance and push notifications',
    'Decentralized: Use blockchain or federated architecture for user control'
  ],
  'productivity': [
    'Browser extension: Integrate directly into user workflow (Chrome, Firefox)',
    'Desktop app: Native application with offline-first architecture',
    'API-first: Core functionality as API, build multiple interfaces',
    'Integration platform: Connect existing tools rather than replacing them'
  ]
};

/**
 * Detect project type based on keywords in the project idea
 */
function detectProjectType(projectIdea) {
  const lowerIdea = projectIdea.toLowerCase();
  const scores = {};
  
  // Score each project type based on keyword matches
  Object.keys(projectTypes).forEach(type => {
    const typeConfig = projectTypes[type];
    let score = 0;
    
    typeConfig.keywords.forEach(keyword => {
      if (lowerIdea.includes(keyword)) {
        score += 1;
      }
    });
    
    scores[type] = score;
  });
  
  // Find the type with highest score
  const maxScore = Math.max(...Object.values(scores));
  if (maxScore > 0) {
    const detectedType = Object.keys(scores).find(type => scores[type] === maxScore);
    return detectedType;
  }
  
  return 'default';
}

/**
 * Calculate project complexity score
 */
function calculateComplexity(projectIdea, projectType) {
  const lowerIdea = projectIdea.toLowerCase();
  let complexity = 1; // Base complexity
  
  // AI/ML features
  if (lowerIdea.includes('ai') || lowerIdea.includes('machine learning') || 
      lowerIdea.includes('artificial intelligence') || lowerIdea.includes('ml')) {
    complexity += 2.5;
  }
  
  // Real-time features
  if (lowerIdea.includes('real-time') || lowerIdea.includes('realtime') || 
      lowerIdea.includes('live') || lowerIdea.includes('collaboration') ||
      lowerIdea.includes('stream')) {
    complexity += 1.5;
  }
  
  // Mobile + Web
  if ((lowerIdea.includes('mobile') || lowerIdea.includes('app')) && 
      (lowerIdea.includes('web') || lowerIdea.includes('website'))) {
    complexity += 1.5;
  }
  
  // Payment processing
  if (lowerIdea.includes('payment') || lowerIdea.includes('billing') || 
      lowerIdea.includes('subscription') || lowerIdea.includes('checkout')) {
    complexity += 1;
  }
  
  // Video/Media heavy
  if (lowerIdea.includes('video') || lowerIdea.includes('stream') || 
      lowerIdea.includes('media') || lowerIdea.includes('upload')) {
    complexity += 1;
  }
  
  // Multi-tenant/SaaS
  if (projectType === 'saas' || lowerIdea.includes('multi-tenant') || 
      lowerIdea.includes('enterprise')) {
    complexity += 1;
  }
  
  // Analytics/Data heavy
  if (projectType === 'analytics' || lowerIdea.includes('analytics') || 
      lowerIdea.includes('dashboard') || lowerIdea.includes('reporting')) {
    complexity += 0.5;
  }
  
  return Math.min(complexity, 5); // Cap at 5
}

/**
 * Generate realistic timeline estimate
 */
function generateTimeline(complexity, projectType) {
  const baseWeeks = projectType === 'blog' ? 3 : 
                   projectType === 'saas' ? 8 : 
                   projectType === 'ecommerce' ? 10 :
                   projectType === 'social' ? 12 : 6;
  
  const complexityMultiplier = complexity;
  const mvpWeeks = Math.ceil(baseWeeks * complexityMultiplier);
  const fullWeeks = Math.ceil(mvpWeeks * 2.5);
  
  let timeline = `${mvpWeeks}-${mvpWeeks + 2} weeks for MVP`;
  
  if (fullWeeks > mvpWeeks + 2) {
    timeline += `, ${fullWeeks}-${fullWeeks + 4} weeks for full production version`;
  }
  
  return timeline;
}

/**
 * Generate realistic budget estimate
 */
function generateBudget(complexity, projectType) {
  const baseBudget = projectType === 'blog' ? 3000 :
                     projectType === 'saas' ? 15000 :
                     projectType === 'ecommerce' ? 20000 :
                     projectType === 'social' ? 25000 :
                     projectType === 'finance' ? 30000 :
                     projectType === 'health' ? 35000 :
                     8000;
  
  const complexityMultiplier = complexity;
  const mvpBudget = Math.ceil(baseBudget * complexityMultiplier);
  const fullBudget = Math.ceil(mvpBudget * 2.5);
  
  return `$${mvpBudget.toLocaleString()} - $${fullBudget.toLocaleString()} for MVP development`;
}

/**
 * Generate tech stack recommendations
 */
function generateTechStack(projectType, hasRealtime, hasMobile) {
  const stack = techStackByType[projectType] || techStackByType['default'];
  const techStack = [];
  
  // Frontend
  techStack.push(`Frontend: ${stack.frontend.join(', ')}`);
  
  // Backend
  techStack.push(`Backend: ${stack.backend.join(', ')}`);
  
  // Mobile if needed
  if (hasMobile) {
    techStack.push(`Mobile: React Native or Flutter for cross-platform development`);
  }
  
  // Realtime if needed
  if (hasRealtime && stack.realtime) {
    techStack.push(`Real-time: ${stack.realtime.join(', ')}`);
  }
  
  // Additional services
  if (stack.services) {
    techStack.push(`Services: ${stack.services.join(', ')}`);
  }
  
  // Payment processing if applicable
  if (stack.payment) {
    techStack.push(`Payments: ${stack.payment.join(', ')}`);
  }
  
  // Authentication
  techStack.push(`Authentication: NextAuth.js or Auth0 for secure user management`);
  
  // Deployment
  techStack.push(`Deployment: Vercel for frontend, Railway/AWS for backend infrastructure`);
  
  return techStack;
}

/**
 * Main function to generate recommendations
 */
export function generateRecommendations(projectIdea) {
  const lowerIdea = projectIdea.toLowerCase();
  
  // Detect project type
  const projectType = detectProjectType(projectIdea);
  const typeInfo = projectTypes[projectType] || { category: 'General', description: 'General purpose application' };
  
  // Calculate complexity
  const complexity = calculateComplexity(projectIdea, projectType);
  
  // Detect features
  const hasRealtime = lowerIdea.includes('real-time') || lowerIdea.includes('realtime') || 
                     lowerIdea.includes('live') || lowerIdea.includes('collaboration');
  const hasMobile = lowerIdea.includes('mobile') || lowerIdea.includes('app');
  
  // Generate improvements (domain-specific)
  const improvements = [];
  const typeImprovements = improvementTemplates[projectType] || improvementTemplates['default'];
  
  // Pick 5-7 most relevant improvements
  const shuffled = [...typeImprovements].sort(() => 0.5 - Math.random());
  improvements.push(...shuffled.slice(0, 6));
  
  // Generate alternatives
  const alternatives = alternativeTemplates[projectType] || [
    'Progressive Web App (PWA) for mobile-like experience without app stores',
    'API-first architecture with multiple frontend clients (web, mobile, desktop)',
    'Serverless architecture using cloud functions for scalability',
    'Microservices approach for better scalability and maintainability'
  ];
  
  // Generate tech stack
  const techStack = generateTechStack(projectType, hasRealtime, hasMobile);
  
  // Generate timeline
  const timeline = generateTimeline(complexity, projectType);
  
  // Generate budget
  const budget = generateBudget(complexity, projectType);
  
  return {
    improvements: improvements.slice(0, 6),
    alternatives: alternatives.slice(0, 4),
    techStack,
    timeline,
    budget,
    projectType: typeInfo.category,
    complexity: complexity.toFixed(1)
  };
}