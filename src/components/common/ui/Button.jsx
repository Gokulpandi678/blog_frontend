import React from 'react'

const Button = ({
    name,
    variant = "primary",
    onClick,
    isLoading = false
}) => {

    const bgColor = () => {
        switch (variant) {
            case "primary":
                return "bg-accent text-accent-foreground";
            case "secondary":
                return "bg-background";
        }
    }



    return (
        <button
            className={`px-3 py-1.5 rounded cursor-pointer ${bgColor()}`}
            onClick={onClick}
        >
            {!isLoading ? name :
                <div class="flex justify-center items-center">
                    <div class="w-7 h-7 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            }</button>
    )
}

export default Button