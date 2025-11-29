import { Timestamp } from 'firebase/firestore';

export type Role = 'OWNER' | 'ADMIN' | 'MEMBER';
export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';
export type IssueStatus = 'Backlog' | 'In Progress' | 'Done' | string;

export interface UserProfile {
    uid: string;
    email: string;
    displayName: string;
    photoURL?: string;
    createdAt: Timestamp;
}

export interface Team {
    id: string;
    name: string;
    ownerId: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    deletedAt?: Timestamp | null; // Soft delete
}

export interface TeamMember {
    id: string; // composite key or auto-id
    teamId: string;
    userId: string;
    role: Role;
    joinedAt: Timestamp;
    email: string; // denormalized for display
    displayName: string; // denormalized
    photoURL?: string; // denormalized
}

export interface Project {
    id: string;
    teamId: string;
    ownerId: string;
    name: string;
    description?: string;
    isFavorite?: boolean; // This might need to be a separate collection for per-user favorites
    createdAt: Timestamp;
    updatedAt: Timestamp;
    deletedAt?: Timestamp | null;
    isArchived?: boolean;
}

export interface Issue {
    id: string;
    projectId: string;
    title: string;
    description?: string;
    status: IssueStatus;
    priority: Priority;
    assigneeId?: string; // userId
    reporterId: string; // userId
    dueDate?: Timestamp;
    labels: string[];
    createdAt: Timestamp;
    updatedAt: Timestamp;
    deletedAt?: Timestamp | null;
    order: number; // for kanban ordering
}

export interface Subtask {
    id: string;
    issueId: string;
    title: string;
    isCompleted: boolean;
    order: number;
}

export interface Comment {
    id: string;
    issueId: string;
    userId: string;
    content: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    deletedAt?: Timestamp | null;
}

export interface Label {
    id: string;
    projectId: string;
    name: string;
    color: string;
}

export interface ActivityLog {
    id: string;
    teamId: string;
    projectId?: string;
    issueId?: string;
    userId: string;
    action: string;
    target: string;
    details?: any;
    createdAt: Timestamp;
}
