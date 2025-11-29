import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { teamService } from '../services/teamService';
import { type Project, type TeamMember } from '@types';
import { Button } from '@components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/Card';
import { Plus, FolderKanban } from 'lucide-react';
import { CreateProjectModal } from '@components/CreateProjectModal';

export default function TeamDetail() {
    const { teamId } = useParams<{ teamId: string }>();
    const [projects, setProjects] = useState<Project[]>([]);
    const [members, setMembers] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const fetchData = async () => {
        if (!teamId) return;
        try {
            const [teamProjects, teamMembers] = await Promise.all([
                projectService.getTeamProjects(teamId),
                teamService.getTeamMembers(teamId)
            ]);
            setProjects(teamProjects);
            setMembers(teamMembers);
        } catch (error) {
            console.error('Failed to fetch team data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [teamId]);

    if (loading) {
        return <div className="p-8 text-center">Loading team...</div>;
    }

    if (!teamId) return <div>Team not found</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                <div className="flex gap-2">
                    {/* Future: Team Settings Button */}
                    <Button onClick={() => setIsCreateModalOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        New Project
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <Link key={project.id} to={`/projects/${project.id}`}>
                        <Card className="h-full transition-shadow hover:shadow-md">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-xl font-medium">
                                    {project.name}
                                </CardTitle>
                                <FolderKanban className="h-4 w-4 text-gray-500" />
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-500 line-clamp-2">
                                    {project.description || 'No description'}
                                </p>
                                <p className="mt-2 text-xs text-gray-400">
                                    Created {project.createdAt?.toDate().toLocaleDateString()}
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}

                {projects.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                        <h3 className="mt-2 text-sm font-semibold text-gray-900">No projects</h3>
                        <p className="mt-1 text-sm text-gray-500">Create a project to start tracking issues.</p>
                        <div className="mt-6">
                            <Button onClick={() => setIsCreateModalOpen(true)}>
                                <Plus className="mr-2 h-4 w-4" />
                                New Project
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            <div className="mt-8">
                <h2 className="mb-4 text-xl font-semibold">Team Members</h2>
                <div className="rounded-lg border bg-white shadow-sm">
                    <ul className="divide-y">
                        {members.map((member) => (
                            <li key={member.id} className="flex items-center justify-between p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs">
                                        {member.displayName?.[0] || member.email[0]}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{member.displayName || member.email}</p>
                                        <p className="text-xs text-gray-500">{member.email}</p>
                                    </div>
                                </div>
                                <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
                                    {member.role}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <CreateProjectModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onProjectCreated={fetchData}
                teamId={teamId}
            />
        </div>
    );
}
