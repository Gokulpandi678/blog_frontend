import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css'
import ErrorBoundary from './components/server/ErrorBoundary'
import Login from './pages/auth/Login';
import Home from './pages/dashboard/Home';
import Register from './pages/auth/Register';
import { useProfileApi } from './hooks/api/auth/useAuthQuery';
import VerifyOtp from './pages/auth/VerifyOtp';
import { Toaster } from 'react-hot-toast';
import OAuthCallback from './pages/auth/OAuthCallback';
import ServerDown from './components/server/ServerDown';
import Navbar from './layouts/Navbar';
import BlogEditingPage from './pages/blog/BlogEditingPage';

const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return token ? true : false;
}

const PrivateRoute = ({ children }) => {
  const { error, isLoading } = useProfileApi();
  const status = error?.response?.status;
  const isNetworkError = error && !error.response;

  if (isNetworkError) {
    return <ServerDown />;
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (status === 401 || status === 403 || status === 500) {
    return <Navigate to="/login" />;
  }

  return children;
};


function App() {

  return (
    <div className='m-2 font-serif'>
      <ErrorBoundary>
        <Toaster position='top-center' />
        <Navbar />
        <Routes>

          {/* public routes */}
          <Route path='/login' element={isAuthenticated() ? <Navigate to='/' /> : <Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/verify-otp' element={<VerifyOtp />} />
          <Route path='/oauth/callback' element={<OAuthCallback />} />

          {/* private routes */}
          <Route path='/' element={<PrivateRoute><Home /></PrivateRoute>} />
          <Route path='/write-blog' element={<BlogEditingPage />}/>

        </Routes>
      </ErrorBoundary>
    </div>
  )
}

export default App
