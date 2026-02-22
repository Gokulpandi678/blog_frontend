import React, { useContext } from 'react'
import { ThemeContext } from '../../../context/ThemeContext';
import { SunIcon } from './SunIcon';
import { MoonIcon } from './MoonIcon';

const ThemeButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className='cursor-pointer'>
      {
        theme === "dark" ? <SunIcon /> : <MoonIcon />
      }
      </button>
  )
}

export default ThemeButton