import React from 'react'

const Navbar = () => {
  return (
    <div>
        
         <div className='flex bg-slate-800 h-16 px-16 py-4 items-center  '>
        <h1 className='text-2xl text-green-500 font-bold '>Employee Management System</h1>
        <div className='space-x-4 ml-auto'>
          <a className="hover:text-blue-800 text-[18px]" href=''> Home</a>
          <a className="hover:text-blue-800 text-[18px]" href="">profile</a>
          <a className="hover:text-blue-800 text-[18px  ]" href="">Logout</a>
        </div>

      </div>
    </div>
  )
}

export default Navbar