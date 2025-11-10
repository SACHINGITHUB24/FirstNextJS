import React from 'react'
import Image from 'next/image'
import { title } from 'process'

export default function ImageOpti(){
  return (
    <div >
      <Image src='/First.png'
      alt='App Deployment'
      width={400}
      height={400}
      className='mx-auto rounded-xl shadow-lg mt-20'
      priority
      />

      <h1 className='text-3xl font-bold mt-6 text-center'>Welcome to my First Next JS App</h1>
    </div>
  )
}


export const metadata = {
  title: "Next JS Project",
  description: "First Next Js Project would be ",
  openGraph: {
    title: "Next JS Project",
    description: "First Next Js Project",
    url:"https://your-vercel.vercel.app",
    siteName: "Next JS Project",
    images: [
      {
         url: "https://your-vercel.vercel.app/op-image.png",
         width: 1200,
         height: 650,

      }
    ],
    locale: "en-US",
    type: "website"

  }
}


//✅ Benefits:
// Automatic lazy loading
// Resizes images for different screens
// WebP compression
// Great for performance and SEO