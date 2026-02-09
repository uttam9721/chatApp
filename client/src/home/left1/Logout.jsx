import React from "react";
import { FiLogOut } from "react-icons/fi";

const Logout = () => {
  return (
    <div className="w-[4%] h-screen bg-[#0b141a] flex items-end justify-center pb-6">
      
      <button
        className="
        cursor-pointer
          p-3
          rounded-full
          text-gray-400
          hover:bg-[#202c33]
          hover:text-red-500
          transition
        "
        title="Logout"
      >
        <FiLogOut size={20} />
      </button>

    </div>
  );
};

export default Logout;
