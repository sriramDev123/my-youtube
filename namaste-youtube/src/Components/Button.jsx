import React from "react";

const Button = ({ name }) => {
  const handleChange = () => {
    console.log(name);
  };

  return (
    <div>
      <button
        className="px-4 py-1 m-2 rounded-lg bg-gray-200  hover:bg-gray-300"
        onClick={handleChange}
      >
        {name}
      </button>
    </div>
  );
};

export default Button;
