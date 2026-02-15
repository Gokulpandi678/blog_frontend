import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css'
import ErrorBoundary from './components/common/ErrorBoundary'
import Login from './pages/auth/Login';
import Home from './pages/dashboard/Home';
import Register from './pages/auth/Register';
import ThemeButton from './components/common/theme/ThemeButton';
import { useProfileApi } from './hooks/api/auth/useAuth';
import VerifyOtp from './pages/auth/VerifyOtp';

const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return token ? true : false;
}

const PrivateRoute = ({ children }) => {
  const { error } = useProfileApi();
  const status = error?.response?.status;
  console.log(status)
  if(!!status || ( status > 400 && status < 500)){
    return <Navigate to='/login' />;
  }else{
    return children;
  }
}

function App() {

  return (
    <ErrorBoundary>
      <ThemeButton/>
        <Routes>

          {/* public routes */}
          <Route path='/login' element={isAuthenticated() ? <Navigate to='/' /> : <Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/verify-otp/:email' element={<VerifyOtp />}/>

          {/* private routes */}
          <Route path='/' element={<PrivateRoute><Home /></PrivateRoute>} />

        </Routes>
    </ErrorBoundary>
  )
}

export default App
