import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} alt="About us" className='w-full md:max-w-[450px] ' />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>At Caremeds, we believe that access to quality healthcare starts with trusted medicine.
            We are committed to delivering a wide range of genuine allopathic, ayurvedic, and homeopathic medicines directly to your doorstep — safely, quickly, and affordably.</p>
          <p>Our mission is to simplify healthcare by offering a user-friendly online platform where customers can explore, learn about, and purchase the medicines they need. Backed by certified suppliers and pharmacists, Caremeds ensures that every product is carefully vetted for authenticity and reliability.</p>
          <p>Whether you're managing daily wellness or seeking urgent medical support, Caremeds is here to serve — because your health deserves nothing less than care.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission at Caremeds is to make trusted healthcare accessible to everyone. We strive to deliver quality medicines—be it allopathic, ayurvedic, or homeopathic—right to your doorstep with ease, safety, and reliability. Your health, our commitment.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600 text-justify'>We ensure that every product delivered from Caremeds is sourced from trusted suppliers and undergoes strict quality checks. Your health and safety are our top priorities—because only the best medicines deserve to reach your hands.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600 text-justify'>With just a few clicks, get your required medicines delivered straight to your doorstep. Caremeds is designed for hassle-free browsing, easy ordering, and on-time delivery—because convenience should be a part of your healthcare.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Customer Service:</b>
          <p className='text-gray-600 text-justify'>Our support team is always here to help you. Whether it's tracking an order or solving queries, Caremeds believes in delivering not just medicines—but peace of mind too. We're one message or call away from assisting you anytime.</p>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  )
}

export default About
