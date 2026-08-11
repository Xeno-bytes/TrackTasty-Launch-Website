import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './assets/logos/Tracktasty-logo-long.png'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
    const closeMenu = () => setIsMenuOpen(false)

    return (
            <header className="sticky top-0 z-50 bg-[#131112] backdrop-blur-md border-b border-white/10 px-6 py-4 text-[#FCEEEF] flex justify-between items-center transition-colors">            <Link to="/#HomePage" className="flex items-center">
                <img src={Icon} alt="TrackTasty Logo" className="h-8 md:h-10 w-auto" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:block">
                <ul className='flex items-center space-x-8 text-sm font-medium text-[#B3A6A8]'>
                    <li className="hover:text-[#FF7580] transition-colors">
                        <a href="/#HomePage">Home</a>
                    </li>
                    <li className="hover:text-[#FF7580] transition-colors">
                        <a href="/#AboutPage">About</a>
                    </li>
                    <li className="hover:text-[#FF7580] transition-colors">
                        <a href="/#HowItWorksPage">How it Works</a>
                    </li>
                    <li>
                        <Link 
                            to="/download" 
                            className="px-5 py-2 rounded-full bg-[#FF8C95] hover:bg-[#FF7580] text-white font-semibold text-sm transition-all shadow-md shadow-[#FF7580]/20 block"
                        >
                            Download
                        </Link>
                    </li>
                </ul>
            </nav>

            {/* Mobile Hamburger Button */}
            <button 
                className="md:hidden flex flex-col justify-center items-center w-10 h-10 relative text-[#FCEEEF]"
                onClick={toggleMenu}
                aria-label="Toggle menu"
            >
                <span className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'}`}></span>
                <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : 'opacity-100 mt-1'}`}></span>
                <span className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1 mt-1'}`}></span>
            </button>

            {/* Mobile Navigation Menu */}
            <div className={`
                fixed inset-0 bg-[#131112] z-40 flex flex-col items-center justify-center
                transition-all duration-300 ease-in-out
                ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
                md:hidden
            `}>
                <ul className='flex flex-col items-center space-y-8 text-xl text-[#B3A6A8]'>
                    <li className="hover:text-[#FF7580] transition-colors">
                        <a href="/#HomePage" onClick={closeMenu} className="block py-2">Home</a>
                    </li>
                    <li className="hover:text-[#FF7580] transition-colors">
                        <a href="/#AboutPage" onClick={closeMenu} className="block py-2">About</a>
                    </li>
                    <li className="hover:text-[#FF7580] transition-colors">
                        <a href="/#HowItWorksPage" onClick={closeMenu} className="block py-2">How it Works</a>
                    </li>
                    <li>
                        <Link 
                            to="/download" 
                            onClick={closeMenu} 
                            className="px-6 py-2.5 rounded-full bg-[#FF7580] hover:bg-[#FF8C95] text-white font-semibold transition-all shadow-lg shadow-[#FF7580]/20"
                        >
                            Download
                        </Link>
                    </li>
                </ul>
                
                <button 
                    className="absolute top-6 right-6 text-3xl text-[#B3A6A8] hover:text-[#FCEEEF]"
                    onClick={closeMenu}
                    aria-label="Close menu"
                >
                    ×
                </button>
            </div>

            {/* Overlay */}
            {isMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
                    onClick={closeMenu}
                ></div>
            )}
        </header>
    )
}

export default Header