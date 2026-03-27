import { ReactNode } from "react";

export const globalDecorator = (Story: () => ReactNode) => (
  <div className="min-h-screen bg-background font-sans antialiased">
    <div className="max-w-7xl mx-auto py-8 px-4">
      <Story />
    </div>
  </div>
);
