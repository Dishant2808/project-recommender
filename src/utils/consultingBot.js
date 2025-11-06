// Consulting bot response generator (frontend-only, rule-based)

const responses = {
  validation: [
    "Great question! Start by identifying your target audience and their pain points. Conduct surveys or interviews to validate demand.",
    "Validation is crucial! Consider building an MVP or landing page to gauge interest before full development.",
    "I'd recommend creating a prototype or proof-of-concept to test core assumptions with real users.",
  ],
  techStack: [
    "The best tech stack depends on your requirements. For modern web apps, React/Next.js is excellent. For mobile, consider React Native or Flutter.",
    "Consider factors like team expertise, scalability needs, and long-term maintenance when choosing your stack.",
    "I'd suggest starting with proven technologies and avoiding over-engineering. Focus on what solves your problem best.",
  ],
  cost: [
    "Cost varies significantly based on complexity. A simple MVP might cost $5K-$15K, while a full-featured app could be $50K+.",
    "Consider breaking the project into phases: MVP first, then iterate based on user feedback to control costs.",
    "Budget depends on features, team size, and timeline. Open-source tools can significantly reduce costs.",
  ],
  timeline: [
    "A typical MVP takes 6-12 weeks. Full development might take 3-6 months depending on complexity.",
    "Timeline depends on scope, team size, and technical requirements. Start with an MVP to get to market faster.",
    "I'd recommend a phased approach: 2-3 months for MVP, then iterative improvements based on user feedback.",
  ],
  default: [
    "That's an interesting point! Let me think about that...",
    "I see what you're getting at. Here's my perspective on that...",
    "Great question! Based on best practices, I'd suggest...",
    "That's a common challenge. Many successful projects have addressed this by...",
    "Excellent thinking! You might also want to consider...",
  ]
};

export function getBotResponse(userMessage, projectContext = '') {
  const lowerMessage = userMessage.toLowerCase();
  const lowerContext = projectContext.toLowerCase();

  // Check for validation questions
  if (lowerMessage.includes('validate') || lowerMessage.includes('validation') || 
      lowerMessage.includes('test idea') || lowerMessage.includes('prove')) {
    return responses.validation[Math.floor(Math.random() * responses.validation.length)];
  }

  // Check for tech stack questions
  if (lowerMessage.includes('tech') || lowerMessage.includes('stack') || 
      lowerMessage.includes('technology') || lowerMessage.includes('framework') ||
      lowerMessage.includes('language') || lowerMessage.includes('tool')) {
    return responses.techStack[Math.floor(Math.random() * responses.techStack.length)];
  }

  // Check for cost/budget questions
  if (lowerMessage.includes('cost') || lowerMessage.includes('budget') || 
      lowerMessage.includes('price') || lowerMessage.includes('expensive') ||
      lowerMessage.includes('money') || lowerMessage.includes('spend')) {
    return responses.cost[Math.floor(Math.random() * responses.cost.length)];
  }

  // Check for timeline questions
  if (lowerMessage.includes('time') || lowerMessage.includes('timeline') || 
      lowerMessage.includes('long') || lowerMessage.includes('duration') ||
      lowerMessage.includes('weeks') || lowerMessage.includes('months')) {
    return responses.timeline[Math.floor(Math.random() * responses.timeline.length)];
  }

  // Context-aware responses
  if (lowerContext && lowerMessage.length > 10) {
    if (lowerContext.includes('mobile') && (lowerMessage.includes('app') || lowerMessage.includes('mobile'))) {
      return "For mobile apps, I'd recommend React Native for cross-platform development or native development for better performance. Consider user experience and platform-specific features.";
    }
    if (lowerContext.includes('collaboration') && (lowerMessage.includes('team') || lowerMessage.includes('together'))) {
      return "Real-time collaboration requires careful architecture. Consider using WebSockets or Server-Sent Events, and implement conflict resolution strategies like Operational Transformation or CRDTs.";
    }
    if (lowerContext.includes('ai') && (lowerMessage.includes('learn') || lowerMessage.includes('intelligent'))) {
      return "AI features require data collection, model training, and continuous improvement. Start with pre-trained models or APIs before building custom solutions.";
    }
  }

  // Default response
  return responses.default[Math.floor(Math.random() * responses.default.length)];
}



