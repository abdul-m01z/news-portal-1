"use client";

import { createContext, useContext } from "react";
import type { ReactNode } from "react";

interface BookmarkContextValue {
  ids: string[];
  loggedIn: boolean;
}

const BookmarkContext = createContext<BookmarkContextValue>({ ids: [], loggedIn: false });

// The layout (a Server Component) reads the user's bookmarks from the database and passes them in.
export function BookmarkProvider({ ids, loggedIn, children }: BookmarkContextValue & { children: ReactNode }) {
  return <BookmarkContext.Provider value={{ ids, loggedIn }}>{children}</BookmarkContext.Provider>;
}

export function useBookmarks() {
  return useContext(BookmarkContext);
}
