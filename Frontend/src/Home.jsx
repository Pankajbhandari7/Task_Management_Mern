import React from 'react'
import './App.css'


function Home() {
  return (
    <div>
        <h3>Home Page</h3>
        <h4 style={{color:'red'}}>if you don't signup please go to signpage</h4>
        <div style={{border:'2px solid black'}}>
        <h4>The Route You have</h4>
        <ul>
            <li>signup</li>
            <li>login</li>
            <li>Tasks</li>
            <li>Tasks/new</li>
            <li>/tasks/:id/edit</li>          
        </ul>
         </div>
    </div>
  )
}

export default Home;