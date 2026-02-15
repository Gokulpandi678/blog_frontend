import React from 'react'

const FormError = ({children}) => {
  return (
    <p className='text-red'>
        {children}
    </p>
  )
}

export default FormError