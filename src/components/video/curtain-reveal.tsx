"use client";

import { useState, useRef, useEffect, useCallback, ReactNode } from "react";

export function CurtainReveal({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const [contentHeight, setContentHeight] = useState(0);
    const [dragTranslateY, setDragTranslateY] = useState<number | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const contentRef = useRef<HTMLDivElement>(null);
    const startY = useRef(0);
    const startTranslateY = useRef(0);
    
    
    const translateYRef = useRef(0);

    
    useEffect(() => {
        const measureHeight = () => {
            if (contentRef.current) {
                const height = contentRef.current.offsetHeight;
                setContentHeight(height);
            }
        };

        measureHeight();
        
        const timer = setTimeout(measureHeight, 300);
        window.addEventListener("resize", measureHeight);
        return () => {
            clearTimeout(timer);
            window.removeEventListener("resize", measureHeight);
        };
    }, [children]);

    
    const maxTranslateY = contentHeight > 40 ? -(contentHeight - 40) : -100;

    
    const translateY = dragTranslateY !== null ? dragTranslateY : (isOpen ? maxTranslateY : 0);

    
    useEffect(() => {
        translateYRef.current = translateY;
    }, [translateY]);

    
    const onStart = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDragging(true);
        startY.current = "touches" in e ? e.touches[0].clientY : e.clientY;
        startTranslateY.current = translateYRef.current;
        e.preventDefault();
    };

    
    const onMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        const currentY = "touches" in e ? e.touches[0].clientY : e.clientY;
        const deltaY = currentY - startY.current;

        let newTranslateY = startTranslateY.current + deltaY;

        
        newTranslateY = Math.max(maxTranslateY, Math.min(0, newTranslateY));

        setDragTranslateY(newTranslateY);
    }, [maxTranslateY]);

    
    const onEnd = useCallback(() => {
        if (!isDragging) return;
        setIsDragging(false);

        const halfwayPoint = maxTranslateY / 2;

        if (translateYRef.current < halfwayPoint) {
            setIsOpen(true);
        } else {
            setIsOpen(false);
        }
        
        setDragTranslateY(null); 
    }, [isDragging, maxTranslateY]);

    
    useEffect(() => {
        if (!isDragging) return;

        const handleMouseUp = () => onEnd();
        const handleMouseMove = (e: MouseEvent) => onMove(e as unknown as React.MouseEvent);
        const handleTouchEnd = () => onEnd();
        const handleTouchMove = (e: TouchEvent) => onMove(e as unknown as React.TouchEvent);

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
        document.addEventListener("touchmove", handleTouchMove, { passive: false });
        document.addEventListener("touchend", handleTouchEnd);

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseup", handleMouseUp);
            document.removeEventListener("touchmove", handleTouchMove);
            document.removeEventListener("touchend", handleTouchEnd);
        };
    }, [isDragging, onMove, onEnd]); 

    return (
        <div className="relative w-full overflow-hidden border border-border bg-background">
            
            <div ref={contentRef} className="flex flex-col gap-4 p-1">
                {children}
            </div>

            
            <div
                className={`hidden absolute top-0 left-0 w-full h-full z-20 md:flex flex-col justify-end transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isDragging ? "transition-none" : ""
                }`}
                style={{ transform: `translateY(${translateY}px)` }}
            >
                <div className="absolute inset-0 bg-card border-x-2 border-t-2 border-border">
                    
                    <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(to_bottom,transparent,transparent_10px,var(--primary)_10px,var(--primary)_12px)] pointer-events-none" />

                    
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4 w-full px-4 text-center pointer-events-none">
                        <p className="font-mono text-[0.65rem] uppercase tracking-widest text-dim max-w-50">
                            Focus Mode.{" "}
                            <span className="block">
                                Drag the bar or click reveal to see more videos.
                            </span>
                        </p>

                        
                        <button
                            type="button"
                            onClick={() => setIsOpen(true)}
                            className="mt-2 px-6 py-2 bg-card font-mono text-xs text-dim font-bold uppercase tracking-widest border-2 border-border hover:border-primary hover:text-primary transition-all active:translate-y-0.5 shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88] pointer-events-auto cursor-pointer"
                        >
                            Reveal
                        </button>
                    </div>
                </div>

                
                <div
                    onMouseDown={onStart}
                    onTouchStart={onStart}
                    className={`relative w-full h-10 cursor-grab active:cursor-grabbing flex justify-center items-center shadow-[0_-4px_10px_rgba(0,0,0,0.5)] transition-colors bg-primary`}
                >
                    
                    <div className="flex flex-col gap-1 items-center">
                        <div className="w-12 h-0.5 bg-background rounded-full" />
                        <div className="w-12 h-0.5 bg-background rounded-full" />
                        <div className="w-12 h-0.5 bg-background rounded-full" />
                    </div>
                </div>
            </div>

            
            {isOpen && (
                <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="absolute top-1.5 right-2 z-30 px-3 py-1 bg-card border-2 border-border text-dim font-mono text-xs uppercase tracking-widest hover:text-primary hover:-translate-x-1 transition-all shadow-[2px_2px_0px_0px_#000] cursor-pointer"
                >
                    Focus
                </button>
            )}
        </div>
    );
}