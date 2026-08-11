import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedContainer, AnimatedItem } from './components/AnimatedSection';
import './index.css';

const changelogData = [
  {
    version: "v1.1",
    date: "November 15, 2025",
    changes: [
      "Receive achievement when user hits a goal.",
      "Implemented celebration message when user hits a goal.",
      "Added warning message when user hits 95% of their macro goal.",
      "Added recommended goal weight when registering an account."
    ]
  },
  {
    version: "v1.0",
    date: "October 22, 2025",
    changes: [
      "Completed version of TrackTasty",
      "Added more detailed progress analysis summary in Analytics.",
      "Migrated 2FA function from Firebase Authentication to Email.JS",
      "Fixed calculation of weight forecasting.",
      "Fixed problems in Analytics graph where it doesn't display some data properly.",
      "Fixed minor bugs."
    ]
  },
  {
    version: "v0.9",
    date: "October 12, 2025",
    changes: [
      "Completed admin functionality.",
      "Improved chatbot instructions.",
      "Fixed minor bugs."
    ]
  },
  {
    version: "v0.8",
    date: "October 9, 2025",
    changes: [
      "Improved progress analysis summary in Analytics.",
      "Changed gemini instructions to handle image recognition feature better.",
      "Added chatbot report functions."
    ]
  },
  {
    version: "v0.7",
    date: "September 28, 2025",
    changes: [
      "Implemented always updating screen",
      "Improved chatbot user interface",
      "Added loading animation during image recognition process",
      "Improved description of user forms during user registration",
      "Fixed minor bugs."
    ]
  },
  {
    version: "v0.6",
    date: "September 17, 2025",
    changes: [
      "Added real-time food recognition function.",
      "Fixed errors on weight forecasting system."
    ]
  },
  {
    version: "v0.5",
    date: "September 15, 2025",
    changes: [
      "Sign-up functionality overhaul. Added more forms to get accurate information of users.",
      "Chatbot instructions overhaul. Made it more restricted to nutritional topics and added meal suggestions.",
      "Added forecasting system"
    ]
  },
  {
    version: "v0.4",
    date: "August 26, 2025",
    changes: [
      "Implemented chatbot functionalities to the app.",
      "Implemented notification settings.",
      "Added weight forecasting."
    ]
  },
  {
    version: "v0.3",
    date: "August 22, 2025",
    changes: [
      "Added admin dashboard.",
      "Implemented food search page.",
      "Added ways to edit existing information of users (e.g. diet preferences, recalculation of weight goal)"
    ]
  },
  {
    version: "v0.2",
    date: "August 21, 2025",
    changes: [
      "Improved analytics page.",
      "Improved achievements page.",
      "Added user feedback page.",
      "Implemented stricter input restrictions to all pages."
    ]
  },
  {
    version: "v0.1",
    date: "August 3, 2025",
    changes: [
      "Implemented macro tracking",
      "Working floating action button.",
      "Added pages that asks users that will be used for the main functionalities of the application.",
      "Created the general user interface of the application."
    ]
  }
];

const INITIAL_VISIBLE_COUNT = 3;

function Changelogs({ id }) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  
  const showMore = () => {
    setVisibleCount(changelogData.length);
  };
  
  const showLess = () => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };
  
  const displayedChangelogs = changelogData.slice(0, visibleCount);

  return (
    <div id={id} className='min-h-screen bg-main-bg/95 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-6 sm:py-8 md:py-10 lg:py-12 scroll-mt-24'>
      <AnimatedContainer className='max-w-4xl lg:max-w-6xl mx-auto'>
        <AnimatedItem>
          <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-6 sm:mt-8 md:mt-10 mb-8 sm:mb-10 md:mb-12 text-primary font-bold'>
            Change Logs
          </h1>
        </AnimatedItem>

        <div className='space-y-6 sm:space-y-8 md:space-y-10'>
          <AnimatePresence mode="sync">
            {displayedChangelogs.map((log) => (
              <motion.div 
                key={`${log.version}-${log.date}`} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className='mb-4 sm:mb-6 md:mb-8 p-4 sm:p-5 md:p-6 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-300'
              >
                <h2 className='text-xl sm:text-2xl md:text-3xl text-primary-light mb-3 sm:mb-4 font-semibold'>
                  {log.version} - {log.date}
                </h2>

                <ul className='text-gray-400 sm:text-gray-500 list-disc pl-5 sm:pl-6 md:pl-7 space-y-2 sm:space-y-3'>
                  {log.changes.map((change, changeIndex) => (
                    <li 
                      key={changeIndex} 
                      className='text-base sm:text-lg md:text-xl leading-relaxed'
                    >
                      {change}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show More/Less buttons */}
        {changelogData.length > INITIAL_VISIBLE_COUNT && (
          <AnimatedItem className='mt-10 sm:mt-12 md:mt-16 flex justify-center'>
            {visibleCount < changelogData.length ? (
              <button
                onClick={showMore}
                className='px-8 py-3.5 rounded-full bg-[#FF8C95] hover:bg-[#FF7580] text-white font-semibold text-lg sm:text-xl shadow-lg shadow-[#FF7580]/25 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
              >
                Show All Changelogs
              </button>
            ) : (
              <button
                onClick={showLess}
                className='px-8 py-3.5 rounded-full bg-gray-600 hover:bg-gray-700 text-white font-semibold text-lg sm:text-xl shadow-lg shadow-gray-700/25 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
              >
                Show Less
              </button>
            )}
          </AnimatedItem>
        )}

        {/* Version counter */}
        <AnimatedItem className='mt-8 sm:mt-10 md:mt-12 text-center'>
          <p className='text-gray-400 text-sm sm:text-base md:text-lg'>
            Showing {displayedChangelogs.length} of {changelogData.length} versions
          </p>
        </AnimatedItem>
      </AnimatedContainer>
    </div>
  )
}

export default Changelogs;