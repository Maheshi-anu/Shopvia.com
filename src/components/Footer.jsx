import React from 'react'
import { icons } from '../assets/assests'

function Footer() {
  return (
    <div>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            <div>
                <img src={icons.logo} className='mb-5 w-32' alt='logo'/>
                <p className='w-full md:w-2/3 text-gray-600'>
                    We are committed to bringing you the best products at unbeatable prices. Follow us on social media for the latest updates, offers, and trends. For support or inquiries, feel free to contact us anytime — we are here to help!
                </p>
            </div>
            <div>
                <p className='text-xl font-medium mb-5'>
                    COMPANY
                </p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>+94 71 435 6788</li>
                    <li>contact@shopvia.com</li>
                </ul>
            </div>
        </div> 
        <div>
            <hr></hr>
            <p className='py-5 text-sm text-center'>
                © Copyright 2025 @ Shopvia.com - All rights reserved.
            </p>
        </div> 
    </div>
  )
}

export default Footer