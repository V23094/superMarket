import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './AuthContext'; // ✅ Import this

import Homepage from './Homepage';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();

  return (
    <AuthProvider>
      <Homepage />
      {location.pathname !== '/Login' && location.pathname !== '/Createuser' && <Footer />}
    </AuthProvider>

  );
}

export default App;