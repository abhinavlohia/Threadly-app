/** @jsxImportSource @emotion/react */
import { Global } from '@emotion/react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { globalStyles } from './styles/global';
import Index from './pages/Index';
import NotFound from './pages/NotFound';

const App = () => (
  <AuthProvider>
    <Global styles={globalStyles} />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
