"use client";

import { useState } from "react";
import { storage } from "@/utils/storage";
import { toast } from "@/components/ui/toast";

export default function AIRecommendations({ recommendations, projectIdea }) {
  const [activeTab, setActiveTab] = useState("improvements");

  const tabs = [
    { id: "improvements", label: "Improvements", icon: "💡" },
    { id: "alternatives", label: "Alternatives", icon: "🔄" },
    { id: "techStack", label: "Tech Stack", icon: "⚙️" },
    { id: "timeline", label: "Timeline", icon: "⏰" }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          AI Recommendations
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-3">
          Based on your idea: <span className="font-medium text-blue-600 dark:text-blue-400">"{projectIdea}"</span>
        </p>
        {recommendations.projectType && (
          <div className="flex flex-wrap gap-3 items-center">
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
              📋 {recommendations.projectType}
            </span>
            {recommendations.complexity && (
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                ⚡ Complexity: {recommendations.complexity}/5.0
              </span>
            )}
          </div>
        )}
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-4">
        {activeTab === "improvements" && (
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Suggested Improvements
            </h4>
            <ul className="space-y-3">
              {recommendations.improvements.map((improvement, index) => (
                <li key={index} className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                  <span className="text-gray-700 dark:text-gray-300">{improvement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "alternatives" && (
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Alternative Approaches
            </h4>
            <ul className="space-y-3">
              {recommendations.alternatives.map((alternative, index) => (
                <li key={index} className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">🔄</span>
                  <span className="text-gray-700 dark:text-gray-300">{alternative}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "techStack" && (
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recommended Technology Stack
            </h4>
            <ul className="space-y-3">
              {recommendations.techStack.map((tech, index) => (
                <li key={index} className="flex items-start gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">⚙️</span>
                  <span className="text-gray-700 dark:text-gray-300">{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "timeline" && (
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Development Timeline & Budget
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <h5 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">⏰ Timeline</h5>
                <p className="text-gray-700 dark:text-gray-300">{recommendations.timeline}</p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <h5 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">💰 Budget</h5>
                <p className="text-gray-700 dark:text-gray-300">{recommendations.budget}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <button 
          onClick={() => {
            try {
              storage.saveRecommendations(projectIdea, recommendations);
              toast("Recommendations saved successfully!", "success");
            } catch (error) {
              toast("Failed to save recommendations", "error");
            }
          }}
          className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105"
          aria-label="Save recommendations"
        >
          Save Recommendations
        </button>
        <button 
          onClick={() => {
            try {
              const dataStr = JSON.stringify({ projectIdea, recommendations }, null, 2);
              const dataBlob = new Blob([dataStr], { type: 'application/json' });
              const url = URL.createObjectURL(dataBlob);
              const link = document.createElement('a');
              link.href = url;
              link.download = `project-recommendations-${Date.now()}.json`;
              link.click();
              URL.revokeObjectURL(url);
              toast("Recommendations exported successfully!", "success");
            } catch (error) {
              toast("Failed to export recommendations", "error");
            }
          }}
          className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          aria-label="Export recommendations as JSON"
        >
          Export as JSON
        </button>
      </div>
    </div>
  );
}
