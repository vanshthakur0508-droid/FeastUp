import Restcard from "./Restcard";
import { useState } from "react";
import { useEffect } from "react";
import { Shimmer_ui } from "./Shimmer";
import { Link } from "react-router";

const Body = () => {
  const [Listofrestaurant, setListofrestaurant] = useState([]);
  const [FilteredrestaurantList, setFilteredrestaurantList] = useState([]);
  const [searchText, SetsearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://indiarestros.com/api/v1/restaurants?city=delhi&limit=20&utm",
    );
    const jsono = await data.json();
    setListofrestaurant(jsono.results);
    setFilteredrestaurantList(jsono.results);
  };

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
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              SetsearchText(e.target.value);
            }}
          />
          <button
            className="search-btn"
            onClick={() => {
              let filteredlist = Listofrestaurant.filter((res) => {
                return res.name
                  .toLowerCase()
                  .includes(searchText.toLocaleLowerCase());
              });
              setFilteredrestaurantList(filteredlist);
            }}
          >
            search
          </button>
        </div>
        <button
          className="topbtn"
          onClick={() => {
            let filteredRes = Listofrestaurant.filter((res) => {
              return res.rating_external.value > 4;
            });
            setFilteredrestaurantList(filteredRes);
          }}
        >
          Top rated restaurant
        </button>
      </div>
      <div className="card-container">
        {FilteredrestaurantList.map((restaurant) => {
          const url="/restaurants/"+restaurant.id;
          return (
            <Link key={restaurant.id} to={url} className="restaurant-link" >
              <Restcard resdata={restaurant} />
            </Link>
          );
        })}
      </div>
    </div>
  );
};
export default Body;
