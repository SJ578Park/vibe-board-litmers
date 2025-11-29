import { useEffect, useState } from 'react';
import { useAuth } from '@contexts/AuthContext';
import { teamService } from '../services/teamService';
import { type Team } from '@types';
import { Button } from '@components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/Card';
import { Plus, Users } from 'lucide-react';
import { CreateTeamModal } from '@components/CreateTeamModal';
import { Link } from 'react-router-dom';

export default function Dashboard() {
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
        return <div className="p-8 text-center">Loading teams...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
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
                            </CardContent>
                        </Card>
                    </Link>
                ))}

                {teams.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                        <h3 className="mt-2 text-sm font-semibold text-gray-900">No teams</h3>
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
