import { createContext } from 'react';

/** Sidebar tells its SidebarItems and sections whether it is collapsed. */
export const SidebarContext = createContext<{ isCollapsed: boolean } | null>(null);
