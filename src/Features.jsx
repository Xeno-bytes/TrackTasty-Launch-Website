import { useState } from 'react'

import './index.css'

function Features() {
  const [count, setCount] = useState(0)

  return (
    <div className='h-auto bg-main-bg/98 items-start justify-between px-80 py-30 gap-6'>
      <h1 className='text-5xl mb-15 text-center'>
        About TrackTasty
      </h1>

      <p className='text-2xl mb-10'>
        TrackTasty is an AI-powered capstone project developed by students from STI College San Jose Del Monte.
        This mobile application addresses the challenges of maintaining a balanced diet by combining artificial intelligence
        with modern nutrition tracking to make healthy eating accessible and sustainable for everyone.
      </p>

      <p className='text-2xl mb-10'>
        The system integrates food recognition, macro tracking, chatbot-based nutrition guidance, and body composition        
        This mobile application addresses the challenges of maintaining a balanced diet by combining artificial intelligence forecasting to help users maintain a balanced diet and achieve their health goals efficiently through intelligent
        automation and predictive analytics.      
      </p>
    </div>
  )
}

export default Features
