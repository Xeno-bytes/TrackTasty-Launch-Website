import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'

function Modal({ isOpen, onClose, title, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative bg-[#131112] text-[#FCEEEF] border border-white/10 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col z-10"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-5 border-b border-white/10 bg-white/2">
              <h2 className="text-2xl font-bold text-[#FF7580]">{title}</h2>
              <button
                onClick={onClose}
                className="text-[#B3A6A8] hover:text-[#FCEEEF] text-3xl leading-none transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[60vh] text-[#ddc9cc] leading-relaxed custom-scrollbar">
              {children}
            </div>
            
            {/* Footer */}
            <div className="p-4 border-t border-white/10 flex justify-end bg-white/2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#FF8C95] hover:bg-[#FF7580] text-white font-semibold text-base shadow-md shadow-[#FF7580]/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default Modal