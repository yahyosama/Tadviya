import { Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import Navbar from './Components/Navbar';
import Products from './Components/Products';

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/maxsulotlar' element={<Products />} />
      </Routes>
    </div>
  )
}

export default App