import React from "react";
import { ArrowUpRight } from "lucide-react";
const Left = () => {
  return (
    <div className="h-full w-1/3 flex flex-col justify-between">
      <div className="p-4 ">
        <h3 className="mb-5   text-4xl font-bold">
          Prospective <br />
          <span className="">Customer</span> <br /> Segmentation
        </h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut
          necessitatibus accusamus officiis id recusandae ipsa saepe cum iusto
          doloremque et?
        </p>
      </div>
      <div className="">
        <ArrowUpRight size={55} />
      </div>
    </div>
  );
};

export default Left;
