"use client";

import { useState, useEffect } from "react";
import { storage } from "@/utils/storage";

export default function RecentProjects({ onSelectProject }) {
  const [recentProjects, setRecentProjects] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    loadRecentProjects();
  }, []);

  const loadRecentProjects = () => {
    try {
      const saved = storage.getRecommendations();
      // Sort by most recent and limit to 5
      const sorted = saved
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
      setRecentProjects(sorted);
    } catch (error) {
      console.error("Error loading recent projects:", error);
    }
  };

  const handleSelect = (project) => {
    if (onSelectProject) {
      onSelectProject(project.projectIdea, project.recommendations);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (recentProjects.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">📚</span>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Recent Projects
          </h3>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            No saved projects yet. Start by submitting a project idea!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📚</span>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Recent Projects
          </h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          aria-label={isExpanded ? "Collapse" : "Expand"}
        >
          {isExpanded ? "−" : "+"}
        </button>
      </div>

      <div className="space-y-3">
        {recentProjects.slice(0, isExpanded ? recentProjects.length : 3).map((project) => (
          <div
            key={project.id}
            onClick={() => handleSelect(project)}
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 flex-1">
                {project.projectIdea}
              </h4>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 whitespace-nowrap">
                {formatDate(project.createdAt)}
              </span>
            </div>
            {project.recommendations?.projectType && (
              <div className="flex items-center gap-2">
                <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                  {project.recommendations.projectType}
                </span>
                {project.recommendations.complexity && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Complexity: {project.recommendations.complexity}/5.0
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {recentProjects.length > 3 && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 w-full text-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          {isExpanded ? "Show less" : `Show ${recentProjects.length - 3} more`}
        </button>
      )}
    </div>
  );
}
