import React from 'react'

const FilterButtons = ({ filterType, setFilterType }) => {
  return (
    <div className="flex justify-center gap-4 mb-6">
      {["All", "Present", "Absent"].map((type) => (
        <button
          key={type}
          onClick={() => setFilterType(type)}
          className={`px-4 py-2 rounded ${
            filterType === type
              ? "bg-blue-600 text-white"
              : "bg-white border"
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;