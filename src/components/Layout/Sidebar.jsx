// src/components/Layout/Sidebar.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sidebar as ConstaSidebar,
  Button,
  Text,
  IconHamburger,
  IconClose,
  IconBag,
  IconUser,
  IconChart,
  IconSetting,
  IconFile,
  IconHome,
  IconHelpCircle,
  Badge,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';

const cnSidebar = cn('Sidebar');

const Sidebar = ({
  isOpen,
  onClose,
  className,
  style,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedGroups, setExpandedGroups] = useState({});

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Дашборд',
      icon: IconHome,
      path: '/dashboard',
      badge: null,
    },
    {
      id: 'crm',
      label: 'CRM',
      icon: IconUser,
      items: [
        { id: 'customers', label: 'Клиенты', path: '/customers', badge: '12' },
        { id: 'leads', label: 'Лиды', path: '/leads', badge: '5' },
        { id: 'contacts', label: 'Контакты', path: '/contacts' },
      ],
    },
    {
      id: 'auction',
      label: 'Аукцион',
      icon: IconBag,
      items: [
        { id: 'lots', label: 'Лоты', path: '/lots', badge: '24' },
        { id: 'bids', label: 'Ставки', path: '/bids', badge: '3' },
        { id: 'categories', label: 'Категории', path: '/categories' },
      ],
    },
    {
      id: 'orders',
      label: 'Заказы',
      icon: IconFile,
      path: '/orders',
      badge: '8',
    },
    {
      id: 'analytics',
      label: 'Аналитика',
      icon: IconChart,
      items: [
        { id: 'reports', label: 'Отчеты', path: '/reports' },
        { id: 'statistics', label: 'Статистика', path: '/statistics' },
        { id: 'dashboard-custom', label: 'Дашборды', path: '/custom-dashboards' },
      ],
    },
    {
      id: 'system',
      label: 'Система',
      icon: IconSetting,
      items: [
        { id: 'users', label: 'Пользователи', path: '/users' },
        { id: 'roles', label: 'Роли и доступы', path: '/roles' },
        { id: 'settings', label: 'Настройки', path: '/settings' },
        { id: 'logs', label: 'Логи системы', path: '/logs' },
      ],
    },
    {
      id: 'help',
      label: 'Помощь',
      icon: IconHelpCircle,
      items: [
        { id: 'documentation', label: 'Документация', path: '/docs' },
        { id: 'support', label: 'Техподдержка', path: '/support' },
        { id: 'feedback', label: 'Обратная связь', path: '/feedback' },
      ],
    },
  ];

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const toggleGroup = (groupId) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const renderMenuItem = (item) => {
    const hasItems = item.items && item.items.length > 0;
    const isItemActive = item.path ? isActive(item.path) : false;
    const isGroupActive = hasItems && item.items.some(child => isActive(child.path));
    const isExpanded = expandedGroups[item.id] || isGroupActive;

    return (
      <div key={item.id} className={cnSidebar('MenuItem')}>
        {hasItems ? (
          <>
            <Button
              size="m"
              view={isGroupActive ? 'primary' : 'clear'}
              label={item.label}
              iconLeft={item.icon}
              onClick={() => toggleGroup(item.id)}
              width="full"
              align="left"
              className={cnSidebar('MenuButton', {
                active: isGroupActive,
                expanded: isExpanded,
              })}
            >
              {item.badge && (
                <Badge
                  label={item.badge}
                  size="s"
                  status="system"
                  style={{ marginLeft: 'auto' }}
                />
              )}
            </Button>

            {isExpanded && (
              <div className={cnSidebar('SubMenu')}>
                {item.items.map(child => (
                  <Button
                    key={child.id}
                    size="s"
                    view={isActive(child.path) ? 'primary' : 'clear'}
                    label={child.label}
                    onClick={() => navigate(child.path)}
                    width="full"
                    align="left"
                    className={cnSidebar('SubMenuItem', {
                      active: isActive(child.path),
                    })}
                  >
                    {child.badge && (
                      <Badge
                        label={child.badge}
                        size="xs"
                        status="system"
                        style={{ marginLeft: 'auto' }}
                      />
                    )}
                  </Button>
                ))}
              </div>
            )}
          </>
        ) : (
          <Button
            size="m"
            view={isItemActive ? 'primary' : 'clear'}
            label={item.label}
            iconLeft={item.icon}
            onClick={() => navigate(item.path)}
            width="full"
            align="left"
            className={cnSidebar('MenuButton', {
              active: isItemActive,
            })}
          >
            {item.badge && (
              <Badge
                label={item.badge}
                size="s"
                status="system"
                style={{ marginLeft: 'auto' }}
              />
            )}
          </Button>
        )}
      </div>
    );
  };

  const renderCollapsedSidebar = () => (
    <div className={cnSidebar('Collapsed')}>
      <div className={cnSidebar('CollapsedHeader')}>
        <Button
          view="clear"
          iconLeft={IconHamburger}
          onClick={() => {}} // Нужно передать функцию открытия из родителя
          onlyIcon
        />
      </div>

      <div className={cnSidebar('CollapsedMenu')}>
        {menuItems.map(item => (
          <Button
            key={item.id}
            size="m"
            view={isActive(item.path) ? 'primary' : 'clear'}
            iconLeft={item.icon}
            onClick={() => item.path ? navigate(item.path) : {}}
            onlyIcon
            className={cnSidebar('CollapsedButton', {
              active: item.path ? isActive(item.path) : false,
            })}
          />
        ))}
      </div>

      <div className={cnSidebar('CollapsedFooter')}>
        <Button
          size="m"
          view="clear"
          iconLeft={IconHelpCircle}
          onClick={() => navigate('/help')}
          onlyIcon
        />
      </div>
    </div>
  );

  if (!isOpen) {
    return renderCollapsedSidebar();
  }

  return (
    <ConstaSidebar
      isOpen={isOpen}
      onClickOutside={onClose}
      className={cnSidebar(null, [className])}
      style={style}
    >
      <div className={cnSidebar('Content')}>
        {/* Заголовок */}
        <div className={cnSidebar('Header')}>
          <div className={cnSidebar('Logo')}>
            <Text size="xl" weight="bold" view="primary">
              CRM
            </Text>
            <Text size="xs" view="secondary">
              Pro System
            </Text>
          </div>
          <Button
            view="clear"
            iconLeft={IconClose}
            onClick={onClose}
            onlyIcon
            className={cnSidebar('CloseButton')}
          />
        </div>

        {/* Меню */}
        <div className={cnSidebar('Menu')}>
          {menuItems.map(renderMenuItem)}
        </div>

        {/* Футер */}
        <div className={cnSidebar('Footer')}>
          <div className={cnSidebar('UserInfo')}>
            <Avatar
              name="Администратор"
              size="s"
              form="round"
            />
            <div style={{ marginLeft: 12 }}>
              <Text size="s" weight="semibold">
                Администратор
              </Text>
              <Text size="xs" view="secondary">
                Онлайн
              </Text>
            </div>
          </div>

          <div className={cnSidebar('FooterActions')}>
            <Button
              size="xs"
              view="clear"
              iconLeft={IconSetting}
              onClick={() => navigate('/settings')}
              onlyIcon
              title="Настройки"
            />
            <Button
              size="xs"
              view="clear"
              iconLeft={IconHelpCircle}
              onClick={() => navigate('/help')}
              onlyIcon
              title="Помощь"
            />
          </div>
        </div>
      </div>
    </ConstaSidebar>
  );
};

// Импортируем Avatar отдельно, если нужно
import { Avatar } from '@consta/uikit/Avatar';

export default Sidebar;