import { restaurants } from "../utils/constants";
import { useState, useEffect } from "react";
import { Shimmer_ui } from "./Shimmer";
import { useParams } from "react-router";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = (props) => {
  const {resId}=useParams();
  const Resdata=useRestaurantMenu(resId);
  if (Resdata == null) return <Shimmer_ui />;

  return (
    <div className="menu">
      <h1>Name: {Resdata?.name}</h1>
      <h2>Cusines:</h2>
      <ul>
        {Resdata?.cuisines?.map((x)=>{
            return (<li key={x}> {x} </li>);
        })}
      </ul>
      <p>Cost for Two : Rs {Resdata?.cost_for_two?.v}</p>
    </div>
  );
};
export default RestaurantMenu;
