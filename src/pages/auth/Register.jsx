import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import AuthForm from '../../components/auth/AuthForm';
import LoginBanner from '../../components/auth/LoginBanner';
import { useRegisterApi } from '../../hooks/api/auth/useAuthMutation';

const Register = () => {
  const navigate = useNavigate();
  const register = useRegisterApi();

  const [loginData, setLoginData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleSubmit = (e) => {
    e.preventDefault();
    register.mutate(loginData);

  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log("name:", name, " value: ", value);
    setLoginData(prev => ({ ...prev, [name]: value }));
  }

  const inputs = [
    {
      label: "Name",
      name: "name",
      value: loginData.name,
      onChange: handleInputChange
    }, {
      label: "Email",
      name: "email",
      value: loginData.email,
      onChange: handleInputChange
    }, {
      label: "Password",
      name: "password",
      value: loginData.password,
      onChange: handleInputChange
    }
  ]

  return (
    <div className='h-screen flex justify-center items-center font-serif'>
      <AuthForm handleSubmit={handleSubmit} inputs={inputs} type="register" navigateTo={() => navigate("/login")} />
      <LoginBanner />
    </div>
  )
}

export default Register