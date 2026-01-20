import { useState } from 'react'

import '../index.css'

import Front from '../Front.jsx'
import About from '../About.jsx'
import HowItWorks from '../HowItWorks.jsx'
import TechStack from '../TechStack.jsx'

function LandingPage() {
  const [count, setCount] = useState(0)

  return (
    <div >
        <Front id="HomePage" />
        <About id="AboutPage" />
        <HowItWorks id="HowItWorksPage"/>
        <TechStack />
    </div>
  )
}

export default LandingPage
