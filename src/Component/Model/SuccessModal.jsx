import React from "react";

export default function SuccessModal({
  open,
  title,
  message,
  buttonText,
  onClose,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-white w-[90%] max-w-md rounded-xl shadow-lg p-8 text-center">
        
        {/* Check Icon */}
        <div className="flex items-center justify-center mb-4">
          <div className="h-16 w-16 rounded-full border-2 border-green-300 flex items-center justify-center">
            <svg
              className="h-8 w-8 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          {title}
        </h2>

        {/* Message */}
        <p className="text-sm text-gray-400 mb-6">
          {message}
        </p>

        {/* Button */}
        <button
          onClick={onClose}
          className="px-8 py-2 rounded-md bg-sky-400 text-white text-sm font-medium hover:bg-sky-500 transition"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
