"use client";

import { useState, useEffect, useRef } from "react";
import React from "react";
import { cn } from "@/lib/cn";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { MenuItem, RadialMenuProps } from "./RadialMenuMotion";

function CircularMenuItemGSAP({
    item,
    index,
    total,
    radius,
    itemSize,
    startAngle,
    endAngle,
    isOpen,
    onSelect,
    isSelected,
    itemClassName,
}: {
    item: MenuItem;
    index: number;
    total: number;
    radius: number;
    itemSize: number;
    startAngle: number;
    endAngle: number;
    isOpen: boolean;
    onSelect: (item: MenuItem) => void;
    isSelected: boolean;
    itemClassName?: string;
}) {
    const itemRef = useRef<HTMLButtonElement>(null);

    const angleRange = endAngle - startAngle;
    const isFullCircle = Math.abs(angleRange) >= 360;
    const divider = isFullCircle ? total : Math.max(1, total - 1);
    
    // Calculate angle in radians
    const angleRad = (startAngle + (index * angleRange) / divider) * (Math.PI / 180);
    const targetX = Math.cos(angleRad) * radius;
    const targetY = Math.sin(angleRad) * radius;

    // We rely on parent to stagger, but we can also animate each item individually if needed.
    // However, it is simpler for each item to just handle its own animation for isOpen 
    // to keep it modular, since we might unmount or remount them.

    const statusColor =
        item.status === "active"
            ? "bg-green-500"
            : item.status === "standby"
            ? "bg-amber-500"
            : item.status === "offline"
            ? "bg-gray-500"
            : "hidden";

    return (
        <button
            ref={itemRef}
            onClick={() => onSelect(item)}
            className={cn(
                "absolute flex flex-col items-center justify-center rounded-2xl shadow-md border group",
                "bg-zinc-900 border-zinc-700 hover:border-orange-500 text-zinc-400 opacity-0 scale-0", // Init states for GSAP
                "gsap-menu-item", // Class for parent to target all items for staggering
                isSelected ? "border-orange-500 bg-zinc-800 text-orange-500 shadow-orange-500/20" : "",
                itemClassName
            )}
            style={{
                width: itemSize,
                height: itemSize,
                marginLeft: -itemSize / 2,
                marginTop: -itemSize / 2,
            }}
            data-x={targetX}
            data-y={targetY}
        >
            {item.status && item.status !== "none" && (
                <div
                    className={cn(
                        "absolute top-2 right-2 w-2 h-2 rounded-full",
                        statusColor
                    )}
                />
            )}

            <div className="flex flex-col items-center justify-center gap-1 z-10 w-full h-full p-2">
                {React.isValidElement(item.icon) && React.cloneElement(item.icon as React.ReactElement<any>, {
                    className: cn("w-6 h-6 transition-colors", isSelected ? "text-orange-500" : "group-hover:text-orange-400 text-zinc-400"),
                })}
                {item.title && (
                   <span
                       className={cn(
                           "text-[10px] font-bold uppercase tracking-wider text-center px-1 w-full overflow-hidden text-ellipsis whitespace-nowrap transition-colors",
                           isSelected ? "text-orange-500" : "group-hover:text-zinc-200 text-zinc-400"
                       )}
                   >
                       {item.title}
                   </span>
                )}
            </div>
        </button>
    );
}

