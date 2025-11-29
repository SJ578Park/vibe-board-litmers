import React, { useState } from 'react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

import { useAuth } from '@contexts/AuthContext';

// I need to make sure teamService is exported from somewhere or import directly
// I created src/services/teamService.ts but didn't export it from @lib/services or similar.
// I'll import directly from relative path or alias if I set it up.
// I set up @lib alias to src/lib.
// But services are in src/services.
// I didn't set up @services alias. I should have.
// I'll import from relative path for now or update vite config.
// I'll use relative path.

import { teamService } from '../services/teamService';

interface CreateTeamModalProps {
    isOpen: boolean;
    onClose: () => void;
    onTeamCreated: () => void;
}

export function CreateTeamModal({ isOpen, onClose, onTeamCreated }: CreateTeamModalProps) {
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !name.trim()) return;

        try {
            setLoading(true);
            await teamService.createTeam(
                name,
                user.uid,
                user.email || '',
                user.displayName || 'User'
            );
            onTeamCreated();
            onClose();
            setName('');
        } catch (error) {
            console.error('Failed to create team:', error);
            alert('Failed to create team');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Team">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Team Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Engineering, Marketing"
                    required
                />
                <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" isLoading={loading}>
                        Create Team
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
