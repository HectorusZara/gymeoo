import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Onboarding } from './pages/Onboarding';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { ForgotPassword } from './pages/ForgotPassword';
import { Verification } from './pages/Verification';

function App() {
  return (
    <Router>
      <div className="bg-background-dark font-display">
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify" element={<Verification />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
