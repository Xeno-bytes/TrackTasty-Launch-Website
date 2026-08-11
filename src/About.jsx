import { AnimatedContainer, AnimatedItem } from './components/AnimatedSection';
import './index.css';

function About({ id }) {
  const features = [
    {
      id: 1,
      icon: '🔎',
      title: 'Extensive Food Database',
      description: 'Search from thousands of foods via FatSecret API with accurate macro data.',
    },
    {
      id: 2,
      icon: '📷',
      title: 'Real-Time Food Recognition',
      description: 'Snap a photo using Gemini API to identify food and calculate macros.',
    },
    {
      id: 3,
      icon: '💬',
      title: 'AI Nutrition Assistant',
      description: 'Get personalized meal suggestions via DeepSeek chatbot based on your goals.',
    },
    {
      id: 4,
      icon: '📊',
      title: 'Body Composition Forecasting',
      description: 'Predict weight and body changes for the next 4 months based on your habits.',
    },
    {
      id: 5,
      icon: '🏆',
      title: 'Achievement System',
      description: 'Unlock badges and complete challenges to stay motivated on your journey.',
    },
  ];

  return (
    <div id={id} className="scroll-mt-24 text-[#FCEEEF]">
      {/* First Section: About Project  */}
      <div className="h-auto bg-main-bg/98 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-80 py-8 sm:py-12 md:py-16 lg:py-20 xl:py-25 2xl:py-30 border-y border-white/5">
        <AnimatedContainer>
          <AnimatedItem>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl mb-8 sm:mb-10 md:mb-12 lg:mb-15 text-center font-bold">
              About <span className="text-[#FF7580]">TrackTasty</span>
            </h1>
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-lg sm:text-xl md:text-2xl text-[#B3A6A8] mb-6 sm:mb-8 md:mb-10 leading-relaxed">
              TrackTasty is an AI-powered capstone project developed by students from STI College San Jose Del Monte.
              This mobile application addresses the challenges of maintaining a balanced diet by combining artificial intelligence
              with modern nutrition tracking to make healthy eating accessible and sustainable for everyone.
            </p>
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-lg sm:text-xl md:text-2xl text-[#B3A6A8] mb-6 sm:mb-8 md:mb-10 leading-relaxed">
              The system integrates food recognition, macro tracking, chatbot-based nutrition guidance, and body composition        
              forecasting to help users maintain a balanced diet and achieve their health goals efficiently through intelligent
              automation and predictive analytics.      
            </p>
          </AnimatedItem>
        </AnimatedContainer>
      </div>

      {/* Features Section (Base Tone to Alternate Back) */}
      <div className="h-auto bg-[#131112] px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-30 py-8 sm:py-12 md:py-16 lg:py-20 xl:py-25">
        <AnimatedContainer>
          <AnimatedItem>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl mb-6 sm:mb-8 md:mb-10 text-center font-bold">
              Key Features
            </h1>
          </AnimatedItem>

          <AnimatedItem>
            <h2 className="text-xl sm:text-2xl md:text-3xl mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-25 2xl:mb-35 text-center text-[#B3A6A8]">
              Powered by AI to simplify nutrition management
            </h2>
          </AnimatedItem>

          {/* Features Grid */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-16 2xl:gap-20">        
            {features.map((feature) => (
              <AnimatedItem key={feature.id} className="w-full sm:w-[45%] lg:w-[30%] xl:w-70 2xl:w-96">
                <div className="group flex flex-col items-center text-center px-4 sm:px-2 cursor-pointer">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 aspect-square flex items-center justify-center border-4 sm:border-5 md:border-6 border-[#FF7580]/30 rounded-full bg-[#FF7580]/10 shadow-lg shadow-[#FF7580]/10 transition-all duration-300 ease-out group-hover:scale-110 group-hover:border-[#FF7580] group-hover:bg-[#FF7580]/20 group-hover:shadow-[#FF7580]/30">
                    <p className="text-[24pt] sm:text-[28pt] md:text-[32pt] lg:text-[36pt] leading-none transition-transform duration-300 ease-out group-hover:scale-125">
                      {feature.icon}
                    </p>
                  </div>

                  <h3 className="text-xl sm:text-2xl md:text-3xl mt-4 sm:mt-5 md:mt-6 font-semibold text-[#FCEEEF] transition-colors duration-300 group-hover:text-[#FF7580]">
                    {feature.title}
                  </h3>

                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl mt-2 sm:mt-3 text-[#B3A6A8] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedContainer>
      </div>
    </div>
  )
}

export default About;