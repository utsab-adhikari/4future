"use client";

export default function LoadingUI() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      {/* Logo with pulse animation */}
      <div className="animate-pulse">
        <div className="h-66 w-66 rounded-md flex items-center justify-center text-white font-bold text-2xl">
          <img src="/EntranceSetu.png"/>
        </div>
      </div>

      {/* Spinner with gradient */}
      <div className="relative w-16 h-16">
        <div className="w-16 h-16 border-4 border-indigo-100 rounded-full"></div>
        <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent border-b-transparent rounded-full animate-spin absolute top-0 left-0"></div>
      </div>

      {/* Loading text */}
      <p className="mt-6 text-gray-600 text-lg font-medium">
        Preparing your learning journey...
      </p>
      
      {/* Optional: Subtle progress indicator */}
      <div className="mt-4 w-48 bg-gray-200 rounded-full h-1.5">
        <div className="bg-indigo-600 h-1.5 rounded-full animate-pulse" style={{ width: '45%' }}></div>
      </div>
    </div>
  );
}