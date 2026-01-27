// src/pages/LotsPage.jsx
import React, { useState, useEffect } from 'react';

// Function to automatically generate lot_code
const generateLotCode = (existingLots) => {
  // Extract all existing codes
  const existingCodes = existingLots.map(l => l.lot_code);

  // Find the highest existing number
  let maxNumber = 0;
  existingCodes.forEach(code => {
    if (code && code.startsWith('LOT')) {
      const num = parseInt(code.replace('LOT', ''), 10);
      if (!isNaN(num) && num > maxNumber) {
        maxNumber = num;
      }
    }
  });

  // Generate next code
  const nextNumber = maxNumber + 1;
  return `LOT${nextNumber.toString().padStart(3, '0')}`;
};

const LotsPage = () => {
  // Demo customer data
  const demoCustomers = [
    {
      customer_code: "CUST001",
      customer_name: "ООО \"Ромашка\"",
      customer_inn: "1234567890"
    },
    {
      customer_code: "CUST002",
      customer_name: "ИП Иванов И.И.",
      customer_inn: "0987654321"
    },
    {
      customer_code: "CUST003",
      customer_name: "ЗАО \"Весна\"",
      customer_inn: "1122334455"
    }
  ];

  // State for lots data
  const [lots, setLots] = useState([
    {
      lot_id: 1,
      lot_code: "LOT001",
      lot_name: "Ноутбук Lenovo ThinkPad",
      customer_code: "CUST001",
      customer_name: "ООО \"Ромашка\"",
      price: 85000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Москва, ул. Тверская, 10",
      date_delivery: "2024-12-31T18:00:00.000Z",
      status: "active"
    },
    {
      lot_id: 2,
      lot_code: "LOT002",
      lot_name: "Кресло офисное эргономичное",
      customer_code: "CUST002",
      customer_name: "ИП Иванов И.И.",
      price: 25000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Санкт-Петербург, Невский пр., 100",
      date_delivery: "2024-12-25T12:00:00.000Z",
      status: "delivered"
    },
    {
      lot_id: 3,
      lot_code: "LOT003",
      lot_name: "Монитор Dell 27\" 4K",
      customer_code: "CUST001",
      customer_name: "ООО \"Ромашка\"",
      price: 45000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Москва, офисный центр",
      date_delivery: "2024-11-15T10:00:00.000Z",
      status: "completed"
    },
    {
      lot_id: 4,
      lot_code: "LOT004",
      lot_name: "Принтер HP LaserJet",
      customer_code: "CUST003",
      customer_name: "ЗАО \"Весна\"",
      price: 32000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Казань, ул. Баумана, 5",
      date_delivery: "2025-01-20T14:00:00.000Z",
      status: "pending"
    }
  ]);

  // Component state
  const [showForm, setShowForm] = useState(false);
  const [editingLot, setEditingLot] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currencyFilter, setCurrencyFilter] = useState('all');
  const [ndsFilter, setNdsFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date_desc');

  // Form state
  const [newLot, setNewLot] = useState({
    lot_code: '',
    lot_name: '',
    customer_code: '',
    price: '',
    currency_code: 'RUB',
    nds_rate: '20%',
    place_delivery: '',
    date_delivery: '',
    status: 'pending'
  });

  // Sort lots when sortBy changes
  useEffect(() => {
    const sortedLots = [...lots];
    switch (sortBy) {
      case 'price_asc':
        sortedLots.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        sortedLots.sort((a, b) => b.price - a.price);
        break;
      case 'date_asc':
        sortedLots.sort((a, b) => new Date(a.date_delivery) - new Date(b.date_delivery));
        break;
      case 'date_desc':
        sortedLots.sort((a, b) => new Date(b.date_delivery) - new Date(a.date_delivery));
        break;
      case 'name_asc':
        sortedLots.sort((a, b) => a.lot_name.localeCompare(b.lot_name));
        break;
      case 'name_desc':
        sortedLots.sort((a, b) => b.lot_name.localeCompare(a.lot_name));
        break;
      default:
        break;
    }
    setLots(sortedLots);
  }, [sortBy]);

  // Handle form submission (add/edit lot)
  const handleAddLot = (e) => {
    e.preventDefault();
    if (newLot.lot_name && newLot.customer_code && newLot.price) {
      const customer = demoCustomers.find(c => c.customer_code === newLot.customer_code);

      const lotData = {
        ...newLot,
        price: parseFloat(newLot.price)
      };

      if (editingLot) {
        // Edit existing lot
        setLots(lots.map(l =>
          l.lot_id === editingLot.lot_id ? {
            ...lotData,
            lot_id: editingLot.lot_id,
            lot_code: editingLot.lot_code, // Keep existing code
            customer_name: customer ? customer.customer_name : ''
          } : l
        ));
        setEditingLot(null);
      } else {
        // Add new lot
        const newLotWithId = {
          ...lotData,
          lot_id: lots.length + 1,
          lot_code: newLot.lot_code || generateLotCode(lots), // Use generated or provided code
          customer_name: customer ? customer.customer_name : ''
        };
        setLots([...lots, newLotWithId]);
      }

      // Reset form
      setNewLot({
        lot_code: '',
        lot_name: '',
        customer_code: '',
        price: '',
        currency_code: 'RUB',
        nds_rate: '20%',
        place_delivery: '',
        date_delivery: '',
        status: 'pending'
      });
      setShowForm(false);
    }
  };

  // Handle edit button click
  const handleEditLot = (lot) => {
    setEditingLot(lot);
    setNewLot({
      lot_code: lot.lot_code || '',
      lot_name: lot.lot_name,
      customer_code: lot.customer_code,
      price: lot.price.toString(),
      currency_code: lot.currency_code,
      nds_rate: lot.nds_rate,
      place_delivery: lot.place_delivery || '',
      date_delivery: lot.date_delivery ?
        new Date(lot.date_delivery).toISOString().split('T')[0] + 'T' +
        new Date(lot.date_delivery).toISOString().split('T')[1].substring(0, 5) : '',
      status: lot.status
    });
    setShowForm(true);
  };

  // Handle delete button click
  const handleDeleteLot = (lotId) => {
    if (window.confirm('Вы уверены, что хотите удалить этот лот?')) {
      setLots(lots.filter(l => l.lot_id !== lotId));
    }
  };

  // Handle add button click
  const handleAddClick = () => {
    setEditingLot(null);
    // Generate lot code automatically
    const newCode = generateLotCode(lots);
    setNewLot({
      lot_code: newCode,
      lot_name: '',
      customer_code: demoCustomers.length > 0 ? demoCustomers[0].customer_code : '',
      price: '',
      currency_code: 'RUB',
      nds_rate: '20%',
      place_delivery: '',
      date_delivery: '',
      status: 'pending'
    });
    setShowForm(true);
  };

  // Filter lots based on search criteria
  const filteredLots = lots.filter(lot => {
    const matchesSearch =
      lot.lot_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lot.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lot.place_delivery?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lot.lot_code?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCustomer = selectedCustomer === 'all' || lot.customer_code === selectedCustomer;
    const matchesStatus = statusFilter === 'all' || lot.status === statusFilter;
    const matchesCurrency = currencyFilter === 'all' || lot.currency_code === currencyFilter;
    const matchesNds = ndsFilter === 'all' || lot.nds_rate === ndsFilter;

    return matchesSearch && matchesCustomer && matchesStatus && matchesCurrency && matchesNds;
  });

  // Get status badge styles
  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: '#f59e0b', bg: '#fef3c7', text: 'Ожидание' },
      active: { color: '#2563eb', bg: '#dbeafe', text: 'Активный' },
      delivered: { color: '#059669', bg: '#d1fae5', text: 'Доставлен' },
      completed: { color: '#7c3aed', bg: '#ede9fe', text: 'Завершен' }
    };

    const config = statusConfig[status] || { color: '#6b7280', bg: '#f3f4f6', text: 'Неизвестно' };

    return (
      <span style={{
        backgroundColor: config.bg,
        color: config.color,
        padding: '6px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '500',
        display: 'inline-block',
        minWidth: '90px',
        textAlign: 'center'
      }}>
        {config.text}
      </span>
    );
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return dateString;
    }
  };

  // Format currency for display
  const formatCurrency = (amount, currency = 'RUB') => {
    const currencySymbols = {
      RUB: '₽',
      USD: '$',
      EUR: '€'
    };

    return `${new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)} ${currencySymbols[currency] || currency}`;
  };

  // Calculate price with VAT
  const calculateWithVAT = (price, ndsRate) => {
    const rate = parseFloat(ndsRate) || 0;
    return price * (1 + rate / 100);
  };

  // Calculate VAT amount
  const calculateVAT = (price, ndsRate) => {
    const rate = parseFloat(ndsRate) || 0;
    return price * (rate / 100);
  };

  // Get currency symbol
  const getCurrencySymbol = (currency) => {
    const symbols = {
      RUB: '₽',
      USD: '$',
      EUR: '€'
    };
    return symbols[currency] || currency;
  };

  // Handle form cancel
  const handleCancel = () => {
    setShowForm(false);
    setEditingLot(null);
    setNewLot({
      lot_code: '',
      lot_name: '',
      customer_code: '',
      price: '',
      currency_code: 'RUB',
      nds_rate: '20%',
      place_delivery: '',
      date_delivery: '',
      status: 'pending'
    });
  };

  // Calculate statistics
  const totalValue = filteredLots.reduce((sum, lot) => sum + lot.price, 0);
  const avgValue = filteredLots.length > 0 ? totalValue / filteredLots.length : 0;

  return (
    <div>
      {/* Header with title and add button */}
      <div style={styles.header}>
        <h1 style={styles.title}>Лоты</h1>
        <button
          onClick={handleAddClick}
          style={styles.addButton}
        >
          {showForm ? '✕ Отмена' : '+ Добавить лот'}
        </button>
      </div>

      {/* Enhanced filters */}
      <div style={styles.filtersCard}>
        <div style={styles.filtersGrid}>
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Поиск</label>
            <input
              type="text"
              placeholder="По коду, названию, клиенту или месту доставки..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.filterInput}
            />
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Клиент</label>
            <select
              value={selectedCustomer}
              onChange={(e) => setSelectedCustomer(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">Все клиенты</option>
              {demoCustomers.map(customer => (
                <option key={customer.customer_code} value={customer.customer_code}>
                  {customer.customer_name}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Статус</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">Все статусы</option>
              <option value="pending">Ожидание</option>
              <option value="active">Активный</option>
              <option value="delivered">Доставлен</option>
              <option value="completed">Завершен</option>
            </select>
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Валюта</label>
            <select
              value={currencyFilter}
              onChange={(e) => setCurrencyFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">Все валюты</option>
              <option value="RUB">RUB</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>НДС</label>
            <select
              value={ndsFilter}
              onChange={(e) => setNdsFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">Все ставки НДС</option>
              <option value="20%">20%</option>
              <option value="10%">10%</option>
              <option value="0%">0%</option>
            </select>
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Сортировка</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="date_desc">Дата (новые)</option>
              <option value="date_asc">Дата (старые)</option>
              <option value="price_desc">Цена (высокая)</option>
              <option value="price_asc">Цена (низкая)</option>
              <option value="name_asc">Название (А-Я)</option>
              <option value="name_desc">Название (Я-А)</option>
            </select>
          </div>
        </div>

        <div style={styles.filterInfo}>
          <span style={styles.filterCount}>
            Найдено лотов: {filteredLots.length}
          </span>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCustomer('all');
              setStatusFilter('all');
              setCurrencyFilter('all');
              setNdsFilter('all');
              setSortBy('date_desc');
            }}
            style={styles.resetButton}
          >
            Сбросить все фильтры
          </button>
        </div>
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>
            {editingLot ? 'Редактировать лот' : 'Новый лот'}
          </h3>
          <form onSubmit={handleAddLot}>
            <div style={styles.formGrid}>
              {/* Lot code field - auto-generated */}
              <div style={styles.formGroup}>
                <label style={styles.label}>Код лота</label>
                <input
                  type="text"
                  value={newLot.lot_code}
                  readOnly
                  style={{
                    ...styles.input,
                    backgroundColor: '#f3f4f6',
                    cursor: 'not-allowed'
                  }}
                />
                <small style={{color: '#6b7280', fontSize: '12px', marginTop: '4px'}}>
                  {editingLot ? 'Код лота нельзя изменить' : 'Код сгенерирован автоматически'}
                </small>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Название лота *</label>
                <input
                  type="text"
                  required
                  value={newLot.lot_name}
                  onChange={(e) => setNewLot({...newLot, lot_name: e.target.value})}
                  style={styles.input}
                  placeholder="Например: Ноутбук Lenovo"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Клиент *</label>
                <select
                  required
                  value={newLot.customer_code}
                  onChange={(e) => setNewLot({...newLot, customer_code: e.target.value})}
                  style={styles.input}
                >
                  <option value="">Выберите клиента</option>
                  {demoCustomers.map(customer => (
                    <option key={customer.customer_code} value={customer.customer_code}>
                      {customer.customer_name} ({customer.customer_inn})
                    </option>
                  ))}
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Стоимость *</label>
                <div style={styles.priceInputContainer}>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={newLot.price}
                    onChange={(e) => setNewLot({...newLot, price: e.target.value})}
                    style={{...styles.input, flex: 1}}
                    placeholder="50000.00"
                  />
                  <select
                    value={newLot.currency_code}
                    onChange={(e) => setNewLot({...newLot, currency_code: e.target.value})}
                    style={{...styles.input, width: '100px', marginLeft: '8px'}}
                  >
                    <option value="RUB">RUB</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>НДС</label>
                <select
                  value={newLot.nds_rate}
                  onChange={(e) => setNewLot({...newLot, nds_rate: e.target.value})}
                  style={styles.input}
                >
                  <option value="20%">20%</option>
                  <option value="10%">10%</option>
                  <option value="0%">0%</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Место доставки</label>
                <input
                  type="text"
                  value={newLot.place_delivery}
                  onChange={(e) => setNewLot({...newLot, place_delivery: e.target.value})}
                  style={styles.input}
                  placeholder="Адрес доставки"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Дата доставки</label>
                <input
                  type="datetime-local"
                  value={newLot.date_delivery}
                  onChange={(e) => setNewLot({...newLot, date_delivery: e.target.value})}
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Статус</label>
                <select
                  value={newLot.status}
                  onChange={(e) => setNewLot({...newLot, status: e.target.value})}
                  style={styles.input}
                >
                  <option value="pending">Ожидание</option>
                  <option value="active">Активный</option>
                  <option value="delivered">Доставлен</option>
                  <option value="completed">Завершен</option>
                </select>
              </div>
            </div>

            {/* Price calculation */}
            {newLot.price && (
              <div style={styles.calculationCard}>
                <h4 style={styles.calculationTitle}>Расчет стоимости</h4>
                <div style={styles.calculationGrid}>
                  <div style={styles.calculationItem}>
                    <span>Стоимость без НДС:</span>
                    <strong>
                      {formatCurrency(parseFloat(newLot.price) || 0, newLot.currency_code)}
                    </strong>
                  </div>
                  <div style={styles.calculationItem}>
                    <span>НДС ({newLot.nds_rate}):</span>
                    <strong>
                      {formatCurrency(
                        calculateVAT(parseFloat(newLot.price) || 0, newLot.nds_rate),
                        newLot.currency_code
                      )}
                    </strong>
                  </div>
                  <div style={{
                    ...styles.calculationItem,
                    borderTop: '2px solid #e5e7eb',
                    paddingTop: '12px',
                    marginTop: '8px'
                  }}>
                    <span style={{fontSize: '16px', fontWeight: '600'}}>Итого с НДС:</span>
                    <strong style={{fontSize: '18px', color: '#059669'}}>
                      {formatCurrency(
                        calculateWithVAT(parseFloat(newLot.price) || 0, newLot.nds_rate),
                        newLot.currency_code
                      )}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            <div style={styles.formActions}>
              <button
                type="button"
                onClick={handleCancel}
                style={styles.cancelButton}
              >
                Отмена
              </button>
              <button
                type="submit"
                style={styles.submitButton}
              >
                {editingLot ? 'Сохранить изменения' : 'Добавить лот'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Statistics row */}
      <div style={styles.statsRow}>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Всего лотов:</span>
          <span style={styles.statValue}>{filteredLots.length}</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Общая стоимость:</span>
          <span style={styles.statValue}>{formatCurrency(totalValue)}</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Средняя стоимость:</span>
          <span style={styles.statValue}>{formatCurrency(avgValue)}</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Статусы:</span>
          <div style={styles.statusStats}>
            <span style={{...styles.statusBadge, backgroundColor: '#fef3c7', color: '#92400e'}}>
              Ожидание: {filteredLots.filter(l => l.status === 'pending').length}
            </span>
            <span style={{...styles.statusBadge, backgroundColor: '#dbeafe', color: '#1e40af'}}>
              Активные: {filteredLots.filter(l => l.status === 'active').length}
            </span>
            <span style={{...styles.statusBadge, backgroundColor: '#d1fae5', color: '#065f46'}}>
              Доставлены: {filteredLots.filter(l => l.status === 'delivered').length}
            </span>
          </div>
        </div>
      </div>

      {/* Lots table */}
      <div style={styles.tableCard}>
        <div style={styles.tableHeader}>
          <h4 style={styles.tableTitle}>Список лотов</h4>
          <div style={styles.tableSummary}>
            <span>Показано: {filteredLots.length} из {lots.length} лотов</span>
            <span>•</span>
            <span>Общая сумма: {formatCurrency(totalValue)}</span>
          </div>
        </div>

        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Код</th>
                <th style={styles.th}>Название</th>
                <th style={styles.th}>Клиент</th>
                <th style={styles.th}>Стоимость</th>
                <th style={styles.th}>Валюта</th>
                <th style={styles.th}>НДС</th>
                <th style={styles.th}>Место доставки</th>
                <th style={styles.th}>Статус</th>
                <th style={styles.th}>Дата доставки</th>
                <th style={styles.th}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredLots.map((lot) => (
                <tr key={lot.lot_id} style={styles.tr}>
                  <td style={styles.td}>
                    <strong style={styles.lotId}>#{lot.lot_id}</strong>
                  </td>
                  <td style={styles.td}>
                    <strong style={styles.lotCode}>{lot.lot_code}</strong>
                  </td>
                  <td style={styles.td}>
                    <div>
                      <strong style={styles.lotName}>{lot.lot_name}</strong>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <div>
                      <div style={styles.customerName}>{lot.customer_name}</div>
                      <div style={styles.customerCode}>{lot.customer_code}</div>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.priceColumn}>
                      <div style={styles.priceMain}>
                        {formatCurrency(lot.price, lot.currency_code)}
                      </div>
                      <div style={styles.priceVAT}>
                        с НДС: {formatCurrency(calculateWithVAT(lot.price, lot.nds_rate), lot.currency_code)}
                      </div>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.currencyBadge}>
                      {getCurrencySymbol(lot.currency_code)}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.vatBadge,
                      backgroundColor: lot.nds_rate === '0%' ? '#f3f4f6' :
                                     lot.nds_rate === '10%' ? '#fef3c7' : '#dbeafe',
                      color: lot.nds_rate === '0%' ? '#6b7280' :
                            lot.nds_rate === '10%' ? '#92400e' : '#1e40af'
                    }}>
                      {lot.nds_rate}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.deliveryPlace}>
                      {lot.place_delivery ||
                        <span style={{color: '#9ca3af', fontStyle: 'italic'}}>
                          Не указано
                        </span>
                      }
                    </div>
                  </td>
                  <td style={styles.td}>
                    {getStatusBadge(lot.status)}
                  </td>
                  <td style={styles.td}>
                    {lot.date_delivery ? (
                      <div style={styles.deliveryDate}>
                        {formatDate(lot.date_delivery)}
                      </div>
                    ) : (
                      <span style={{color: '#9ca3af', fontStyle: 'italic'}}>
                        Не указана
                      </span>
                    )}
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actionButtons}>
                      <button
                        onClick={() => handleEditLot(lot)}
                        style={styles.editButton}
                      >
                        ✏️ Изменить
                      </button>
                      <button
                        onClick={() => window.alert(`Просмотр лота: ${lot.lot_name}`)}
                        style={styles.viewButton}
                      >
                        👁️ Просмотр
                      </button>
                      <button
                        onClick={() => handleDeleteLot(lot.lot_id)}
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

          {/* Empty state */}
          {filteredLots.length === 0 && (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>📦</div>
              <h3 style={styles.emptyTitle}>Лоты не найдены</h3>
              <p style={styles.emptyText}>
                Попробуйте изменить параметры поиска или добавьте новый лот
              </p>
              <button
                onClick={handleAddClick}
                style={styles.emptyButton}
              >
                + Добавить первый лот
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Styles object
const styles = {
  // Header styles
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: 0,
  },
  addButton: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },

  // Filters styles
  filtersCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  filtersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    marginBottom: '16px',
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
    paddingTop: '16px',
    borderTop: '1px solid #e5e7eb',
  },
  filterCount: {
    fontSize: '14px',
    color: '#6b7280',
  },
  resetButton: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: '#ef4444',
    border: '1px solid #ef4444',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },

  // Form styles
  formCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  formTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '20px',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
    marginBottom: '20px',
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
  },
  priceInputContainer: {
    display: 'flex',
  },

  // Calculation styles
  calculationCard: {
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '20px',
    border: '1px solid #e2e8f0',
  },
  calculationTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '12px',
  },
  calculationGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  calculationItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '4px 0',
    color: '#4b5563',
    fontSize: '14px',
  },

  // Form actions
  formActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    paddingTop: '24px',
    borderTop: '1px solid #e5e7eb',
  },
  cancelButton: {
    padding: '10px 20px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    backgroundColor: 'white',
    color: '#374151',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  submitButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: '#10b981',
    color: 'white',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },

  // Statistics styles
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px',
    marginBottom: '24px',
  },
  statItem: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  statLabel: {
    display: 'block',
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '8px',
  },
  statValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statusStats: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    display: 'inline-block',
  },

  // Table styles
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  tableHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  tableTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    margin: 0,
  },
  tableSummary: {
    display: 'flex',
    gap: '12px',
    fontSize: '14px',
    color: '#6b7280',
  },
  tableContainer: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    backgroundColor: '#f8fafc',
    padding: '16px 12px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#475569',
    fontSize: '14px',
    borderBottom: '1px solid #e2e8f0',
    whiteSpace: 'nowrap',
  },
  tr: {
    borderBottom: '1px solid #f1f5f9',
    transition: 'background-color 0.2s',
  },
  td: {
    padding: '16px 12px',
    color: '#334155',
    fontSize: '14px',
    verticalAlign: 'top',
    whiteSpace: 'nowrap',
  },

  // Table cell specific styles
  lotId: {
    color: '#6b7280',
    fontSize: '13px',
  },
  lotCode: {
    color: '#3b82f6',
    fontSize: '13px',
    fontWeight: '600',
  },
  lotName: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#1f2937',
  },
  customerName: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#1f2937',
  },
  customerCode: {
    fontSize: '12px',
    color: '#6b7280',
    marginTop: '2px',
  },
  priceColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
  priceMain: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#059669',
  },
  priceVAT: {
    fontSize: '12px',
    color: '#6b7280',
    marginTop: '2px',
  },
  currencyBadge: {
    backgroundColor: '#eff6ff',
    color: '#1e40af',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
  },
  vatBadge: {
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    display: 'inline-block',
  },
  deliveryPlace: {
    maxWidth: '200px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  deliveryDate: {
    fontSize: '13px',
    color: '#6b7280',
  },

  // Action buttons
  actionButtons: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  editButton: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    whiteSpace: 'nowrap',
  },
  viewButton: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    whiteSpace: 'nowrap',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    whiteSpace: 'nowrap',
  },

  // Empty state
  emptyState: {
    padding: '60px 40px',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '16px',
  },
  emptyTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '8px',
  },
  emptyText: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '20px',
    maxWidth: '400px',
    margin: '0 auto 20px',
  },
  emptyButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
};

// Add hover effects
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
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
    .table-container::-webkit-scrollbar {
      height: 8px;
    }
    .table-container::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 4px;
    }
    .table-container::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 4px;
    }
    .table-container::-webkit-scrollbar-thumb:hover {
      background: #a1a1a1;
    }
  `;
  document.head.appendChild(style);
};

if (typeof window !== 'undefined') {
  addHoverStyles();
}

export default LotsPage;