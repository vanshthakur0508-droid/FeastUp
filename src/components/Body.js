import Restcard from "./Restcard";
import { useState } from "react";
import { restaurantList } from "../utils/data";

const Body = () => {
  const [Listofrestaurant,setListofrestaurant]=useState(restaurantList);
  return (
    <div className="body">
      <button className="topbtn" onClick= {()=>{
          let filteredRes=Listofrestaurant.filter((res)=>{
            return res.rating > 4
          });
          console.log(Listofrestaurant);
          setListofrestaurant(filteredRes);
      }}>Top rated restaurant </button>
      <div className="card-container">
        {Listofrestaurant.map((restaurant) => {
          return(
          <Restcard
            key={restaurant.id}
            resdata={restaurant}
          />);
        })}
      </div>
    </div>
  );
};

export default Body;