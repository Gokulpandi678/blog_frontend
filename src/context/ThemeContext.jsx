import { createContext, useLayoutEffect, useState } from "react";

export const ThemeContext = createContext(null);

export const ThemeContextProvider = ({children}) => {

  const [theme, setTheme] = useState(() => {
    const theme = localStorage.getItem("theme");
    return theme ? theme : "light";
  })
  
  useLayoutEffect(() => {
    document.documentElement.classList.add(theme);
  },[])
  
  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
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