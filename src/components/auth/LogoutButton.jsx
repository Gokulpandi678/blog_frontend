import { useNavigate } from 'react-router-dom';
import { storage } from '../../utils/storage';
import Button from '../common/ui/Button';

const LogoutButton = () => {
    const navigate = useNavigate();

    const handleClick = async () => {

        storage.removeToken();
        storage.removeUser();

        try {

            await fetch("http://localhost:9037/oauth/google/logout", {
                method: "GET",
                credentials: "include",
                redirect: "manual",
            });
        } catch (ignore) {
            // ignore network errors, still proceed to login
        }


        navigate("/login");
    };

    return <Button name="Logout" onClick={handleClick} />;
};

export default LogoutButton;