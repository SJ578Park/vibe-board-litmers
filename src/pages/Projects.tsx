import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { teamService } from '../services/teamService';
import { projectService } from '../services/projectService';
import { type Project } from '@types';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/Card';
import { FolderKanban, Loader2 } from 'lucide-react';
import { useAuth } from '@contexts/AuthContext';

export default function Projects() {
    const { user } = useAuth();
    const [projects, setProjects] = useState<(Project & { teamName: string })[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllProjects = async () => {
            if (!user) return;
            try {
                // 1. Get all teams the user belongs to
                const teams = await teamService.getUserTeams(user.uid);

                // 2. Fetch projects for each team
                const projectPromises = teams.map(async (team) => {
                    const teamProjects = await projectService.getTeamProjects(team.id);
                    return teamProjects.map(p => ({ ...p, teamName: team.name }));
                });

                const results = await Promise.all(projectPromises);
                const allProjects = results.flat().sort((a, b) => {
                    const dateA = a.createdAt?.toMillis() || 0;
                    const dateB = b.createdAt?.toMillis() || 0;
                    return dateB - dateA;
                });

                setProjects(allProjects);
            } catch (error) {
                console.error('Failed to fetch projects:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllProjects();
    }, [user]);

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">All Projects</h1>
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
                                <div className="mt-4 flex items-center justify-between">
                                    <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">
                                        {project.teamName}
                                    </span>
                                    <p className="text-xs text-gray-400">
                                        {project.createdAt?.toDate().toLocaleDateString()}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}

                {projects.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                        <h3 className="mt-2 text-sm font-semibold text-gray-900">No projects found</h3>
                        <p className="mt-1 text-sm text-gray-500">Go to a Team page to create a new project.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
