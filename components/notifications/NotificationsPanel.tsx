
import React, { useEffect } from 'react';
import type { Notification } from '../../types';
import { NotificationType } from '../../types';

interface NotificationsPanelProps {
  notifications: Notification[];
  removeNotification: (id: number) => void;
}

const notificationStyles = {
    [NotificationType.Success]: {
        icon: '✓',
        bg: 'bg-green-500',
    },
    [NotificationType.Error]: {
        icon: '✕',
        bg: 'bg-red-500',
    },
    [NotificationType.Info]: {
        icon: 'ℹ',
        bg: 'bg-blue-500',
    },
    [NotificationType.Warning]: {
        icon: '!',
        bg: 'bg-yellow-500',
    }
};

const NotificationToast: React.FC<{ notification: Notification; onRemove: (id: number) => void }> = ({ notification, onRemove }) => {
    const [exiting, setExiting] = React.useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setExiting(true);
            setTimeout(() => onRemove(notification.id), 500);
        }, 5000);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [notification.id, onRemove]);

    const handleRemove = () => {
        setExiting(true);
        setTimeout(() => onRemove(notification.id), 500);
    };

    const style = notificationStyles[notification.type];

    return (
        <div
            className={`flex items-center p-4 mb-4 rounded-md shadow-lg text-white ${style.bg} ${exiting ? 'animate-toast-out' : 'animate-toast-in'}`}
        >
            <div className="flex-shrink-0 font-bold text-xl mr-3">{style.icon}</div>
            <div className="flex-1">
                <p className="text-sm">{notification.message}</p>
            </div>
            <button onClick={handleRemove} className="ml-4 flex-shrink-0 opacity-70 hover:opacity-100">&times;</button>
        </div>
    );
};


const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ notifications, removeNotification }) => {
  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="fixed top-5 right-5 z-50 w-full max-w-sm">
        {notifications.map(notification => (
            <NotificationToast key={notification.id} notification={notification} onRemove={removeNotification} />
        ))}
    </div>
  );
};

export default NotificationsPanel;
