import React from "react";
import { createRoot } from "react-dom/client";

const Header = () => {
  return (
    <div className="header">
      <div className="name">
        <div className="logo-container">
          <img className="logo" src="https://img.magnific.com/free-vector/food-shopping-logo-template-design_460848-10299.jpg" alt="FOOD" />
        </div>
        <h2>FeastUp</h2>
      </div>
      <div className="nav-container">
        <ul className="nav-items">
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const Restcard = (props) => {
  return (
    <div className="rest-card">
      <div className="res-img-container" >
        <img className="res-img" src={props.pic}></img>
      </div>
      <div className="res-text">
        <h3 style={{margin:0}}>{props.name}</h3>
        <h4 style={{margin:0}}>{props.cusines}</h4>
        <h4 style={{margin:0}}>{props.rating}</h4>
        <h4 style={{margin:0}}>{props.time}</h4>
      </div>
    </div>
  );
};

const Body = () => {
  return (
    <div className="body">
      <div className="search_bar">search_bar</div>
      <div className="card-container">
                  <Restcard
            pic="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=740&q=80"
            name="Meghna Foods"
            cusines="Biryani, North Indian, Asian"
            rating="4.4 stars"
            time="38"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=740&q=80"
            name="Pizza Paradise"
            cusines="Pizza, Italian, Fast Food"
            rating="4.2 stars"
            time="25"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=740&q=80"
            name="Burger Junction"
            cusines="Burgers, American, Fast Food"
            rating="4.3 stars"
            time="30"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=740&q=80"
            name="The Grill House"
            cusines="BBQ, North Indian, Kebabs"
            rating="4.5 stars"
            time="42"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=740&q=80"
            name="Green Bowl"
            cusines="Healthy Food, Salads, Continental"
            rating="4.1 stars"
            time="20"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=740&q=80"
            name="Tokyo Kitchen"
            cusines="Japanese, Ramen, Asian"
            rating="4.6 stars"
            time="35"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=740&q=80"
            name="Sushi World"
            cusines="Sushi, Japanese, Asian"
            rating="4.7 stars"
            time="40"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=740&q=80"
            name="Pasta Palace"
            cusines="Pasta, Italian, Continental"
            rating="4.3 stars"
            time="32"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=740&q=80"
            name="Fresh Feast"
            cusines="Salads, Healthy Food, Beverages"
            rating="4.2 stars"
            time="22"
          />

          <Restcard
            pic="https://images.unsplash.com/photo-1559847844-5315695dadae?w=740&q=80"
            name="Royal Kitchen"
            cusines="North Indian, Mughlai, Biryani"
            rating="4.5 stars"
            time="45"
          />
      </div>
    </div>
  );
};

const AppLayout = () => {
  return (
    <div className="app" >
      <Header />
      <Body/>
    </div>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<AppLayout />);
