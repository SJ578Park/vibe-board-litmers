import { useEffect, useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragStartEvent,
    type DragOverEvent,
    type DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { issueService } from '../services/issueService';
import { projectService } from '../services/projectService';
import { teamService } from '../services/teamService';
import { type Issue, type TeamMember } from '@types';
import { KanbanColumn } from '@components/KanbanColumn';
import { IssueCard } from '@components/IssueCard';
import { Button } from '@components/ui/Button';
import { Plus } from 'lucide-react';
import { CreateIssueModal } from '@components/CreateIssueModal';
import { IssueDetailModal } from '@components/IssueDetailModal';
import { createPortal } from 'react-dom';
import { Input } from '@components/ui/Input';
import { Search } from 'lucide-react';

const COLUMNS = ['Backlog', 'In Progress', 'Done'];

export default function ProjectBoard() {
    const { projectId } = useParams<{ projectId: string }>();
    const [issues, setIssues] = useState<Issue[]>([]);
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
    const [activeIssue, setActiveIssue] = useState<Issue | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
    const [loading, setLoading] = useState(true);

    const [searchQuery, setSearchQuery] = useState('');
    const [priorityFilter, setPriorityFilter] = useState<string>('all');
    const [assigneeFilter, setAssigneeFilter] = useState<string>('all');

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5, // 5px movement required to start drag
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const fetchData = async () => {
        if (!projectId) return;
        try {
            const [issuesData, projectData] = await Promise.all([
                issueService.getProjectIssues(projectId),
                projectService.getProject(projectId)
            ]);
            setIssues(issuesData);

            if (projectData) {
                const members = await teamService.getTeamMembers(projectData.teamId);
                setTeamMembers(members);
            }
        } catch (error) {
            console.error('Failed to fetch board data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [projectId]);

    const filteredIssues = useMemo(() => {
        return issues.filter(issue => {
            const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesPriority = priorityFilter === 'all' || issue.priority === priorityFilter;
            const matchesAssignee = assigneeFilter === 'all' || issue.assigneeId === assigneeFilter;

            return matchesSearch && matchesPriority && matchesAssignee;
        });
    }, [issues, searchQuery, priorityFilter, assigneeFilter]);

    const issuesByStatus = useMemo(() => {
        const grouped: Record<string, Issue[]> = {
            'Backlog': [],
            'In Progress': [],
            'Done': [],
        };
        filteredIssues.forEach(issue => {
            if (grouped[issue.status]) {
                grouped[issue.status].push(issue);
            } else {
                grouped['Backlog'].push(issue);
            }
        });
        return grouped;
    }, [filteredIssues]);

    const onDragStart = (event: DragStartEvent) => {
        if (event.active.data.current?.type === 'Issue') {
            setActiveIssue(event.active.data.current.issue);
        }
    };

    const onDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;
    };

    const onDragEnd = async (event: DragEndEvent) => {
        setActiveIssue(null);
        const { active, over } = event;
        if (!over) return;

        const activeIssueId = active.id as string;
        const overId = over.id as string;

        // Find the issue
        const issue = issues.find(i => i.id === activeIssueId);
        if (!issue) return;

        // Determine new status
        let newStatus = issue.status;

        if (COLUMNS.includes(overId)) {
            // Dropped on a column
            newStatus = overId;
        } else {
            // Dropped on another issue
            const overIssue = issues.find(i => i.id === overId);
            if (overIssue) {
                newStatus = overIssue.status;
            }
        }

        if (newStatus !== issue.status) {
            // Optimistic update
            setIssues(prev => prev.map(i =>
                i.id === activeIssueId ? { ...i, status: newStatus } : i
            ));

            // DB Update
            try {
                await issueService.updateIssue(activeIssueId, { status: newStatus });
            } catch (error) {
                console.error('Failed to update issue status:', error);
                // Revert on error
                fetchData();
            }
        }
    };

    if (loading) return <div className="p-8 text-center">Loading board...</div>;
    if (!projectId) return <div>Project not found</div>;

    return (
        <div className="h-full flex flex-col">
            <div className="mb-4 flex flex-col gap-4 px-2 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="text-2xl font-bold">Board</h1>
                <div className="flex flex-1 items-center gap-2 sm:max-w-2xl">
                    <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                        <Input
                            placeholder="Search issues..."
                            className="pl-9"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <select
                        className="h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                    >
                        <option value="all">All Priorities</option>
                        <option value="HIGH">High</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="LOW">Low</option>
                    </select>
                    <select
                        className="h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        value={assigneeFilter}
                        onChange={(e) => setAssigneeFilter(e.target.value)}
                    >
                        <option value="all">All Assignees</option>
                        {teamMembers.map(member => (
                            <option key={member.userId} value={member.userId}>
                                {member.displayName || member.email}
                            </option>
                        ))}
                    </select>
                    <Button onClick={() => setIsCreateModalOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Create
                    </Button>
                </div>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={onDragStart}
                onDragOver={onDragOver}
                onDragEnd={onDragEnd}
            >
                <div className="flex h-full gap-4 overflow-x-auto pb-4 px-2">
                    {COLUMNS.map((colId) => (
                        <KanbanColumn
                            key={colId}
                            id={colId}
                            title={colId}
                            issues={issuesByStatus[colId]}
                            onIssueClick={(issue) => setSelectedIssue(issue)}
                        />
                    ))}
                </div>

                {createPortal(
                    <DragOverlay>
                        {activeIssue && (
                            <IssueCard issue={activeIssue} />
                        )}
                    </DragOverlay>,
                    document.body
                )}
            </DndContext>

            <CreateIssueModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onIssueCreated={fetchData}
                projectId={projectId}
                existingIssues={issues}
                teamMembers={teamMembers}
            />

            {selectedIssue && (
                <IssueDetailModal
                    isOpen={!!selectedIssue}
                    onClose={() => setSelectedIssue(null)}
                    issue={selectedIssue}
                    onUpdate={fetchData}
                    teamMembers={teamMembers}
                />
            )}
        </div>
    );
}
