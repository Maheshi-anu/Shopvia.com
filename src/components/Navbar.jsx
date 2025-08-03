import { icons } from '../assets/assests'
import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

function Navbar() {

  const [visible, setVisible] = useState(false);

  const {setShowSearch, getCartCount} = useContext(ShopContext)

  return (
    <div className='flex items-center justify-between py-5 font-medium'>

      <Link to={'/'}><img src={icons.logo} className="w-36" alt="direct logo" /></Link>

      <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        <NavLink to='/' className='Flex flex-col items-center gap-1'>
          <p>HOME</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 justify-center items-center w-full hidden'></hr>
        </NavLink>
        <NavLink to='/collection' className='Flex flex-col items-center gap-1'>
          <p>COLLECTION</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 justify-center items-center w-full hidden'></hr>
        </NavLink>
        <NavLink to='/about' className='Flex flex-col items-center gap-1'>
          <p>ABOUT</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 justify-center items-center w-full hidden'></hr>
        </NavLink>
        <NavLink to='/contact' className='Flex flex-col items-center gap-1'>
          <p>CONTACT</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 justify-center items-center w-full hidden'></hr>
        </NavLink>
      </ul>

      <div className='flex items-center gap-6'>
        <img onClick={()=>setShowSearch(true)} src={icons.search} className='w-5 cursor-pointer' alt='search icon' />
        <div className='group relative'>
          <Link to='/login'><img src={icons.profile} className='w-5 cursor-pointer' alt='profile'></img></Link>
          <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
            <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
              <p className='cursor-pointer hover:text-black'>My Profile</p>
              <p className='cursor-pointer hover:text-black'>Orders</p>
              <p className='cursor-pointer hover:text-black'>Logout</p>
            </div>
          </div>
        </div>
        <Link to='/cart' className='relative'>
          <img src={icons.cart} className='w-5 min-w-5' alt='cart'/>
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>
        <img onClick={()=> setVisible(true)} src={icons.menu} className='w-5 cursor-pointer sm:hidden' alt='menu icon' />
      </div>

      {/*sidebar menu is for small screens*/}
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? "w-full" : "w-0"}`}>
        <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
          <img src={icons.back} className='h-4 rotate-180r' alt='close menu icon' />
          <p className='text-lg font-semibold'>Back</p>
        </div>
        <div className='flex flex-col gap-2'>
        <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 ' to='/'>HOME</NavLink>
        <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 ' to='/collection'>COLLECTION</NavLink>
        <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 ' to='/about'>ABOUT</NavLink>
        <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 ' to='/contact'>CONTACT</NavLink>
        </div>
      </div>
    </div>
  )
}

export default Navbar