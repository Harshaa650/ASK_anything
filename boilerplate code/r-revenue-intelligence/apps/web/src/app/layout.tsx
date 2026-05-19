import type { Metadata } from "next";
import "../modules/m03-ai-summaries-genai/app/globals.css";

export const metadata: Metadata = {
  title: "SalesIQ AI Assistant",
  description: "SalesIQ AI Copilot",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
