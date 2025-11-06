// Local storage utility for frontend-only data management

const STORAGE_KEYS = {
  KANBAN_CARDS: 'project_recommender_kanban_cards',
  CLIENTS: 'project_recommender_clients',
  FEATURES: 'project_recommender_features',
  EPICS: 'project_recommender_epics',
  PROJECTS: 'project_recommender_projects',
  RECOMMENDATIONS: 'project_recommender_recommendations'
};

// Initialize with default mock data if storage is empty
function initializeMockData() {
  if (!localStorage.getItem(STORAGE_KEYS.KANBAN_CARDS)) {
    const defaultCards = [
      { id: '1', title: 'User Authentication System', description: 'Implement secure login and registration with JWT tokens' },
      { id: '2', title: 'Dashboard Analytics', description: 'Create real-time analytics dashboard with charts and metrics' },
      { id: '3', title: 'File Upload Feature', description: 'Build drag-and-drop file upload with progress tracking' },
      { id: '4', title: 'Email Notifications', description: 'Set up email notification system for user actions' },
      { id: '5', title: 'Mobile Responsive Design', description: 'Ensure all pages work seamlessly on mobile devices' },
      { id: '6', title: 'API Rate Limiting', description: 'Implement rate limiting to prevent abuse' },
      { id: '7', title: 'Search Functionality', description: 'Add full-text search across all content' },
      { id: '8', title: 'Export to PDF', description: 'Enable users to export reports as PDF files' },
    ];
    localStorage.setItem(STORAGE_KEYS.KANBAN_CARDS, JSON.stringify(defaultCards));
  }

  if (!localStorage.getItem(STORAGE_KEYS.CLIENTS)) {
    const defaultClients = [
      { id: '1', company_name: 'TechCorp Solutions', notes: 'Enterprise software development company focusing on AI and ML solutions' },
      { id: '2', company_name: 'StartupHub Inc', notes: 'Platform for connecting startups with investors and mentors' },
      { id: '3', company_name: 'CloudSync Technologies', notes: 'Cloud infrastructure and DevOps consulting services' },
      { id: '4', company_name: 'DataViz Analytics', notes: 'Business intelligence and data visualization tools' },
      { id: '5', company_name: 'MobileFirst Apps', notes: 'Mobile app development for iOS and Android platforms' },
    ];
    localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(defaultClients));
  }

  if (!localStorage.getItem(STORAGE_KEYS.FEATURES)) {
    const defaultFeatures = [
      { id: '1', title: 'Real-time Collaboration', description: 'Enable multiple users to work together in real-time' },
      { id: '2', title: 'AI-Powered Recommendations', description: 'Use machine learning to provide personalized suggestions' },
      { id: '3', title: 'Advanced Search', description: 'Full-text search with filters and sorting options' },
      { id: '4', title: 'Dark Mode Support', description: 'Theme switching with system preference detection' },
      { id: '5', title: 'Offline Mode', description: 'Progressive Web App with offline capabilities' },
      { id: '6', title: 'Multi-language Support', description: 'Internationalization with multiple language options' },
      { id: '7', title: 'Video Conferencing', description: 'Integrated video calls for team meetings' },
      { id: '8', title: 'Task Automation', description: 'Workflow automation with custom triggers' },
    ];
    localStorage.setItem(STORAGE_KEYS.FEATURES, JSON.stringify(defaultFeatures));
  }

  if (!localStorage.getItem(STORAGE_KEYS.EPICS)) {
    const defaultEpics = [
      { id: '1', title: 'User Management System', description: 'Complete user management including profiles, settings, and permissions' },
      { id: '2', title: 'Payment Integration', description: 'Stripe integration for subscription and one-time payments' },
      { id: '3', title: 'Notification System', description: 'Multi-channel notifications via email, SMS, and push notifications' },
      { id: '4', title: 'Reporting Dashboard', description: 'Comprehensive reporting with custom date ranges and exports' },
      { id: '5', title: 'Security Enhancement', description: 'Advanced security features including 2FA and audit logs' },
      { id: '6', title: 'Performance Optimization', description: 'Caching, CDN integration, and database query optimization' },
    ];
    localStorage.setItem(STORAGE_KEYS.EPICS, JSON.stringify(defaultEpics));
  }
}

// Initialize on first load
if (typeof window !== 'undefined') {
  initializeMockData();
}

export const storage = {
  // Search functions
  searchKanbanCards: (query) => {
    const cards = JSON.parse(localStorage.getItem(STORAGE_KEYS.KANBAN_CARDS) || '[]');
    const lowerQuery = query.toLowerCase();
    return cards.filter(card => 
      card.title.toLowerCase().includes(lowerQuery) || 
      (card.description && card.description.toLowerCase().includes(lowerQuery))
    ).slice(0, 5);
  },

  searchClients: (query) => {
    const clients = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLIENTS) || '[]');
    const lowerQuery = query.toLowerCase();
    return clients.filter(client => 
      client.company_name.toLowerCase().includes(lowerQuery) || 
      (client.notes && client.notes.toLowerCase().includes(lowerQuery))
    ).slice(0, 5);
  },

  searchFeatures: (query) => {
    const features = JSON.parse(localStorage.getItem(STORAGE_KEYS.FEATURES) || '[]');
    const lowerQuery = query.toLowerCase();
    return features.filter(feature => 
      feature.title.toLowerCase().includes(lowerQuery) || 
      (feature.description && feature.description.toLowerCase().includes(lowerQuery))
    ).slice(0, 5);
  },

  searchEpics: (query) => {
    const epics = JSON.parse(localStorage.getItem(STORAGE_KEYS.EPICS) || '[]');
    const lowerQuery = query.toLowerCase();
    return epics.filter(epic => 
      epic.title.toLowerCase().includes(lowerQuery) || 
      (epic.description && epic.description.toLowerCase().includes(lowerQuery))
    ).slice(0, 5);
  },

  // Project management
  saveProject: (project) => {
    const projects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]');
    const newProject = {
      ...project,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    projects.push(newProject);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    return newProject;
  },

  getProjects: () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]');
  },

  saveRecommendations: (projectIdea, recommendations) => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.RECOMMENDATIONS) || '[]');
    saved.push({
      id: Date.now().toString(),
      projectIdea,
      recommendations,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(STORAGE_KEYS.RECOMMENDATIONS, JSON.stringify(saved));
  },

  getRecommendations: () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.RECOMMENDATIONS) || '[]');
  }
};



