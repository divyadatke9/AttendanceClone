import React from "react";

export default function InputFileld({
  label,
  type = "text",
  placeholder = "",
  name,
  disabled = false,
}) {
  return (
    <div className="w-full flex flex-col gap-1">
      
      {/* Label */}
      {label && (
        <label className="text-sm text-gray-700">
          {label}
        </label>
      )}

      {/* Input */}
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        disabled={disabled}
        className="
          w-full
          bg-transparent
          border-0
          border-b
          border-gray-300
          py-2
          text-sm text-gray-800
          placeholder:text-gray-400
          outline-none
          transition
          focus:border-blue-500
          disabled:opacity-60
          disabled:cursor-not-allowed
        "
      />
    </div>
  );
}
