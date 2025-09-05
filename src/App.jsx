import { useState } from 'react'
import './App.css'
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material"
import HomePage from './pages/HomePage'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Layout from './components/Layout'

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1976d2" },
    secondary: { main: "#9c27b0" },
  },
});

function App() {
  const [isAuthenticated, setAuthenticated] = useState(false)

  return (
    <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter>
      <Routes>
        {/* LOGIN */}
        <Route 
          path="/"
          // LOG IN
          element = {
            isAuthenticated ? (
              <Navigate to="/home-page" replace/>
            ) : (
              <Login onLogin= {() => setAuthenticated(true)}/>
            )
          }
        />
        {/* HOME PAGE WITH HEADER */}
        <Route
          path="/home-page"
          // LOG OUT
          element = {
            isAuthenticated ? (
              <Layout onLogout = {() => setAuthenticated(false)}>
                <HomePage />
              </Layout>
            ) : (
              <Navigate to="/" replace/>
            )
          }
         />
         {/* DASHBOARD WITH HEADER */}
         <Route
          path= "/dashboard"
          element = {
            isAuthenticated ? (
              <Layout onLogout = {() => setAuthenticated(false)}>
                <Dashboard />
              </Layout>
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
