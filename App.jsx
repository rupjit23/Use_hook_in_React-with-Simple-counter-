
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React,{ useState } from 'react';

function App() {
let [displayValue,setValue]= useState(10)
//let displayValue=0;
function addValue()
{
// console.log("Value added");
displayValue=displayValue+1;
  if(displayValue<21){
    setValue(displayValue)
  }else{
    alert("Limit execcced")
  }
 // console.log(displayValue)
}
const subValue=()=>{  
  //console.log("Substarct Value")
  displayValue--;
  if(displayValue>=0){
    setValue(displayValue)
  }else{
    alert("Limit execcced")
  }
//  console.log(displayValue)
}
return (
  <>
  <h1>Counter</h1>
  <h2>Counter value:{displayValue}</h2>
  <button onClick={addValue}>ADD VALUE</button>
  <span>  </span>
  <button onClick={subValue}>SUB VALUE</button>
  </>
)
 
}

export default App
