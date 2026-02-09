import React from 'react'
import Message from './Message'

const Messages = () => {
  return (
    <div 
      style={{ height: "calc(100vh - 140px)" }}
      className="overflow-y-auto px-4 py-4 bg-[#0b141a] scrollbar-custom"
    >
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
      <Message />
    </div>
  )
}

export default Messages