import React from "react";

const SuccessAlert = ({ title, message }) => {
  return (
    <div
      className="flex items-center justify-between gap-4 p-4 text-green-700 border rounded border-green-900/10 bg-green-50 fixed top-5 shadow-md"
      role="alert"
    >
      <div className="flex items-center gap-4">
        <span className="p-2 text-white bg-green-600 rounded-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </span>
        <p>
          <strong className="text-sm font-medium">{title}</strong>
          <span className="block text-xs opacity-90">
            {message}
          </span>
        </p>
      </div>
    </div>
  );
};

export default SuccessAlert;
