import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "@/components/theme-provider"
import Layout from "./components/layout"
import HomePage from "./pages/HomePage"
import SearchPage from "./pages/SearchPage"
import PaperDetailsPage from "./pages/PaperDetailsPage"
import SubmissionPage from "./pages/SubmissionPage"
import AuthPage from "./pages/AuthPage"
import AdminPage from "./pages/AdminPage"
import { ProtectedRoute } from "@/components/protected-route"
import "./App.css"

import { AuthProvider } from "@/contexts/auth-context"

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/paper/:id" element={<PaperDetailsPage />} />
              <Route
                path="/submission"
                element={
                  <ProtectedRoute>
                    <SubmissionPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<AuthPage />} />
              <Route path="*" element={<div className="p-10 text-center">404 - Page Not Found</div>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
