import { useAuth } from '@contexts/AuthContext';
import { Button } from '@components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/Card';
import { User, Bell, Moon, LogOut } from 'lucide-react';

export default function Settings() {
    const { user, logout } = useAuth();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            </div>

            <div className="space-y-6">
                {/* Profile Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            Profile
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <label className="text-sm font-medium text-gray-500">Email</label>
                            <div className="p-2 rounded-md bg-gray-50 border border-gray-200 text-gray-900">
                                {user?.email}
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <label className="text-sm font-medium text-gray-500">User ID</label>
                            <div className="p-2 rounded-md bg-gray-50 border border-gray-200 text-gray-500 text-xs font-mono">
                                {user?.uid}
                            </div>
                        </div>
                        <div className="pt-2">
                            <Button variant="destructive" onClick={logout} size="sm">
                                <LogOut className="mr-2 h-4 w-4" />
                                Sign Out
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Appearance Section (Placeholder) */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Moon className="h-5 w-5" />
                            Appearance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-700">Dark Mode</span>
                            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Coming Soon</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Notifications Section (Placeholder) */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bell className="h-5 w-5" />
                            Notifications
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-700">Email Notifications</span>
                            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Coming Soon</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Developer Zone */}
                <Card className="border-red-200 bg-red-50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-red-700">
                            <div className="h-5 w-5 flex items-center justify-center font-mono font-bold">{ }</div>
                            Developer Zone
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <span className="text-sm font-medium text-red-900">Generate Test Data</span>
                                <p className="text-xs text-red-700">
                                    Create a test team, project, and issues for testing purposes.
                                </p>
                            </div>
                            <Button
                                variant="outline"
                                className="border-red-200 text-red-700 hover:bg-red-100 hover:text-red-900"
                                onClick={async () => {
                                    if (!user?.uid || !user?.email) return;
                                    try {
                                        const { generateTestData } = await import('@lib/testDataGenerator');
                                        await generateTestData(user.uid, user.email);
                                        alert('Test data generated successfully! Please refresh or navigate to Dashboard.');
                                    } catch (e) {
                                        console.error(e);
                                        alert('Failed to generate test data.');
                                    }
                                }}
                            >
                                Generate Data
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
