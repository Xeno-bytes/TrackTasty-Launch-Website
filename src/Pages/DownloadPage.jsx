import { useState } from 'react'

import '../index.css'


import Front from '../DownloadFront.jsx'
import Logs from '../Changelogs.jsx'

function DownloadPage() {
  const [count, setCount] = useState(0)

  return (
    <div >
        <Front id="HomePage" />
        <Logs />
    </div>
  )
}

export default DownloadPage
