import { useState, useEffect, useRef } from 'react'
import './index.css'
import Step1 from './assets/web-images/tracktasty-step1.png'
import Step2 from './assets/web-images/tracktasty-step2.jpg'
import Step3 from './assets/web-images/tracktasty-step3.gif'
import Step4 from './assets/web-images/tracktasty-step4.gif'
import Step5 from './assets/web-images/tracktasty-step5.gif'

function HowItWorks({ id }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(3)
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef(null)

  const link = "https://media.discordapp.net/attachments/721966700219727873/1424300138540564572/Screenshot_20251005_153943_com.android.chrome.jpg?ex=696b3cdf&is=6969eb5f&hm=bd8420d6e1f5d1dbb8baee846d7c74e94a8332b822497de59d32359ec6eedde5&=&format=webp&width=161&height=350";

  const steps = [
    {
      id: 1,
      src: Step1,
      title: 'Download & Register',
      description: 'Install the APK and register an account within the app.',
    },
    {
      id: 2,
      src: Step2,
      title: 'Personalize Your Plan',
      description: 'Set dietary preferences, allergies and macro targets.',
    },
    {
      id: 3,
      src: Step3,
      title: 'Start Your Journey',
      description: 'Log meals, chat with AI, and monitor your progress.',
    },
    {
      id: 4,
      src: Step4,
      title: 'Personalize Your Plan',
      description: 'Set dietary preferences, allergies and macro targets.',
    },
    {
      id: 5,
      src: Step5,
      title: 'Start Your Journey',
      description: 'Log meals, chat with AI, and monitor your progress.',
    },
  ]

  // Handle responsive slides
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSlidesToShow(1)
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2)
      } else {
        setSlidesToShow(3)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % steps.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const handlePrev = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + steps.length) % steps.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const getVisibleCards = () => {
    const cards = []
    for (let i = 0; i < slidesToShow; i++) {
      const index = (currentIndex + i) % steps.length
      cards.push(steps[index])
    }
    return cards
  }

  const getCardWidth = () => {
    switch(slidesToShow) {
      case 1:
        return 'w-full'
      case 2:
        return 'w-[calc(50%-48px)]'
      case 3:
        return 'w-[calc(33.333%-64px)]'
      default:
        return 'w-[calc(33.333%-64px)]'
    }
  }

  return (
    <div id={id} className='min-h-screen bg-main-bg/95 px-8 py-16 scroll-mt-24'>
      <h1 className='text-5xl mb-6 text-center font-bold'>
        How it Works
      </h1>

      <h2 className='text-xl mb-12 text-center'>
        Start tracking your nutrition in three simple steps
      </h2>

      {/* Card Slider Container */}
      <div className='relative max-w-6xl mx-auto px-16'>
        {/* Navigation Button - Previous */}
        <button 
          onClick={handlePrev}
          disabled={isAnimating}
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-primary text-primary-text hover:bg-primary/80 ease-in-out duration-300 transition-all text-2xl ${
            isAnimating ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          aria-label="Previous slide"
        >
          &lt;
        </button>

        {/* Cards Container */}
        <div 
          ref={containerRef}
          className='flex gap-12 ml-25 transition-all duration-500 ease-in-out'
        >
          {getVisibleCards().map((step, idx) => (
            <div 
              key={`${step.id}-${idx}`}
              className={`shrink-0 ${getCardWidth()} transition-all duration-500 ease-in-out transform ${
                isAnimating ? 'translate-x-2 opacity-90' : 'translate-x-0 opacity-100'
              } hover:scale-[1.02] hover:shadow-2xl`}
            >
              <div className='flex flex-col items-center text-center p-6'>
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary mb-6 transition-transform duration-300 hover:scale-110">
                  <p className="text-base font-bold leading-none text-primary-text">
                    {step.id}
                  </p>
                </div>

                <div className='w-full border-4 border-white rounded-3xl overflow-hidden transition-all duration-300 hover:border-primary'>
                  <img 
                    className='rounded-3xl w-full transition-transform duration-500 hover:scale-105'
                    src={step.src} 
                    alt={step.title}
                  />
                </div>

                <h1 className='mt-5 text-2xl font-semibold transition-colors duration-300 hover:text-primary'>
                  {step.title}
                </h1>

                <p className='mt-2 transition-colors duration-300 hover:text-gray-300'>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Button - Next */}
        <button 
          onClick={handleNext}
          disabled={isAnimating}
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-primary text-primary-text hover:bg-primary/80 ease-in-out duration-300 transition-all text-2xl ${
            isAnimating ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          aria-label="Next slide"
        >
          &gt;
        </button>
      </div>

      {/* Pagination Dots */}
      <div className='flex justify-center gap-3 mt-8'>
        {steps.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true)
                setCurrentIndex(index)
                setTimeout(() => setIsAnimating(false), 500)
              }
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-primary w-8' 
                : 'bg-primary opacity-50'
            } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer hover:opacity-80'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default HowItWorks