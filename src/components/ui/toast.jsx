"use client";

import { useState, useEffect } from "react";

let toastId = 0;
const listeners = new Set();

export function toast(message, type = "success") {
  const id = ++toastId;
  const toastData = { id, message, type };
  
  listeners.forEach((listener) => {
    listener(toastData);
  });
  
  return id;
}

export function useToast() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const listener = (toastData) => {
      setToasts((prev) => [...prev, toastData]);
      
      // Auto remove after 3 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toastData.id));
      }, 3000);
    };

    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return { toasts, removeToast };
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => {
        const bgColors = {
          success: "bg-green-500",
          error: "bg-red-500",
          info: "bg-blue-500",
          warning: "bg-yellow-500",
        };

        const icons = {
          success: "✓",
          error: "✕",
          info: "ℹ",
          warning: "⚠",
        };

        return (
          <div
            key={toast.id}
            className={`${bgColors[toast.type] || bgColors.success} text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 min-w-[300px] max-w-md animate-in slide-in-from-right`}
            role="alert"
          >
            <span className="text-xl font-bold">{icons[toast.type] || icons.success}</span>
            <p className="flex-1">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-white hover:text-gray-200 transition-colors"
              aria-label="Close notification"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}
