import { restaurants } from "../utils/constants";
import { useState, useEffect } from "react";
import { Shimmer_ui } from "./Shimmer";

const RestaurantMenu = () => {
  const [Resdata, SetResdata] = useState(null);

  useEffect(() => {
    fetchdata();
  }, []);

  const fetchdata = async () => {
    const data = await fetch(restaurants);
    const jsono = await data.json();
    // console.log(jsono);
    SetResdata(jsono);
  };

  if (Resdata == null) return <Shimmer_ui />;

  return (
    <div className="menu">
      <div>
        {/* <img /> */}
      </div>
      <h1>Name: {Resdata?.name}</h1>
      <h2>Cusines:</h2>
      <ul>
        {Resdata.cuisines.map((x)=>{
            return (<li key={x}>{x}</li>);
        })}
      </ul>
      <p>Cost for Two : Rs {Resdata.cost_for_two.v}</p>
    </div>
  );
};
export default RestaurantMenu;
