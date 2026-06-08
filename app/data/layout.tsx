import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Columbia River DART (Data Access in Real Time) | Columbia Basin Research"
}

export default function DataLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}