import { useState } from 'react'
import { Link } from 'react-router-dom';
import './index.css'

import icon from './assets/logos/Tracktasty-logo-long.png'
import Modal from './Modal.jsx'

function Footer() {
  const [count, setCount] = useState(0)
  const [showFAQ, setShowFAQ] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  const faqContent = {
    "Getting Started & Account": [
      {
        question: "How do I create a TrackTasty account?",
        answer: "On the startup page, select 'Sign Up' or 'Register.' You will be guided through creating a new account that you can use to log in."
      },
      {
        question: "I forgot my password. What should I do?",
        answer: "On the login page, use the 'Forget Password' option. You will be able to reset your password after verifying your identity through your registered email."
      },
      {
        question: "Why do I need to provide my personal information during sign-up?",
        answer: "This information is essential for our system to accurately calculate your personalized daily calorie needs and macronutrient goals (carbs, fats, and protein). This ensures your meal plans and tracking are tailored specifically to you."
      },
      {
        question: "What are dietary preferences and allergies used for?",
        answer: "Your dietary preferences (e.g., vegetarian, keto) help our chatbot prioritize foods you enjoy when generating meal plans. Your allergies are used to avoid suggesting foods that may be harmful to you."
      }
    ],
    "Understanding Macro Tracking": [
      {
        question: "What are macros and why should I track them?",
        answer: "Macros (short for macronutrients) are the three main nutrients your body needs in large amounts: carbohydrates, proteins, and fats. Tracking them helps ensure you're getting the right balance of nutrients to support your fitness goals, whether it's weight loss, muscle gain, or maintenance."
      },
      {
        question: "How does macro tracking differ from calorie counting?",
        answer: "While calorie counting focuses only on total energy intake, macro tracking ensures you're getting the right proportions of proteins, carbs, and fats. This helps optimize body composition, energy levels, and overall health beyond just weight management."
      },
      {
        question: "What if I go over my macros for one day?",
        answer: "Don't worry! One day won't ruin your progress. Just return to your targets the next day. Consistency over time matters more than perfection every single day."
      },
      {
        question: "How long does it take to see results from macro tracking?",
        answer: "Most people notice changes in energy levels within 1-2 weeks, while physical changes typically become noticeable after 4-6 weeks of consistent tracking."
      },
      {
        question: "What's the best way to measure food for accuracy?",
        answer: "Use a food scale for solids, measuring cups for liquids, and track everything in the TrackTasty app immediately after measuring for best accuracy."
      }
    ],
    "Using the App & Features": [
      {
        question: "What is shown on the Home Page?",
        answer: "The Home Page is your dashboard. It displays your current progress towards your daily macro intake and allows you to view your data from the previous seven days."
      },
      {
        question: "What can I ask the Chatbot?",
        answer: "You can use the chatbot to:\n• Get general nutritional information.\n• Ask for recipes and create a personalized meal plan.\n• Find out the nutritional value of a specific food.\n• Get food recommendations that you can easily log."
      },
      {
        question: "What information is available on the Analytics Page?",
        answer: "The Analytics page gives you a clear view of your progress with a graph of your calorie intake and a history of your weight logs. It also provides a forecast of your future weight based on your current habits."
      },
      {
        question: "How do I log food I've eaten?",
        answer: "You can log food in four convenient ways:\n1. Manual Input: Enter the food details yourself.\n2. Search Database: Use the Food Page to search our extensive database.\n3. Camera Scan: Take a picture of your food for instant identification.\n4. Chatbot Recommendation: Ask the chatbot for a meal recommendation and log it directly from the chat."
      }
    ],
    "Managing My Preferences": [
      {
        question: "Can I change my dietary preferences or allergies after signing up?",
        answer: "Yes! You can update your dietary preferences and allergies at any time from the side drawer in the 'Edit Food Preference' section. This will immediately influence future meal plan suggestions from the chatbot."
      },
      {
        question: "What if my fitness goals change? Can I update my macro goals?",
        answer: "Absolutely. You can recalculate your macronutrient goals at any time by clicking 'Edit Goals' in the side drawer. Just update your information, and your new macros will be calculated for you."
      },
      {
        question: "Can I set reminders to log my meals?",
        answer: "Yes. You can manage your meal notifications in the 'Notification Settings' within the side drawer. You can turn reminders on or off and set specific times for breakfast, lunch, and dinner notifications."
      }
    ],
    "Support": [
      {
        question: "How can I report a bug or suggest a new feature?",
        answer: "We value your feedback! Please use the 'Send Feedback' page in the side drawer to share your experiences or suggestions."
      },
      {
        question: "How do I report an issue with the chatbot?",
        answer: "If you encounter a problem with the chatbot, you can report it directly within the Chatbot Page. Click the settings icon and select 'Report Chatbot Issue.'"
      }
    ]
  }

  const termsContent = `
    <div class="space-y-6">      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primary">1. ACCEPTANCE OF TERMS</h4>
        <p class="text-[#9b9a9a]">By accessing or using TrackTasty ("the App"), you agree to be bound by these Terms and Conditions. If you do not agree to all terms, please discontinue use immediately. Continued use constitutes acceptance of any modifications.</p>
      </div>
      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primary">2. SERVICE DESCRIPTION</h4>
        <p class="text-[#9b9a9a]">TrackTasty is a macro-nutrient tracking application designed to help beginners monitor food intake, calculate nutritional requirements, and support weight management goals. The App provides personalized macro calculations based on user-provided information including age, gender assigned at birth, weight, height, activity level, weight goals, dietary preferences, and allergies.</p>
      </div>
      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primary">3. USER GUIDELINES</h4>
        <ul class="text-[#9b9a9a] list-disc pl-5 space-y-1">
          <li>You must provide accurate and complete information for macro calculations</li>
          <li>You agree to use the App only for lawful purposes</li>
          <li>You must be at least 14 years old to use the App</li>
          <li>You acknowledge that results may vary based on individual adherence</li>
        </ul>
      </div>
      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primary">4. MEDICAL DISCLAIMER</h4>
        <p class="text-[#9b9a9a]">TrackTasty provides nutritional information and tracking tools for informational purposes only. The App is not intended to diagnose, treat, cure, or prevent any disease or health condition. Always consult with a qualified healthcare professional before making significant changes to your diet or exercise routine. The macro calculations are estimates and should be used as guidelines rather than strict prescriptions.</p>
      </div>
      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primary">5. DATA COLLECTION AND PRIVACY</h4>
        <p class="text-[#9b9a9a]">We collect personal information (such as your preferences and app usage) to provide and improve our services. Your data is stored securely and handled according to our Privacy Policy. By using TrackTasty, you agree to the collection and processing of your data as described in our Privacy Policy. We comply with the Data Privacy Act of 2012 (Republic Act No. 10173) and ensure that your personal information is collected, used, and protected in accordance with Philippine data privacy laws.</p>
      </div>
      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primary">6. INTELLECTUAL PROPERTY</h4>
        <p class="text-[#9b9a9a]">All content, features, and functionality developed by us for the TrackTasty application are owned by us and are protected by international copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create derivative works of our proprietary content without our explicit permission.</p>
        <p class="text-[#9b9a9a]">However, the application utilizes data and services provided by third-party APIs, including but not limited to Gemini API (Google), FatSecret Platform (FatSecret), and DeepSeek API (DeepSeek). The use of any content, data, or functionality provided by these third-party APIs is governed by their respective terms of service and intellectual property policies. You acknowledge and agree that we are not the owners of this third-party content and are not responsible for your use of it.</p>
      </div>
      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primary">7. LIMITATION OF LIABILITY</h4>
        <p class="text-[#9b9a9a]">TrackTasty and its developers shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use the App. This includes but is not limited to errors in macro calculations, nutritional information, or any health-related outcomes.</p>
      </div>
      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primary">8. MODIFICATIONS TO TERMS</h4>
        <p class="text-[#9b9a9a]">We reserve the right to modify these Terms and Conditions at any time. Continued use of the App after changes constitutes acceptance of the modified terms. Users will be notified of significant changes through the App or via email.</p>
      </div>
      
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-primaryd">9. TERMINATION</h4>
        <p class="text-[#9b9a9a]">We may terminate or suspend your access to TrackTasty immediately, without prior notice, for conduct that we believe violates these Terms or is harmful to other users or the App's operation.</p>
      </div>
      
      <div class="text-center pt-4 border-t">
        <p class="text-[#9b9a9a] italic">By using TrackTasty, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.</p>
      </div>
    </div>
  `

  return (
    <>
      {/* FAQ Modal */}
      <Modal 
        isOpen={showFAQ} 
        onClose={() => setShowFAQ(false)}
        title="Frequently Asked Questions"
      >
      <div className="space-y-8">
        {Object.entries(faqContent).map(([section, questions]) => (
          <div key={section} className="space-y-4">
            <h3 className="text-xl font-bold text-primary border-b pb-2">
              {section}
            </h3>
            
            <div className="space-y-6">
              {questions.map((item, index) => (
                <div key={index} className="space-y-2">
                  <h4 className="text-lg font-semibold text-primary-text">
                    Q: {item.question}
                  </h4>
                  <p className="text-[#9b9a9a] whitespace-pre-line">
                    A: {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>

      {/* Terms & Conditions Modal */}
      <Modal 
      isOpen={showTerms} 
      onClose={() => setShowTerms(false)}
      title="Terms & Conditions"
    >
      <div className="space-y-6">
        
        <div dangerouslySetInnerHTML={{ __html: termsContent }} />
      </div>
    </Modal>

      <div className='h-auto bg-main-bg border-2 border-header-border px-4 sm:px-8 md:px-15 lg:px-30 pt-8 sm:pt-10 md:pt-12 lg:pt-15 pb-5'>
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 md:gap-8'>
          
          {/* Left Section - Logo and Description */}
          <div className='w-full lg:w-auto'>
            <img src={icon} alt="TrackTasty logo" className='h-10 sm:h-12 md:h-14 lg:h-12 mx-auto lg:mx-0' />
            
            <p className='text-base sm:text-lg md:text-xl mt-2 mb-2 text-center lg:text-left max-w-xl lg:max-w-md mx-auto lg:ml-4'>
              AI-Powered Macro Tracking Application
            </p>
          </div>

          {/* Right Section - Links */}
          <div className='w-full lg:w-auto flex items-center justify-center lg:justify-end'>
            
            <div className='flex flex-col sm:flex-row items-center gap-4 sm:gap-4 md:gap-5'>
              
              {/* Mobile layout - vertical */}
              <div className='flex flex-col items-center gap-3 sm:hidden'>
                <button 
                  onClick={() => setShowFAQ(true)}
                  className='text-lg text-button-color hover:text-button-color/80 duration-300 ease-in-out transition-colors cursor-pointer'
                >
                  FAQs
                </button>
                <button 
                  onClick={() => setShowTerms(true)}
                  className='text-lg text-button-color hover:text-button-color/80 duration-300 ease-in-out transition-colors cursor-pointer'
                >
                  Terms & Conditions
                </button>
                <a href="/download">
                  <button className='text-lg text-button-color hover:text-button-color/80 duration-300 ease-in-out transition-colors cursor-pointer'>
                    Download
                  </button>
                </a>
              </div>
              
              {/* Desktop/tablet layout */}
              <div className='hidden sm:flex items-center gap-4 md:gap-5'>
                <button 
                  onClick={() => setShowFAQ(true)}
                  className='text-lg md:text-xl text-button-color hover:text-button-color/80 duration-300 ease-in-out transition-colors cursor-pointer whitespace-nowrap'
                >
                  FAQs
                </button>

                <p className='text-xl md:text-2xl text-gray-400'>
                  |
                </p>

                <button 
                  onClick={() => setShowTerms(true)}
                  className='text-lg md:text-xl text-button-color hover:text-button-color/80 duration-300 ease-in-out transition-colors cursor-pointer whitespace-nowrap'
                >
                  Terms & Conditions
                </button>

                <p className='text-xl md:text-2xl text-gray-400'>
                  |
                </p>

                <Link to="/download">
                  <button className='text-lg md:text-xl text-button-color hover:text-button-color/80 duration-300 ease-in-out transition-colors cursor-pointer whitespace-nowrap'>
                    Download
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className='mt-8 sm:mt-10 md:mt-12 lg:mt-15'>
          <p className='text-xs sm:text-sm text-center'>
            © 2025 TrackTasty Capstone Project. All rights reserved.
          </p>
        </div>
      </div>
    </>
  )
}

export default Footer