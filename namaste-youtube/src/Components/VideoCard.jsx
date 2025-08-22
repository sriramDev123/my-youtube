import React from "react";

const VideoCard = ({ videoInfo }) => {
  if (!videoInfo) return null; // or return <p>Loading...</p>

  const { snippet, statistics } = videoInfo;
  const { title, channelTitle, thumbnails } = snippet;

  return (
    <div className="p-2 m-2 w-72 cursor-pointer">
      <img
        className="rounded-lg hover:rounded"
        src={thumbnails?.medium?.url}
        alt={title}
      />
      <ul>
        <li className="font-bold py-2">{title}</li>
        <li className="text-gray-600">{channelTitle}✅</li>
        <li className="text-gray-600">{statistics?.viewCount} views</li>
      </ul>
    </div>
  );
};

export default VideoCard;
