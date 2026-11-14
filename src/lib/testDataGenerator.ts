import { teamService } from '@services/teamService';
import { projectService } from '@services/projectService';
import { issueService } from '@services/issueService';

export async function generateTestData(userId: string, userEmail: string) {
    console.log('Starting test data generation for:', userEmail);

    try {
        // 1. Create Team
        const teamName = "Test Team";
        const teamId = await teamService.createTeam(teamName, userId, userEmail, "Test User");
        console.log('Created Team:', teamId);

        // 2. Create Project
        const projectName = "Vibe Board Alpha";
        const projectId = await projectService.createProject(teamId, userId, projectName, "A project for testing Vibe Board features.");
        console.log('Created Project:', projectId);

        // 3. Create Issues
        const issues = [
            { title: "Implement Login", status: "Done", priority: "HIGH" },
            { title: "Design Dashboard", status: "In Progress", priority: "MEDIUM" },
            { title: "Fix Navigation Bug", status: "Backlog", priority: "LOW" },
            { title: "Add User Profile", status: "Backlog", priority: "MEDIUM" },
            { title: "Optimize Database Queries", status: "Backlog", priority: "HIGH" },
        ];

        for (const issue of issues) {
            await issueService.createIssue(
                projectId,
                userId,
                issue.title,
                `Description for ${issue.title}`,
                issue.priority as any
            );
            // Note: Status isn't directly settable in createIssue (defaults to Backlog), 
            // so we might need to update it if we want varied statuses immediately.
            // For simplicity in this MVP helper, we'll leave them as Backlog or update them if needed.
            // Let's just leave them as Backlog for now as per createIssue implementation, 
            // or we could update them. Let's update a couple to simulate real state.
        }

        // Manually update statuses for a few to make it look realistic
        // We'd need the issue IDs for that. 
        // Let's just create them and let the user drag them around, 
        // OR we can improve this later. 
        // Actually, let's do it right.

        const createdIssues = [];
        for (const issue of issues) {
            const id = await issueService.createIssue(
                projectId,
                userId,
                issue.title,
                `Description for ${issue.title}`,
                issue.priority as any
            );
            createdIssues.push({ id, status: issue.status });
        }

        // Update statuses
        for (const issue of createdIssues) {
            if (issue.status !== 'Backlog') {
                await issueService.updateIssue(issue.id, { status: issue.status as any });
            }
        }

        console.log('Test data generation complete!');
        return { success: true, teamId, projectId };
    } catch (error) {
        console.error('Failed to generate test data:', error);
        throw error;
    }
}
