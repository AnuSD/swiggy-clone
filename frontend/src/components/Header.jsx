import React, {useState} from 'react';
import { RxCaretDown } from "react-icons/rx";
import { IoIosSearch } from "react-icons/io";
import { CiDiscount1 } from "react-icons/ci";
import { IoHelpBuoyOutline } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { PiShoppingCartSimple } from "react-icons/pi";

export default function Header() {
  const [toggle, setToggle] = useState(false);

  const showSideMenu = () => {
    setToggle(true);
  }

  const hideSideMenu = () => {
    setToggle(false);
  }

  const links = [
    {
      icon: <IoIosSearch/>,
      name: "search"
    },
    {
      icon: <CiDiscount1/>,
      name: "Offers",
      sup: "New"
    },
    {
      icon: <IoHelpBuoyOutline/>,
      name: "Help"
    },
    {
      icon: <IoPersonOutline/>,
      name: "Sign In"
    },
    {
      icon: <PiShoppingCartSimple/>,
      name: "Cart"
    }
  ]
  return (
    <>
    <div className="black-overlay w-full h-full fixed duration-500" onClick={hideSideMenu} style={{
      opacity: toggle ? 1 :0,
      visibility: toggle ? "visible" : "hidden",
      zIndex:9999999
    }}>
      <div onClick={(e) => {
        e.stopPropagation();  
      }} className='w-[500px] bg-white h-full absolute duration-[400ms]' style={{
        left: toggle ? '0%' : '-100%'
      }}></div>
    </div>
    <header className='sticky top-0 p-[15px] shadow-xl text-[#686b78] bg-white z-[9999]'>
       <div className='max-w-[1200px] mx-auto flex items-center'>
          <div className='w-[100px]'>
            <img src="images/logo.png" alt="" className='w-full'/>
          </div>
          <div>
            <span className='font-bold border-b-[3px] border-[black]'>Ratanada</span> Jodhpur,Rajsthan,India <RxCaretDown onClick={showSideMenu} fontsize={25} className='font-bold inline text-[#fc8019]'/>
          </div>
          <nav className='hidden md:flex list-none gap-10  ml-auto font-semibold text-[18px]'>
          
             {
              links.map(
                (links,index) => {
                  return <li key={index} className=' cursor-pointer flex hover:text-[#fc8019] items-center gap-2'>
                     {links.icon}
                     {links.name}
                     <sup>{links.sup}</sup>
                  </li>
                }
              )
             }
            
          </nav>
       </div>
    </header>
    </>
  )
}
