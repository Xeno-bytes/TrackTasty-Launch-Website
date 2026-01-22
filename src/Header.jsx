import { useState } from 'react'
import { Link } from 'react-router-dom';
import './index.css'

import Icon from './assets/logos/Tracktasty-logo-long.png'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <header className='sticky top-0 z-50 bg-header-bg border-b-3 border-header-border px-4 py-4 md:px-10 md:py-5 text-title-text flex justify-between items-center'>
            <img src={Icon} alt="Logo" className="h-10 md:h-15" />

            {/* Desktop Navigation */}
            <nav className="hidden md:block">
                <ul className='flex list-none p-0 m-0 justify-around space-x-8 lg:space-x-10 text-lg lg:text-xl'>
                    <li className="transition-all duration-300 ease-in-out hover:text-title-text/70 hover:-translate-y-1">
                        <a href="/#HomePage">Home</a>
                    </li>
                    <li className="transition-all duration-300 ease-in-out hover:text-title-text/70 hover:-translate-y-1">
                        <a href="/#AboutPage">About</a>
                    </li>
                    <li className="transition-all duration-300 ease-in-out hover:text-title-text/70 hover:-translate-y-1">
                        <a href="/#HowItWorksPage">How it Works</a>
                    </li>
                    <li className="transition-all duration-300 ease-in-out hover:text-title-text/70 hover:-translate-y-1">
                        <Link to="/download">Download</Link>
                    </li>
                </ul>
            </nav>

            {/* Mobile Hamburger Button */}
            <button 
                className="md:hidden flex flex-col justify-center items-center w-10 h-10 relative"
                onClick={toggleMenu}
                aria-label="Toggle menu"
            >
                <span className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'}`}></span>
                <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : 'opacity-100 mt-1'}`}></span>
                <span className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1 mt-1'}`}></span>
            </button>

            {/* Mobile Navigation Menu */}
            <div className={`
                fixed inset-0 bg-header-bg z-40 flex flex-col items-center justify-center
                transition-all duration-300 ease-in-out
                ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
                md:hidden
            `}>
                <ul className='flex flex-col list-none p-0 m-0 items-center space-y-8 text-2xl'>
                    <li className="transition-all duration-300 ease-in-out hover:text-title-text/70">
                        <a href="/#HomePage" onClick={closeMenu} className="block py-2">Home</a>
                    </li>
                    <li className="transition-all duration-300 ease-in-out hover:text-title-text/70">
                        <a href="/#AboutPage" onClick={closeMenu} className="block py-2">About</a>
                    </li>
                    <li className="transition-all duration-300 ease-in-out hover:text-title-text/70">
                        <a href="/#HowItWorksPage" onClick={closeMenu} className="block py-2">How it Works</a>
                    </li>
                    <li className="transition-all duration-300 ease-in-out hover:text-title-text/70">
                        <a href="/download" onClick={closeMenu} className="block py-2">Download</a>
                    </li>
                </ul>
                
                {/* Close button for mobile */}
                <button 
                    className="absolute top-6 right-6 text-3xl text-title-text hover:text-title-text/70"
                    onClick={closeMenu}
                    aria-label="Close menu"
                >
                    ×
                </button>
            </div>

            {/* Overlay when mobile menu is open */}
            {isMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
                    onClick={closeMenu}
                ></div>
            )}
        </header>
    )
}

export default Header;