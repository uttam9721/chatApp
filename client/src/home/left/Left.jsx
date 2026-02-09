import React from 'react'
import Search from './Search';
import Users from './Users';

const Left = () => {
  return (
    <div className='w-[30%] bg-[#111b21] text-white flex flex-col'>
      <h1 className='font-bold text-xl p-4 bg-[#202c33]'>Chats</h1>
      <div className='px-3 py-2'>
        <Search />
      </div>
      <div className='border-t border-[#2a3942]'>
        <Users />
      </div>
    </div>
  )
}

export default Left;