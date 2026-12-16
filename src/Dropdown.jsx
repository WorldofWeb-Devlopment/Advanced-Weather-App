import React from "react";
import "./dropdown.css";

function Dropdown() {
  return (
    <div className="drop-down">
      <p>Switch to Imperial</p>
      <div className="temp">
        <h2>Temperature</h2>
        <p>Celsius (°C)</p>
        <p>Fahrenheit (°F)</p>
      </div>
      <div className="wind">
        <h2>Wind Speed</h2>
        <p>km/h</p>
        <p>mph</p>
      </div>
      <div className="precipitation">
        <h2>Precipitation</h2>
        <p>Millimeters(mm)</p>
        <p>Inches(in)</p>
      </div>
    </div>
  );
}

export default Dropdown;
