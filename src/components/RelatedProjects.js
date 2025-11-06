"use client";

import { useState, useMemo } from "react";

export default function RelatedProjects({ projectType }) {
  const [expandedProject, setExpandedProject] = useState(null);

  const allProjects = [
    {
      id: 1,
      title: "TaskFlow Pro",
      description: "Advanced project management with AI-powered task prioritization",
      category: "Productivity",
      tech: ["React", "Node.js", "MongoDB"],
      features: ["AI task prioritization", "Team collaboration", "Time tracking", "Analytics dashboard"],
      inspiration: "Great example of AI integration in project management"
    },
    {
      id: 2,
      title: "CollabSpace",
      description: "Real-time collaborative workspace for remote teams",
      category: "Collaboration",
      tech: ["Next.js", "Socket.io", "PostgreSQL"],
      features: ["Real-time editing", "Video calls", "File sharing", "Whiteboard"],
      inspiration: "Excellent real-time collaboration implementation"
    },
    {
      id: 3,
      title: "DataViz Studio",
      description: "Interactive data visualization platform with drag-and-drop interface",
      category: "Analytics",
      tech: ["Vue.js", "D3.js", "Python", "Redis"],
      features: ["Drag-and-drop builder", "Real-time data", "Custom charts", "Export options"],
      inspiration: "Outstanding data visualization and user experience"
    },
    {
      id: 4,
      title: "MindMap AI",
      description: "AI-powered mind mapping tool with automatic suggestions",
      category: "Productivity",
      tech: ["React Native", "TensorFlow", "Firebase"],
      features: ["AI suggestions", "Voice input", "Collaborative editing", "Export formats"],
      inspiration: "Innovative use of AI for creative workflows"
    },
    {
      id: 5,
      title: "ShopFlow",
      description: "E-commerce platform with AI-powered product recommendations",
      category: "E-commerce",
      tech: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
      features: ["AI recommendations", "Secure payments", "Inventory management", "Order tracking"],
      inspiration: "Excellent example of modern e-commerce architecture"
    },
    {
      id: 6,
      title: "LearnHub",
      description: "Online learning platform with interactive courses and progress tracking",
      category: "Education",
      tech: ["React", "Node.js", "MongoDB", "AWS S3"],
      features: ["Video courses", "Progress tracking", "Quizzes", "Certificates"],
      inspiration: "Great implementation of educational technology"
    },
    {
      id: 7,
      title: "SocialSpace",
      description: "Social networking platform with real-time feeds and messaging",
      category: "Social Media",
      tech: ["Next.js", "Socket.io", "PostgreSQL", "Redis"],
      features: ["Real-time feeds", "Direct messaging", "Content sharing", "User profiles"],
      inspiration: "Modern social media platform architecture"
    },
    {
      id: 8,
      title: "Analytics Pro",
      description: "Business intelligence dashboard with advanced data visualization",
      category: "Analytics",
      tech: ["React", "D3.js", "Python", "ClickHouse"],
      features: ["Custom reports", "Interactive charts", "Data export", "Scheduled reports"],
      inspiration: "Outstanding data visualization and analytics"
    }
  ];

  // Filter projects based on project type
  const relatedProjects = useMemo(() => {
    if (!projectType) return allProjects.slice(0, 4);
    
    // Map project type to category
    const categoryMap = {
      "E-commerce": "E-commerce",
      "SaaS": "Productivity",
      "Social Media": "Social Media",
      "Productivity": "Productivity",
      "Education": "Education",
      "Entertainment": "Entertainment",
      "Analytics": "Analytics",
      "Content/Blog": "Productivity",
      "Finance": "Productivity",
      "Health & Fitness": "Productivity"
    };
    
    const targetCategory = categoryMap[projectType] || "Productivity";
    
    // Filter by category, then take 4 most relevant
    const filtered = allProjects.filter(p => p.category === targetCategory);
    
    // If we have enough matches, return them, otherwise return mixed
    return filtered.length >= 4 ? filtered.slice(0, 4) : [
      ...filtered,
      ...allProjects.filter(p => p.category !== targetCategory).slice(0, 4 - filtered.length)
    ].slice(0, 4);
  }, [projectType]);

  const toggleExpanded = (projectId) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl">💡</span>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Related Projects
        </h3>
      </div>
      
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Get inspired by similar successful projects
      </p>

      <div className="space-y-4">
        {relatedProjects.map((project) => (
          <div
            key={project.id}
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => toggleExpanded(project.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {project.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  {project.description}
                </p>
                <div className="flex items-center gap-4 text-xs">
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                    {project.category}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {project.tech.join(", ")}
                  </span>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                {expandedProject === project.id ? "−" : "+"}
              </button>
            </div>

            {expandedProject === project.id && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="mb-4">
                  <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                    Key Features:
                  </h5>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <span className="text-green-500">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
                  <h5 className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                    💡 Inspiration:
                  </h5>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    {project.inspiration}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
          🚀 Want to see more?
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
          Explore our curated collection of successful projects and case studies.
        </p>
        <button className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">
          Browse All Projects →
        </button>
      </div>
    </div>
  );
}
