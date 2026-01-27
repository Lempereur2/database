// src/pages/CustomersPage.jsx
import React, { useState } from 'react';

// Fonction pour générer automatiquement le customer_code
const generateCustomerCode = (existingCustomers) => {
  // Extraire tous les codes existants
  const existingCodes = existingCustomers.map(c => c.customer_code);

  // Trouver le plus grand numéro existant
  let maxNumber = 0;
  existingCodes.forEach(code => {
    if (code && code.startsWith('CUST')) {
      const num = parseInt(code.replace('CUST', ''), 10);
      if (!isNaN(num) && num > maxNumber) {
        maxNumber = num;
      }
    }
  });

  // Générer le prochain code
  const nextNumber = maxNumber + 1;
  return `CUST${nextNumber.toString().padStart(3, '0')}`;
};

const CustomersPage = () => {
  const [customers, setCustomers] = useState([
    {
      customer_code: "CUST001",
      customer_name: "ООО \"Ромашка\"",
      customer_inn: "1234567890",
      customer_kpp: "123456789",
      customer_legal_address: "г. Москва, ул. Пушкина, д. 1",
      customer_postal_address: "г. Москва, ул. Пушкина, д. 1",
      customer_email: "contact@romashka.ru",
      customer_code_main: null,
      is_organization: true,
      is_person: false
    },
    {
      customer_code: "CUST002",
      customer_name: "ИП Иванов Иван Иванович",
      customer_inn: "0987654321",
      customer_kpp: "",
      customer_legal_address: "г. Санкт-Петербург, Невский пр., д. 100",
      customer_postal_address: "г. Санкт-Петербург, Невский пр., д. 100",
      customer_email: "ivanov@mail.ru",
      customer_code_main: "CUST001",
      is_organization: false,
      is_person: true
    },
    {
      customer_code: "CUST003",
      customer_name: "ЗАО \"Весна\"",
      customer_inn: "1122334455",
      customer_kpp: "987654321",
      customer_legal_address: "г. Казань, ул. Баумана, д. 5",
      customer_postal_address: "г. Казань, ул. Баумана, д. 5",
      customer_email: "info@vesna.ru",
      customer_code_main: null,
      is_organization: true,
      is_person: false
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [newCustomer, setNewCustomer] = useState({
    customer_code: '',
    customer_name: '',
    customer_inn: '',
    customer_kpp: '',
    customer_legal_address: '',
    customer_postal_address: '',
    customer_email: '',
    customer_code_main: '',
    is_organization: true,
    is_person: false
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [customerTypeFilter, setCustomerTypeFilter] = useState('all');

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (newCustomer.customer_code && newCustomer.customer_name && newCustomer.customer_inn) {
      if (editingCustomer) {
        // Éditer un client existant
        setCustomers(customers.map(c =>
          c.customer_code === editingCustomer.customer_code ? newCustomer : c
        ));
        setEditingCustomer(null);
      } else {
        // Ajouter un nouveau client
        setCustomers([...customers, newCustomer]);
      }

      setNewCustomer({
        customer_code: '',
        customer_name: '',
        customer_inn: '',
        customer_kpp: '',
        customer_legal_address: '',
        customer_postal_address: '',
        customer_email: '',
        customer_code_main: '',
        is_organization: true,
        is_person: false
      });
      setShowForm(false);
    }
  };

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setNewCustomer({
      ...customer,
      customer_kpp: customer.customer_kpp || '',
      customer_legal_address: customer.customer_legal_address || '',
      customer_postal_address: customer.customer_postal_address || '',
      customer_email: customer.customer_email || '',
      customer_code_main: customer.customer_code_main || ''
    });
    setShowForm(true);
  };

  const handleDeleteCustomer = (customerCode) => {
    if (window.confirm('Вы уверены, что хотите удалить этого клиента?')) {
      setCustomers(customers.filter(c => c.customer_code !== customerCode));
    }
  };

  const getParentCustomerName = (customerCode) => {
    if (!customerCode) return '-';
    const parentCustomer = customers.find(c => c.customer_code === customerCode);
    return parentCustomer ? parentCustomer.customer_name : 'Неизвестно';
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch =
      customer.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.customer_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.customer_inn.includes(searchTerm) ||
      customer.customer_kpp.includes(searchTerm);

    const matchesType = customerTypeFilter === 'all' ||
      (customerTypeFilter === 'organization' && customer.is_organization) ||
      (customerTypeFilter === 'person' && customer.is_person);

    return matchesSearch && matchesType;
  });

  const handleCancel = () => {
    setShowForm(false);
    setEditingCustomer(null);
    setNewCustomer({
      customer_code: '',
      customer_name: '',
      customer_inn: '',
      customer_kpp: '',
      customer_legal_address: '',
      customer_postal_address: '',
      customer_email: '',
      customer_code_main: '',
      is_organization: true,
      is_person: false
    });
  };

  const handleAddClick = () => {
    setEditingCustomer(null);
    // Générer automatiquement le customer_code
    const newCode = generateCustomerCode(customers);
    setNewCustomer({
      customer_code: newCode,
      customer_name: '',
      customer_inn: '',
      customer_kpp: '',
      customer_legal_address: '',
      customer_postal_address: '',
      customer_email: '',
      customer_code_main: '',
      is_organization: true,
      is_person: false
    });
    setShowForm(true);
  };

  const handleEditClick = () => {
    if (editingCustomer) {
      setNewCustomer({
        customer_code: editingCustomer.customer_code,
        customer_name: editingCustomer.customer_name,
        customer_inn: editingCustomer.customer_inn,
        customer_kpp: editingCustomer.customer_kpp || '',
        customer_legal_address: editingCustomer.customer_legal_address || '',
        customer_postal_address: editingCustomer.customer_postal_address || '',
        customer_email: editingCustomer.customer_email || '',
        customer_code_main: editingCustomer.customer_code_main || '',
        is_organization: editingCustomer.is_organization,
        is_person: editingCustomer.is_person
      });
      setShowForm(true);
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Клиенты</h1>
        <button
          onClick={handleAddClick}
          style={styles.addButton}
        >
          {showForm ? '✕ Отмена' : '+ Добавить клиента'}
        </button>
      </div>

      {/* Filtres */}
      <div style={styles.filtersCard}>
        <div style={styles.filtersGrid}>
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Поиск</label>
            <input
              type="text"
              placeholder="Поиск по названию, коду, ИНН или КПП..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.filterInput}
            />
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Тип клиента</label>
            <select
              value={customerTypeFilter}
              onChange={(e) => setCustomerTypeFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">Все типы</option>
              <option value="organization">Организации</option>
              <option value="person">Физические лица</option>
            </select>
          </div>
        </div>

        <div style={styles.filterInfo}>
          <span style={styles.filterCount}>
            Найдено: {filteredCustomers.length} клиентов
          </span>
          <button
            onClick={() => {
              setSearchTerm('');
              setCustomerTypeFilter('all');
            }}
            style={styles.resetButton}
          >
            Сбросить фильтры
          </button>
        </div>
      </div>

      {/* Форма добавления/редактирования */}
      {showForm && (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>
            {editingCustomer ? 'Редактировать клиента' : 'Новый клиент'}
          </h3>
          <form onSubmit={handleAddCustomer}>
            <div style={styles.formGrid}>
              {/* Champ customer_code - généré automatiquement */}
              <div style={styles.formGroup}>
                <label style={styles.label}>Код клиента</label>
                <input
                  type="text"
                  value={newCustomer.customer_code}
                  readOnly
                  style={{
                    ...styles.input,
                    backgroundColor: '#f3f4f6',
                    cursor: 'not-allowed'
                  }}
                />
                <small style={{color: '#6b7280', fontSize: '12px', marginTop: '4px'}}>
                  {editingCustomer ? 'Код клиента нельзя изменить' : 'Код сгенерирован автоматически'}
                </small>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Название *</label>
                <input
                  type="text"
                  required
                  value={newCustomer.customer_name}
                  onChange={(e) => setNewCustomer({...newCustomer, customer_name: e.target.value})}
                  style={styles.input}
                  placeholder="ООО Компания"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>ИНН *</label>
                <input
                  type="text"
                  required
                  value={newCustomer.customer_inn}
                  onChange={(e) => setNewCustomer({...newCustomer, customer_inn: e.target.value})}
                  style={styles.input}
                  placeholder="1234567890"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>КПП</label>
                <input
                  type="text"
                  value={newCustomer.customer_kpp}
                  onChange={(e) => setNewCustomer({...newCustomer, customer_kpp: e.target.value})}
                  style={styles.input}
                  placeholder="123456789"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  value={newCustomer.customer_email}
                  onChange={(e) => setNewCustomer({...newCustomer, customer_email: e.target.value})}
                  style={styles.input}
                  placeholder="email@example.com"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Вышестоящий контрагент</label>
                <select
                  value={newCustomer.customer_code_main || ''}
                  onChange={(e) => setNewCustomer({...newCustomer, customer_code_main: e.target.value})}
                  style={styles.input}
                >
                  <option value="">Не выбран</option>
                  {customers
                    .filter(c => !editingCustomer || c.customer_code !== editingCustomer.customer_code)
                    .map(customer => (
                      <option key={customer.customer_code} value={customer.customer_code}>
                        {customer.customer_name} ({customer.customer_code})
                      </option>
                    ))}
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Тип клиента *</label>
                <div style={styles.radioGroup}>
                  <label style={styles.radioLabel}>
                    <input
                      type="radio"
                      checked={newCustomer.is_organization}
                      onChange={() => setNewCustomer({...newCustomer, is_organization: true, is_person: false})}
                      style={styles.radio}
                    />
                    Организация
                  </label>
                  <label style={styles.radioLabel}>
                    <input
                      type="radio"
                      checked={newCustomer.is_person}
                      onChange={() => setNewCustomer({...newCustomer, is_organization: false, is_person: true})}
                      style={styles.radio}
                    />
                    Физическое лицо
                  </label>
                </div>
              </div>
            </div>

            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Юридический адрес</label>
                <textarea
                  value={newCustomer.customer_legal_address}
                  onChange={(e) => setNewCustomer({...newCustomer, customer_legal_address: e.target.value})}
                  style={{...styles.input, minHeight: '80px'}}
                  placeholder="г. Москва, ул. Пушкина, д. 1"
                  rows="3"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Почтовый адрес</label>
                <textarea
                  value={newCustomer.customer_postal_address}
                  onChange={(e) => setNewCustomer({...newCustomer, customer_postal_address: e.target.value})}
                  style={{...styles.input, minHeight: '80px'}}
                  placeholder="г. Москва, ул. Пушкина, д. 1"
                  rows="3"
                />
              </div>
            </div>

            <div style={styles.formActions}>
              <button
                type="button"
                onClick={handleCancel}
                style={styles.cancelButton}
              >
                Отмена
              </button>
              <button type="submit" style={styles.submitButton}>
                {editingCustomer ? 'Сохранить изменения' : 'Добавить клиента'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Statistiques */}
      <div style={styles.statsRow}>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Всего клиентов:</span>
          <span style={styles.statValue}>{customers.length}</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Организации:</span>
          <span style={styles.statValue}>
            {customers.filter(c => c.is_organization).length}
          </span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Физ. лица:</span>
          <span style={styles.statValue}>
            {customers.filter(c => c.is_person).length}
          </span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>С родительской компанией:</span>
          <span style={styles.statValue}>
            {customers.filter(c => c.customer_code_main).length}
          </span>
        </div>
      </div>

      {/* Tableau des clients */}
      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Код</th>
              <th style={styles.th}>Название</th>
              <th style={styles.th}>ИНН</th>
              <th style={styles.th}>КПП</th>
              <th style={styles.th}>Тип</th>
              <th style={styles.th}>Вышестоящий</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Юр. адрес</th>
              <th style={styles.th}>Действия</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.customer_code} style={styles.tr}>
                <td style={styles.td}>
                  <strong style={styles.codeCell}>{customer.customer_code}</strong>
                </td>
                <td style={styles.td}>
                  <div style={styles.customerName}>
                    <strong>{customer.customer_name}</strong>
                    {customer.customer_email && (
                      <div style={styles.emailSmall}>{customer.customer_email}</div>
                    )}
                  </div>
                </td>
                <td style={styles.td}>{customer.customer_inn}</td>
                <td style={styles.td}>{customer.customer_kpp || '-'}</td>
                <td style={styles.td}>
                  <span style={customer.is_organization ? styles.orgBadge : styles.personBadge}>
                    {customer.is_organization ? 'Организация' : 'Физ. лицо'}
                  </span>
                </td>
                <td style={styles.td}>
                  <span style={styles.parentCustomer}>
                    {getParentCustomerName(customer.customer_code_main) || '-'}
                  </span>
                </td>
                <td style={styles.td}>
                  {customer.customer_email ? (
                    <a href={`mailto:${customer.customer_email}`} style={styles.emailLink}>
                      {customer.customer_email}
                    </a>
                  ) : '-'}
                </td>
                <td style={styles.td}>
                  <div style={styles.addressCell}>
                    {customer.customer_legal_address || 'Не указан'}
                  </div>
                </td>
                <td style={styles.td}>
                  <div style={styles.actionButtons}>
                    <button
                      onClick={() => handleEditCustomer(customer)}
                      style={styles.editButton}
                    >
                      ✏️ Изменить
                    </button>
                    <button
                      onClick={() => handleDeleteCustomer(customer.customer_code)}
                      style={styles.deleteButton}
                    >
                      🗑️ Удалить
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCustomers.length === 0 && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>👥</div>
            <h3 style={styles.emptyTitle}>Клиенты не найдены</h3>
            <p style={styles.emptyText}>
              Попробуйте изменить параметры поиска или добавьте нового клиента
            </p>
            <button
              onClick={handleAddClick}
              style={styles.emptyButton}
            >
              + Добавить первого клиента
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: 0,
  },
  addButton: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  filtersCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '24px',
  },
  filtersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px',
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  filterLabel: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '6px',
  },
  filterInput: {
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
  },
  filterSelect: {
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
    backgroundColor: 'white',
  },
  filterInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #e5e7eb',
  },
  filterCount: {
    color: '#6b7280',
    fontSize: '14px',
    fontWeight: '500',
  },
  resetButton: {
    backgroundColor: 'transparent',
    color: '#dc2626',
    border: '1px solid #dc2626',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    marginBottom: '32px',
  },
  formTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '24px',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '24px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '6px',
  },
  input: {
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
    resize: 'vertical',
  },
  radioGroup: {
    display: 'flex',
    gap: '20px',
    marginTop: '8px',
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    color: '#374151',
    cursor: 'pointer',
  },
  radio: {
    margin: 0,
    cursor: 'pointer',
  },
  formActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    paddingTop: '24px',
    borderTop: '1px solid #e5e7eb',
  },
  cancelButton: {
    backgroundColor: 'white',
    color: '#374151',
    border: '1px solid #d1d5db',
    padding: '12px 24px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
  },
  statItem: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '8px',
  },
  statValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2563eb',
  },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    tableLayout: 'fixed',
  },
  th: {
    backgroundColor: '#f8fafc',
    padding: '16px 12px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#475569',
    fontSize: '13px',
    borderBottom: '1px solid #e2e8f0',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  tr: {
    borderBottom: '1px solid #f1f5f9',
    transition: 'background-color 0.2s ease',
  },
  td: {
    padding: '16px 12px',
    color: '#334155',
    fontSize: '13px',
    verticalAlign: 'top',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  codeCell: {
    color: '#6b7280',
    fontSize: '13px',
  },
  customerName: {
    display: 'flex',
    flexDirection: 'column',
  },
  emailSmall: {
    fontSize: '11px',
    color: '#9ca3af',
    marginTop: '2px',
  },
  orgBadge: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '500',
    display: 'inline-block',
    textAlign: 'center',
  },
  personBadge: {
    backgroundColor: '#f0f9ff',
    color: '#0369a1',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '500',
    display: 'inline-block',
    textAlign: 'center',
  },
  parentCustomer: {
    fontSize: '12px',
    color: '#6b7280',
    fontStyle: 'italic',
  },
  emailLink: {
    color: '#2563eb',
    textDecoration: 'none',
    fontSize: '12px',
  },
  addressCell: {
    fontSize: '12px',
    color: '#4b5563',
    whiteSpace: 'normal',
    wordBreak: 'break-word',
  },
  actionButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    minWidth: '120px',
  },
  editButton: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '11px',
    textAlign: 'left',
    whiteSpace: 'nowrap',
  },
  deleteButton: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '11px',
    textAlign: 'left',
    whiteSpace: 'nowrap',
  },
  emptyState: {
    padding: '60px 20px',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '16px',
  },
  emptyTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '8px',
  },
  emptyText: {
    color: '#6b7280',
    marginBottom: '24px',
    maxWidth: '400px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  emptyButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
  },
};

// Ajouter les effets de hover
const addHoverStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    tr:hover {
      background-color: #f8fafc !important;
    }
    button:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
    .email-link:hover {
      text-decoration: underline;
    }
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
  `;
  document.head.appendChild(style);
};

if (typeof window !== 'undefined') {
  addHoverStyles();
}

export default CustomersPage;