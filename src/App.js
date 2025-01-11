import { Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import Navbar from './Components/Navbar';
import Products from './Components/Products';
import Footer from './Components/Footer';
import SK from './Components/S&K';
import About from './Components/About';

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/about' element={<About />} />
        <Route path='/s&k' element={<SK />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App