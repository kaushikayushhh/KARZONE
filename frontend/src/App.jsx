import React, { useEffect, useState } from 'react'
import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './components/Login'
import SignUp from './components/SignUp'
import ContactPage from './pages/ContactPage'
import CarsPage from './pages/CarsPage'
import CarDetailPage from './pages/CarDetailPage'
import { FaArrowUp } from 'react-icons/fa'
import MyBookings from './components/MyBookings'
import VerifyPaymentPage from './pages/VerifyPaymentPage'

// Protected Route
const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const authToken = localStorage.getItem("token");

  if (!authToken) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
};


const RedirectIfAuthenticated=({children})=>{
  const authToken = localStorage.getItem('token');
  if(authToken){
    return <Navigate to="/" replace />
  }
  return children;
}

const App = () => {
  const [showButton, setShowButton] = useState(false);
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [location]); // ✅ runs when route changes

  // Show "scroll to top" button after scrolling down
  useEffect(() => {
    const handleScroll = () => setShowButton(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll); // ✅ fixed spelling
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
       
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cars" element={<CarsPage />} />
        <Route
          path="/cars/:id"
          element={
            <ProtectedRoute>
              <CarDetailPage />
            </ProtectedRoute>
          }
        />

          <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />


         <Route path="/login" element={
          <RedirectIfAuthenticated>
          <Login />
          </RedirectIfAuthenticated>

          } />
        <Route path="/signup" element={
          <RedirectIfAuthenticated>
          
          <SignUp />
          </RedirectIfAuthenticated>
        }/>

        <Route path='/success' element={<VerifyPaymentPage/>}/>
        <Route path='/cancel' element={<VerifyPaymentPage/>}/>
        <Route path='*' element={<Navigate to="/" replace/>}/>

      </Routes>

      {/* Scroll-to-top button */}
      {showButton && (
        <button
          onClick={scrollUp}
          className="fixed bottom-8 right-8 p-3 rounded-full  from-orange-600 to-orange-700 text-white shadow-lg hover:opacity-90 transition-all duration-300"
          aria-label="Scroll to top"
        >
          <FaArrowUp size={20} />
        </button>
      )}
    </>
  );
};

export default App;
