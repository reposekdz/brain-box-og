import React, { useState, useEffect, useRef } from 'react';
import type { Notification } from '../../types';
import { NotificationType } from '../../types';
import { mockCollaborators } from '../../constants';

interface CodeEditorProps {
  filePath: string;
  addNotification: (message: string, type: NotificationType) => void;
}

const pythonCodeSample = `
import torch
import torch.nn as nn

class SimpleNet(nn.Module):
    def __init__(self):
        super(SimpleNet, self).__init__()
        self.fc1 = nn.Linear(784, 128)
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(128, 10)

    def forward(self, x):
        x = x.view(-1, 784)
        x = self.fc1(x)
        x = self.relu(x)
        x = self.fc2(x)
        return x

print("Model defined.")
`;

const markdownSample = `
# Project README

This is a sample README file for our AI project.

## Model Architecture

The model is a simple feed-forward neural network implemented in PyTorch.

- **Input Layer:** 784 units
- **Hidden Layer:** 128 units with ReLU activation
- **Output Layer:** 10 units (for classification)

## Usage

\`\`\`python
model = SimpleNet()
print(model)
\`\`\`
`;

const CollaboratorCursor: React.FC<{ name: string; line: number; ch: number; lineHeight: number; charWidth: number; }> = ({ name, line, ch, lineHeight, charWidth }) => {
    // In a real app with Socket.io, you'd receive these updates and render the cursor.
    const top = (line - 1) * lineHeight;
    const left = ch * charWidth;

    return (
        <div 
            className="absolute z-10 transition-all duration-100"
            style={{ top: `${top}px`, left: `${left}px`}}
            title={name}
        >
            <div className="w-0.5 h-5 bg-blue-500 animate-pulse"></div>
            <div className="absolute -top-6 left-0 px-2 py-0.5 text-xs text-white bg-blue-500 rounded-md whitespace-nowrap">
                {name}
            </div>
        </div>
    );
};

const CodeEditor: React.FC<CodeEditorProps> = ({ filePath, addNotification }) => {
    const isMarkdown = filePath.endsWith('.md');
    const [code, setCode] = useState(isMarkdown ? markdownSample : pythonCodeSample);
    const [isSplitView, setIsSplitView] = useState(isMarkdown);
    const [isSaved, setIsSaved] = useState(true);
    const autosaveTimeout = useRef<number | null>(null);
    
    // Constants for cursor position calculation (approximations)
    const LINE_HEIGHT = 24; // Corresponds to Tailwind's leading-6
    const CHAR_WIDTH = 8.4; // Average width for a mono font at text-sm

    useEffect(() => {
        // Fetch file content simulation
        setCode(isMarkdown ? markdownSample : pythonCodeSample);
        setIsSplitView(isMarkdown);
        setIsSaved(true);
    }, [filePath, isMarkdown]);
    
    useEffect(() => {
        return () => {
            if (autosaveTimeout.current) {
                clearTimeout(autosaveTimeout.current);
            }
        };
    }, []);

    const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setIsSaved(false);
        setCode(e.target.value);

        if (autosaveTimeout.current) {
            clearTimeout(autosaveTimeout.current);
        }
        
        // Placeholder for emitting cursor position updates via Socket.io
        // const { selectionStart, value } = e.target;
        // const textUpToCursor = value.substring(0, selectionStart);
        // const line = textUpToCursor.split('\n').length;
        // const ch = selectionStart - textUpToCursor.lastIndexOf('\n') - 1;
        // socket.emit('cursor:move', { filePath, line, ch });

        autosaveTimeout.current = window.setTimeout(() => {
            console.log("Autosaving content...");
            setIsSaved(true);
            addNotification(`${filePath} autosaved.`, NotificationType.Info);
        }, 1500);
    };
    
    const lineNumbers = code.split('\n').map((_, i) => i + 1);

    return (
        <div className="flex flex-col h-full bg-light-background dark:bg-dark-background">
            <header className="flex justify-between items-center p-2 border-b border-light-border dark:border-dark-border bg-light-foreground dark:bg-dark-foreground flex-shrink-0">
                <div className="flex items-center">
                    <span className={`w-3 h-3 rounded-full mr-2 ${isSaved ? 'bg-gray-400' : 'bg-orange-500'}`} title={isSaved ? 'Saved' : 'Unsaved changes'}></span>
                    <span className="font-mono text-sm">{filePath}</span>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="flex -space-x-2">
                        {mockCollaborators.filter(c => c.isOnline).map(c => (
                            <img key={c.id} src={c.avatarUrl} alt={c.name} title={`${c.name} (Online)`} className="w-6 h-6 rounded-full border-2 border-light-foreground dark:border-dark-foreground" />
                        ))}
                    </div>
                    {isMarkdown && (
                        <button onClick={() => setIsSplitView(!isSplitView)} className="text-sm px-2 py-1 border border-light-border dark:border-dark-border rounded-md hover:bg-light-background dark:hover:bg-dark-background/50">
                            {isSplitView ? 'Editor Only' : 'Split View'}
                        </button>
                    )}
                </div>
            </header>
            
            <div className="flex flex-1 overflow-hidden">
                <div className="flex w-full">
                    <div className="flex-1 flex font-mono text-sm">
                        <div className="w-12 text-right p-2 text-light-text-secondary dark:text-dark-text-secondary bg-light-foreground dark:bg-dark-foreground border-r border-light-border dark:border-dark-border flex-shrink-0">
                           {lineNumbers.map(n => <div key={n} style={{ height: `${LINE_HEIGHT}px`}}>{n}</div>)}
                        </div>
                         <div className="relative flex-1">
                             {mockCollaborators
                                .filter(c => c.isOnline && c.cursorPosition)
                                .map(c => (
                                    <CollaboratorCursor 
                                        key={c.id} 
                                        name={c.name.split(' ')[0]} 
                                        line={c.cursorPosition!.line} 
                                        ch={c.cursorPosition!.ch}
                                        lineHeight={LINE_HEIGHT}
                                        charWidth={CHAR_WIDTH}
                                    />
                             ))}
                            <textarea
                                value={code}
                                onChange={handleCodeChange}
                                spellCheck="false"
                                className="absolute inset-0 p-2 w-full h-full bg-transparent resize-none focus:outline-none"
                                style={{ lineHeight: `${LINE_HEIGHT}px` }}
                            />
                        </div>
                    </div>
                    {isSplitView && (
                        <div className="flex-1 p-4 border-l border-light-border dark:border-dark-border overflow-y-auto">
                            <h2 className="text-lg font-bold border-b pb-2 mb-2">Markdown Preview</h2>
                            <div className="prose dark:prose-invert max-w-none">
                                {/* A real implementation would use a markdown parser like 'marked' or 'react-markdown' */}
                                <p>This is a placeholder for the rendered Markdown. In a real app, the content of the editor would be parsed and displayed as HTML here.</p>
                                <pre className="whitespace-pre-wrap">{code}</pre>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CodeEditor;