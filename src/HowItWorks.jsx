import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedContainer, AnimatedItem } from './components/AnimatedSection';
import './index.css';

import Step1 from './assets/web-images/tracktasty-step1.png';
import Step2 from './assets/web-images/tracktasty-step2.jpg';
import Step3 from './assets/web-images/tracktasty-step3.gif';
import Step4 from './assets/web-images/tracktasty-step4.gif';
import Step5 from './assets/web-images/tracktasty-step5.gif';

function HowItWorks({ id }) {
  const [activeStep, setActiveStep] = useState(0);
  const [subStepIndex, setSubStepIndex] = useState(0);

  const steps = [
    {
      id: 1,
      src: [Step1, Step2], // Alternates between Step1 image and Step2 image
      title: 'Download & Register',
      description: 'Install the APK and quickly set up your account to get started.',
      duration: 8000,
    },
    {
      id: 2,
      src: Step3,
      title: 'Personalize Your Plan',
      description: 'Set your dietary preferences, health targets, and macro goals.',
      duration: 7000,
    },
    {
      id: 3,
      src: Step4,
      title: 'Log Meals Effortlessly',
      description: 'Track nutrients through photo recognition, database search, or AI assistance.',
      duration: 12000,
    },
    {
      id: 4,
      src: Step5,
      title: 'Track Your Progress',
      description: 'Monitor body composition forecasts and unlock achievement badges.',
      duration: 8000,
    },
  ];

  // Alternates images for Step 1
  useEffect(() => {
    if (activeStep !== 0) {
      setSubStepIndex(0);
      return;
    }

    const subInterval = setInterval(() => {
      setSubStepIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4000);

    return () => clearInterval(subInterval);
  }, [activeStep]);

  // Step slideshow timer
  useEffect(() => {
    const currentDuration = steps[activeStep].duration || 8000;
    
    const timer = setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, currentDuration);

    return () => clearTimeout(timer);
  }, [activeStep, steps]);

  const currentStepObj = steps[activeStep];
  const activeImage = Array.isArray(currentStepObj.src)
    ? currentStepObj.src[subStepIndex]
    : currentStepObj.src;

  return (
    <section id={id} className="w-full bg-main-bg/98 text-[#FCEEEF] py-20 lg:py-28 border-y border-white/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Header */}
        <AnimatedContainer className="text-center max-w-2xl mx-auto mb-16 space-y-5">
          <AnimatedItem>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              How It <span className="text-[#FF7580]">Works</span>
            </h2>
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-lg sm:text-xl text-[#B3A6A8]">
              Experience smart nutrition tracking in four simple steps
            </p>
          </AnimatedItem>
        </AnimatedContainer>

        {/* Interactive Layout */}
        <AnimatedContainer className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Step Tabs */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <button
                  key={step.id}
                  onClick={() => {
                    setActiveStep(index);
                    setSubStepIndex(0);
                  }}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 relative cursor-pointer border ${
                    isActive
                      ? 'bg-white/6 border-[#FF7580]/50 shadow-lg'
                      : 'bg-transparent border-transparent hover:bg-white/2 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#FF7580] text-white'
                          : 'bg-white/10 text-[#B3A6A8]'
                      }`}
                    >
                      {step.id}
                    </span>

                    <div className="space-y-1">
                      <h3
                        className={`text-lg sm:text-xl font-bold transition-colors ${
                          isActive ? 'text-[#FCEEEF]' : 'text-[#B3A6A8]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      {isActive && (
                        <p className="text-sm text-[#B3A6A8] leading-relaxed pt-1">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Vertical Mobile Phone Container */}
          <div className="lg:col-span-7 flex justify-center items-center relative">
            
            <div className="absolute w-72 h-72 bg-[#FF7580]/15 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative w-full max-w-[320px] sm:max-w-90 p-3 sm:p-4 rounded-[2.5rem] bg-white/3 border border-white/10 shadow-2xl backdrop-blur-md">
              <div className="relative w-full aspect-9/18 rounded-2xl overflow-hidden bg-[#131112]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeStep}-${subStepIndex}`}
                    src={activeImage}
                    alt={currentStepObj.title}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </AnimatePresence>
              </div>
            </div>

          </div>

        </AnimatedContainer>

      </div>
    </section>
  );
}

export default HowItWorks;