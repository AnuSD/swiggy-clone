import React, { useEffect, useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import Card from './Card.jsx'

export default function TopRest() {
  const [data , setData] = useState([]);

  const fetchTopResturant = async () => {
    const response = await fetch('http://localhost:5000/top-restaurant-chains');
    const apiData = await response.json();
    setData(apiData);
  }

  useEffect(
    () => {
      fetchTopResturant();
    },[]
  )

  return (
    <div className='max-w-[1200px] mx-auto px-2'>
      <div className='flex items-center justify-between my-5'>
        <div className='text-[25px] font-bold'>Top restuarant in Jodhpur</div>
        <div className='flex'>
            <div className='cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] mx-2 rounded-full'>
              <FaArrowLeft/>
            </div>
            <div className='cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] mx-2 rounded-full'>
              <FaArrowRight/>
            </div>
        </div>
      </div> 
      <div className="flex gap-5  overflow-hidden">
        {
          data.map(
            (d,i) =>{
              return <Card {...d} key={i}/>
            }
          )
        }
      </div>
      <hr className='my-4 border-[1px]'/>
    </div>
  )
}
