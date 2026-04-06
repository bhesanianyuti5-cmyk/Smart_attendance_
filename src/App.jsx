import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { SubjectSelect } from './pages/SubjectSelect';
import { AttendanceSession } from './pages/AttendanceSession';
import { Layout } from './components/Layout';

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/subjects" replace /> : <Login />} />
        <Route element={<Layout />}>
          <Route path="/subjects" element={<SubjectSelect />} />
          <Route path="/session" element={<AttendanceSession />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
