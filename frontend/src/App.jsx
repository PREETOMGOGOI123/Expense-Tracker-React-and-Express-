import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import Layout from './components/layout/Layout'
import Dashboard from './pages/dashboard/Dashborad'
import AddExpense from './components/expenses/AddExpenseModal'

function App() {
  return (
    <div className="">

      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={
            <Layout>
              <Dashboard />
            </Layout>
          }>
          </Route>
          <Route path="/expense" element={<AddExpense />} />
        </Routes>
      </BrowserRouter >
    </div >
  )
}

export default App
