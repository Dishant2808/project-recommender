"use client";

import { createContext, useContext, useEffect } from "react";

const CommandContext = createContext(null);

export function CommandDialog({ open, onOpenChange, children }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <CommandContext.Provider value={{ onOpenChange }}>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
        <div className="fixed inset-0 bg-black/50" onClick={() => onOpenChange(false)} />
        <div className="relative z-50 w-full max-w-lg bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 max-h-[60vh] flex flex-col">
          {children}
        </div>
      </div>
    </CommandContext.Provider>
  );
}

export function CommandInput({ placeholder, value, onValueChange }) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 p-4">
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="w-full bg-transparent outline-none text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
        autoFocus
      />
    </div>
  );
}

export function CommandList({ children }) {
  return (
    <div className="overflow-y-auto flex-1 p-2">
      {children}
    </div>
  );
}

export function CommandEmpty({ children }) {
  return (
    <div className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
      {children}
    </div>
  );
}

export function CommandGroup({ heading, children }) {
  return (
    <div className="mb-4">
      {heading && (
        <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
          {heading}
        </div>
      )}
      <div className="space-y-1">
        {children}
      </div>
    </div>
  );
}

export function CommandItem({ children, onSelect, className = "" }) {
  const { onOpenChange } = useContext(CommandContext);
  
  const handleClick = () => {
    onSelect?.();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      className={`px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${className}`}
    >
      {children}
    </div>
  );
}

