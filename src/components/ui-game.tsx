import React from "react";

interface Props {
  count: number;
  actualButton: number
  handleClick: (index: number) => void
}

const ButtonsAndClasses = [
  "bg-green-500 rounded-tl-full",
  "bg-red-500 rounded-tr-full",
  "bg-yellow-500 rounded-bl-full",
  "bg-blue-500 rounded-br-full",
];

const UiGame: React.FC<Props> = ({ count, actualButton, handleClick }) => {
  return (
    <div className="relative size-[500px] border-[2.7px] border-black rounded-full flex justify-center items-center">
      {ButtonsAndClasses.map((buttonAndClass, index) => (
        <div
          key={index}
          className={`absolute ${index <= 1 ? "top-0" : "bottom-0"} ${
            index % 2 === 0 ? "left-0" : "right-0"
          } w-1/2 h-1/2`}
        >
          <button
            onClick={() => handleClick(index)} className={`w-full h-full ${buttonAndClass} ${actualButton === index ? "opacity-100" : "opacity-40"} focus:outline-none border-2 border-black`}
          />
        </div>
      ))}
      
      <div className="z-10 cursor-default">
        <span className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center text-white text-2xl border-2 border-black">
          {count}
        </span>
      </div>
    </div>
  );
};

export default UiGame;
