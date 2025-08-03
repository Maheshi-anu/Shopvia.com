import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { icons } from '../assets/assests';
import { useLocation } from 'react-router-dom';

function SearchBar() {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true);
    }
    else {
      setVisible(false);
    }
  },[location])

  return showSearch && visible ? (
    <div className='text-center py-4'>
      <div className='inline-flex items-center border border-gray-300 rounded-full w-3/4 sm:w-1/2 px-4 bg-white shadow-sm'>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-1 px-3 py-2 text-sm outline-none bg-white rounded-full'
          type='text'
          placeholder='Search'
        />
        <img
          src={icons.search}
          alt='search'
          className='w-5 h-5 ml-2 opacity-70'
        />
        <img
          onClick={() => setShowSearch(false)}
          src={icons.close}
          alt='close'
          className='w-4 h-4 ml-3 cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-150'
        />
      </div>
    </div>
  ) : null;
}

export default SearchBar;
