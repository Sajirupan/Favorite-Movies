import React from "react";

const MovieItem = ({ movie, onToggle, onRemove }) => {
  return (
    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded-lg shadow">
      <span
        className={`${
          movie.watched ? "line-through text-gray-400" : ""
        }`}
      >
        {movie.title}
      </span>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(movie.id)}
          className="px-2 py-1 text-xs rounded bg-yellow-400 text-black"
        >
          {movie.watched ? "Unwatch" : "Watched"}
        </button>

        <button
          onClick={() => onRemove(movie.id)}
          className="px-2 py-1 text-xs rounded bg-red-500 text-white"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default React.memo(MovieItem);
