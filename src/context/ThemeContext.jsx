import { createContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => setDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const movieReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), title: action.payload, watched: false }];

    case "TOGGLE":
      return state.map((movie) =>
        movie.id === action.payload
          ? { ...movie, watched: !movie.watched }
          : movie
      );

    case "REMOVE":
      return state.filter((movie) => movie.id !== action.payload);

    default:
      return state;
  }
};
