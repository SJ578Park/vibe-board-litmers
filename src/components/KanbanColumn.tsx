import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { type Issue } from '@types';
import { IssueCard } from './IssueCard';

interface KanbanColumnProps {
    id: string;
    title: string;
    issues: Issue[];
    onIssueClick: (issue: Issue) => void;
}

export function KanbanColumn({ id, title, issues, onIssueClick }: KanbanColumnProps) {
    const { setNodeRef } = useDroppable({
        id: id,
    });

    return (
        <div className="flex h-full w-80 min-w-[20rem] flex-col rounded-lg bg-gray-100/50 border border-gray-200">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
                <h3 className="font-semibold text-gray-700">{title}</h3>
                <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs font-medium text-gray-600">
                    {issues.length}
                </span>
            </div>
            <div ref={setNodeRef} className="flex-1 overflow-y-auto p-2 space-y-2">
                <SortableContext items={issues.map(i => i.id)} strategy={verticalListSortingStrategy}>
                    {issues.map((issue) => (
                        <IssueCard key={issue.id} issue={issue} onClick={() => onIssueClick(issue)} />
                    ))}
                </SortableContext>
                {issues.length === 0 && (
                    <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-gray-200 text-sm text-gray-400">
                        Drop here
                    </div>
                )}
            </div>
        </div>
    );
}
