import React from 'react'
import InputField from '../common/ui/InputField'
import Button from '../common/ui/Button'
import GoogleOAuthButton from './GoogleOAuthButton';

const AuthForm = ({
    handleSubmit,
    inputs,
    type,
    navigateTo,
    isLoading
}) => {

    const isLogin = type === "login";

    return (
        <div className='flex flex-col gap-8 w-[500px]'>
            <div>
                <h1>{isLogin ? "Login – Access Your Blog Account" : "Create Account – Start Blogging Today"}</h1>
                <h4>{isLogin ? "Log in to your blog account to manage posts and comment on articles." : "Join our blog platform for free and start sharing your ideas, stories, and knowledge with the world."}</h4>
            </div>

            <div className='flex flex-col gap-4 w-75'>
                <form className='flex flex-col gap-4'>
                    {
                        inputs.map((field) => <InputField 
                            key={field.label} 
                            label={field.label} 
                            value={field.value} 
                            onChange={field.onChange} 
                            name={field.name} 
                            error={field.error}
                            type={field.name === "password" ? "password" : "text"}
                        />)
                    }
                    <Button name={isLogin ? "Login" : "Register"} onClick={handleSubmit} isLoading = {isLoading}/>
                </form>

                <div>
                    <GoogleOAuthButton />
                </div>

                <h5 className='text-center'>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <span
                        className='text-accent cursor-pointer'
                        onClick={navigateTo}
                    >
                        {!isLogin ? "Login" : "Register"}
                    </span>
                </h5>
            </div>
        </div>
    )
}

export default AuthForm