import { type Issue } from '@types';
import { Card, CardContent } from './ui/Card';
import { cn } from '@lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface IssueCardProps {
    issue: Issue;
    onClick?: () => void;
}

export function IssueCard({ issue, onClick }: IssueCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: issue.id, data: { type: 'Issue', issue } });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const priorityColor = {
        HIGH: 'bg-red-100 text-red-800',
        MEDIUM: 'bg-yellow-100 text-yellow-800',
        LOW: 'bg-green-100 text-green-800',
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="h-[100px] rounded-lg border-2 border-indigo-500 bg-indigo-50 opacity-50"
            />
        );
    }

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            <Card
                className="cursor-grab hover:shadow-md active:cursor-grabbing"
                onClick={onClick}
            >
                <CardContent className="p-3">
                    <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm text-gray-900 line-clamp-2">{issue.title}</h4>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                        <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", priorityColor[issue.priority])}>
                            {issue.priority}
                        </span>
                        <span className="text-xs text-gray-400">
                            {issue.id.slice(0, 4)}
                        </span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
