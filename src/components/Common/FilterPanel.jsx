// src/components/Common/FilterPanel.jsx
import React from 'react';
import {
  Card,
  Button,
  Text,
  TextField,
  Select,
  DatePicker,
  NumberField,
  Switch,
  Badge,
  IconClose,
  IconFilter,
  IconSearch,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';

const cnFilterPanel = cn('FilterPanel');

const FilterPanel = ({
  filters = {},
  onFilterChange,
  onClear,
  filterConfig = [],
  title = 'Фильтры',
  collapsible = true,
  defaultCollapsed = false,
  className,
  style,
}) => {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const [localFilters, setLocalFilters] = React.useState(filters);

  React.useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    // Если нужно мгновенное применение, раскомментируйте:
    // onFilterChange(newFilters);
  };

  const handleApply = () => {
    onFilterChange(localFilters);
  };

  const handleClear = () => {
    const clearedFilters = {};
    filterConfig.forEach(config => {
      clearedFilters[config.key] = config.defaultValue || '';
    });
    setLocalFilters(clearedFilters);
    onFilterChange(clearedFilters);
    if (onClear) onClear();
  };

  const renderFilterField = (config) => {
    const { type, key, label, placeholder, options = [], ...props } = config;
    const value = localFilters[key] || '';

    switch (type) {
      case 'text':
        return (
          <TextField
            key={key}
            label={label}
            placeholder={placeholder || label}
            value={value}
            onChange={({ value }) => handleChange(key, value)}
            width="full"
            size="s"
            {...props}
          />
        );

      case 'number':
        return (
          <NumberField
            key={key}
            label={label}
            placeholder={placeholder || label}
            value={value}
            onChange={({ value }) => handleChange(key, value)}
            width="full"
            size="s"
            {...props}
          />
        );

      case 'select':
        return (
          <Select
            key={key}
            label={label}
            placeholder={placeholder || label}
            items={options}
            value={options.find(opt => opt.value === value) || null}
            onChange={({ value }) => handleChange(key, value?.value || '')}
            width="full"
            size="s"
            {...props}
          />
        );

      case 'date':
        return (
          <DatePicker
            key={key}
            label={label}
            value={value ? new Date(value) : null}
            onChange={({ value }) => handleChange(key, value)}
            width="full"
            size="s"
            {...props}
          />
        );

      case 'switch':
        return (
          <div key={key} className={cnFilterPanel('SwitchContainer')}>
            <Text size="s" view="secondary">
              {label}
            </Text>
            <Switch
              checked={!!value}
              onChange={({ checked }) => handleChange(key, checked)}
              size="m"
              {...props}
            />
          </div>
        );

      case 'range':
        return (
          <div key={key} className={cnFilterPanel('RangeContainer')}>
            <Text size="s" view="secondary" style={{ marginBottom: 8 }}>
              {label}
            </Text>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <NumberField
                placeholder="От"
                value={value?.from || ''}
                onChange={({ value: val }) =>
                  handleChange(key, { ...value, from: val })
                }
                width="full"
                size="s"
                {...props}
              />
              <Text size="s" view="secondary">—</Text>
              <NumberField
                placeholder="До"
                value={value?.to || ''}
                onChange={({ value: val }) =>
                  handleChange(key, { ...value, to: val })
                }
                width="full"
                size="s"
                {...props}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const activeFiltersCount = Object.values(filters).filter(
    value => value !== '' && value !== undefined && value !== null
  ).length;

  return (
    <Card
      verticalSpace="s"
      horizontalSpace="s"
      className={cnFilterPanel({ collapsed }, [className])}
      style={style}
      shadow={false}
      border
    >
      <div className={cnFilterPanel('Header')}>
        <div className={cnFilterPanel('TitleContainer')}>
          <IconFilter size="s" />
          <Text size="m" weight="semibold">
            {title}
          </Text>
          {activeFiltersCount > 0 && (
            <Badge
              label={activeFiltersCount.toString()}
              size="s"
              status="system"
            />
          )}
        </div>

        {collapsible && (
          <Button
            size="xs"
            view="clear"
            iconLeft={collapsed ? IconFilter : IconClose}
            onClick={() => setCollapsed(!collapsed)}
          />
        )}
      </div>

      {!collapsed && (
        <>
          <div className={cnFilterPanel('Content')}>
            {filterConfig.length > 0 ? (
              <div className={cnFilterPanel('FiltersGrid')}>
                {filterConfig.map(renderFilterField)}
              </div>
            ) : (
              <Text view="secondary" size="s">
                Нет доступных фильтров
              </Text>
            )}
          </div>

          <div className={cnFilterPanel('Actions')}>
            <Button
              size="s"
              label="Сбросить"
              view="secondary"
              onClick={handleClear}
              disabled={activeFiltersCount === 0}
            />
            <Button
              size="s"
              label="Применить"
              onClick={handleApply}
            />
          </div>
        </>
      )}
    </Card>
  );
};

export default FilterPanel;