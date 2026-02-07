// app/layout.tsx - SERVER COMPONENT ONLY
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Project Manager",
  description: "Full-stack CRUD Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Simple HTML navigation - NO MUI HERE */}
        <header style={{ 
          backgroundColor: "#1976d2", 
          color: "white", 
          padding: "1rem",
          marginBottom: "2rem"
        }}>
          <div style={{ 
            maxWidth: "1200px", 
            margin: "0 auto", 
            display: "flex", 
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <a href="/" style={{ 
                color: "white", 
                textDecoration: "none", 
                fontWeight: "bold", 
                fontSize: "1.2rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}>
                <span>🚀</span> Project Manager
              </a>
            </div>
            <nav style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
              <a href="/dashboard" style={{ color: "white", textDecoration: "none" }}>📊 Dashboard</a>
              <a href="/projects" style={{ color: "white", textDecoration: "none" }}>📁 Projects</a>
              <a href="/tasks" style={{ color: "white", textDecoration: "none" }}>✅ Tasks</a>
              <a href="/tasks/new" style={{ 
                color: "white", 
                textDecoration: "none",
                backgroundColor: "rgba(255,255,255,0.2)",
                padding: "0.5rem 1rem",
                borderRadius: "4px"
              }}>➕ New Task</a>
            </nav>
          </div>
        </header>
        
        <main style={{ 
          maxWidth: "1200px", 
          margin: "0 auto", 
          padding: "0 1rem",
          minHeight: "70vh"
        }}>
          {children}
        </main>
        
        <footer style={{ 
          marginTop: "3rem", 
          padding: "2rem", 
          backgroundColor: "#f5f5f5", 
          textAlign: "center" 
        }}>
          <p>Project Manager © 2024 - Full-stack CRUD Application</p>
          <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "0.5rem" }}>
            Backend: http://localhost:5015 | Frontend: http://localhost:3000
          </p>
        </footer>
      </body>
    </html>
  );
}
