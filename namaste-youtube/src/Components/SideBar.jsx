import React from "react";
import {
  HOME,
  MUSIC_LOGO,
  SHORTS,
  KIDS_LOGO,
  SUBSCRIPTIONS,
  PREMIUM_LOGO,
  USER_LOGO,
} from "../utils/constants";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import WatchPage from "./WatchPage";

const SideBar = () => {
  const isMenuOpen = useSelector((store) => store.nav.isMenuOpen);
  const location = useLocation();

  const isWatchPage = location.pathname.startsWith("/watch");

  if (isWatchPage) return null;

  return (
    <>
      {isMenuOpen ? (
        // -------- Expanded Sidebar --------
        <div className="p-8 w-48  h-60">
          <ul className="pb-2 ">
            <Link to="/">
              <li className="pb-2 flex items-center gap-2 text-l hover:bg-gray-100">
                <img className="h-8" src={HOME} alt="Home-Icon" />
                Home
              </li>
            </Link>
            <li className="pb-2 flex items-center gap-2 text-l hover:bg-gray-100">
              <img className="h-8" src={SHORTS} alt="Shorts-Icon" />
              Shorts
            </li>
            <li className="pb-2 flex items-center gap-2 text-l hover:bg-gray-100">
              <img
                className="h-7"
                src={SUBSCRIPTIONS}
                alt="Subscriptions-Icon"
              />
              Subscriptions
            </li>
          </ul>

          <h1 className="font-bold pt-2 border-t-2 border-gray-200 my-4">
            You
          </h1>
          <ul>
            <li className="pb-2 hover:bg-gray-100">History</li>
            <li className="pb-2 hover:bg-gray-100">Playlists</li>
            <li className="pb-2 hover:bg-gray-100">Watch Later</li>
            <li>Liked Videos</li>
          </ul>

          <h1 className="font-bold pt-2 border-t-2 border-gray-200 my-4">
            Explore
          </h1>
          <ul>
            <li className="pb-2 hover:bg-gray-100">Shopping</li>
            <li className="pb-2 hover:bg-gray-100">Music</li>
            <li className="pb-2 hover:bg-gray-100">Films</li>
            <li className="pb-2 hover:bg-gray-100">Live</li>
            <li className="pb-2 hover:bg-gray-100">Gaming</li>
            <li className="pb-2 hover:bg-gray-100">News</li>
            <li className="pb-2 hover:bg-gray-100">Sport</li>
            <li className="pb-2 hover:bg-gray-100">Courses</li>
            <li className="pb-2 hover:bg-gray-100">Fashion & beauty</li>
            <li className="pb-2 hover:bg-gray-100">Podcasts</li>
          </ul>

          <h1 className="font-bold pt-2 border-t-2 border-gray-200 my-2">
            More from YouTube
          </h1>
          <ul>
            <li className="pb-2 flex items-center gap-2 text-sm hover:bg-gray-100">
              <img className="h-7" src={PREMIUM_LOGO} alt="Premium-Icon" />
              YouTube Premium
            </li>
            <li className="pb-2 flex items-center gap-2 text-sm hover:bg-gray-100">
              <img className="h-7" src={MUSIC_LOGO} alt="Music-Icon" />
              YouTube Music
            </li>
            <li className="pb-2 flex items-center gap-2 text-sm hover:bg-gray-100">
              <img className="h-7" src={KIDS_LOGO} alt="Kids-Icon" />
              YouTube Kids
            </li>
          </ul>

          <ul className="border-t-2 border-gray-200 my-4">
            <li className="pb-2 hover:bg-gray-100">Settings</li>
            <li className="pb-2 hover:bg-gray-100">Report History</li>
            <li className="pb-2 hover:bg-gray-100">Help</li>
            <li className="pb-2 hover:bg-gray-100">Send feedback</li>
          </ul>

          <ul className="border-t-2 border-gray-200 my-4 text-xs leading-5">
            <li>
              About Press Copyright Contact us Creator Advertise Developers
            </li>
            <li>
              Terms Privacy Policy & Safety How YouTube works Test new features
            </li>
            <li className="text-gray-400 text-sm">© 2025 Google LLC</li>
          </ul>
        </div>
      ) : (
        // -------- Collapsed Sidebar --------
        <div className="p-3 w-20 h-screen shadow-lg">
          <ul className="pb-2 space-y-4">
            <Link to="/">
              <li className=" text-sm text-center hover:bg-gray-100 rounded-lg p-2">
                <img className="h-8" src={HOME} alt="Home-Icon" />
                Home
              </li>
            </Link>
            <li className=" text-sm text-center hover:bg-gray-100 rounded-lg p-2">
              <img className="h-8" src={SHORTS} alt="Shorts-Icon" />
              Shorts
            </li>
            <li className="text-center hover:bg-gray-100 rounded-lg p-2">
              <img
                className="h-8"
                src={SUBSCRIPTIONS}
                alt="Subscriptions-Icon"
              />
              <span className="text-sm  mr-6 relative right-5">
                Subscriptions
              </span>
            </li>
            <li className="text-center hover:bg-gray-100 rounded-lg p-2">
              <img className="h-8" src={USER_LOGO} alt="User-Icon" />
              You
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default SideBar;
