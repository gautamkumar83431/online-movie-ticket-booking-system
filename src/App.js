import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Movies from './pages/Movies';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import SeatSelection from './pages/SeatSelection';
import Cart from './pages/Cart';
import PaymentForm from './pages/Cart/PaymentForm';  
 import TicketFormDetails from './pages/TicketFormDetails';
import AuthPage  from './pages/AuthPage/AuthPage';



function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage/>} />        
        <Route path='/movies' element={<Movies/>} />
        <Route path='/aboutus'element={<AboutUs/>}/>
        <Route path='/contactus'element={<ContactUs/>}/>    
        <Route path="/seat-selection" element={<SeatSelection />} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/payment' element={<PaymentForm/>} />
        <Route path='/ticketdetails' element={<TicketFormDetails/>} />
        <Route path='/auth' element={<AuthPage/>} />
       
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
export default App;