"use client";

import { useState, useEffect } from "react";
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/cn";

export interface MenuItem {
    id: string;
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    value?: string;
    content?: string;
    color?: string;
    stats?: { label: string; value: string }[];
    alertLevel?: "none" | "warning" | "critical";
    status?: "active" | "standby" | "offline" | "none";
    button?: { label: string; link: string };
    items?: MenuItem[]; // For sub-menus
}

export interface RadialMenuProps {
    items: MenuItem[];
    centerIcon?: React.ReactNode;
    radius?: number;
    itemSize?: number;
    startAngle?: number;
    endAngle?: number;
    className?: string;
    itemClassName?: string;
    onSelectItem?: (item: MenuItem) => void;
    selectedId?: string | null;
    staggerDelay?: number;
    position?: "center" | "bottom-right" | "bottom-left" | "top-right" | "top-left" | "custom";
}

function CircularMenuItem({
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
    staggerDelay,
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
    staggerDelay: number;
}) {
    const angleRange = endAngle - startAngle;
    const isFullCircle = Math.abs(angleRange) >= 360;
    const divider = isFullCircle ? total : Math.max(1, total - 1);
    
    // Calculate angle in radians
    const angleRad = (startAngle + (index * angleRange) / divider) * (Math.PI / 180);
    const x = Math.cos(angleRad) * radius;
    const y = Math.sin(angleRad) * radius;

    const statusColor =
        item.status === "active"
            ? "bg-green-500"
            : item.status === "standby"
            ? "bg-amber-500"
            : item.status === "offline"
            ? "bg-gray-500"
            : "hidden";

    return (
        <motion.button
            onClick={() => onSelect(item)}
            className={cn(
                "absolute flex flex-col items-center justify-center rounded-2xl shadow-md border group",
                "bg-zinc-900 border-zinc-700 hover:border-orange-500 text-zinc-400",
                isSelected ? "border-orange-500 bg-zinc-800 text-orange-500 shadow-orange-500/20" : "",
                itemClassName
            )}
            style={{
                width: itemSize,
                height: itemSize,
                marginLeft: -itemSize / 2,
                marginTop: -itemSize / 2,
            }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={
                isOpen
                    ? { x, y, opacity: 1, scale: 1 }
                    : { x: 0, y: 0, opacity: 0, scale: 0 }
            }
            transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
                delay: isOpen ? index * staggerDelay : 0,
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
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
                    className: cn("w-6 h-6", isSelected ? "text-orange-500" : "group-hover:text-orange-400 text-zinc-400"),
                })}
                {item.title && (
                   <span
                       className={cn(
                           "text-[10px] font-bold uppercase tracking-wider text-center px-1 w-full overflow-hidden text-ellipsis whitespace-nowrap",
                           isSelected ? "text-orange-500" : "group-hover:text-zinc-200 text-zinc-400"
                       )}
                   >
                       {item.title}
                   </span>
                )}
            </div>
        </motion.button>
    );
}

export function RadialMenuMotion({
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
        <div 
          className={cn(
            "relative pointer-events-none", 
            positionClasses[position], 
            className
          )} 
          style={{ width: isCenter ? '100%' : itemSize, height: isCenter ? '100%' : itemSize }}
        >
            <motion.button
                onClick={handleCenterClick}
                className={cn(
                  "absolute z-20 pointer-events-auto flex items-center justify-center rounded-full bg-zinc-900 border border-zinc-700 shadow-xl",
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
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
            >
                {history.length > 0 ? (
                    <div className="flex flex-col items-center justify-center text-zinc-400 hover:text-orange-500">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 12H5M12 19l-7-7 7-7"/>
                        </svg>
                    </div>
                ) : centerIcon ? centerIcon : (
                    <div className="flex flex-col gap-1.5 items-center justify-center">
                        <motion.div animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }} className="w-6 h-0.5 bg-zinc-400" />
                        <motion.div animate={{ opacity: isOpen ? 0 : 1 }} className="w-6 h-0.5 bg-zinc-400" />
                        <motion.div animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }} className="w-6 h-0.5 bg-zinc-400" />
                    </div>
                )}
            </motion.button>

            <div 
              className="absolute z-10 pointer-events-none"
              style={{
                left: isCenter ? "50%" : "50%",
                top: isCenter ? "50%" : "50%",
              }}
            >
                <div className="pointer-events-auto">
                    <AnimatePresence mode="popLayout">
                        {isOpen && currentItems.map((item, i) => (
                            <CircularMenuItem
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
                                staggerDelay={staggerDelay}
                                onSelect={handleSelect}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}