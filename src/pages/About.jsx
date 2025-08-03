import React from 'react'
import Title from '../components/Title'
import { assests } from '../assets/assests'
import NewsLetterBox from '../components/NewsLetterBox'



function About() {
  return (
    <div>
      <div className='text-2xl text-center'>
        <Title text1={'ABOUT'} text2={'US'}></Title>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assests.about} alt=''></img>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Adipisci ex deserunt est maiores voluptatem tempore in porro quo veniam atque accusantium quibusdam, dolore aut dolorem architecto perferendis, velit cupiditate doloribus.</p>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reprehenderit excepturi perspiciatis placeat impedit consectetur deserunt dolore? Magnam ex dicta recusandae. Vitae adipisci quasi tempora earum ut, doloremque error sapiente doloribus!</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi repellat quas animi quia esse rerum, in quisquam magni consequatur, ea temporibus architecto obcaecati. Inventore quasi voluptatem dolorum soluta laudantium. Ducimus.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}></Title>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint iure iusto, corporis eaque temporibus quis eligendi rem ut repellat incidunt ad, a nobis at. Repellendus rerum facere accusamus aliquam. Enim.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenients</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint iure iusto, corporis eaque temporibus quis eligendi rem ut repellat incidunt ad, a nobis at. Repellendus rerum facere accusamus aliquam. Enim.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint iure iusto, corporis eaque temporibus quis eligendi rem ut repellat incidunt ad, a nobis at. Repellendus rerum facere accusamus aliquam. Enim.</p>
        </div>
      </div>
      <NewsLetterBox/>
    </div>
  )
}

export default About