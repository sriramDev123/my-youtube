import React from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { isClose } from "../utils/navSlice";
import { useSearchParams } from "react-router-dom";
import { YOUTUBE_VIDEOID } from "../utils/constants";

const WatchPage = () => {
  const [searchParams] = useSearchParams();

  const videoId = searchParams.get("v");

  // console.log(searchParams);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(isClose());
  }, []);
  return (
    <div className="flex justify-center w-full">
      <div className="w-full max-w-[1000px] pt-5">
        <div className="relative pt-[52.25%]">
          {/* 56.25% = (9/16)*100 to keep 16:9 ratio */}
          <iframe
            className="absolute top-0 right-64 w-230 h-full rounded-2xl"
            src={YOUTUBE_VIDEOID + videoId}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default WatchPage;
