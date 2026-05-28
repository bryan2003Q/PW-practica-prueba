import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import Home from '../pages/Home'
import Dashboard from '../pages/Dashboard'
import CalculatorPage from '../pages/CalculatorPage'
import TablePage from '../pages/TablePage'
import ApiSearchPage from '../pages/ApiSearchPage'
import ApiDetailPage from '../pages/ApiDetailPage'
import { useAuthStore } from '../store/useAuthStore'

// Componente para proteger las rutas: si no está logueado, lo manda al login
function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/calculator"
          element={
            <ProtectedRoute>
              <CalculatorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/table"
          element={
            <ProtectedRoute>
              <TablePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/api-search"
          element={
            <ProtectedRoute>
              <ApiSearchPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/api-detail/:id"
          element={
            <ProtectedRoute>
              <ApiDetailPage />
            </ProtectedRoute>
          }
        />

        {/* Ruta comodín: si escribe una URL que no existe, lo mandamos al inicio */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}