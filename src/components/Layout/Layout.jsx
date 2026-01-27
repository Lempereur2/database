//src/components/Layout/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <header style={{
        background: '#2563eb',
        color: 'white',
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '20px' }}>DHD Purchase System</h1>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <a href="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Дашборд</a>
          <a href="/customers" style={{ color: 'white', textDecoration: 'none' }}>Клиенты</a>
          <a href="/lots" style={{ color: 'white', textDecoration: 'none' }}>Лоты</a>
        </nav>
      </header>

      {/* Content */}
      <main style={{
        flex: 1,
        padding: '24px',
        background: '#f8fafc'
      }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{
        background: '#1e293b',
        color: 'white',
        padding: '16px',
        textAlign: 'center',
        fontSize: '14px'
      }}>
        © 2026 DHD Purchase System. Все права защищены.
      </footer>
    </div>
  );
};

export default Layout;