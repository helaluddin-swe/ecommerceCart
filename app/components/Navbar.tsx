"use client"
import Link from 'next/link'
import React from 'react'
import { useClerk, UserButton, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { ShoppingCart } from 'lucide-react'

const Navbar = () => {
    const {user}=useUser()
    const clerk=useClerk()
    const router=useRouter()
  return (
    <div className='flex bg-red-600 justify-between p-4'>
      <Link href={"/"}> DestinationCart</Link>
      {!user? ( <button onClick={()=>clerk.openSignIn({})}>Login</button>):(
        <UserButton>
            <UserButton.MenuItems>
                <UserButton.Action labelIcon={<ShoppingCart size={16}/>} label='cart' onClick={()=>router.push("/cart")}  />
            </UserButton.MenuItems>
        </UserButton>
      )}
     
    </div>
  )
}

export default Navbar
