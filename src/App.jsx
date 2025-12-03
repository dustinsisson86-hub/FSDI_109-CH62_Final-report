
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import About from './pages/About.jsx';
import Home from './pages/home.jsx';
import NotFound from './pages/NotFound.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from'./components/Footer.jsx';
import './App.css';
import Catalog from './pages/Catalog.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/admin.jsx';
import Cart from './pages/Cart.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import GlobalProvider from "./state/globalProvider.jsx";





function App() {
 

  return (
  <BrowserRouter>
  <GlobalProvider>
   <div className="App">
     <Navbar />
     <main className="main-content">
       <Routes>
         <Route path='/' element={<Home/>} />
         <Route path='/catalog' element={<Catalog/>} />
         <Route path='/about' element={<About/>} />
         <Route path='/contact' element={<Contact/>} />
         <Route path='*' element={<NotFound/>} />
         <Route path='/admin' element={<Admin/>} />
         <Route path="/cart" element={<Cart />} />


      </Routes>
     </main>
     <Footer />
   </div>
   </GlobalProvider>
  </BrowserRouter>
  );
}

export default App
