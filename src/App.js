import { Routes, Route } from 'react-router-dom';
import { Home, Navbar, About, Docs, Products, SK, Footer } from './constants'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/about' element={<About />} />
        <Route path='/docs' element={<Docs />} />
        <Route path='/s&k' element={<SK />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App