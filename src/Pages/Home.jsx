import React from 'react'
import './css/Home.css'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div className="home-cont">
        <div className='container'>
            <div className='title'>
                <h1>Lets Travel Hive!!!</h1>
            </div>
            <div className='cv'>
              <Link to ='/create'>
                <div className='create'>
               Create New
                </div></Link>
                <Link to='/trips'>
                <div className='view'>
                    View all plans
                </div></Link>
            </div>
            </div>
    </div>
  )
}

export default Home