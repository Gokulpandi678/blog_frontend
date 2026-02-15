import React from 'react'
import banner from '../../assets/login-helper.jpg'

const LoginBanner = () => {
  return (
    <div className='w-[700px]'>
        <img src={banner} alt="login banner" className='rounded-full'/>
    </div>
  )
}

export default LoginBanner