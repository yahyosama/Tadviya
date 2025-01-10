import { Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import Navbar from './Components/Navbar';
import Products from './Components/Products';
import Footer from './Components/Footer';
import Call from './Components/Call';
import SK from './Components/S&K';

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/call' element={<Call />} />
        <Route path='/s&k' element={<SK />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App