import React from "react";
import RightCard from "./RightCard";

const Right = (props) => {
    console.log(props.user)
  return (
    <div id="right" className=" scroll-smooth h-full overflow-x-auto flex gap-10 p-6 w-2/3">
      {props.user.map((elem,idx)=>{
          return <div key={idx}>
       <RightCard id={idx} img={elem.img} tag={elem.tag} /></div>
      })}
    </div>
  );
};

export default Right;
