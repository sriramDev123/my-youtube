import React from "react";
import { MENU_LOGO, YOUTUBE_LOGO, USER_LOGO } from "../utils/constants";
import { useDispatch } from "react-redux";
import { isOpen } from "../utils/navSlice";

const Header = () => {
  const dispatch = useDispatch();

  const handleSideMenuBar = () => {
    dispatch(isOpen());
  };

  return (
    <div className="grid grid-flow-col p-2 m-2">
      <div className="flex col-span-1 ">
        <img
          className=" hover:bg-gray-400 m-2 h-7 cursor-pointer "
          onClick={handleSideMenuBar}
          src={MENU_LOGO}
          alt="menu-logo"
        />
        <img className=" m-2 h-6" src={YOUTUBE_LOGO} alt="youtube-logo" />
      </div>
      <div className="col-span-10 px-10 text-center relative right-18">
        <input
          className="border-1 p-2 border-gray-400 w-1/2 rounded-l-full "
          type="text"
          placeholder="Search"
        />
        <buttton className="text-2xl border-1 pb-1.5 pl-2 pr-5 rounded-r-3xl border-gray-400 cursor-pointer hover:bg-gray-200">
          🔍
        </buttton>
      </div>
      <div className="col-span-1">
        <img className="h-8" src={USER_LOGO} alt="user-logo" />
      </div>
    </div>
  );
};

export default Header;
