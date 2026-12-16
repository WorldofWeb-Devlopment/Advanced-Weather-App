import React from 'react'
import Nav from './Nav'
import './App.css'
import SearchBar from './SearchBar'
import Container from './Container'

function App() {
  return (
    <div className='container'>
      <Nav/>
      <SearchBar/>
      <Container/>
    </div>
  )
}

export default App
