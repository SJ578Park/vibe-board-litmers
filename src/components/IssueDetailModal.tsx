import { useState, useEffect } from 'react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { type Issue, type Comment, type TeamMember } from '@types';
import { issueService } from '../services/issueService';
import { aiService } from '../services/aiService';
import { useAuth } from '@contexts/AuthContext';
import { Loader2, Sparkles } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';

interface IssueDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    issue: Issue;
    onUpdate: () => void;
    teamMembers?: TeamMember[];
}

export function IssueDetailModal({ isOpen, onClose, issue, onUpdate: _onUpdate, teamMembers = [] }: IssueDetailModalProps) {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        title: '',
        description: '',
        priority: 'MEDIUM',
        status: 'Backlog',
        assigneeId: '',
        dueDate: ''
    });

    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState('');
    const [loadingComments, setLoadingComments] = useState(false);

    const [aiSummary, setAiSummary] = useState<string | null>(null);
    const [loadingAiSummary, setLoadingAiSummary] = useState(false);

    const [aiSolution, setAiSolution] = useState<string | null>(null);
    const [loadingAiSolution, setLoadingAiSolution] = useState(false);

    const fetchComments = async () => {
        if (!issue) return;
        setLoadingComments(true);
        try {
            const data = await issueService.getComments(issue.id);
            setComments(data);
        } catch (error) {
            console.error('Failed to fetch comments:', error);
        } finally {
            setLoadingComments(false);
        }
    };

    useEffect(() => {
        if (isOpen && issue) {
            fetchComments();
            setAiSummary(null);
            setAiSolution(null);
            setIsEditing(false);

            // Format date for input type="date" (YYYY-MM-DD)
            let formattedDate = '';
            if (issue.dueDate) {
                const date = issue.dueDate.toDate();
                formattedDate = date.toISOString().split('T')[0];
            }

            setEditForm({
                title: issue.title,
                description: issue.description || '',
                priority: issue.priority,
                status: issue.status,
                assigneeId: issue.assigneeId || '',
                dueDate: formattedDate
            });
        }
    }, [isOpen, issue]);

    const handleAddComment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !newComment.trim()) return;

        try {
            await issueService.addComment(issue.id, user.uid, newComment);
            setNewComment('');
            fetchComments();
        } catch (error) {
            console.error('Failed to add comment:', error);
        }
    };

    const handleGenerateSummary = async () => {
        if (!issue.description) return;
        setLoadingAiSummary(true);
        try {
            const summary = await aiService.generateIssueSummary(issue.description);
            setAiSummary(summary);
        } catch (error) {
            console.error('Failed to generate summary:', error);
            alert('Failed to generate AI summary');
        } finally {
            setLoadingAiSummary(false);
        }
    };

    const handleGenerateSolution = async () => {
        if (!issue.description) return;
        setLoadingAiSolution(true);
        try {
            const solution = await aiService.suggestSolution(issue.description);
            setAiSolution(solution);
        } catch (error) {
            console.error('Failed to generate solution:', error);
            alert('Failed to generate AI solution');
        } finally {
            setLoadingAiSolution(false);
        }
    };

    const handleUpdateIssue = async () => {
        try {
            await issueService.updateIssue(issue.id, {
                title: editForm.title,
                description: editForm.description,
                priority: editForm.priority as any,
                status: editForm.status,
                assigneeId: editForm.assigneeId || undefined,
                dueDate: editForm.dueDate ? Timestamp.fromDate(new Date(editForm.dueDate)) : undefined
            });
            setIsEditing(false);
            if (_onUpdate) _onUpdate();
        } catch (error) {
            console.error('Failed to update issue:', error);
            alert('Failed to update issue');
        }
    };

    const handleDeleteIssue = async () => {
        if (!confirm('Are you sure you want to delete this issue?')) return;
        try {
            await issueService.deleteIssue(issue.id);
            onClose();
            if (_onUpdate) _onUpdate();
        } catch (error) {
            console.error('Failed to delete issue:', error);
            alert('Failed to delete issue');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Issue' : issue.title} className="max-w-2xl">
            <div className="space-y-6">
                {isEditing ? (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                                value={editForm.title}
                                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Status</label>
                                <select
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                                    value={editForm.status}
                                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                                >
                                    <option value="Backlog">Backlog</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Done">Done</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Priority</label>
                                <select
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                                    value={editForm.priority}
                                    onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
                                >
                                    <option value="LOW">Low</option>
                                    <option value="MEDIUM">Medium</option>
                                    <option value="HIGH">High</option>
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Assignee</label>
                                <select
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                                    value={editForm.assigneeId}
                                    onChange={(e) => setEditForm({ ...editForm, assigneeId: e.target.value })}
                                >
                                    <option value="">Unassigned</option>
                                    {teamMembers.map(member => (
                                        <option key={member.userId} value={member.userId}>
                                            {member.displayName || member.email}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Due Date</label>
                                <input
                                    type="date"
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                                    value={editForm.dueDate}
                                    onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                                rows={4}
                                value={editForm.description}
                                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                            <Button onClick={handleUpdateIssue}>Save Changes</Button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center justify-between">
                            <div className="flex gap-2 text-sm">
                                <span className="rounded bg-gray-100 px-2 py-0.5 text-gray-800">{issue.status}</span>
                                <span className="rounded bg-gray-100 px-2 py-0.5 text-gray-800">{issue.priority}</span>
                                {issue.assigneeId && (
                                    <span className="rounded bg-blue-100 px-2 py-0.5 text-blue-800">
                                        {teamMembers.find(m => m.userId === issue.assigneeId)?.displayName || 'Assigned'}
                                    </span>
                                )}
                                {issue.dueDate && (
                                    <span className="rounded bg-red-100 px-2 py-0.5 text-red-800">
                                        Due: {issue.dueDate.toDate().toLocaleDateString()}
                                    </span>
                                )}
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>Edit</Button>
                                <Button variant="destructive" size="sm" onClick={handleDeleteIssue}>Delete</Button>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-medium text-gray-900">Description</h4>
                            <p className="mt-1 text-sm text-gray-600 whitespace-pre-wrap">
                                {issue.description || 'No description provided.'}
                            </p>
                        </div>
                    </>
                )}

                {/* AI Features */}
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleGenerateSummary}
                        disabled={loadingAiSummary || !issue.description || issue.description.length <= 10}
                    >
                        {loadingAiSummary ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : <Sparkles className="mr-2 h-3 w-3" />}
                        AI Summary
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleGenerateSolution}
                        disabled={loadingAiSolution || !issue.description || issue.description.length <= 10}
                    >
                        {loadingAiSolution ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : <Sparkles className="mr-2 h-3 w-3" />}
                        AI Suggestion
                    </Button>
                </div>

                {aiSummary && (
                    <div className="rounded-md bg-indigo-50 p-4">
                        <h5 className="text-sm font-medium text-indigo-800 flex items-center">
                            <Sparkles className="mr-2 h-3 w-3" /> AI Summary
                        </h5>
                        <p className="mt-1 text-sm text-indigo-700">{aiSummary}</p>
                    </div>
                )}

                {aiSolution && (
                    <div className="rounded-md bg-green-50 p-4">
                        <h5 className="text-sm font-medium text-green-800 flex items-center">
                            <Sparkles className="mr-2 h-3 w-3" /> AI Suggestion
                        </h5>
                        <p className="mt-1 text-sm text-green-700 whitespace-pre-wrap">{aiSolution}</p>
                    </div>
                )}

                <div className="border-t pt-4">
                    <h4 className="font-medium text-gray-900 mb-4">Comments</h4>
                    <div className="space-y-4 max-h-60 overflow-y-auto mb-4">
                        {comments.map((comment) => (
                            <div key={comment.id} className="bg-gray-50 p-3 rounded-lg text-sm">
                                <p className="text-gray-800">{comment.content}</p>
                                <p className="text-xs text-gray-400 mt-1">
                                    {comment.createdAt?.toDate().toLocaleString()}
                                </p>
                            </div>
                        ))}
                        {comments.length === 0 && !loadingComments && (
                            <p className="text-sm text-gray-500">No comments yet.</p>
                        )}
                    </div>

                    <form onSubmit={handleAddComment} className="flex gap-2">
                        <input
                            className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Write a comment..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                        />
                        <Button type="submit" size="sm" disabled={!newComment.trim()}>
                            Send
                        </Button>
                    </form>
                </div>
            </div>
        </Modal>
    );
}


