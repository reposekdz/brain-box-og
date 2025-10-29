
import React, { useState } from 'react';
import type { ApiKey, Notification, User } from '../../types';
import { NotificationType } from '../../types';
import { mockApiKeys } from '../../constants';

interface ProfileManagementProps {
    user: User;
    addNotification: (message: string, type: NotificationType) => void;
}

type ActiveTab = 'details' | 'apiKeys' | 'password';

const ProfileManagement: React.FC<ProfileManagementProps> = ({ user, addNotification }) => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('details');
    const [apiKeys, setApiKeys] = useState<ApiKey[]>(mockApiKeys);

    const handleGenerateKey = () => {
        const newKey: ApiKey = {
            id: `key${Date.now()}`,
            key: `af-sk-${[...Array(24)].map(() => Math.random().toString(36)[2]).join('')}`,
            label: 'New Key',
            createdAt: new Date().toISOString()
        };
        setApiKeys(prev => [newKey, ...prev]);
        addNotification('New API key generated. Please copy it now, you won\'t see it again.', NotificationType.Success);
    };

    const handleRevokeKey = (keyId: string) => {
        if (window.confirm('Are you sure you want to revoke this API key?')) {
            setApiKeys(prev => prev.filter(k => k.id !== keyId));
            addNotification('API key revoked.', NotificationType.Warning);
        }
    };

    const renderTabContent = () => {
        switch(activeTab) {
            case 'details':
                return (
                    <form className="space-y-6">
                        <div className="flex items-center space-x-6">
                            <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full" />
                            <button type="button" className="px-4 py-2 border border-light-border dark:border-dark-border rounded-md text-sm hover:bg-light-background dark:hover:bg-dark-background/50">
                                Change Avatar
                            </button>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Full Name</label>
                            <input type="text" defaultValue={user.name} className="mt-1 block w-full bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border rounded-md p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Email Address</label>
                            <input type="email" defaultValue={user.email} disabled className="mt-1 block w-full bg-light-border dark:bg-dark-border rounded-md p-2 cursor-not-allowed" />
                        </div>
                        <button type="submit" className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700">Save Changes</button>
                    </form>
                );
            case 'apiKeys':
                return (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Your API Keys</h3>
                            <button onClick={handleGenerateKey} className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700">Generate New Key</button>
                        </div>
                        <div className="space-y-4">
                            {apiKeys.map(key => (
                                <div key={key.id} className="flex justify-between items-center p-4 bg-light-background dark:bg-dark-background/50 rounded-md">
                                    <div>
                                        <p className="font-mono text-sm">{key.key}</p>
                                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{key.label} - Created on {new Date(key.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <button onClick={() => handleRevokeKey(key.id)} className="text-red-500 hover:underline text-sm">Revoke</button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'password':
                return (
                    <form className="space-y-6">
                         <div>
                            <label className="block text-sm font-medium">Current Password</label>
                            <input type="password" className="mt-1 block w-full bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border rounded-md p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">New Password</label>
                            <input type="password" className="mt-1 block w-full bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border rounded-md p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Confirm New Password</label>
                            <input type="password" className="mt-1 block w-full bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border rounded-md p-2" />
                        </div>
                        <button type="submit" className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700">Update Password</button>
                    </form>
                );
        }
    };

    const TabButton: React.FC<{ tab: ActiveTab; label: string; }> = ({ tab, label }) => (
        <button
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-medium text-sm rounded-md ${
                activeTab === tab 
                ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300' 
                : 'hover:bg-light-background dark:hover:bg-dark-background/50'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Profile & Settings</h1>
                <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">Manage your account and preferences.</p>
            </header>
            <div className="bg-light-foreground dark:bg-dark-foreground p-6 rounded-lg border border-light-border dark:border-dark-border">
                <div className="border-b border-light-border dark:border-dark-border mb-6">
                    <nav className="flex space-x-2">
                        <TabButton tab="details" label="Profile Details" />
                        <TabButton tab="apiKeys" label="API Keys" />
                        <TabButton tab="password" label="Change Password" />
                    </nav>
                </div>
                <div>
                    {renderTabContent()}
                </div>
            </div>
        </div>
    );
};

export default ProfileManagement;
