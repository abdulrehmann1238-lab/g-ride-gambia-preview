import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DemoProvider } from './context/DemoContext';
import { LoadingScreen } from './components/LoadingScreen';
import { DemoSwitcher } from './components/DemoSwitcher';
import { ToastContainer } from './components/ToastContainer';
import { LandingPage } from './pages/LandingPage';
import { PassengerApp } from './pages/PassengerApp';
import { DriverApp } from './pages/DriverApp';
import { AdminDashboard } from './pages/AdminDashboard';

export function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <LoadingScreen />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/passenger" element={<PassengerApp />} />
          <Route path="/driver" element={<DriverApp />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/bookings" element={<AdminDashboard />} />
          <Route path="/admin/drivers" element={<AdminDashboard />} />
          <Route path="/admin/passengers" element={<AdminDashboard />} />
          <Route path="/admin/fleet" element={<AdminDashboard />} />
          <Route path="/admin/tracking" element={<AdminDashboard />} />
          <Route path="/admin/payments" element={<AdminDashboard />} />
          <Route path="/admin/reports" element={<AdminDashboard />} />
          <Route path="/admin/notifications" element={<AdminDashboard />} />
          <Route path="/admin/settings" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <DemoSwitcher />
        <ToastContainer />
      </BrowserRouter>
    </DemoProvider>
  );
}

export default App;
