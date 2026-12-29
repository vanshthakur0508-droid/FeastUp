import Userclass from "./Userclass";
import { useState, useEffect } from "react";
const User = () => {
  const [count1, SetCount1] = useState(1);
  const [count2, SetCount2] = useState(2);
  return (
    <div className="user-container">
      <div className="user-card">
        <img
          src="https://wallpapers.com/images/hd/cool-men-man-adjusting-suit-tie-8u19msqhd9668kyj.jpg"
          alt="Vansh"
        />
        <h1 style={{ color: "white" }}>Count1 : {count1}</h1>
        <h1 style={{ color: "white" }}>Count2 : {count2}</h1>
        <h2>Vansh Thakur</h2>
        <p>📍 Dehradun</p>
        <p>✉️ vansh@gmail.com</p>
      </div>
      
    </div>
  );
};

export default User;
