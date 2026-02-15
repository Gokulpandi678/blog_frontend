import React from 'react'
import InputField from '../common/ui/InputField'
import Button from '../common/ui/Button'
import { useNavigate } from 'react-router-dom'

const LoginForm = ({
    handleSubmit,
    inputs
}) => {

    const navigate = useNavigate();

    return (
        <div className='flex flex-col items-center gap-8 w-75'>
            <div>
                <h1>Login – Access Your Blog Account</h1>
                <h5>Log in to your blog account to manage posts and comment on articles.</h5>
            </div>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                {
                    inputs.map((field) => <InputField key={field.label} label={field.label} value={field.value} onChange={field.onChange} name={field.name}/>)
                }
                <Button name="Login"/>
            </form>

            <div>
                <h5>Don't have an account? <span className='text-accent cursor-pointer' onClick={() => navigate("/register")}>Register</span></h5>
            </div>
        </div>
    )
}

export default LoginForm