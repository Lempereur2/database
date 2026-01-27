// src/components/Lot/LotList.jsx
import React, { useState } from 'react';
import {
  Table,
  Text,
  Button,
  IconEdit,
  IconTrash,
  IconEye,
  Badge,
  Pagination,
  Loader,
  Card,
  Switch,
  Tooltip,
  Avatar,
  Progress,
  Tag,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';
import { useNavigate } from 'react-router-dom';
import { IconClock, IconRouble, IconUsers } from '@consta/icons';

const cnLotList = cn('LotList');

const LotList = ({
  lots = [],
  loading = false,
  page = 1,
  limit = 10,
  total = 0,
  onPageChange,
  onEdit,
  onDelete,
  onToggleStatus,
  onView,
  showActions = true,
  className,
  style,
}) => {
  const navigate = useNavigate();
  const [selectedRows, setSelectedRows] = useState([]);
  const [sort, setSort] = useState({ column: 'createdAt', order: 'desc' });

  const handleSort = (column) => {
    if (sort.column === column) {
      setSort({ column, order: sort.order === 'asc' ? 'desc' : 'asc' });
    } else {
      setSort({ column, order: 'asc' });
    }
  };

  const handleRowClick = (lot) => {
    if (onView) {
      onView(lot);
    } else {
      navigate(`/lots/${lot.id}`);
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(lots.map(l => l.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (lotId, checked) => {
    if (checked) {
      setSelectedRows([...selectedRows, lotId]);
    } else {
      setSelectedRows(selectedRows.filter(id => id !== lotId));
    }
  };

  const handleDeleteSelected = () => {
    if (window.confirm(`Вы уверены, что хотите удалить выбранные лоты (${selectedRows.length})?`)) {
      selectedRows.forEach(id => {
        const lot = lots.find(l => l.id === id);
        if (lot && onDelete) {
          onDelete(lot);
        }
      });
      setSelectedRows([]);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      draft: { label: 'Черновик', status: 'normal' },
      active: { label: 'Активный', status: 'success' },
      pending: { label: 'Ожидание', status: 'warning' },
      completed: { label: 'Завершен', status: 'system' },
      cancelled: { label: 'Отменен', status: 'alert' },
      archived: { label: 'Архив', status: 'secondary' },
    };

    const config = statusConfig[status] || { label: status, status: 'normal' };

    return (
      <Badge
        label={config.label}
        status={config.status}
        size="s"
        minified
      />
    );
  };

  const getCategoryTag = (category) => {
    const categoryConfig = {
      real_estate: { label: 'Недвижимость', color: 'primary' },
      vehicles: { label: 'Транспорт', color: 'success' },
      electronics: { label: 'Техника', color: 'warning' },
      art: { label: 'Искусство', color: 'alert' },
      jewelry: { label: 'Ювелирные', color: 'secondary' },
      other: { label: 'Другое', color: 'normal' },
    };

    const config = categoryConfig[category] || { label: category, color: 'normal' };

    return (
      <Tag
        label={config.label}
        mode={config.color}
        size="s"
      />
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatPrice = (price) => {
    if (!price && price !== 0) return '-';
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getTimeLeft = (endDate) => {
    if (!endDate) return null;
    const now = new Date();
    const end = new Date(endDate);
    const diff = end.getTime() - now.getTime();

    if (diff <= 0) return 'Завершен';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days}д ${hours}ч`;
    if (hours > 0) return `${hours}ч ${minutes}м`;
    return `${minutes}м`;
  };

  const getProgressPercentage = (currentPrice, startingPrice, reservePrice) => {
    if (!currentPrice || !startingPrice) return 0;
    const maxPrice = reservePrice || startingPrice * 3;
    return Math.min(100, Math.round(((currentPrice - startingPrice) / (maxPrice - startingPrice)) * 100));
  };

  const columns = [
    {
      title: (
        <div className={cnLotList('SelectAll')}>
          <Switch
            size="s"
            checked={selectedRows.length === lots.length && lots.length > 0}
            onChange={handleSelectAll}
            disabled={lots.length === 0}
          />
        </div>
      ),
      accessor: 'select',
      width: 50,
      render: (row) => (
        <Switch
          size="s"
          checked={selectedRows.includes(row.id)}
          onChange={({ checked }) => handleSelectRow(row.id, checked)}
        />
      ),
    },
    {
      title: 'ID',
      accessor: 'id',
      sortable: true,
      width: 80,
      render: (row) => (
        <Text size="s" view="secondary">
          #{row.id}
        </Text>
      ),
    },
    {
      title: 'Лот',
      accessor: 'title',
      sortable: true,
      minWidth: 250,
      render: (row) => (
        <div className={cnLotList('LotCell')}>
          <div className={cnLotList('LotImage')}>
            {row.image ? (
              <img
                src={row.image}
                alt={row.title}
                style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 4 }}
              />
            ) : (
              <div className={cnLotList('LotImagePlaceholder')}>
                <IconBag size="s" />
              </div>
            )}
          </div>
          <div className={cnLotList('LotInfo')}>
            <Text size="s" weight="semibold" style={{ marginBottom: 4 }}>
              {row.title}
            </Text>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {getCategoryTag(row.category)}
              {row.customer && (
                <Badge
                  label={`Клиент: ${row.customer.name}`}
                  size="xs"
                  status="system"
                  minified
                />
              )}
            </div>
            {row.description && (
              <Tooltip content={row.description}>
                <Text size="xs" view="secondary" style={{
                  marginTop: 4,
                  maxWidth: 200,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  cursor: 'help'
                }}>
                  {row.description}
                </Text>
              </Tooltip>
            )}
          </div>
        </div>
      ),
    },
    {
      title: 'Статус',
      accessor: 'status',
      sortable: true,
      width: 140,
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {getStatusBadge(row.status)}
          {onToggleStatus && row.status !== 'completed' && row.status !== 'cancelled' && (
            <Switch
              size="s"
              checked={row.status === 'active'}
              onChange={() => onToggleStatus(row)}
            />
          )}
        </div>
      ),
    },
    {
      title: 'Цены',
      accessor: 'prices',
      width: 200,
      render: (row) => (
        <div className={cnLotList('PriceCell')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
            <IconRouble size="xs" />
            <Text size="s" weight="semibold">
              {formatPrice(row.currentPrice || row.startingPrice)}
            </Text>
            {row.currentPrice > row.startingPrice && (
              <Badge
                label={`+${formatPrice(row.currentPrice - row.startingPrice)}`}
                size="xs"
                status="success"
                minified
              />
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text size="xs" view="secondary">
              Начальная: {formatPrice(row.startingPrice)}
            </Text>
            {row.reservePrice && (
              <Text size="xs" view="secondary">
                Резерв: {formatPrice(row.reservePrice)}
              </Text>
            )}
          </div>
          {(row.currentPrice && row.startingPrice) && (
            <Progress
              value={getProgressPercentage(row.currentPrice, row.startingPrice, row.reservePrice)}
              size="xs"
              style={{ marginTop: 8 }}
            />
          )}
        </div>
      ),
    },
    {
      title: 'Таймер',
      accessor: 'timer',
      width: 120,
      render: (row) => (
        <div className={cnLotList('TimerCell')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <IconClock size="xs" />
            <Text size="s" weight={row.status === 'active' ? 'semibold' : 'normal'}>
              {getTimeLeft(row.endDate) || '-'}
            </Text>
          </div>
          <Text size="xs" view="secondary" style={{ marginTop: 4 }}>
            До: {formatDateTime(row.endDate)}
          </Text>
        </div>
      ),
    },
    {
      title: 'Статистика',
      accessor: 'stats',
      width: 140,
      render: (row) => (
        <div className={cnLotList('StatsCell')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
            <IconUsers size="xs" />
            <Text size="s">
              {row.bidCount || 0} ставок
            </Text>
          </div>
          <Text size="xs" view="secondary">
            Просмотров: {row.viewCount || 0}
          </Text>
          {row.winningBid && (
            <Badge
              label={`Победитель: #${row.winningBid.userId}`}
              size="xs"
              status="success"
              style={{ marginTop: 4 }}
            />
          )}
        </div>
      ),
    },
    {
      title: 'Дата создания',
      accessor: 'createdAt',
      sortable: true,
      width: 140,
      render: (row) => (
        <Text size="s">
          {formatDate(row.createdAt)}
        </Text>
      ),
    },
    ...(showActions ? [{
      title: 'Действия',
      accessor: 'actions',
      width: 120,
      render: (row) => (
        <div className={cnLotList('Actions')}>
          {onView && (
            <Tooltip content="Просмотр">
              <Button
                size="xs"
                view="clear"
                iconLeft={IconEye}
                onClick={(e) => {
                  e.stopPropagation();
                  onView(row);
                }}
              />
            </Tooltip>
          )}
          {onEdit && (
            <Tooltip content="Редактировать">
              <Button
                size="xs"
                view="clear"
                iconLeft={IconEdit}
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(row);
                }}
              />
            </Tooltip>
          )}
          {onDelete && (
            <Tooltip content="Удалить">
              <Button
                size="xs"
                view="clear"
                iconLeft={IconTrash}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(row);
                }}
              />
            </Tooltip>
          )}
        </div>
      ),
    }] : []),
  ];

  const sortedLots = [...lots].sort((a, b) => {
    const aValue = a[sort.column];
    const bValue = b[sort.column];

    if (aValue === bValue) return 0;

    if (sort.order === 'asc') {
      return aValue < bValue ? -1 : 1;
    } else {
      return aValue > bValue ? -1 : 1;
    }
  });

  if (loading && lots.length === 0) {
    return (
      <Card verticalSpace="l" horizontalSpace="l" className={className} style={style}>
        <div className={cnLotList('Loading')}>
          <Loader size="m" />
          <Text size="m" view="secondary" style={{ marginTop: 16 }}>
            Загрузка лотов...
          </Text>
        </div>
      </Card>
    );
  }

  if (!loading && lots.length === 0) {
    return (
      <Card verticalSpace="l" horizontalSpace="l" className={className} style={style}>
        <div className={cnLotList('Empty')}>
          <IconBag size="xl" style={{ opacity: 0.3, marginBottom: 16 }} />
          <Text size="l" view="secondary">
            Лоты не найдены
          </Text>
          <Text size="s" view="secondary" style={{ marginTop: 8, maxWidth: 400 }}>
            Попробуйте изменить параметры поиска или добавьте новый лот
          </Text>
        </div>
      </Card>
    );
  }

  return (
    <div className={cnLotList(null, [className])} style={style}>
      {selectedRows.length > 0 && (
        <Card verticalSpace="s" horizontalSpace="s" className={cnLotList('SelectionBar')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Badge
                label={selectedRows.length.toString()}
                status="system"
                size="s"
              />
              <Text size="s">
                Выбрано лотов: {selectedRows.length}
              </Text>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button
                size="xs"
                label="Активировать"
                view="secondary"
                onClick={() => {
                  selectedRows.forEach(id => {
                    const lot = lots.find(l => l.id === id);
                    if (lot && onToggleStatus && lot.status !== 'active') {
                      onToggleStatus(lot);
                    }
                  });
                }}
              />
              <Button
                size="xs"
                label="Удалить выбранные"
                view="secondary"
                iconLeft={IconTrash}
                onClick={handleDeleteSelected}
              />
              <Button
                size="xs"
                label="Снять выделение"
                view="clear"
                onClick={() => setSelectedRows([])}
              />
            </div>
          </div>
        </Card>
      )}

      <div className={cnLotList('TableContainer')}>
        <Table
          columns={columns.map(col => ({
            ...col,
            title: col.sortable ? (
              <Button
                size="xs"
                view="clear"
                label={col.title}
                onClick={() => col.sortable && handleSort(col.accessor)}
                iconRight={sort.column === col.accessor ?
                  (sort.order === 'asc' ? 'IconSortUp' : 'IconSortDown') :
                  'IconSort'
                }
                style={{ fontWeight: 'normal' }}
              />
            ) : col.title,
          }))}
          rows={sortedLots}
          onRowClick={handleRowClick}
          size="m"
          zebraStriped="odd"
          borderBetweenColumns
          borderBetweenRows
          verticalAlign="center"
          className={cnLotList('Table')}
          style={{ cursor: 'pointer' }}
        />
      </div>

      {loading && lots.length > 0 && (
        <div className={cnLotList('LoadingOverlay')}>
          <Loader size="m" />
        </div>
      )}

      {total > limit && (
        <div className={cnLotList('Pagination')}>
          <div className={cnLotList('PaginationInfo')}>
            <Text size="s" view="secondary">
              Показано {((page - 1) * limit) + 1}-{Math.min(page * limit, total)} из {total} лотов
            </Text>
          </div>
          <Pagination
            currentPage={page}
            totalPages={Math.ceil(total / limit)}
            onChange={onPageChange}
            size="s"
          />
        </div>
      )}
    </div>
  );
};

export default LotList;