export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

export type ActiveView = 'dashboard' | 'files' | 'editor' | 'models' | 'profile';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export enum FileType {
  File = 'file',
  Folder = 'folder',
}

export interface FileNode {
  id: string;
  name: string;
  type: FileType;
  path: string;
  children?: FileNode[];
}

export enum ModelStatus {
  Training = 'Training',
  Deployed = 'Deployed',
  Failed = 'Failed',
  Idle = 'Idle',
}

export interface Model {
  id: string;
  name: string;
  status: ModelStatus;
  version: string;
  lastUpdated: string;
  metadata: Record<string, any>;
}

export interface TrainingJob {
  id: string;
  modelName: string;
  status: 'Running' | 'Completed' | 'Failed';
  startTime: string;
  progress: number;
}

export enum PermissionLevel {
  Read = 'read',
  Write = 'write',
  Admin = 'admin',
}

export interface Collaborator {
  id: string;
  name: string;
  avatarUrl: string;
  permission: PermissionLevel;
  isOnline: boolean;
  cursorPosition?: { line: number; ch: number };
}

export interface ApiKey {
  id: string;
  key: string;
  label: string;
  createdAt: string;
}

export enum NotificationType {
  Success = 'success',
  Error = 'error',
  Info = 'info',
  Warning = 'warning',
}

export interface Notification {
  id: number;
  type: NotificationType;
  message: string;
}