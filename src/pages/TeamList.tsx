import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { teamService } from '../services/teamService';
import { type Team } from '@types';
import { Button } from '@components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/Card';
import { Plus, Users, Loader2 } from 'lucide-react';
import { useAuth } from '@contexts/AuthContext';
import { CreateTeamModal } from '@components/CreateTeamModal';

export default function TeamList() {
    const { user } = useAuth();
    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const fetchTeams = async () => {
        if (!user) return;
        try {
            const userTeams = await teamService.getUserTeams(user.uid);
            setTeams(userTeams);
        } catch (error) {
            console.error('Failed to fetch teams:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeams();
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
                <h1 className="text-3xl font-bold tracking-tight">Teams</h1>
                <Button onClick={() => setIsCreateModalOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Team
                </Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {teams.map((team) => (
                    <Link key={team.id} to={`/teams/${team.id}`}>
                        <Card className="h-full transition-shadow hover:shadow-md">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-xl font-medium">
                                    {team.name}
                                </CardTitle>
                                <Users className="h-4 w-4 text-gray-500" />
                            </CardHeader>
                            <CardContent>
                                <p className="text-xs text-gray-500">
                                    Created {team.createdAt?.toDate().toLocaleDateString()}
                                </p>
                                <div className="mt-4 flex items-center gap-2">
                                    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                        View Details
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}

                {teams.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100">
                            <Users className="h-6 w-6 text-indigo-600" />
                        </div>
                        <h3 className="mt-2 text-sm font-semibold text-gray-900">No teams yet</h3>
                        <p className="mt-1 text-sm text-gray-500">Get started by creating a new team.</p>
                        <div className="mt-6">
                            <Button onClick={() => setIsCreateModalOpen(true)}>
                                <Plus className="mr-2 h-4 w-4" />
                                Create Team
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            <CreateTeamModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onTeamCreated={fetchTeams}
            />
        </div>
    );
}
