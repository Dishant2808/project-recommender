"use client";

import { useState, useEffect } from "react";
import ProjectInput from "@/components/ProjectInput";
import AIRecommendations from "@/components/AIRecommendations";
import RelatedProjects from "@/components/RelatedProjects";
import RecentProjects from "@/components/RecentProjects";
import ConsultingBot from "@/components/ConsultingBot";
import GlobalSearch from "@/components/GlobalSearch";
import { ToastContainer } from "@/components/ui/toast";
import { toast } from "@/components/ui/toast";
import { generateRecommendations } from "@/utils/aiRecommendations";
import { storage } from "@/utils/storage";

export default function Home() {
  const [projectIdea, setProjectIdea] = useState("");
  const [recommendations, setRecommendations] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [error, setError] = useState(null);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleProjectSubmit = async (idea) => {
    if (!idea || idea.trim().length < 10) {
      toast("Please provide a more detailed project description (at least 10 characters)", "warning");
      return;
    }

    setIsLoading(true);
    setError(null);
    setProjectIdea(idea);
    
    try {
      // Simulate AI processing with intelligent recommendations
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      const generatedRecommendations = generateRecommendations(idea);
      
      // Save to local storage
      storage.saveRecommendations(idea, generatedRecommendations);
      
      setRecommendations(generatedRecommendations);
      toast("Recommendations generated successfully!", "success");
    } catch (err) {
      console.error("Error generating recommendations:", err);
      setError("Failed to generate recommendations. Please try again.");
      toast("Failed to generate recommendations. Please try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectProject = (idea, recs) => {
    setProjectIdea(idea);
    setRecommendations(recs);
    toast("Project loaded from history", "info");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:from-gray-800 dark:to-gray-900">
      <ToastContainer />
      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
              AI Project Recommender
            </h1>
            <button
              onClick={() => setSearchOpen(true)}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm text-gray-600 dark:text-gray-300"
              title="Search (Ctrl+K)"
              aria-label="Open search"
            >
              🔍 Search
            </button>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Transform your project ideas into reality with AI-powered recommendations, 
            improvements, and expert guidance from our mini consulting bot.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Project Input Section */}
          <div className="lg:col-span-2">
            <ProjectInput 
              onSubmit={handleProjectSubmit}
              isLoading={isLoading}
            />
            
            {recommendations && (
              <AIRecommendations 
                recommendations={recommendations}
                projectIdea={projectIdea}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <RecentProjects onSelectProject={handleSelectProject} />
            <RelatedProjects projectType={recommendations?.projectType} />
            <ConsultingBot projectContext={projectIdea} />
          </div>
        </div>
      </div>
    </div>
  );
}
