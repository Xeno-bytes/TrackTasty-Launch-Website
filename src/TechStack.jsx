import { AnimatedContainer, AnimatedItem } from './components/AnimatedSection';
import './index.css';

import FlutterIc from './assets/techstack/ic_flutter.webp'
import FirebaseIc from './assets/techstack/ic_firebase.png'
import DeepSeekIc from './assets/techstack/ic_deepseek.png'
import GeminiIc from './assets/techstack/ic_gemini.png'
import FatSecretIc from './assets/techstack/ic_fatsecret.png'

const technologies = [
  { 
    name: 'Flutter', 
    desc: 'Cross-platform framework for building the mobile interface.', 
    src: FlutterIc 
  },
  { 
    name: 'Firebase', 
    desc: 'Cloud backend for user authentication and data storage.', 
    src: FirebaseIc 
  },
  { 
    name: 'DeepSeek', 
    desc: 'AI chatbot for personalized nutritional guidance and meal plans.', 
    src: DeepSeekIc 
  },
  { 
    name: 'Gemini', 
    desc: 'Enables real-time food recognition via camera.', 
    src: GeminiIc 
  },
  { 
    name: 'FatSecret', 
    desc: 'Provides a wide volume of food database containing nutritional facts.', 
    src: FatSecretIc 
  },
];

function TechStack() {
  const duplicatedTech = [...technologies, ...technologies];

  return (
    <div className='h-auto bg-main-bg py-10 sm:py-16 md:py-20 lg:py-25 xl:py-30 overflow-hidden'>
      <AnimatedContainer>
        <AnimatedItem>
          <h1 className='text-3xl sm:text-4xl md:text-5xl mb-8 sm:mb-10 md:mb-12 lg:mb-15 text-center px-4'>
            Built with Modern Technology
          </h1>
        </AnimatedItem>

        {/* Mobile: Static Grid */}
        <div className='md:hidden px-4 sm:px-6'>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6'>
            {technologies.map((tech, index) => (
              <AnimatedItem key={index}>
                <div 
                  className='border-2 border-header-border bg-main-bg/95 p-4 sm:p-6 rounded-xl sm:rounded-2xl 
                             transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:bg-main-bg/12'
                >
                  <div className='flex flex-col items-center text-center'>
                    <img 
                      src={tech.src}  
                      alt={tech.name} 
                      className='h-16 sm:h-20 mb-4 sm:mb-6' 
                    />
                    
                    <h1 className='text-xl sm:text-2xl mb-3 sm:mb-4 font-semibold'>
                      {tech.name}
                    </h1>
                    
                    <h2 className='text-base sm:text-lg text-[#666]'>
                      {tech.desc}
                    </h2>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>

        {/* Desktop/Tablet: Scrolling Animation */}
        <AnimatedItem>
          <div className='hidden md:block overflow-hidden p-4 sm:p-6 md:p-8 lg:p-10'>
            <div className='flex animate-scroll group group-hover:pause'>
              {duplicatedTech.map((tech, index) => (
                <div 
                  key={index}
                  className='card-item group/card shrink-0 w-[320px] lg:w-90 xl:w-100 2xl:w-112.5 mx-4 lg:mx-5 xl:mx-6 
                             my-4 lg:my-5 border-2 border-header-border bg-main-bg/95 p-6 lg:p-8 xl:p-10 
                             rounded-2xl transition-all duration-300 ease-in-out 
                             hover:scale-[1.05] lg:hover:scale-[1.08] xl:hover:scale-110 hover:bg-main-bg/90
                             hover:border-white/60 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]'
                >
                  <div className='flex flex-col items-center text-center'>
                    <img 
                      src={tech.src}  
                      alt={tech.name} 
                      className='h-20 lg:h-22 xl:h-24 2xl:h-26 mb-6 lg:mb-8 xl:mb-10 transition-transform duration-300 group-hover/card:scale-130' 
                    />
                    
                    <h1 className='text-2xl lg:text-3xl xl:text-4xl mb-4 lg:mb-5 font-semibold'>
                      {tech.name}
                    </h1>
                    
                    <h2 className='text-lg lg:text-xl xl:text-2xl text-[#666]'>
                      {tech.desc}
                    </h2>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedItem>
      </AnimatedContainer>
    </div>
  );
}

export default TechStack;