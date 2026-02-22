import AuthForm from '../../components/auth/AuthForm';
import { useNavigate } from 'react-router-dom';
import LoginBanner from '../../components/auth/LoginBanner';
import useLogin from '../../hooks/auth/useLogin';

const Login = () => {

  const navigate = useNavigate();
  const { inputFields, handleSubmit, isLoading } = useLogin();
  
  return (
    <div className='h-screen flex justify-center items-center'>
      <AuthForm
        handleSubmit={handleSubmit}
        inputs={inputFields}
        type="login"
        navigateTo={() => navigate("/register")}
        isLoading = {isLoading}
      />
      <LoginBanner />
    </div>
  );
};

export default Login;
