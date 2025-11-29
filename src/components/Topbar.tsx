import { useAuth } from '@contexts/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';

export default function Topbar() {
    const { user, logout } = useAuth();

    return (
        <div className="flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
            <div className="flex items-center">
                {/* Breadcrumbs or Page Title could go here */}
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                        {user?.photoURL ? (
                            <img src={user.photoURL} alt="Profile" className="h-8 w-8 rounded-full" />
                        ) : (
                            <UserIcon className="h-5 w-5" />
                        )}
                    </div>
                    <span className="hidden sm:block">{user?.displayName || user?.email}</span>
                </div>
                <button
                    onClick={() => logout()}
                    className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                    title="Logout"
                >
                    <LogOut className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
}
