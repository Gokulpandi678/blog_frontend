import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { storage } from "../../utils/storage";
import toast from "react-hot-toast";

const OAuthCallback = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        const token = searchParams.get("token");
        const error = searchParams.get("error");

        if (error) {
            toast.error("Google login failed. Please try again.");
            navigate("/login", { replace: true });
            return;
        }

        if (token) {
            storage.setToken(token);
            // queryClient.invalidateQueries({  queryKey: queryKeys.auth.profile() });
            toast.success("Logged in with Google!");
            navigate("/", { replace: true });
        } else {
            navigate("/login", { replace: true });
        }
    }, []);

    return (
        <div className="h-screen flex justify-center items-center font-serif">
            <p className="text-border">Signing you in...</p>
        </div>
    );
};

export default OAuthCallback;