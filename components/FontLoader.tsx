import React from "react";

interface FontLoaderProps {
  children: React.ReactNode;
}

export default function FontLoader({ children }: FontLoaderProps) {
  // Using system fonts that look similar to Proxima Nova
  return <>{children}</>;
}
