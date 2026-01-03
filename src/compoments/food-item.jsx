
import { useState } from "react";
import Listitem from "./list-item";
// becouse li is a child of ul 
const Fooditem = ({yoyo2}) => {
    let [ActiveItem, setActiveItem] = useState ([]);
    let onBuyButton = ( item , event)=>{
          let newItems = [...ActiveItem , item];
 setActiveItem(newItems);
    
};
    return (
     <ul className="list-group">
            {yoyo2.map((item) => (
                <Listitem 
                key ={item} 
                yoyo ={item}
                Bought = {ActiveItem.includes(item)}
               ButtonClickItem = {(event) => onBuyButton(item, event)} 
                ></Listitem>
                
            ))}
        
    </ul>)
    
        }
    

export default Fooditem;