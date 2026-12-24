import Restcard from "./Restcard";
import { useState } from "react";
import { useEffect } from "react";
// import { restaurantList } from "../utils/data";
import { Shimmer_ui } from "./Shimmer";


const Body = () => {
  const [Listofrestaurant, setListofrestaurant] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch("https://indiarestros.com/api/v1/restaurants?city=delhi&limit=20&utm");
    const jsono = await data.json();
    console.log(jsono);
    setListofrestaurant(jsono.results);
  }

  if (Listofrestaurant.length == 0) {
    return (
      <div className="body">
        <button className="topbtn">Top rated restaurant </button>
        <Shimmer_ui />
      </div>
    );
  }
  return (
    <div className="body">
      <button className="topbtn" onClick={() => {
        let filteredRes = Listofrestaurant.filter((res) => {
          return res.rating_external.value > 4
        });
        setListofrestaurant(filteredRes);
      }}>Top rated restaurant </button>
      <div className="card-container">
        {Listofrestaurant.map((restaurant) => {
          return (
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