
import React, { useState, useEffect, useCallback } from 'react';
import type { ActiveView, Notification, Theme, User } from './types';
import { NotificationType, Theme as ThemeEnum } from './types';
import Auth from './components/auth/Auth';
import Navbar from './components/layout/Navbar';
import Dashboard from './components/dashboard/Dashboard';
import ModelManagement from './components/models/ModelManagement';
import ProfileManagement from './components/profile/ProfileManagement';
import NotificationsPanel from './components/notifications/NotificationsPanel';
import MainWorkspace from './components/layout/MainWorkspace';
import { mockUser } from './constants';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<Theme>(ThemeEnum.Light);
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as Theme;
    if (storedTheme) {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    if (theme === ThemeEnum.Dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === ThemeEnum.Light ? ThemeEnum.Dark : ThemeEnum.Light));
  };

  const addNotification = useCallback((message: string, type: NotificationType) => {
    const newNotification: Notification = {
      id: Date.now(),
      message,
      type,
    };
    setNotifications((prev) => [...prev, newNotification]);
  }, []);

  const removeNotification = useCallback((id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    addNotification(`Welcome back, ${user.name}!`, NotificationType.Success);
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActiveView('dashboard');
    addNotification('You have been logged out.', NotificationType.Info);
  };

  if (!isAuthenticated) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-light-background dark:bg-dark-background">
        <Auth onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text overflow-hidden">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        theme={theme}
        toggleTheme={toggleTheme}
        user={currentUser || mockUser}
        onLogout={handleLogout}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        {activeView === 'dashboard' && <Dashboard user={currentUser || mockUser} addNotification={addNotification} />}
        {activeView === 'models' && <ModelManagement addNotification={addNotification}/>}
        {activeView === 'profile' && <ProfileManagement user={currentUser || mockUser} addNotification={addNotification}/>}
        {(activeView === 'files' || activeView === 'editor') && <MainWorkspace addNotification={addNotification} />}
      </main>
      <NotificationsPanel
        notifications={notifications}
        removeNotification={removeNotification}
      />
    </div>
  );
};

export default App;
