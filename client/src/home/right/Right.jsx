import React from 'react'
import ChatHeader from './ChatHeader';
import Messages from './Messages';
import Input from './Input';

const Right = () => {
  return (
    <div className='w-[70%] bg-[#0b141a] text-white flex flex-col'>
      <ChatHeader />
      <Messages />
      <Input />
    </div>
  )
}

export default Right