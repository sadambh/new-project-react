import React, { useState } from "react";
import Dashboard from "./Component/Dashboard.jsx";
import InitialCharacters from "./data/InitialCharacters.js";
import "./index.css";

function App() {
  // Toujours repartir avec les données initiales
  const [listBobEponge, setListBobEponge] = useState(InitialCharacters);

  return (
    <div>
      <Dashboard 
        listBobEponge={listBobEponge} 
        setInitialBob={setListBobEponge} 
      />
    </div>
  );
}

export default App;
