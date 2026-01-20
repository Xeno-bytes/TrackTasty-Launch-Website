import { Routes, Route } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import LandingPage from './Pages/LandingPage.jsx'
import DownloadPage from './Pages/DownloadPage.jsx'
import './index.css'

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/download" element={<DownloadPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App