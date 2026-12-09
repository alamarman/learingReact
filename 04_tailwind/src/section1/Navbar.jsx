import React from "react";

const Navbar = () => {
  return (
    <div className=" mx-15 flex items-center justify-between py-8 px 18">
      <h4 className="bg-black  text-white  px-5 py-3 rounded-full">
        Target Audience
      </h4>
      <button className="bg-gray-200 px-5 py-2 text-sm tracking-wider rounded-full uppercase">
        Digital Banking plateform
      </button>
    </div>
  );
};

export default Navbar;
