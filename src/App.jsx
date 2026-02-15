import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css'
import ErrorBoundary from './components/common/ErrorBoundary'
import Login from './pages/auth/Login';
import Home from './pages/dashboard/Home';
import Register from './pages/auth/Register';
import ThemeButton from './components/common/theme/ThemeButton';
import { useProfileApi } from './hooks/api/auth/useAuthQuery';
import VerifyOtp from './pages/auth/VerifyOtp';
import { Toaster } from 'react-hot-toast';
import OAuthCallback from './pages/auth/OAuthCallback';
import LogoutButton from './components/auth/LogoutButton';

const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return token ? true : false;
}

const PrivateRoute = ({ children }) => {
  const { error, isLoading } = useProfileApi();
  const status = error?.response?.status;
  
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (status === 401 || status === 403) {
    return <Navigate to="/login" />;
  }

  return children;
};


function App() {

  return (
    <ErrorBoundary>
      <Toaster position='top-center'/>
      <div className='flex items-center justify-end'>
      <LogoutButton />
      <ThemeButton />
      </div>
      <Routes>

        {/* public routes */}
        <Route path='/login' element={isAuthenticated() ? <Navigate to='/' /> : <Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/verify-otp' element={<VerifyOtp />} />
        <Route path='/oauth/callback' element={<OAuthCallback />}/>

        {/* private routes */}
        <Route path='/' element={<PrivateRoute><Home /></PrivateRoute>} />

      </Routes>
    </ErrorBoundary>
  )
}

export default App
