import React from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import CreateTrip from './Pages/CreateTrip'
import Logout from './Pages/Logout'
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import LandingPage from './Pages/LandingPage'
import { BrowserRouter as Router,Routes,Route, useLocation } from 'react-router-dom'
import AllTrip from './Pages/AllTrip'
import TripDashboard from './Pages/TripDashboard'
const Layout = () => {
  const location=useLocation();
  const hide=['/login','/signup','/'];
  const hideLayout=hide.includes(location.pathname);
  return (
    <>
    {!hideLayout && <Header/>}
    <div className='min-h-screen' >
        <Routes>
           <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
          <Route path='/home'element={<Home/>}/>
            <Route path='/create'element={<CreateTrip/>}/>
              <Route path='/trips'element={<AllTrip/>}/>
               <Route path="/trip/:id" element={<TripDashboard />} />
                <Route path='/logout'element={<Logout/>}/>
        </Routes>
    </div>
    {!hideLayout && <Footer/>}
    </>
  )
}
const App=()=>{
  return(
<div>
  <Router>
    <Layout/>
  </Router>
</div>
  )
}



export default App
