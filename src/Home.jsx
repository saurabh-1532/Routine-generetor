import React from 'react'
import imag1 from './assets/1.png'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div className="main bg-gree">
    <div className='home grid sm:grid-cols-2 grid-cols-1'>
       <div className="right sm:col-span-1 ">
         <div className="text">
         <h1>
            Making <span>routine</span>  is Easy
           now
          </h1>
          <p className="text-[30px]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, aliquid quaerat? Corrupti repellat  
          </p>
         <Link to={"/generate"}><button>Generate</button></Link>
        </div>
       
       </div>
       <div className="left col-span-1 ">
          <img src={imag1} alt="" />
       </div>
    </div>
    </div>
  )
}

export default Home
//home//
//saurabh//
