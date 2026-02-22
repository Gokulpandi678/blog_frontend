import logo from '../../assets/logo.png'
import logo_dark from '../../assets/logo_dark.png'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeContext'

const Logo = () => {

    const { theme } = useContext(ThemeContext);
    const isLightMode = theme === "light";

    return (
        <img
            src={isLightMode ? logo : logo_dark}
            alt="Logo"
            className="h-10 w-auto"
        />
    )
}

export default Logo