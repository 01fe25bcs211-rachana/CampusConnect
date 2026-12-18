import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Communities from './pages/Communities';
import StudyGroups from './pages/StudyGroups';
import StudyPartners from './pages/StudyPartners';
import Mentorship from './pages/Mentorship';
import Support from './pages/Support';
import Feedback from './pages/Feedback';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/communities" element={<Communities />} />
              <Route path="/study-groups" element={<StudyGroups />} />
              <Route path="/study-partners" element={<StudyPartners />} />
              <Route path="/mentorship" element={<Mentorship />} />
              <Route path="/support" element={<Support />} />
              <Route path="/feedback" element={<Feedback />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
