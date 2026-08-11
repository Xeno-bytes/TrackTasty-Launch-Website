import { AnimatedContainer, AnimatedItem } from './components/AnimatedSection';
import './index.css';

function DownloadFront({ id }) {
  return (
    <section id={id} className="w-full bg-[#131112] text-[#FCEEEF] scroll-mt-20">
      <AnimatedContainer className="min-h-[95vh] flex flex-col justify-center items-center text-center px-6 sm:px-10 lg:px-16 py-16 sm:py-20 max-w-5xl mx-auto">
        
        <AnimatedItem>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-[#FCEEEF] mb-6">
            Your <span className="text-[#FF7580]">Personal Guide</span> to Understanding Exactly What Your Body Needs.
          </h1>
        </AnimatedItem>

        <AnimatedItem>
          <p className="text-lg sm:text-xl text-[#B3A6A8] max-w-3xl mx-auto leading-relaxed mb-8">
            Download the latest version of the application released few months ago.
          </p>
        </AnimatedItem>

        <AnimatedItem>
          <a 
            href="https://htszukb71pz22ac1.public.blob.vercel-storage.com/tracktasty-v.1.1.apk" 
            download="TrackTasty-v.1.1.apk"
          >
            <button className="px-8 py-3.5 rounded-full bg-[#FF8C95] hover:bg-[#FF7580] text-white font-semibold text-lg sm:text-xl shadow-lg shadow-[#FF7580]/25 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
              Download APK
            </button>
          </a>
        </AnimatedItem>

      </AnimatedContainer>
    </section>
  );
}

export default DownloadFront;