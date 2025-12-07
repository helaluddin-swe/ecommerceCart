import React from 'react'
import Navbar from '../components/Navbar'


const PublicLayout = ({children}:{children:React.ReactNode}) => {
  return (
    <div className='w-full h-full'>
        <Navbar/>
      {children}
    </div>
  )
}

export default PublicLayout
