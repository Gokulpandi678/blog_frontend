import { useEffect, useState } from "react";
import Logo from '../components/navbar/Logo';
import LogoutButton from "../components/auth/LogoutButton";
import ThemeButton from "../components/common/theme/ThemeButton";
import useAuth from '../hooks/auth/useAuth'
import NavActions from "../components/navbar/NavActions";

const Navbar = () => {

    const { isAuthenticated } = useAuth();
    const [showNavbar, setShowNavbar] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY) {
                setShowNavbar(false);
            } else {
                setShowNavbar(true);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, [lastScrollY]);

    if (!isAuthenticated) {
        return <div></div>
    }

    return (
        <div
            className={`
                fixed top-0 left-0 w-full
                flex justify-between py-2 px-3 items-center
                border-b-2 border-b-primary
                transition-transform duration-300 ease-in-out
                ${showNavbar ? "translate-y-0" : "-translate-y-full"}
            `}
        >
            <div className='w-40'>
                <Logo />
            </div>

            <div>
                <NavActions />
            </div>
        </div>
    );
};

export default Navbar;
