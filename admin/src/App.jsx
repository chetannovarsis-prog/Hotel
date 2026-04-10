import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import RoomsManagement from './pages/RoomsManagement';
import EnquiriesManagement from './pages/EnquiriesManagement';
import EventsManagement from './pages/EventsManagement';
import GalleryManagement from './pages/GalleryManagement';
import BlogManagement from './pages/BlogManagement';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('hotel_admin_token');
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={
        <PrivateRoute>
          <Layout />
        </PrivateRoute>
      }>
        <Route index element={<Dashboard />} />
        <Route path="rooms" element={<RoomsManagement />} />
        <Route path="events" element={<EventsManagement />} />
        <Route path="gallery" element={<GalleryManagement />} />
        <Route path="blogs" element={<BlogManagement />} />
        <Route path="enquiries" element={<EnquiriesManagement />} />
      </Route>
    </Routes>
  );
}

export default App;
