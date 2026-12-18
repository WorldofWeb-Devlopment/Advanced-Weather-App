import React from 'react'
import './DailyForcast.css'

function DailyForcast({Day,image,value1,value2}) {
  return (
    <div className='data'>
      <p>{Day}</p>
      <img src= {image}/>
      <div className="values">
        <h3>{value1}</h3>
        <h3>{value2}</h3>
      </div>
    </div>
  )
}

export default DailyForcast
