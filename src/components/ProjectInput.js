"use client";

import { useState } from "react";

const EXAMPLE_PROJECTS = [
  "I want to build an e-commerce platform for selling handmade crafts with secure payment processing and inventory management",
  "I'm planning a SaaS tool for project management with real-time collaboration features for remote teams",
  "I want to create a social media app focused on photography sharing with filters and community features",
  "I'm building a learning management system for online courses with video playback and progress tracking"
];

export default function ProjectInput({ onSubmit, isLoading }) {
  const [idea, setIdea] = useState("");
  const [showExamples, setShowExamples] = useState(false);
  const maxLength = 1000;
  const minLength = 10;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (idea.trim().length >= minLength) {
      onSubmit(idea.trim());
    }
  };

  const handleExampleClick = (example) => {
    setIdea(example);
    setShowExamples(false);
  };

  const characterCount = idea.length;
  const isNearLimit = characterCount > maxLength * 0.8;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Share Your Project Idea
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Describe your project and get AI-powered recommendations
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="project-idea" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Project Description
            </label>
            <div className="flex items-center gap-2">
              <span className={`text-xs ${isNearLimit ? 'text-orange-500' : characterCount > maxLength ? 'text-red-500' : 'text-gray-500'}`}>
                {characterCount}/{maxLength}
              </span>
              {characterCount < minLength && (
                <span className="text-xs text-gray-400">(min {minLength})</span>
              )}
            </div>
          </div>
          <textarea
            id="project-idea"
            value={idea}
            onChange={(e) => {
              if (e.target.value.length <= maxLength) {
                setIdea(e.target.value);
              }
            }}
            placeholder="Describe your project idea in detail... (e.g., 'I want to build a task management app for remote teams with real-time collaboration features')"
            className={`w-full h-32 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none ${
              characterCount > maxLength 
                ? 'border-red-500 dark:border-red-500' 
                : 'border-gray-300 dark:border-gray-600'
            }`}
            disabled={isLoading}
            required
            aria-label="Project description"
            aria-invalid={characterCount > maxLength || characterCount < minLength}
          />
          {characterCount > maxLength && (
            <p className="mt-1 text-xs text-red-500">Character limit exceeded. Please shorten your description.</p>
          )}
          {characterCount > 0 && characterCount < minLength && (
            <p className="mt-1 text-xs text-orange-500">Please provide more details (at least {minLength} characters).</p>
          )}
          <button
            type="button"
            onClick={() => setShowExamples(!showExamples)}
            className="mt-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            {showExamples ? "Hide" : "Show"} example projects
          </button>
          {showExamples && (
            <div className="mt-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg space-y-2">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Example projects:</p>
              {EXAMPLE_PROJECTS.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleExampleClick(example)}
                  className="block w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 p-2 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="submit"
            disabled={isLoading || !idea.trim() || idea.trim().length < minLength || idea.length > maxLength}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
            aria-label="Submit project idea"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Analyzing...
              </div>
            ) : (
              "Get AI Recommendations"
            )}
          </button>
          
          <button
            type="button"
            onClick={() => setIdea("")}
            disabled={isLoading}
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Clear
          </button>
        </div>
      </form>

      {isLoading && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-center">
            <div className="animate-pulse flex space-x-1">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            </div>
            <span className="ml-3 text-blue-700 dark:text-blue-300">
              AI is analyzing your project idea...
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
