"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, FileText, Users, Layers, CheckSquare, Star } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { storage } from "@/utils/storage";

/**
 * @typedef {Object} SearchResult
 * @property {string} id
 * @property {string} title
 * @property {"requirement"|"client"|"feature"|"epic"} type
 * @property {string=} description
 * @property {string} route
 */

/**
 * @param {{ open: boolean, onOpenChange: (open: boolean) => void }} props
 */
export function GlobalSearch({ open, onOpenChange }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const latestRequestIdRef = useRef(0);
  const router = useRouter();

  // Clear search when dialog closes
  useEffect(() => {
    if (!open) {
      setSearchQuery("");
      setDebouncedQuery("");
      setResults([]);
      setLoading(false);
    }
  }, [open]);

  // Keyboard shortcut: Ctrl/Cmd + K
  useEffect(() => {
    const down = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  // Debounce the input value
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery.trim()), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Handle search
  useEffect(() => {
    // If no query, clear and stop
    if (!debouncedQuery) {
      setResults([]);
      setLoading(false);
      return;
    }

    let isActive = true;
    const requestId = ++latestRequestIdRef.current;
    setLoading(true);

    // Simulate async search with local storage
    setTimeout(() => {
      if (!isActive || requestId !== latestRequestIdRef.current) return;

      try {
        /** @type {SearchResult[]} */
        const next = [];

        // Search kanban cards (requirements)
        const kanbanResults = storage.searchKanbanCards(debouncedQuery);
        next.push(
          ...kanbanResults.map((r) => ({
            id: r.id,
            title: r.title,
            type: "requirement",
            description: r.description || undefined,
            route: "/requirements/board",
          }))
        );

        // Search clients
        const clientResults = storage.searchClients(debouncedQuery);
        next.push(
          ...clientResults.map((c) => ({
            id: c.id,
            title: c.company_name,
            type: "client",
            description: c.notes || undefined,
            route: "/clients",
          }))
        );

        // Search features
        const featureResults = storage.searchFeatures(debouncedQuery);
        next.push(
          ...featureResults.map((f) => ({
            id: f.id,
            title: f.title,
            type: "feature",
            description: f.description ? String(f.description) : undefined,
            route: "/features",
          }))
        );

        // Search epics
        const epicResults = storage.searchEpics(debouncedQuery);
        next.push(
          ...epicResults.map((e) => ({
            id: e.id,
            title: e.title,
            type: "epic",
            description: e.description ? String(e.description) : undefined,
            route: "/epics",
          }))
        );

        // Search saved recommendations/projects
        const savedRecommendations = storage.getRecommendations();
        const lowerQuery = debouncedQuery.toLowerCase();
        const recommendationResults = savedRecommendations
          .filter((rec) => 
            rec.projectIdea.toLowerCase().includes(lowerQuery) ||
            rec.recommendations?.projectType?.toLowerCase().includes(lowerQuery)
          )
          .slice(0, 5)
          .map((rec) => ({
            id: rec.id,
            title: rec.projectIdea,
            type: "recommendation",
            description: `${rec.recommendations?.projectType || 'Project'} • ${rec.recommendations?.complexity || 'N/A'}/5.0 complexity`,
            route: "#",
            data: rec
          }));

        next.push(...recommendationResults);

        if (!isActive || requestId !== latestRequestIdRef.current) return;
        setResults(next);
      } catch (err) {
        if (isActive && requestId === latestRequestIdRef.current) {
          console.error("Search error:", err);
        }
      } finally {
        if (isActive && requestId === latestRequestIdRef.current) {
          setLoading(false);
        }
      }
    }, 200);

    return () => {
      isActive = false;
    };
  }, [debouncedQuery]);

  // Icon selector
  const getIcon = (type) => {
    switch (type) {
      case "requirement":
        return <CheckSquare className="w-4 h-4" />;
      case "client":
        return <Users className="w-4 h-4" />;
      case "feature":
        return <Layers className="w-4 h-4" />;
      case "epic":
        return <FileText className="w-4 h-4" />;
      case "recommendation":
        return <Star className="w-4 h-4" />;
      default:
        return <Search className="w-4 h-4" />;
    }
  };

  // Handle selection (for now just show a message, could navigate to a page)
  const handleSelect = (result) => {
    // Since we don't have actual pages, we'll just close the dialog
    // In a real app, you'd navigate: router.push(result.route);
    console.log("Selected:", result);
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder="Search requirements, clients, features, epics, saved projects..."
        value={searchQuery}
        onValueChange={setSearchQuery}
      />
      <CommandList>
        <CommandEmpty>
          {!searchQuery.trim()
            ? "Type to search"
            : loading
              ? "Searching..."
              : "No results found."}
        </CommandEmpty>
        {results.length > 0 && (
          <CommandGroup heading="Results">
            {results.map((result) => (
              <CommandItem
                key={`${result.type}-${result.id}`}
                onSelect={() => handleSelect(result)}
                className="flex items-start gap-3 p-3 cursor-pointer"
              >
                <div className="mt-0.5">{getIcon(result.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 dark:text-white">{result.title}</div>
                  {result.description && (
                    <div className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-1">{result.description}</div>
                  )}
                  <div className="text-xs text-gray-400 dark:text-gray-500 mt-1 capitalize">{result.type}</div>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}

export default GlobalSearch;


