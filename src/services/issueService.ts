import {
    collection,
    doc,
    addDoc,
    updateDoc,
    query,
    where,
    getDocs,
    serverTimestamp,
    Timestamp,
} from 'firebase/firestore';
import { db } from '@lib/firebase';
import { type Issue, type Comment } from '@types';

const ISSUES_COLLECTION = 'issues';
const COMMENTS_COLLECTION = 'comments';

export const issueService = {
    // Create Issue
    async createIssue(projectId: string, reporterId: string, title: string, description?: string, priority: 'HIGH' | 'MEDIUM' | 'LOW' = 'MEDIUM', assigneeId?: string, dueDate?: Date) {
        const issueData: Omit<Issue, 'id'> = {
            projectId,
            reporterId,
            title,
            description,
            status: 'Backlog',
            priority,
            assigneeId,
            dueDate: dueDate ? Timestamp.fromDate(dueDate) : undefined,
            labels: [],
            createdAt: serverTimestamp() as any,
            updatedAt: serverTimestamp() as any,
            deletedAt: null,
            order: 0, // Should calculate max order + 1
        };

        const docRef = await addDoc(collection(db, ISSUES_COLLECTION), issueData);
        return docRef.id;
    },

    // Get Project Issues
    async getProjectIssues(projectId: string) {
        const q = query(
            collection(db, ISSUES_COLLECTION),
            where('projectId', '==', projectId),
            where('deletedAt', '==', null)
        );
        const snapshot = await getDocs(q);
        return snapshot.docs
            .map(doc => ({ ...doc.data(), id: doc.id } as Issue))
            .sort((a, b) => {
                const dateA = a.createdAt?.toMillis() || 0;
                const dateB = b.createdAt?.toMillis() || 0;
                return dateB - dateA; // Descending
            });
    },

    // Update Issue
    async updateIssue(issueId: string, data: Partial<Issue>) {
        const issueRef = doc(db, ISSUES_COLLECTION, issueId);
        await updateDoc(issueRef, {
            ...data,
            updatedAt: serverTimestamp(),
        });
    },

    // Delete Issue (Soft)
    async deleteIssue(issueId: string) {
        const issueRef = doc(db, ISSUES_COLLECTION, issueId);
        await updateDoc(issueRef, {
            deletedAt: serverTimestamp(),
        });
    },

    // Add Comment
    async addComment(issueId: string, userId: string, content: string) {
        const commentData: Omit<Comment, 'id'> = {
            issueId,
            userId,
            content,
            createdAt: serverTimestamp() as any,
            updatedAt: serverTimestamp() as any,
            deletedAt: null,
        };
        const docRef = await addDoc(collection(db, COMMENTS_COLLECTION), commentData);
        return docRef.id;
    },

    // Get Comments
    async getComments(issueId: string) {
        const q = query(
            collection(db, COMMENTS_COLLECTION),
            where('issueId', '==', issueId),
            where('deletedAt', '==', null)
        );
        const snapshot = await getDocs(q);
        return snapshot.docs
            .map(doc => ({ ...doc.data(), id: doc.id } as Comment))
            .sort((a, b) => {
                const dateA = a.createdAt?.toMillis() || 0;
                const dateB = b.createdAt?.toMillis() || 0;
                return dateA - dateB; // Ascending
            });
    }
};
