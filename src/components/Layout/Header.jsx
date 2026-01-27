// src/components/Layout/Header.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Header as ConstaHeader,
  Button,
  Text,
  Avatar,
  Popover,
  List,
  Badge,
  IconBell,
  IconSearch,
  IconSun,
  IconMoon,
  IconUser,
  IconSettings,
  IconLogout,
  IconHamburger,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';
import { IconHelpCircle } from '@consta/icons';

const cnHeader = cn('Header');

const Header = ({
  onMenuClick,
  isSidebarOpen,
  className,
  style,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const user = {
    name: 'Александр Иванов',
    email: 'admin@example.com',
    role: 'Администратор',
    avatar: null,
  };

  const notifications = [
    { id: 1, title: 'Новый заказ', description: 'Клиент оформил заказ #12345', time: '5 мин назад', unread: true },
    { id: 2, title: 'Обновление системы', description: 'Запланировано обновление на 02.02.2024', time: '2 часа назад', unread: true },
    { id: 3, title: 'Новый отзыв', description: 'Оставлен отзыв о товаре "Смартфон"', time: 'Вчера', unread: false },
    { id: 4, title: 'Завершен аудит', description: 'Аудит безопасности успешно завершен', time: '2 дня назад', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const userMenuItems = [
    {
      label: 'Мой профиль',
      icon: IconUser,
      onClick: () => {
        navigate('/profile');
        setIsUserMenuOpen(false);
      },
    },
    {
      label: 'Настройки',
      icon: IconSettings,
      onClick: () => {
        navigate('/settings');
        setIsUserMenuOpen(false);
      },
    },
    {
      label: 'Справка',
      icon: IconHelpCircle,
      onClick: () => {
        window.open('/help', '_blank');
        setIsUserMenuOpen(false);
      },
    },
    {
      label: 'Сменить тему',
      icon: darkMode ? IconSun : IconMoon,
      onClick: () => {
        setDarkMode(!darkMode);
        setIsUserMenuOpen(false);
      },
    },
    {
      label: 'Выйти',
      icon: IconLogout,
      onClick: () => {
        localStorage.removeItem('auth_token');
        navigate('/login');
        setIsUserMenuOpen(false);
      },
    },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue)}`);
      setSearchValue('');
      setSearchOpen(false);
    }
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Дашборд';
    if (path === '/customers') return 'Клиенты';
    if (path === '/lots') return 'Лоты';
    if (path === '/orders') return 'Заказы';
    if (path === '/reports') return 'Отчеты';
    if (path === '/settings') return 'Настройки';
    return 'CRM Система';
  };

  return (
    <ConstaHeader
      className={cnHeader(null, [className])}
      style={style}
      leftSide={
        <div className={cnHeader('LeftSide')}>
          <Button
            view="clear"
            size="m"
            iconLeft={isSidebarOpen ? IconHamburger : IconHamburger}
            onClick={onMenuClick}
            onlyIcon
            style={{ marginRight: 12 }}
          />
          <div className={cnHeader('Title')}>
            <Text size="xl" weight="bold" view="primary">
              {getPageTitle()}
            </Text>
            <Text size="xs" view="secondary" style={{ marginTop: 2 }}>
              Управление клиентами и лотами
            </Text>
          </div>
        </div>
      }
      rightSide={
        <div className={cnHeader('RightSide')}>
          {/* Поиск */}
          <div className={cnHeader('SearchContainer')}>
            {searchOpen ? (
              <form onSubmit={handleSearch} className={cnHeader('SearchForm')}>
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Поиск..."
                  autoFocus
                  className={cnHeader('SearchInput')}
                />
                <Button
                  type="submit"
                  size="s"
                  view="clear"
                  iconLeft={IconSearch}
                  onlyIcon
                />
                <Button
                  size="s"
                  view="clear"
                  iconLeft="IconClose"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchValue('');
                  }}
                  onlyIcon
                />
              </form>
            ) : (
              <Button
                size="s"
                view="clear"
                iconLeft={IconSearch}
                onClick={() => setSearchOpen(true)}
                onlyIcon
              />
            )}
          </div>

          {/* Уведомления */}
          <Popover
            isOpen={isNotificationsOpen}
            onClickOutside={() => setIsNotificationsOpen(false)}
            direction="bottomStart"
            offset={8}
            className={cnHeader('NotificationsPopover')}
          >
            <Popover.Anchor>
              <Button
                size="s"
                view="clear"
                iconLeft={IconBell}
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                onlyIcon
              >
                {unreadCount > 0 && (
                  <Badge
                    label={unreadCount.toString()}
                    status="alert"
                    size="xs"
                    minified
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                    }}
                  />
                )}
              </Button>
            </Popover.Anchor>
            <Popover.Content>
              <Card shadow={true} style={{ width: 320 }}>
                <div className={cnHeader('NotificationsHeader')}>
                  <Text size="m" weight="semibold">
                    Уведомления
                  </Text>
                  {unreadCount > 0 && (
                    <Button
                      size="xs"
                      label="Отметить все как прочитанные"
                      view="clear"
                      onClick={() => console.log('Mark all as read')}
                    />
                  )}
                </div>
                <List
                  items={notifications}
                  getItemKey={(item) => item.id}
                  getItemLabel={(item) => item.title}
                  getItemDescription={(item) => (
                    <div>
                      <Text size="s">{item.description}</Text>
                      <Text size="xs" view="secondary" style={{ marginTop: 4 }}>
                        {item.time}
                      </Text>
                    </div>
                  )}
                  onItemClick={(item) => {
                    console.log('Notification clicked:', item);
                    setIsNotificationsOpen(false);
                  }}
                  borderBetweenItems
                  itemLeftSide={(item) => (
                    <div style={{ position: 'relative' }}>
                      {item.unread && (
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-bg-alert)',
                            position: 'absolute',
                            top: -2,
                            right: -2,
                          }}
                        />
                      )}
                    </div>
                  )}
                />
                <div className={cnHeader('NotificationsFooter')}>
                  <Button
                    size="s"
                    label="Показать все"
                    view="clear"
                    onClick={() => {
                      navigate('/notifications');
                      setIsNotificationsOpen(false);
                    }}
                    width="full"
                  />
                </div>
              </Card>
            </Popover.Content>
          </Popover>

          {/* Пользователь */}
          <Popover
            isOpen={isUserMenuOpen}
            onClickOutside={() => setIsUserMenuOpen(false)}
            direction="bottomStart"
            offset={8}
          >
            <Popover.Anchor>
              <Button
                view="clear"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={cnHeader('UserButton')}
              >
                <div className={cnHeader('UserInfo')}>
                  <Text size="s" weight="semibold" align="right">
                    {user.name}
                  </Text>
                  <Text size="xs" view="secondary" align="right">
                    {user.role}
                  </Text>
                </div>
                <Avatar
                  name={user.name}
                  size="s"
                  form="round"
                  style={{ marginLeft: 8 }}
                />
              </Button>
            </Popover.Anchor>
            <Popover.Content>
              <Card shadow={true} style={{ width: 240 }}>
                <div className={cnHeader('UserMenuHeader')}>
                  <Avatar
                    name={user.name}
                    size="m"
                    form="round"
                  />
                  <div style={{ marginLeft: 12 }}>
                    <Text size="m" weight="semibold">
                      {user.name}
                    </Text>
                    <Text size="xs" view="secondary">
                      {user.email}
                    </Text>
                  </div>
                </div>
                <List
                  items={userMenuItems}
                  getItemKey={(item) => item.label}
                  getItemLabel={(item) => item.label}
                  getItemLeftIcon={(item) => item.icon}
                  onItemClick={(item) => item.onClick()}
                  borderBetweenItems
                />
              </Card>
            </Popover.Content>
          </Popover>
        </div>
      }
    />
  );
};

export default Header;