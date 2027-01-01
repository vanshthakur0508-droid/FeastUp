import { useEffect,useState } from "react"
import { restaurants } from "../utils/constants";

const useRestaurantMenu= (resId)=>{
    const [Resdata,SetResdata]=useState(null);
    
    useEffect(()=>{
        fetchdata();
    },[]);

    const fetchdata=async ()=>{
        const data = await fetch(restaurants+resId);
        const json=await data.json();
        SetResdata(json);
    }
    return Resdata;    
};
export default useRestaurantMenu;