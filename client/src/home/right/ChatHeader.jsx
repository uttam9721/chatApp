import React from 'react'

const ChatHeader = () => {
  return (
    <div className='bg-[#202c33] px-4 py-3 border-b border-[#2a3942]'>
      <div className='flex space-x-4 items-center'>
        <div className="avatar online">
          <div className="w-12 rounded-full">
            <img src="https://img.daisyui.com/images/profile/demo/gordon@192.webp" />
          </div>
        </div>
        <div>
          <h1 className='text-base font-medium'>Uttam Maurya</h1>
          <span className='text-xs text-gray-400'>Online</span>
        </div>
      </div>
    </div>
  )
}

export default ChatHeader;