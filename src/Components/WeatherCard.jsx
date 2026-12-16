import React from 'react'
import styles from './Weather.module.css';

function WeatherCard({ title, value }) {
  return (
    <div className={styles.card}>
        <p>{title}</p>
        <h2>{value}</h2>
     
    </div>
  )
}

export default WeatherCard
