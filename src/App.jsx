import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'

function App() {

  const [darkMode, setdarkMode] = useState(false)
  const [showHam, setshowHam] = useState(false)

  const handleDarkMode = () => {
    setdarkMode(!darkMode);
  }




  return (

    <>

      <Navbar mode={darkMode}
        hamMode={showHam}
        onClick={handleDarkMode}
        onHamclick={() => { setshowHam(!showHam) }} />
      <Manager mode={darkMode} />

    </>
  )
}

export default App
