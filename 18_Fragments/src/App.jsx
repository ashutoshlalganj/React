// import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  let foodItems = ["Dal", "Green vegitable", "Roti", "Salad", "Milk", "Ghee"];
  // let foodItems = [];

/*
  // Ternary Operator

  let emptyMessage =
    foodItems.length === 0 ? <h3>I am still hungry.</h3> : null;
*/

  return (
    <>
      {/* 19. Map  Method */}

      <h1>Healthy Food</h1>

      {/* {emptyMessage}                Ternary Operator */}


      {/* Truthy Falsy */}

      {foodItems.length === 0 && <h3>I am still hungry.</h3>}


      <ul className="list-group">
        {foodItems.map((item) => (
          <li key={item} className="list-group-item">
            {item}
          </li>
        ))}
      </ul>
    </>

    /*    
    // Fragment

    // <React.Fragment>
    <>
      <h1>Healthy Food</h1>
      <ul className="list-group">
        <li class="list-group-item">Dal</li>
        <li class="list-group-item">Green Vegitable</li>
        <li class="list-group-item">Roti</li>
        <li class="list-group-item">Salad</li>
        <li class="list-group-item">Milk</li>
      </ul>
    </>
    // </React.Fragment>

*/
  );
}

export default App;
