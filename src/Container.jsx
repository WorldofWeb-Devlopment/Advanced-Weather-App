import React from "react";
import sun from "./assets/images/icon-sunny.webp";
import styles from './Container.module.css';
import WeatherCard from "./Components/WeatherCard";

function Container() {
  return (
    <div className={styles.mainContainer}>
      <div className={styles.subContainer}>
        <div className={styles.date}>
          <h2>Berlin, Germany</h2>
          <p>Tuesday, Aug 5, 2025</p>
        </div>
        <div className={styles.degree}>
            <img src={sun} alt="Sunny" />
            <p>25°C</p>
        </div>
      </div>
      <div className={styles.cardDetails}>
        <WeatherCard title="Feels Like" value="18°" />
        <WeatherCard title="Humidity" value="46%" />
        <WeatherCard title="Wind" value="14 km/h" />
        <WeatherCard title="Precipitation" value="00 mm" />
      </div>
    </div>
  );
}

export default Container;
