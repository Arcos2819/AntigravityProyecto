import React, { ReactNode } from 'react';
// WatermelonDB doesn't strictly need a provider if using the database instance directly,
// but we can use this to ensure cleanup or cross-cutting concerns if needed.

export const DatabaseProvider = ({ children }: { children: ReactNode }) => {
  return <>{children}</>;
};
