import React from "react";
import { FiSend, FiSmile } from "react-icons/fi";
import { BsPaperclip } from "react-icons/bs";

const Input = () => {
  return (
    <div className="w-full bg-[#202c33] px-4 py-3 flex items-center gap-3">
      
      {/* Emoji */}
      <button className="text-gray-400 hover:text-white transition">
        <FiSmile size={22} />
      </button>

      {/* Attachment */}
      <button className="text-gray-400 hover:text-white transition">
        <BsPaperclip size={20} />
      </button>

      {/* Text Input */}
      <input
        type="text"
        placeholder="Type a message"
        className="
          flex-1
          bg-[#111b21]
          text-white
          text-sm
          rounded-lg
          px-4
          py-2
          outline-none
          placeholder:text-gray-400
        "
      />

      {/* Send */}
      <button className="text-green-500 hover:text-green-400 transition">
        <FiSend size={22} />
      </button>
    </div>
  );
};

export default Input;
