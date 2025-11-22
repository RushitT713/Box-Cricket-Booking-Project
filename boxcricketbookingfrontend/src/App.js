import { Routes, Route } from 'react-router-dom';
import './App.css';
import Homepage from './Components/homepage';
import Booking from './Components/booking'; // Create this component
import AdminPage from './Components/adminpage';
import SecretAdminShortcut from "./Components/secretadminshortcut";

function App() {
  return (
    <div className="App">
      <SecretAdminShortcut />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/adminpage" element={<AdminPage />} />
      </Routes>
    </div>
  );
}

export default App;
