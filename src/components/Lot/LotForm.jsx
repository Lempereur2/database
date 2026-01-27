// src/components/Lot/LotForm.jsx
import React, { useState } from 'react';

const LotForm = ({ onSubmit, onCancel, customers = [], initialData = {} }) => {
  const [formData, setFormData] = useState({
    lot_name: initialData.lot_name || '',
    customer_code: initialData.customer_code || '',
    price: initialData.price || '',
    currency_code: initialData.currency_code || 'RUB',
    nds_rate: initialData.nds_rate || '20%',
    place_delivery: initialData.place_delivery || '',
    date_delivery: initialData.date_delivery || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={styles.title}>Nouveau Lot</h3>
          <button onClick={onCancel} style={styles.closeButton}>×</button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Nom du lot *</label>
            <input
              type="text"
              name="lot_name"
              value={formData.lot_name}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Client *</label>
            <select
              name="customer_code"
              value={formData.customer_code}
              onChange={handleChange}
              required
              style={styles.select}
            >
              <option value="">Sélectionner un client</option>
              {customers.map(customer => (
                <option key={customer.customer_code} value={customer.customer_code}>
                  {customer.customer_name} ({customer.customer_code})
                </option>
              ))}
            </select>
          </div>

          <div style={styles.formRow}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Prix *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                step="0.01"
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Devise</label>
              <select
                name="currency_code"
                value={formData.currency_code}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="RUB">RUB</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>TVA</label>
              <select
                name="nds_rate"
                value={formData.nds_rate}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="20%">20%</option>
                <option value="10%">10%</option>
                <option value="0%">0%</option>
              </select>
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Lieu de livraison</label>
            <input
              type="text"
              name="place_delivery"
              value={formData.place_delivery}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Date de livraison</label>
            <input
              type="datetime-local"
              name="date_delivery"
              value={formData.date_delivery}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.footer}>
            <button
              type="button"
              onClick={onCancel}
              style={styles.cancelButton}
            >
              Annuler
            </button>
            <button
              type="submit"
              style={styles.submitButton}
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: '8px',
    width: '90%',
    maxWidth: '600px',
    maxHeight: '90vh',
    overflow: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    borderBottom: '1px solid #e5e7eb',
  },
  title: {
    fontSize: '20px',
    fontWeight: '600',
    margin: 0,
  },
  closeButton: {
    fontSize: '24px',
    color: '#6b7280',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    width: '30px',
    height: '30px',
  },
  form: {
    padding: '20px',
  },
  formGroup: {
    marginBottom: '16px',
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '16px',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '4px',
  },
  input: {
    width: '100%',
    padding: '8px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '14px',
  },
  select: {
    width: '100%',
    padding: '8px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '14px',
    backgroundColor: 'white',
  },
  footer: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    paddingTop: '20px',
    borderTop: '1px solid #e5e7eb',
  },
  cancelButton: {
    padding: '8px 16px',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    backgroundColor: 'white',
    color: '#374151',
    cursor: 'pointer',
    fontSize: '14px',
  },
  submitButton: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: '#0d6efd',
    color: 'white',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default LotForm;