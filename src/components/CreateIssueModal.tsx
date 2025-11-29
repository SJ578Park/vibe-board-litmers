import React, { useState } from 'react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { issueService } from '../services/issueService';
import { aiService } from '../services/aiService';
import { useAuth } from '@contexts/AuthContext';
import { AlertTriangle } from 'lucide-react';
import { type TeamMember } from '@types';

interface CreateIssueModalProps {
    isOpen: boolean;
    onClose: () => void;
    onIssueCreated: () => void;
    projectId: string;
    existingIssues?: { id: string, title: string }[];
    teamMembers?: TeamMember[];
}

export function CreateIssueModal({ isOpen, onClose, onIssueCreated, projectId, existingIssues = [], teamMembers = [] }: CreateIssueModalProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<'HIGH' | 'MEDIUM' | 'LOW'>('MEDIUM');
    const [assigneeId, setAssigneeId] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [loading, setLoading] = useState(false);
    const [duplicates, setDuplicates] = useState<string[]>([]);
    const [checkingDuplicates, setCheckingDuplicates] = useState(false);
    const { user } = useAuth();

    const checkDuplicates = async () => {
        if (!title.trim() || existingIssues.length === 0) return;
        setCheckingDuplicates(true);
        try {
            const result = await aiService.detectDuplicates(title, existingIssues);
            setDuplicates(result);
        } catch (error) {
            console.error('Duplicate check failed', error);
        } finally {
            setCheckingDuplicates(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !title.trim()) return;

        try {
            setLoading(true);
            await issueService.createIssue(
                projectId,
                user.uid,
                title,
                description,
                priority,
                assigneeId || undefined,
                dueDate ? new Date(dueDate) : undefined
            );
            onIssueCreated();
            onClose();
            setTitle('');
            setDescription('');
            setPriority('MEDIUM');
            setAssigneeId('');
            setDueDate('');
            setDuplicates([]);
        } catch (error) {
            console.error('Failed to create issue:', error);
            alert('Failed to create issue');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Issue">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <Input
                        label="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onBlur={checkDuplicates}
                        placeholder="Issue title"
                        required
                    />
                    {checkingDuplicates && <p className="text-xs text-gray-500 mt-1">Checking for duplicates...</p>}
                    {duplicates.length > 0 && (
                        <div className="mt-2 rounded-md bg-yellow-50 p-3 text-sm text-yellow-700">
                            <div className="flex items-center font-medium">
                                <AlertTriangle className="mr-2 h-4 w-4" />
                                Possible duplicates found:
                            </div>
                            <ul className="mt-1 list-disc pl-5">
                                {duplicates.map(id => {
                                    const issue = existingIssues.find(i => i.id === id);
                                    return <li key={id}>{issue?.title || id}</li>;
                                })}
                            </ul>
                        </div>
                    )}
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        Description
                    </label>
                    <textarea
                        className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe the issue..."
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Priority
                        </label>
                        <select
                            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value as any)}
                        >
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                        </select>
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Assignee
                        </label>
                        <select
                            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            value={assigneeId}
                            onChange={(e) => setAssigneeId(e.target.value)}
                        >
                            <option value="">Unassigned</option>
                            {teamMembers.map(member => (
                                <option key={member.userId} value={member.userId}>
                                    {member.displayName || member.email}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        Due Date
                    </label>
                    <input
                        type="date"
                        className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />
                </div>

                <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" isLoading={loading}>
                        Create Issue
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
