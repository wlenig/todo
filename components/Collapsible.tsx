"use client";

import { useState, type ReactNode } from "react";

type CollapsibleProps = {
    title: string,
    children: ReactNode,
};

const Collapsible = ({ title, children }: CollapsibleProps) => {
    const [collapsed, setCollapsed] = useState(true);

    return (
        <>
            <h2 className="text-lg font-bold flex items-center gap-2">
                {title}
                <button
                    onClick={() => setCollapsed((c) => !c)}
                    className="text-sm font-normal"
                    aria-expanded={!collapsed}
                >
                    {collapsed ? "Show" : "Collapse"}
                </button>
            </h2>
            {!collapsed && children}
        </>
    );
};

export default Collapsible;
