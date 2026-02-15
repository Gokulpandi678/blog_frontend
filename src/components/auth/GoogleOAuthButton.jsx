const GoogleOAuthButton = () => {

    const handleGoogleLogin = () => {
        window.location.href = "http://localhost:9037/oauth/google/login";
    };

    return (
        <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex items-center justify-center cursor-pointer gap-2 w-full border-2 border-border rounded p-2 hover:border-accent transition-colors font-serif"
        >
            <img
                src="https://www.google.com/favicon.ico"
                alt="Google"
                className="w-5 h-5"
            />
            Continue with Google
        </button>
    );
};

export default GoogleOAuthButton;