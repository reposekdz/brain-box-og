
import React, { useState, useRef, useCallback } from 'react';
import FileExplorer from '../files/FileExplorer';
import CodeEditor from '../editor/CodeEditor';
import type { Notification } from '../../types';
import { NotificationType } from '../../types';

interface MainWorkspaceProps {
  addNotification: (message: string, type: NotificationType) => void;
}

const MainWorkspace: React.FC<MainWorkspaceProps> = ({ addNotification }) => {
    const [sidebarWidth, setSidebarWidth] = useState(250);
    const [selectedFile, setSelectedFile] = useState<string | null>('/README.md');
    const isResizing = useRef(false);
    
    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        isResizing.current = true;
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    }, []);
    
    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isResizing.current) return;
        // 80px is the navbar width
        const newWidth = e.clientX - 80;
        if (newWidth > 200 && newWidth < 500) {
            setSidebarWidth(newWidth);
        }
    }, []);
    
    const handleMouseUp = useCallback(() => {
        isResizing.current = false;
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
    }, []);

    const handleFileSelect = (path: string) => {
        setSelectedFile(path);
    };

    return (
        <div className="flex flex-1 overflow-hidden">
            <div
                className="flex-shrink-0 bg-light-foreground dark:bg-dark-foreground border-r border-light-border dark:border-dark-border"
                style={{ width: `${sidebarWidth}px` }}
            >
                <FileExplorer onFileSelect={handleFileSelect} selectedFile={selectedFile} addNotification={addNotification} />
            </div>

            <div
                onMouseDown={handleMouseDown}
                className="w-2 cursor-col-resize hover:bg-orange-500/50 transition-colors"
                style={{ flexShrink: 0 }}
            />
            
            <div className="flex-1 overflow-auto">
                {selectedFile ? (
                    <CodeEditor filePath={selectedFile} addNotification={addNotification} />
                ) : (
                    <div className="flex items-center justify-center h-full text-light-text-secondary dark:text-dark-text-secondary">
                        <p>Select a file to start editing.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MainWorkspace;
