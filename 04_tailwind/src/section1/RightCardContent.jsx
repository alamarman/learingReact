import React from "react";
import { ArrowRight } from "lucide-react";
const RightCardContent = (props) => {
  return (
    <div>
      <div className="absolute p-8 flex flex-col justify-between top-0 left-0 h-full w-full">
        <h2 className="bg-white h-10 w-10 text-2xl font bold rounded-full flex items-center justify-center">
          {props.id+1}
        </h2>
        <div>
          <p className="text-lg text-white mb-10 leading-normal">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis ea
            asperiores, ipsa a incidunt ratione.
          </p>

          <div className="flex justify-center items-center ">
            <button className="bg-blue-600 text-white px-7 p-y3 rounded-full font-semibold  ">
             {props.tag}
            </button>
            <div className="bg-blue-600 text-white pl-2  rounded-full font-semibold   ">
              <ArrowRight />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
