import { useReducer, useRef, useContext, useMemo, useCallback } from "react";
import MovieItem from "./components/MovieItem";
import MovieStats from "./components/MovieStats";
import { ThemeContext } from "./context/ThemeContext";

const movieReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), title: action.payload, watched: false }];
    case "TOGGLE":
      return state.map((m) =>
        m.id === action.payload ? { ...m, watched: !m.watched } : m
      );
    case "REMOVE":
      return state.filter((m) => m.id !== action.payload);
    default:
      return state;
  }
};

export default function App() {
  const [movies, dispatch] = useReducer(movieReducer, []);
  const inputRef = useRef();
  const { dark, toggleTheme } = useContext(ThemeContext);

  const addMovie = useCallback(() => {
    if (!inputRef.current.value.trim()) return;
    dispatch({ type: "ADD", payload: inputRef.current.value });
    inputRef.current.value = "";
    inputRef.current.focus();
  }, []);

  const toggleMovie = useCallback(
    (id) => dispatch({ type: "TOGGLE", payload: id }),
    []
  );

  const removeMovie = useCallback(
    (id) => dispatch({ type: "REMOVE", payload: id }),
    []
  );

  const stats = useMemo(() => {
    const watched = movies.filter((m) => m.watched).length;
    return { total: movies.length, watched };
  }, [movies]);

  return (
    <div className={`${dark ? "dark" : ""}`}>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
        <div className="w-full max-w-md bg-gray-200 dark:bg-gray-800 p-6 rounded-xl shadow-xl">
          <h1 className="text-xl font-bold text-center mb-4">
            Favorite Movies
          </h1>

          <div className="flex gap-2 mb-4">
            <input
              ref={inputRef}
              placeholder="Add a movie..."
              className="flex-1 px-3 py-2 rounded border focus:outline-none text-black"
            />
            <button
              onClick={addMovie}
              className="px-3 py-2 bg-blue-500 text-white rounded"
            >
              Add
            </button>
            <button
              onClick={toggleTheme}
              className="px-3 py-2 bg-green-500 text-white rounded text-xs"
            >
              {dark ? "Light Theme" : "Dark Theme"}
            </button>
          </div>

          <div className="space-y-2">
            {movies.map((movie) => (
              <MovieItem
                key={movie.id}
                movie={movie}
                onToggle={toggleMovie}
                onRemove={removeMovie}
              />
            ))}
          </div>

          <MovieStats total={stats.total} watched={stats.watched} />
        </div>
      </div>
    </div>
  );
}
