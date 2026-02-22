import { createContext, useLayoutEffect, useState } from "react";
import { storage } from "../utils/storage";

export const ThemeContext = createContext(null);

export const ThemeContextProvider = ({children}) => {

  const [theme, setTheme] = useState(() => {
    const theme = storage.getTheme();
    return theme ? theme : "light";
  })
  
  useLayoutEffect(() => {
    document.documentElement.classList.add(theme);
  },[])
  
  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    storage.setTheme(theme);
    setTheme(theme);
  }

  const values = {
    toggleTheme,
    theme
  }

  return (
    <ThemeContext.Provider value={values}>
      {children}
    </ThemeContext.Provider>
  )
}