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

const Restcard = () => {
  return (
    <div className="rest-card">
      <div className="res-img-container" >
        <img className="res-img" src="https://img.magnific.com/free-photo/penne-pasta-tomato-sauce-with-chicken-tomatoes-wooden-table_2829-19739.jpg?semt=ais_hybrid&w=740&q=80"></img>
      </div>
      <div className="res-text">
        <h3 style={{margin:0}} >Meghna Foods</h3>
        <h4 style={{margin:0}}>Biryani, North Indian, Asian</h4>
        <h4 style={{margin:0}} >4.4stars</h4>
        <h4 style={{margin:0}} >38 minutes</h4>
      </div>
    </div>
  );
};

const Body = () => {
  return (
    <div className="body">
      <div className="search_bar">search_bar</div>
      <div className="card-container">
        <Restcard />
        <Restcard />
        <Restcard />
        <Restcard />
        <Restcard />
        <Restcard />
        <Restcard />
        <Restcard />
        <Restcard />
        <Restcard />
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
