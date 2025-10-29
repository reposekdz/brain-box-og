import React, { useState } from 'react';
import type { FileNode, Notification } from '../../types';
import { FileType, NotificationType } from '../../types';
import { mockFileTree } from '../../constants';

interface FileExplorerProps {
  onFileSelect: (path: string) => void;
  selectedFile: string | null;
  addNotification: (message: string, type: NotificationType) => void;
}

const FileIcon: React.FC = () => <span className="mr-2 text-light-text-secondary dark:text-dark-text-secondary">📄</span>;
const FolderIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
  <span className="mr-2 text-orange-500">{isOpen ? '📂' : '📁'}</span>
);

interface FileTreeNodeProps {
  node: FileNode;
  onFileSelect: (path: string) => void;
  selectedFile: string | null;
  level?: number;
}

const FileTreeNode: React.FC<FileTreeNodeProps> = ({ node, onFileSelect, selectedFile, level = 0 }) => {
    const [isOpen, setIsOpen] = useState(true);

    const isFolder = node.type === FileType.Folder;
    const isSelected = selectedFile === node.path;
    
    const handleToggle = () => {
        if (isFolder) {
            setIsOpen(!isOpen);
        } else {
            onFileSelect(node.path);
        }
    };

    return (
        <div>
            <div
                onClick={handleToggle}
                style={{ paddingLeft: `${level * 16 + 8}px` }}
                className={`flex items-center py-1 px-2 cursor-pointer rounded-md text-sm ${
                    isSelected ? 'bg-orange-500/20 text-orange-800 dark:text-orange-300' : 'hover:bg-light-background/50 dark:hover:bg-dark-background/30'
                }`}
            >
                {isFolder ? <FolderIcon isOpen={isOpen} /> : <FileIcon />}
                <span>{node.name}</span>
            </div>
            {isFolder && isOpen && node.children && (
                <div>
                    {node.children.map(child => (
                        <FileTreeNode 
                            key={child.id} 
                            node={child} 
                            onFileSelect={onFileSelect}
                            selectedFile={selectedFile}
                            level={level + 1}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const FileExplorer: React.FC<FileExplorerProps> = ({ onFileSelect, selectedFile, addNotification }) => {
    const [files, setFiles] = useState<FileNode[]>(mockFileTree);
    const [isDraggingOver, setIsDraggingOver] = useState(false);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const newFileNode: FileNode = {
                id: `file-${Date.now()}`,
                name: file.name,
                type: FileType.File,
                path: `/${file.name}`,
            };
            setFiles([...files, newFileNode]);
            addNotification(`File "${file.name}" uploaded.`, NotificationType.Success);
        }
    };
    
    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(false);
    };
    
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault(); // Necessary to allow dropping
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(false);

        const droppedFiles = Array.from(e.dataTransfer.files);
        if (droppedFiles.length > 0) {
            const newFileNodes: FileNode[] = droppedFiles.map(file => ({
                id: `file-${Date.now()}-${file.name}`,
                name: file.name,
                type: FileType.File,
                path: `/${file.name}`,
            }));

            setFiles(prevFiles => [...prevFiles, ...newFileNodes]);
            addNotification(`${droppedFiles.length} file(s) uploaded successfully.`, NotificationType.Success);
            
            // Placeholder for actual upload API call
            console.log("Uploading files:", droppedFiles);
        }
    };

    return (
        <div 
            className="h-full flex flex-col p-2 text-sm relative"
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
             {isDraggingOver && (
                <div className="absolute inset-1 bg-orange-500/20 border-2 border-dashed border-orange-600 dark:border-orange-400 rounded-md z-10 flex items-center justify-center pointer-events-none">
                    <p className="font-bold text-orange-700 dark:text-orange-200">Drop files to upload</p>
                </div>
            )}
            <div className="flex justify-between items-center p-2 mb-2">
                <h2 className="font-bold text-md">File Explorer</h2>
                <label htmlFor="file-upload" className="cursor-pointer text-light-text-secondary dark:text-dark-text-secondary hover:text-orange-500" title="Upload File">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                    <input id="file-upload" type="file" className="hidden" onChange={handleFileUpload} />
                </label>
            </div>
            <div className="flex-1 overflow-y-auto">
                {files.map(node => (
                    <FileTreeNode key={node.id} node={node} onFileSelect={onFileSelect} selectedFile={selectedFile} />
                ))}
            </div>
        </div>
    );
};

export default FileExplorer;