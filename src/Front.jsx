import { Link } from 'react-router-dom';
import { AnimatedContainer, AnimatedItem } from './components/AnimatedSection';
import './index.css';

import FrontImage from './assets/web-images/tracktasty_frontpage.jpg';

function Front({ id }) {
  return (
    <section id={id} className="w-full bg-[#131112] text-[#FCEEEF] scroll-mt-20">
      <AnimatedContainer className="min-h-[90vh] flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-20 py-12 gap-12 max-w-7xl mx-auto">
        
        {/* Text Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
          <AnimatedItem>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-[#FCEEEF]">
              AI-Powered <span className="text-[#FF7580]">Nutrition Tracking</span> Made Easy
            </h1>
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-lg sm:text-xl text-[#B3A6A8] max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Simplify healthy eating with intelligent food recognition, personalized guidance, and body composition forecasting.
            </p>
          </AnimatedItem>

          <AnimatedItem>
            <div className="pt-2 flex justify-center lg:justify-start">
              <Link to="/download">
                <button className="px-8 py-3.5 rounded-full bg-[#FF8C95] hover:bg-[#FF7580] text-white font-semibold text-lg shadow-lg shadow-[#FF7580]/25 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
                  Download APK
                </button>
              </Link>
            </div>
          </AnimatedItem>
        </div>
        
        {/* App Screenshot Container */}
        <AnimatedItem className="w-full lg:w-1/2 flex justify-center">
          <div className="relative p-3 sm:p-4 rounded-[2.5rem] bg-white/5 border border-white/10 shadow-2xl backdrop-blur-sm">
            <img 
              className="w-full max-w-md lg:max-w-lg rounded-2xl border border-white/10 object-cover shadow-lg"
              src={FrontImage} 
              alt="TrackTasty App Interface" 
            />
          </div>
        </AnimatedItem>

      </AnimatedContainer>
    </section>
  );
}

export default Front;