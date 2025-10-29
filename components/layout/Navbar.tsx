
import React from 'react';
import type { ActiveView, Theme, User } from '../../types';
import { Theme as ThemeEnum } from '../../types';
import { DashboardIcon, FilesIcon, ModelsIcon, ProfileIcon, LogoutIcon, SunIcon, MoonIcon, CodeIcon } from '../../constants';

interface NavbarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  theme: Theme;
  toggleTheme: () => void;
  user: User;
  onLogout: () => void;
}

interface NavItemProps {
    icon: React.ElementType;
    label: string;
    view: ActiveView;
    activeView: ActiveView;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, view, activeView, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex flex-col items-center p-3 text-xs font-medium transition-colors duration-200 ${
            activeView === view
                ? 'text-orange-500'
                : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-orange-500'
        }`}
        aria-label={label}
    >
        <div className="relative">
            <Icon className="h-6 w-6" />
            {activeView === view && (
                <span className="absolute -left-3 top-0 bottom-0 w-1 bg-orange-500 rounded-r-full"></span>
            )}
        </div>
        <span className="mt-1">{label}</span>
    </button>
);

const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView, theme, toggleTheme, user, onLogout }) => {
  return (
    <nav className="flex flex-col justify-between w-20 bg-light-foreground dark:bg-dark-foreground border-r border-light-border dark:border-dark-border py-4">
      <div>
        <div className="flex justify-center items-center mb-8">
            <CodeIcon className="w-8 h-8 text-orange-500" />
        </div>
        <div className="space-y-2">
            <NavItem icon={DashboardIcon} label="Dashboard" view="dashboard" activeView={activeView} onClick={() => setActiveView('dashboard')} />
            <NavItem icon={FilesIcon} label="Files" view="files" activeView={activeView} onClick={() => setActiveView('files')} />
            <NavItem icon={ModelsIcon} label="Models" view="models" activeView={activeView} onClick={() => setActiveView('models')} />
        </div>
      </div>

      <div className="space-y-4">
        <button
            onClick={toggleTheme}
            className="w-full flex justify-center p-2 text-light-text-secondary dark:text-dark-text-secondary hover:text-orange-500 transition-colors"
            aria-label="Toggle theme"
        >
            {theme === ThemeEnum.Light ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
        </button>

        <NavItem icon={ProfileIcon} label="Profile" view="profile" activeView={activeView} onClick={() => setActiveView('profile')} />
        
        <button onClick={onLogout} className="w-full flex flex-col items-center p-3 text-xs font-medium text-light-text-secondary dark:text-dark-text-secondary hover:text-red-500 transition-colors" aria-label="Logout">
            <LogoutIcon className="h-6 w-6" />
            <span className="mt-1">Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
