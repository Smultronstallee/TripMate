import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Register from './pages/user/Register'
import Login from './pages/user/Login'
import ResetPassword from './pages/user/ResetPassword'
import ForgotPassword from './pages/user/ForgotPassword'
import MainLayout from './components/user/MainLayout'
import Home from './pages/user/Home'

function App() {

  return (
    <Router>
      <Routes>
        {/* Các trang có Header */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          {/* Thêm các route khác cần có header ở đây, ví dụ: */}
          <Route path="/home" element={<Home />} />
          <Route path="/explore" element={<h1>Khám phá</h1>} />
          <Route path="/trips" element={<h1>Chuyến đi</h1>} />
          <Route path="/favorites" element={<h1>Yêu thích</h1>} />
        </Route>

        {/* Route cho trang đăng ký */}
        {/* Các trang không có Header (trang xác thực) */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />}/>
        <Route path="/forgot-password" element={<ForgotPassword />}/>
        <Route path="/reset-password" element={<ResetPassword />}/>
      </Routes>
    </Router>
  )
}

export default App
