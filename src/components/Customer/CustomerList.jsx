// src/components/Customer/CustomerList.jsx
import React from 'react';

const CustomerList = ({ customers, onEdit, onDelete }) => {
  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Code</th>
            <th style={styles.th}>Nom</th>
            <th style={styles.th}>INN</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Type</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(customer => (
            <tr key={customer.customer_code} style={styles.tr}>
              <td style={styles.td}>{customer.customer_code}</td>
              <td style={styles.td}>{customer.customer_name}</td>
              <td style={styles.td}>{customer.customer_inn}</td>
              <td style={styles.td}>{customer.customer_email || '-'}</td>
              <td style={styles.td}>
                {customer.is_organization ? 'Organisation' :
                 customer.is_person ? 'Personne' : '-'}
              </td>
              <td style={styles.td}>
                <button
                  onClick={() => onEdit(customer)}
                  style={styles.buttonEdit}
                >
                  Modifier
                </button>
                <button
                  onClick={() => onDelete(customer.customer_code)}
                  style={styles.buttonDelete}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    backgroundColor: '#f8f9fa',
    padding: '12px 16px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#495057',
    borderBottom: '2px solid #dee2e6',
    fontSize: '14px',
  },
  td: {
    padding: '12px 16px',
    borderBottom: '1px solid #e9ecef',
    color: '#212529',
    fontSize: '14px',
  },
  tr: {
    '&:hover': {
      backgroundColor: '#f8f9fa',
    },
  },
  buttonEdit: {
    backgroundColor: '#0d6efd',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    marginRight: '8px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  buttonDelete: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default CustomerList;