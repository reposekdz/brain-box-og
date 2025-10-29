
import React, { useState } from 'react';
import type { Model, Notification } from '../../types';
import { ModelStatus, NotificationType } from '../../types';
import { mockModels } from '../../constants';

interface ModelManagementProps {
  addNotification: (message: string, type: NotificationType) => void;
}

const statusColors: Record<ModelStatus, string> = {
    [ModelStatus.Deployed]: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    [ModelStatus.Training]: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 animate-pulse',
    [ModelStatus.Failed]: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
    [ModelStatus.Idle]: 'bg-gray-100 text-gray-800 dark:bg-gray-700/50 dark:text-gray-300',
};

const ModelStatusBadge: React.FC<{ status: ModelStatus }> = ({ status }) => (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[status]}`}>
        {status}
    </span>
);

const ModelManagement: React.FC<ModelManagementProps> = ({ addNotification }) => {
    const [models, setModels] = useState<Model[]>(mockModels);

    const handleDelete = (modelId: string) => {
        if (window.confirm('Are you sure you want to delete this model? This action cannot be undone.')) {
            setModels(models.filter(m => m.id !== modelId));
            addNotification('Model deleted successfully.', NotificationType.Success);
        }
    };
    
    const handleTrain = (modelId: string) => {
        setModels(models.map(m => m.id === modelId ? {...m, status: ModelStatus.Training} : m));
        addNotification(`Training started for model ${modelId}.`, NotificationType.Info);
    };

    return (
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Model Management</h1>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
                        Train, deploy, and manage your AI models.
                    </p>
                </div>
                <button className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors shadow-sm">
                    Create New Model
                </button>
            </header>

            <div className="bg-light-foreground dark:bg-dark-foreground border border-light-border dark:border-dark-border rounded-lg overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-light-background dark:bg-dark-background/50 border-b border-light-border dark:border-dark-border">
                        <tr>
                            <th className="p-4 font-semibold">Model Name</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Version</th>
                            <th className="p-4 font-semibold">Last Updated</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {models.map(model => (
                            <tr key={model.id} className="border-b border-light-border dark:border-dark-border last:border-b-0 hover:bg-light-background/50 dark:hover:bg-dark-background/30 transition-colors">
                                <td className="p-4 font-medium">{model.name}</td>
                                <td className="p-4"><ModelStatusBadge status={model.status} /></td>
                                <td className="p-4 text-light-text-secondary dark:text-dark-text-secondary">{model.version}</td>
                                <td className="p-4 text-light-text-secondary dark:text-dark-text-secondary">{new Date(model.lastUpdated).toLocaleDateString()}</td>
                                <td className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <button onClick={() => handleTrain(model.id)} className="text-blue-500 hover:underline text-sm">Train</button>
                                        <button className="text-gray-500 hover:underline text-sm">Update</button>
                                        <button onClick={() => handleDelete(model.id)} className="text-red-500 hover:underline text-sm">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {models.length === 0 && (
                    <div className="text-center p-8 text-light-text-secondary dark:text-dark-text-secondary">
                        No models found. Get started by creating a new model.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ModelManagement;
