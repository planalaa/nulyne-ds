import { createContext, useContext } from 'react';

/**
 * True inside a read-only form (e.g. a published ChangeElementDialog). Components then render values only:
 * no action buttons (Add, Remove, Edit, row actions, "Choose date"); fields are read-only, not disabled (handoff §9).
 */
export const ReadOnlyContext = createContext(false);
export const useReadOnly = () => useContext(ReadOnlyContext);
