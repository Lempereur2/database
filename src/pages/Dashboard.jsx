// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalLots: 0,
    totalValue: 0,
    recentLots: []
  });

  // Données de démonstration
  const demoData = {
    customers: [
      {
        customer_code: "CUST001",
        customer_name: "ООО \"Ромашка\"",
        customer_inn: "1234567890",
        customer_email: "contact@romashka.ru",
        is_organization: true,
        is_person: false
      },
      {
        customer_code: "CUST002",
        customer_name: "ИП Иванов И.И.",
        customer_inn: "0987654321",
        customer_email: "ivanov@mail.ru",
        is_organization: false,
        is_person: true
      }
    ],
    lots: [
      {
        lot_id: 1,
        lot_name: "Ноутбук Lenovo",
        customer_code: "CUST001",
        customer_name: "ООО \"Ромашка\"",
        price: 50000.00,
        currency_code: "RUB",
        nds_rate: "20%",
        place_delivery: "Москва",
        date_delivery: "2024-12-31T18:00:00.000Z"
      },
      {
        lot_id: 2,
        lot_name: "Кресло офисное",
        customer_code: "CUST002",
        customer_name: "ИП Иванов И.И.",
        price: 15000.00,
        currency_code: "RUB",
        nds_rate: "20%",
        place_delivery: "Санкт-Петербург",
        date_delivery: "2024-12-25T12:00:00.000Z"
      }
    ]
  };

  useEffect(() => {
    // Simuler le chargement des données
    setTimeout(() => {
      const totalValue = demoData.lots.reduce((sum, lot) => sum + lot.price, 0);
      setStats({
        totalCustomers: demoData.customers.length,
        totalLots: demoData.lots.length,
        totalValue: totalValue,
        recentLots: demoData.lots.slice(0, 3)
      });
    }, 300);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div>
      <h1 style={styles.title}>Дашборд</h1>

      {/* Cartes de statistiques */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>👥</div>
          <div>
            <h3 style={styles.statTitle}>Всего клиентов</h3>
            <p style={styles.statNumber}>{stats.totalCustomers}</p>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>📦</div>
          <div>
            <h3 style={styles.statTitle}>Всего лотов</h3>
            <p style={styles.statNumber}>{stats.totalLots}</p>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>💰</div>
          <div>
            <h3 style={styles.statTitle}>Общая стоимость</h3>
            <p style={styles.statNumber}>{formatCurrency(stats.totalValue)}</p>
          </div>
        </div>
      </div>

      {/* Derniers lots */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Последние лоты</h2>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.tableHeader}>ID</th>
                <th style={styles.tableHeader}>Название</th>
                <th style={styles.tableHeader}>Клиент</th>
                <th style={styles.tableHeader}>Стоимость</th>
                <th style={styles.tableHeader}>Дата доставки</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentLots.map(lot => (
                <tr key={lot.lot_id} style={styles.tableRow}>
                  <td style={styles.tableCell}>#{lot.lot_id}</td>
                  <td style={styles.tableCell}>
                    <strong>{lot.lot_name}</strong>
                  </td>
                  <td style={styles.tableCell}>{lot.customer_name}</td>
                  <td style={styles.tableCell}>
                    <span style={styles.price}>
                      {formatCurrency(lot.price)}
                    </span>
                  </td>
                  <td style={styles.tableCell}>{formatDate(lot.date_delivery)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Informations */}
      <div style={styles.infoCard}>
        <h3 style={styles.infoTitle}>Добро пожаловать в DHD Purchase System</h3>
        <p style={styles.infoText}>
          Система управления закупками позволяет вам эффективно управлять клиентами и лотами.
        </p>
        <div style={styles.infoTips}>
          <p>📋 <strong>Клиенты</strong> - управление базой клиентов</p>
          <p>📦 <strong>Лоты</strong> - управление товарами и закупками</p>
          <p>📊 <strong>Дашборд</strong> - общая статистика и аналитика</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '32px',
    paddingBottom: '16px',
    borderBottom: '2px solid #e5e7eb',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
    marginBottom: '40px',
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  statCardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
  statIcon: {
    fontSize: '40px',
    width: '70px',
    height: '70px',
    backgroundColor: '#eff6ff',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statTitle: {
    fontSize: '16px',
    color: '#6b7280',
    marginBottom: '8px',
    fontWeight: '500',
  },
  statNumber: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2563eb',
    margin: 0,
  },
  section: {
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '20px',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#f8fafc',
    padding: '16px 24px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#475569',
    fontSize: '14px',
    borderBottom: '1px solid #e2e8f0',
  },
  tableRow: {
    borderBottom: '1px solid #f1f5f9',
    transition: 'background-color 0.2s ease',
  },
  tableRowHover: {
    backgroundColor: '#f8fafc',
  },
  tableCell: {
    padding: '16px 24px',
    color: '#334155',
    fontSize: '14px',
  },
  price: {
    color: '#059669',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    borderLeft: '4px solid #2563eb',
  },
  infoTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '16px',
  },
  infoText: {
    color: '#4b5563',
    fontSize: '16px',
    lineHeight: '1.6',
    marginBottom: '24px',
  },
  infoTips: {
    backgroundColor: '#f0f9ff',
    padding: '20px',
    borderRadius: '8px',
    color: '#0369a1',
  },
};

// Ajouter les effets de hover
const addDashboardHoverStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }
    .table-row:hover {
      background-color: #f8fafc;
    }
  `;
  document.head.appendChild(style);
};

if (typeof window !== 'undefined') {
  addDashboardHoverStyles();
}

// Ajouter les classes pour les effets de hover
const StatCard = ({ children }) => (
  <div style={styles.statCard} className="stat-card">
    {children}
  </div>
);

const TableRow = ({ children }) => (
  <tr style={styles.tableRow} className="table-row">
    {children}
  </tr>
);

export default Dashboard;