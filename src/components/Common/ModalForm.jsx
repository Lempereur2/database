// src/components/Common/ModalForm.jsx
import React, { useState, useEffect } from 'react';
import {
  Modal,
  Button,
  Text,
  Card,
  Loader,
  Notification,
  IconClose,
  IconCheck,
  IconWarning,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';

const cnModalForm = cn('ModalForm');

const ModalForm = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  subtitle,
  initialData = {},
  children,
  submitLabel = 'Сохранить',
  cancelLabel = 'Отмена',
  loading = false,
  successMessage,
  errorMessage,
  size = 'm', // 's' | 'm' | 'l' | 'full'
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEsc = true,
  className,
  style,
}) => {
  const [formData, setFormData] = useState(initialData);
  const [notification, setNotification] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(initialData);
    setErrors({});
    setNotification(null);
  }, [initialData, isOpen]);

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setNotification(null);
      setErrors({});

      await onSubmit(formData);

      if (successMessage) {
        setNotification({
          type: 'success',
          message: successMessage,
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);

      // Обработка ошибок валидации
      if (error.data?.errors) {
        setErrors(error.data.errors);
      }

      setNotification({
        type: 'error',
        message: errorMessage || error.message || 'Произошла ошибка',
      });
    }
  };

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));

    // Очищаем ошибку для этого поля при изменении
    if (errors[key]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[key];
        return newErrors;
      });
    }
  };

  const renderChildren = () => {
    if (typeof children === 'function') {
      return children({
        formData,
        onChange: handleChange,
        errors,
        loading,
      });
    }

    return React.Children.map(children, child => {
      if (React.isValidElement(child)) {
        // Клонируем элемент и добавляем пропсы
        return React.cloneElement(child, {
          formData,
          onChange: handleChange,
          errors,
          loading,
        });
      }
      return child;
    });
  };

  const getModalWidth = () => {
    const sizes = {
      s: '400px',
      m: '600px',
      l: '800px',
      full: '95%',
    };
    return sizes[size] || sizes.m;
  };

  return (
    <Modal
      isOpen={isOpen}
      hasOverlay
      onClickOutside={closeOnOverlayClick ? handleClose : undefined}
      onEsc={closeOnEsc ? handleClose : undefined}
      className={cnModalForm(null, [className])}
      style={{
        width: getModalWidth(),
        maxWidth: '95%',
        maxHeight: '90vh',
        ...style,
      }}
    >
      <Card
        verticalSpace="l"
        horizontalSpace="l"
        className={cnModalForm('Card')}
        form="round"
      >
        {/* Заголовок */}
        <div className={cnModalForm('Header')}>
          <div className={cnModalForm('TitleContainer')}>
            <Text size="xl" weight="bold">
              {title}
            </Text>
            {subtitle && (
              <Text size="s" view="secondary">
                {subtitle}
              </Text>
            )}
          </div>

          {showCloseButton && (
            <Button
              size="s"
              view="clear"
              iconLeft={IconClose}
              onClick={handleClose}
              disabled={loading}
            />
          )}
        </div>

        {/* Уведомления */}
        {notification && (
          <div className={cnModalForm('Notification')}>
            <Notification
              icon={notification.type === 'success' ? IconCheck : IconWarning}
              title={notification.type === 'success' ? 'Успешно' : 'Ошибка'}
              status={notification.type}
              onClose={() => setNotification(null)}
            >
              {notification.message}
            </Notification>
          </div>
        )}

        {/* Форма */}
        <form onSubmit={handleSubmit} className={cnModalForm('Form')}>
          <div className={cnModalForm('Content')}>
            {loading ? (
              <div className={cnModalForm('Loader')}>
                <Loader size="m" />
                <Text view="secondary" style={{ marginTop: 16 }}>
                  Загрузка...
                </Text>
              </div>
            ) : (
              renderChildren()
            )}
          </div>

          {/* Футер с кнопками */}
          {!loading && (
            <div className={cnModalForm('Footer')}>
              <Button
                type="button"
                label={cancelLabel}
                view="secondary"
                onClick={handleClose}
                disabled={loading}
              />
              <Button
                type="submit"
                label={submitLabel}
                loading={loading}
                disabled={loading}
              />
            </div>
          )}
        </form>
      </Card>
    </Modal>
  );
};

// Вспомогательный компонент для группировки полей формы
export const FormField = ({
  label,
  children,
  error,
  required = false,
  className,
  style
}) => (
  <div className={cnModalForm('FormField', [className])} style={style}>
    {label && (
      <Text
        size="s"
        view={error ? 'alert' : 'secondary'}
        style={{ marginBottom: 8 }}
      >
        {label}
        {required && <span style={{ color: 'var(--color-bg-alert)' }}>*</span>}
      </Text>
    )}
    {children}
    {error && (
      <Text size="xs" view="alert" style={{ marginTop: 4 }}>
        {error}
      </Text>
    )}
  </div>
);

// Вспомогательный компонент для секции формы
export const FormSection = ({
  title,
  children,
  className,
  style
}) => (
  <div className={cnModalForm('FormSection', [className])} style={style}>
    {title && (
      <Text size="m" weight="semibold" style={{ marginBottom: 16 }}>
        {title}
      </Text>
    )}
    <div className={cnModalForm('FormSectionContent')}>
      {children}
    </div>
  </div>
);

export default ModalForm;