export function RadialMenuGSAP({
    items,
    centerIcon,
    radius = 160,
    itemSize = 72,
    startAngle = -90,
    endAngle = 270,
    className,
    itemClassName,
    onSelectItem,
    selectedId,
    staggerDelay = 0.05,
    position = "center",
}: RadialMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [currentItems, setCurrentItems] = useState<MenuItem[]>(items);
    const [history, setHistory] = useState<MenuItem[][]>([]);
    
    const containerRef = useRef<HTMLDivElement>(null);
    const centerBtnRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        setCurrentItems(items);
        setHistory([]);
    }, [items]);

    const handleSelect = (item: MenuItem) => {
        if (onSelectItem) {
            onSelectItem(item);
        }
        if (item.items && item.items.length > 0) {
            setHistory([...history, currentItems]);
            setCurrentItems(item.items);
            // We need to keep it open
            setIsOpen(true);
        }
    };

    const handleCenterClick = () => {
        if (history.length > 0) {
            const prev = history[history.length - 1];
            setHistory(history.slice(0, -1));
            setCurrentItems(prev);
        } else {
            setIsOpen(!isOpen);
        }
    };

    useGSAP(() => {
        if (!containerRef.current) return;
        
        const menuItems = containerRef.current.querySelectorAll('.gsap-menu-item');
        if (menuItems.length === 0) return;

        if (isOpen) {
            gsap.to(menuItems, {
                x: (i, target) => parseFloat(target.getAttribute('data-x') || "0"),
                y: (i, target) => parseFloat(target.getAttribute('data-y') || "0"),
                scale: 1,
                opacity: 1,
                duration: 0.5,
                stagger: staggerDelay,
                ease: "back.out(1.5)",
            });
        } else {
            gsap.to(menuItems, {
                x: 0,
                y: 0,
                scale: 0,
                opacity: 0,
                duration: 0.4,
                stagger: staggerDelay / 2, // stagger faster on close
                ease: "power2.inOut",
            });
        }
        
    }, { dependencies: [isOpen, currentItems], scope: containerRef });

    // Inner icon rotation for center button
    useGSAP(() => {
        if (!centerBtnRef.current || history.length > 0) return;
        const lines = centerBtnRef.current.querySelectorAll('.btn-line');
        if (lines.length === 3) {
            gsap.to(lines[0], { rotation: isOpen ? 45 : 0, y: isOpen ? 8 : 0, duration: 0.3 });
            gsap.to(lines[1], { opacity: isOpen ? 0 : 1, duration: 0.3 });
            gsap.to(lines[2], { rotation: isOpen ? -45 : 0, y: isOpen ? -8 : 0, duration: 0.3 });
        }
    }, { dependencies: [isOpen, history], scope: containerRef });

    // Provide context safe for hover interactions
    const { contextSafe } = useGSAP({ scope: containerRef });

    // Center hover effects
    const handleMouseEnter = contextSafe(() => {
        gsap.to(centerBtnRef.current, { scale: 1.05, duration: 0.2 });
    });
    
    const handleMouseLeave = contextSafe(() => {
        gsap.to(centerBtnRef.current, { scale: 1, duration: 0.2 });
    });

    const handleMouseDown = contextSafe(() => {
        gsap.to(centerBtnRef.current, { scale: 0.95, duration: 0.1 });
    });
    
    const handleMouseUp = contextSafe(() => {
        gsap.to(centerBtnRef.current, { scale: 1.05, duration: 0.1 });
    });


    const positionClasses = {
      "center": "flex items-center justify-center",
      "bottom-right": "absolute bottom-10 right-10",
      "bottom-left": "absolute bottom-10 left-10",
      "top-right": "absolute top-10 right-10",
      "top-left": "absolute top-10 left-10",
      "custom": ""
    };

    const isCenter = position === "center";

    return (
        <div ref={containerRef}
          className={cn(
            "relative pointer-events-none", 
            positionClasses[position], 
            className
          )} 
          style={{ width: isCenter ? '100%' : itemSize, height: isCenter ? '100%' : itemSize }}
        >
            <button
                ref={centerBtnRef}
                onClick={handleCenterClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                className={cn(
                  "absolute z-20 pointer-events-auto flex items-center justify-center rounded-full bg-zinc-900 border border-zinc-700 shadow-xl overflow-hidden transition-colors",
                  isOpen ? "border-orange-500 shadow-orange-500/20" : "hover:border-zinc-500"
                )}
                style={{ 
                  width: itemSize, 
                  height: itemSize,
                  left: isCenter ? "50%" : "0%",
                  top: isCenter ? "50%" : "0%",
                  marginLeft: isCenter ? -itemSize / 2 : 0,
                  marginTop: isCenter ? -itemSize / 2 : 0,
                }}
            >
                {history.length > 0 ? (
                    <div className="flex flex-col items-center justify-center text-zinc-400 hover:text-orange-500">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 12H5M12 19l-7-7 7-7"/>
                        </svg>
                    </div>
                ) : centerIcon ? centerIcon : (
                    <div className="flex flex-col gap-1.5 items-center justify-center">
                        <div className="w-6 h-0.5 bg-zinc-400 btn-line" />
                        <div className="w-6 h-0.5 bg-zinc-400 btn-line" />
                        <div className="w-6 h-0.5 bg-zinc-400 btn-line" />
                    </div>
                )}
            </button>

            <div 
              className="absolute z-10 pointer-events-none"
              style={{
                left: isCenter ? "50%" : "50%",
                top: isCenter ? "50%" : "50%",
              }}
            >
                <div className="pointer-events-auto">
                    {/* With GSAP we shouldn't dynamically unmount immediately or we can't animate out.
                        To keep it simple, we render currentItems, but their animation is managed by useGSAP. */}
                    {currentItems.map((item, i) => (
                        <CircularMenuItemGSAP
                            key={item.id}
                            item={item}
                            index={i}
                            total={currentItems.length}
                            radius={radius}
                            itemSize={itemSize}
                            startAngle={startAngle}
                            endAngle={endAngle}
                            isOpen={isOpen}
                            isSelected={selectedId === item.id}
                            itemClassName={itemClassName}
                            onSelect={handleSelect}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
