import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Loginpage from './Pages/Loginpage'
import Sidebar from './Component/Sidebar'
import DashboardLayout from './Pages/Dashboard'
import InputField from './Component/UI/InputFileld'
import RegisterationFrom from './Features/RegisterationFrom'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>

        <Loginpage/>
       <Sidebar/>
       
       <DashboardLayout/> 
      
       <RegisterationFrom/>
      
     
      </div>
    </>
  )
}

export default App
