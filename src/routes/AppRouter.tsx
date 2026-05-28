import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'

export function AppRouter() {
  return (
    <BrowserRouter>
      {/* Una barra de navegación muy simple usando Tailwind */}
      <nav className="p-4 bg-gray-100 flex gap-4 border-b">
        <Link to="/" className="text-blue-600 hover:underline font-medium">Inicio</Link>
        <Link to="/about" className="text-blue-600 hover:underline font-medium">Acerca de</Link>
      </nav>

      {/* El contenedor donde se cargarán las páginas */}
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
