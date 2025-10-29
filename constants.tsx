import type { User, FileNode, Model, TrainingJob, Collaborator, ApiKey } from './types';
import { FileType, ModelStatus, PermissionLevel } from './types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Ryder',
  email: 'alex.ryder@example.com',
  avatarUrl: 'https://picsum.photos/seed/user1/100/100',
};

export const mockFileTree: FileNode[] = [
  {
    id: '1',
    name: 'models',
    type: FileType.Folder,
    path: '/models',
    children: [
      { id: '2', name: 'vision_transformer.py', type: FileType.File, path: '/models/vision_transformer.py' },
      { id: '3', name: 'diffusion_model.py', type: FileType.File, path: '/models/diffusion_model.py' },
    ],
  },
  {
    id: '4',
    name: 'data',
    type: FileType.Folder,
    path: '/data',
    children: [
        { id: '5', name: 'images', type: FileType.Folder, path: '/data/images', children: [
            { id: '6', name: 'cat.jpg', type: FileType.File, path: '/data/images/cat.jpg'},
        ]},
        { id: '7', name: 'labels.csv', type: FileType.File, path: '/data/labels.csv' },
    ],
  },
  { id: '8', name: 'README.md', type: FileType.File, path: '/README.md' },
  { id: '9', name: 'requirements.txt', type: FileType.File, path: '/requirements.txt' },
];

export const mockModels: Model[] = [
  {
    id: 'model-1',
    name: 'Image Classifier v2',
    status: ModelStatus.Deployed,
    version: '2.1.0',
    lastUpdated: '2023-10-26T10:00:00Z',
    metadata: { framework: 'PyTorch', accuracy: '98.2%' },
  },
  {
    id: 'model-2',
    name: 'Sentiment Analyzer',
    status: ModelStatus.Training,
    version: '1.0.0',
    lastUpdated: '2023-10-27T14:30:00Z',
    metadata: { framework: 'TensorFlow', dataset: 'IMDB Reviews' },
  },
  {
    id: 'model-3',
    name: 'Object Detection API',
    status: ModelStatus.Failed,
    version: '0.5.0',
    lastUpdated: '2023-10-25T18:45:00Z',
    metadata: { framework: 'Darknet', reason: 'Out of memory' },
  },
    {
    id: 'model-4',
    name: 'Forecast Master',
    status: ModelStatus.Idle,
    version: '3.0.1',
    lastUpdated: '2023-10-22T11:00:00Z',
    metadata: { framework: 'Prophet', accuracy: '92.5%' },
  },
];

export const mockTrainingJobs: TrainingJob[] = [
  { id: 'job-1', modelName: 'Sentiment Analyzer', status: 'Running', startTime: '2023-10-27T14:30:00Z', progress: 75 },
  { id: 'job-2', modelName: 'FutureGAN', status: 'Running', startTime: '2023-10-27T16:00:00Z', progress: 30 },
];

export const mockCollaborators: Collaborator[] = [
    { id: 'c1', name: 'Jane Doe', avatarUrl: 'https://picsum.photos/seed/user2/100/100', permission: PermissionLevel.Admin, isOnline: true, cursorPosition: { line: 4, ch: 18 } },
    { id: 'c2', name: 'John Smith', avatarUrl: 'https://picsum.photos/seed/user3/100/100', permission: PermissionLevel.Write, isOnline: true, cursorPosition: { line: 12, ch: 5 } },
    { id: 'c3', name: 'Emily White', avatarUrl: 'https://picsum.photos/seed/user4/100/100', permission: PermissionLevel.Read, isOnline: false },
];

export const mockApiKeys: ApiKey[] = [
    { id: 'key1', key: 'af-sk-******************-abcd', label: 'Primary Server Key', createdAt: '2023-08-15T00:00:00Z'},
    { id: 'key2', key: 'af-sk-******************-wxyz', label: 'Testing Environment', createdAt: '2023-09-01T00:00:00Z'},
];

// SVG Icons as React Components

export const DashboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
);

export const FilesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
);

export const ModelsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  // FIX: Corrected a corrupted SVG path 'd' attribute. The original contained invalid characters causing a parsing error.
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/><path d="m12 20 4-4"/><path d="m4 4 4 4"/><path d="m20 4-4 4"/></svg>
);

export const ProfileIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);

export const LogoutIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
);

export const SunIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
);

export const MoonIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
);

export const CodeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
);