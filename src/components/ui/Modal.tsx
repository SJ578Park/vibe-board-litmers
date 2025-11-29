import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@lib/utils';

// Note: I need to install @headlessui/react for accessible modals, or implement custom.
// Since I didn't install it, I'll implement a custom simple modal for now to avoid extra deps unless requested.
// But @headlessui/react is standard for Tailwind.
// I'll stick to custom simple implementation using fixed positioning.

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    className?: string;
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black/50 p-4 backdrop-blur-sm">
            <div className={cn("relative w-full max-w-md rounded-lg bg-white shadow-lg", className)}>
                <div className="flex items-center justify-between border-b p-4">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <button
                        onClick={onClose}
                        className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <div className="p-4">{children}</div>
            </div>
        </div>
    );
}
