"use client";

import { X } from "lucide-react";
import { useUserStateStore } from "@/stores/feed-state-store";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function DismissButton({ id }: { id: string }) {
    const toggleHidden = useUserStateStore((state) => state.toggleHidden);

    return (
        <AlertDialog>
            
            <AlertDialogTrigger
                render={
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                        className="p-1 border-2 border-border bg-background/80 text-dim backdrop-blur-sm transition-all hover:text-destructive hover:border-destructive"
                        aria-label="Dismiss article"
                        title="Dismiss (Hide from feed)"
                    />
                }
            >
                <X className="h-3.5 w-3.5" />
            </AlertDialogTrigger>

            
            <AlertDialogContent
                className="border-2 border-border bg-card p-0 shadow-[6px_6px_0px_0px_#1a1a1a]"
                onClick={(e) => e.stopPropagation()}
            >
                <AlertDialogHeader className="mt-4 flex flex-col! items-center! justify-center! gap-4  p-4 text-center!">
                    <AlertDialogTitle className="text-lg font-extrabold uppercase tracking-tight text-foreground">
                        Confirm Dismiss
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-sm text-dim">
                        Are you sure you want to hide this feed? It will be removed from your view permanently.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <div className="flex gap-4 p-6 pt-4">
                    <AlertDialogCancel
                        className="mt-0 flex-1 border-2 border-border bg-background text-dim uppercase tracking-widest text-xs font-bold hover:bg-background hover:text-foreground transition-all shadow-[2px_2px_0px_0px_#1a1a1a]"
                        onClick={(e) => e.stopPropagation()} 
                    >
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation(); 
                            toggleHidden(id);    
                        }}
                        className="mt-0 flex-1 border-2 border-destructive bg-destructive text-background uppercase tracking-widest text-xs font-bold hover:bg-destructive/90 transition-all shadow-[2px_2px_0px_0px_#1a1a1a]"
                    >
                        Dismiss
                    </AlertDialogAction>
                </div>
            </AlertDialogContent>
        </AlertDialog>
    );
}