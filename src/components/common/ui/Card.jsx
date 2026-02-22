import React from 'react'

const Card = ({children}) => {
  return (
    <div className='relative shadow-2xl rounded dark:shadow-none '>
        {children}
    </div>
  )
}

export default Card