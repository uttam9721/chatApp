import React from "react";
import User from "./User";

const Users = () => {
  return (
    <div 
      style={{ maxHeight: "calc(100vh - 180px)" }}
      className="overflow-y-auto scrollbar-custom"
    >
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
      <User />
    </div>
  );
};

export default Users;