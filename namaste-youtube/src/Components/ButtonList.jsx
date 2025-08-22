import React from "react";
import Button from "./Button";

const list = [
  "All",
  "Gaming",
  "Music",
  "Movies",
  "News",
  "Live",
  "Cricket",
  "Fashion",
  "Learning",
  "Entertainment",
  "Podcasts",
  "Shopping",
  "Sports",
  "Technology",
  "Travel",
  "Food",
  "Health",
  "Science",
  "Animals",
  "Comedy",
  "Art",
  "DIY",
  "Kids",
  "Vlogs",
  "Reviews",
  "Education",
  "Fitness",
  "Motivation",
  "Nature",
  "Photography",
  "Dance",
  "ASMR",
  "Animation",
  "Shorts",
  "Documentary",
];

const ButtonList = () => {
  return (
    <div className="flex  overflow-x-auto w-screen scrollbar-hide">
      {list.map((item, index) => (
        <Button key={index} name={item} />
      ))}
    </div>
  );
};

export default ButtonList;
