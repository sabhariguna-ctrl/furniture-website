import React from 'react'

export default function Whyus() {
  return (
    <>
    
    <section className='mx-auto max-w-7xl py-20'>
        <div className=' grid grid-cols-1 md:grid-cols-4 space-x-10 justify-between items-center gap-5 '>
            <div className='font-bold text-black dark:text-black text-3xl'>
                <h1>Why <br/> Choosing us</h1>
            </div>
            <div>
                <h1 className='font-bold text-xl py-3 text-black '>Luxury facilities</h1>
                <p className='py-3'>The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.</p>
                <p className='text-orange-400 hover:text-red-600 transition-all '>Explore ➜</p>
            </div>
             <div>
                <h1 className='font-bold text-xl py-3 text-black '>Affordable Price</h1>
                <p className='py-3'>You can get a workspace of the highest quality at an affordable price and still enjoy the facilities that are only here</p>
                <p className='text-orange-400 hover:text-red-600 transition-all '>Explore ➜</p>
            </div>
             <div>
                <h1 className='font-bold text-xl py-3 text-black'>Many Choices</h1>
                <p className='py-3'>We provide many unique workspace choices so that you can choose the workspace to your liking. </p>
                <p className='text-orange-400 hover:text-red-600 transition-all '>Explore ➜</p>
            </div>
        </div>
    </section>
    </>
  )
}








