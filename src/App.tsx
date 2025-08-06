// src/App.tsx
import React, { useEffect } from 'react';
import { Car } from './Vehicle';

function App() {
  // Create instance of Car
  const myCar = new Car("Toyota", "Corolla", 2022);

  useEffect(() => {
    // Start the car when component mounts
    myCar.start();
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Vehicle Information</h1>
      <p><strong>Make:</strong> {myCar.make}</p>
      <p><strong>Model:</strong> {myCar.model}</p>
      <p><strong>Year:</strong> {myCar.year}</p>
    </div>
  );
}

export default App;
