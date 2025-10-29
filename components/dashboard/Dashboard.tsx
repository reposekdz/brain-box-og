
import React from 'react';
import type { User, TrainingJob, Notification } from '../../types';
import { NotificationType } from '../../types';
import { mockModels, mockTrainingJobs } from '../../constants';

interface DashboardProps {
  user: User;
  addNotification: (message: string, type: NotificationType) => void;
}

const StatCard: React.FC<{ title: string; value: string; children: React.ReactNode }> = ({ title, value, children }) => (
    <div className="bg-light-foreground dark:bg-dark-foreground p-6 rounded-lg border border-light-border dark:border-dark-border transition-all hover:shadow-md hover:-translate-y-1">
        <div className="flex items-center space-x-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-full text-orange-600 dark:text-orange-400">
                {children}
            </div>
            <div>
                <p className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">{title}</p>
                <p className="text-2xl font-bold text-light-text dark:text-dark-text">{value}</p>
            </div>
        </div>
    </div>
);

const TrainingJobItem: React.FC<{ job: TrainingJob }> = ({ job }) => (
    <div className="flex items-center justify-between p-4 bg-light-background dark:bg-dark-background/50 rounded-md">
        <div>
            <p className="font-semibold">{job.modelName}</p>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Status: {job.status}</p>
        </div>
        <div className="w-1/3">
            <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2.5">
                <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: `${job.progress}%` }}></div>
            </div>
            <p className="text-xs text-right mt-1">{job.progress}%</p>
        </div>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
    const totalModels = mockModels.length;
    const activeJobs = mockTrainingJobs.filter(j => j.status === 'Running').length;
    const storageUsed = 78.5; // GB
    const storageTotal = 250; // GB
    const storagePercentage = (storageUsed / storageTotal) * 100;

    return (
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Welcome back, {user.name.split(' ')[0]}!</h1>
                <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">Here's a snapshot of your AI workspace.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Models" value={totalModels.toString()}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>
                </StatCard>
                <StatCard title="Active Training Jobs" value={activeJobs.toString()}>
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 11.2c.7-1.3 1-2.8.8-4.2-.2-1.7-1-3.2-2.4-4.2-1.4-1-3.1-1.5-4.9-1.3-1.8.2-3.4 1-4.6 2.3-1.2 1.3-1.9 3-2 4.8-.2 1.8.4 3.6 1.5 5.1L4 20h16l-2.2-8.8Z"/><path d="M8 22h8"/></svg>
                </StatCard>
                <StatCard title="Storage Used" value={`${storageUsed} GB`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                </StatCard>
                <StatCard title="API Calls (Month)" value="1.2M">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </StatCard>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-light-foreground dark:bg-dark-foreground p-6 rounded-lg border border-light-border dark:border-dark-border">
                    <h2 className="text-xl font-semibold mb-4">Active Training Jobs</h2>
                    <div className="space-y-4">
                        {mockTrainingJobs.length > 0 ? mockTrainingJobs.map(job => (
                            <TrainingJobItem key={job.id} job={job} />
                        )) : (
                            <p className="text-light-text-secondary dark:text-dark-text-secondary">No active training jobs.</p>
                        )}
                    </div>
                </div>

                <div className="bg-light-foreground dark:bg-dark-foreground p-6 rounded-lg border border-light-border dark:border-dark-border">
                     <h2 className="text-xl font-semibold mb-4">Storage Usage</h2>
                     <div className="flex items-center justify-center h-48">
                        <div className="relative w-40 h-40">
                             <svg className="w-full h-full" viewBox="0 0 36 36">
                                 <path
                                     d="M18 2.0845
                                     a 15.9155 15.9155 0 0 1 0 31.831
                                     a 15.9155 15.9155 0 0 1 0 -31.831"
                                     className="text-light-border dark:text-dark-border"
                                     fill="none"
                                     stroke="currentColor"
                                     strokeWidth="3"
                                 />
                                 <path
                                     d="M18 2.0845
                                     a 15.9155 15.9155 0 0 1 0 31.831
                                     a 15.9155 15.9155 0 0 1 0 -31.831"
                                     className="text-orange-500"
                                     fill="none"
                                     stroke="currentColor"
                                     strokeWidth="3"
                                     strokeDasharray={`${storagePercentage}, 100`}
                                     strokeLinecap="round"
                                     transform="rotate(90 18 18)"
                                 />
                             </svg>
                             <div className="absolute inset-0 flex flex-col items-center justify-center">
                                 <span className="text-3xl font-bold">{storagePercentage.toFixed(1)}%</span>
                                 <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">used</span>
                             </div>
                         </div>
                     </div>
                     <p className="text-center mt-4">{storageUsed} GB of {storageTotal} GB</p>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
