import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Register from './pages/user/Register'
import Login from './pages/user/Login'
import ResetPassword from './pages/user/ResetPassword'
import ForgotPassword from './pages/user/ForgotPassword'
import MainLayout from './components/user/MainLayout'
import Home from './pages/user/Home'
import Explore from './pages/user/Explore'
import Trip from './pages/user/Trip'
import FavoriteTrip from './pages/user/FavoriteTrip'
import DetailTrip from './pages/user/DetailTrip'

function App() {

  return (
    <Router>
      <Routes>
        {/* Các trang có Header */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          {/* Thêm các route khác cần có header ở đây, ví dụ: */}
          <Route path="/home" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/trips" element={<Trip />} />
          <Route path="/favorites" element={<FavoriteTrip />} />
          <Route path="/trips/:id" element={<DetailTrip />} />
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
