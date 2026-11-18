import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HotelList from './pages/HotelList';
import HotelFormPage from './pages/HotelFormPage';
import HotelDetail from './pages/HotelDetail';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HotelList />} />
        <Route path="/add" element={<HotelFormPage />} />
        <Route path="/edit/:id" element={<HotelFormPage />} />
        <Route path="/hotel/:id" element={<HotelDetail />} />
      </Routes>
    </Layout>
  );
}

export default App;