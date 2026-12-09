import React from "react";
import Section1 from "./section1/Section1";

const App = () => {
  const user = [
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D ",
      intro: " ",
      tag: "Satisfied ",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D ",
      intro: " ",
      tag: "Underserved ",
    },
    {
      img: "https://images.unsplash.com/photo-1752170080622-18196de87763?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D ",
      intro: " ",
      tag: "Underbanked ",
    }, 
    {
      img: "https://images.unsplash.com/photo-1600870187251-b55f9c574638?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
      intro: " ",
      tag: "Underbanked ",
    }, 
    {
      img:  "https://plus.unsplash.com/premium_photo-1661315433346-ff39047c1492?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: " ",
      tag: "Underbanked ",
    }, 
  ];
  return (
    <div>
      <Section1 user={user} />
    </div>
  );
};

export default App;
