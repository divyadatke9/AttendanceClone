import React from "react";

export default function Button({
  label = "Submit",
  type = "button",
  disabled = false,
  onClick, // ✅ 1. accept onClick
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick} // ✅ 2. pass onClick
      className="
        w-full
        h-11
        rounded-lg
        bg-indigo-600
        text-white
        text-sm
        font-medium
        flex
        items-center
        justify-center
        transition
        disabled:opacity-60
        disabled:cursor-not-allowed
      "
    >
      {label}
    </button>
  );
}
