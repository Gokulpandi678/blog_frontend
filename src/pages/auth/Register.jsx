import { useNavigate } from 'react-router-dom';
import AuthForm from '../../components/auth/AuthForm';
import LoginBanner from '../../components/auth/LoginBanner';
import useRegister from '../../hooks/auth/useRegister';

const Register = () => {
  const navigate = useNavigate();
  const { inputFields, handleSubmit, isLoading} = useRegister();

  return (
    <div className='h-screen flex justify-center items-center font-serif'>
      <AuthForm 
        handleSubmit={handleSubmit} 
        inputs={inputFields} 
        type="register" 
        navigateTo={() => navigate("/login")} 
        isLoading={isLoading}
      />
      <LoginBanner />
    </div>
  )
}

export default Register