
import './App.css'
import Error from "./compoments/error";
import Fooditem from "./compoments/food-item";
import Container from './compoments/Container';
import InputItem from './compoments/InputItem';
import { useState } from 'react';
function App() {
 
  let [TextToShow, setTextToShow] = useState("food item entered by user");
  let [foodItems, setfoodItems] = useState([]);
 
  
  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      let NewItem = event.target.value;
      event.target.value = "";
      let NewItemlist = [...foodItems, NewItem];
      setfoodItems(NewItemlist);
   }
    setTextToShow(event.target.value)
   
}
  return <>
  <Container>  
  <h1 className='heading'> Healthy Food</h1>
     
      <InputItem HandleKeyDown={onKeyDown}></InputItem>
      <p>{TextToShow}</p>
      <Fooditem yoyo2={foodItems}></Fooditem>
      <Error yoyo2={foodItems}></Error>
  </Container></>
  
    
}
export default App;
 