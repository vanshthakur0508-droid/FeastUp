import Restcard from "./Restcard";
import { restaurantList } from "../utils/data";

const Body = () => {
  return (
    <div className="body">
      <div className="search_bar">search_bar</div>
      <div className="card-container">
        {restaurantList.map((restaurant) => {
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