import React from "react";
import sun from "./assets/images/icon-sunny.webp";
import styles from './Container.module.css';
import WeatherCard from "./Components/WeatherCard";
import DailyForcast from "./Components/DailyForcast";
import rain from './assets/images/icon-rain.webp';
import dizzle from './assets/images/icon-drizzle.webp';
import sunny from './assets/images/icon-sunny.webp';
import partlycloud from './assets/images/icon-partly-cloudy.webp';
import storm from './assets/images/icon-storm.webp';
import snow from './assets/images/icon-snow.webp';
import fog from './assets/images/icon-fog.webp';

function Container() {
  return (
    <>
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
    <h2 className={styles.daily}>Daily Forcast</h2>
    <div className={styles.mainForcast}>
      <DailyForcast Day={"Tue"} image={rain} value1={"18°C"} value2={"14°C"}/>
      <DailyForcast Day={"Wed"} image={dizzle} value1={"21°C"} value2={"15°C"}/>
      <DailyForcast Day={"Thu"} image={sunny} value1={"24°C"} value2={"14°C"}/>
      <DailyForcast Day={"Thu"} image={sunny} value1={"24°C"} value2={"14°C"}/>
      <DailyForcast Day={"Thu"} image={sunny} value1={"24°C"} value2={"14°C"}/>
      <DailyForcast Day={"Thu"} image={sunny} value1={"24°C"} value2={"14°C"}/>
      <DailyForcast Day={"Thu"} image={sunny} value1={"24°C"} value2={"14°C"}/>
    </div>
    </>
  );
}

export default Container;
