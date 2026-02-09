import React from 'react'

const User = () => {
  return (
    <div>
           <div className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-[#202c33] transition border-b border-white/5">

      {/* Avatar */}
      
      <div className="avatar">
        <div className="w-12 rounded-full">
          <img src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp" />
        </div>
      </div>

      {/* User Info */}
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h1 className="text-sm font-medium text-white">
            Uttam Maurya
          </h1>
          <span className="text-xs text-gray-400">
            10:35 PM
          </span>
        </div>

        <p className="text-xs text-gray-400 truncate">
          Hey, are you available?
        </p>
      </div>
    </div>
      
    </div>
  )
}

export default User
