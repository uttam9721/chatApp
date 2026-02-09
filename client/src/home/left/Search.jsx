import React from 'react'

const Search = () => {
  return (
    <div>
      <form action="" className='relative'>
        <input 
          type="search" 
          placeholder="Search or start new chat" 
          className='w-full bg-[#202c33] text-sm text-white rounded-lg px-4 py-2 pl-12 outline-none placeholder:text-gray-400'
        />
        <svg 
          className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24"
        >
          <g
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </g>
        </svg>
      </form>
    </div>
  )
}

export default Search