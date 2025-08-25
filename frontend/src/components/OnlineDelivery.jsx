import React, { useEffect, useRef, useState } from 'react'
import Card from './Card'

export default function OnlineDelivery() {
    const [data , setData] = useState([]);
    const componentRef = useRef(null);  // Create a reference for the component
    const [isAtTop, setIsAtTop] = useState(false);  // State to track if the element is at the top

  useEffect(() => {
    const handleScroll = () => {
      if (componentRef.current) {
        const rect = componentRef.current.getBoundingClientRect();
          setIsAtTop(rect.top <= 0);  // Element is at the top, set state to true
      }
    };

    window.addEventListener('scroll', handleScroll);  // Attach scroll listener
    
    return () =>{
      window.removeEventListener('scroll', handleScroll);
    };
  },[]);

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
    <div className='max-w-[1200px] mx-auto px-2' ref={componentRef}>
      <div className='flex items-center justify-between my-5'>
        <div className='text-[25px] font-bold'>Restaurant with online food delivery in Jodhpur</div>
      </div>
      <div className={isAtTop ? 'fixed top-0 z-[9999999] bg-white w-full left-0' : ''}>
        <div className='max-w-[1200px] mx-auto flex my-4 gap-3'>
            <div className='p-3 rounded-md shadow'>Filter</div>
            <div className='p-3 rounded-md shadow'>Sort By</div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {
            data.map(
                (d,i) =>{
                    return <Card { ...d}/>
                }
            )
        }
      </div> 
      </div>
      )
}
