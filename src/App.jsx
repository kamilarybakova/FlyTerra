import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/signup/Signup';
import Login from './pages/login/Login';
import PasswordReset from './pages/password_reset/PasswordReset';
import NewPassword from './pages/set_new_password/NewPassword';
import Landing from './pages/landing/landing';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/main" replace />} />

        <Route path="/main" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset/password" element={<PasswordReset />} />
        <Route path="/set/new/password" element={<NewPassword />} />
      </Routes>
    </Router>
  );
}

export default App;
