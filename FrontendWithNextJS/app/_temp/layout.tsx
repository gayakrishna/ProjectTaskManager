import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div style={{padding: '20px', backgroundColor: '#f3f4f6'}}>
          <h1 style={{color: 'blue', fontSize: '24px', marginBottom: '20px'}}>
            🚀 Project Manager
          </h1>
          {children}
          <footer style={{marginTop: '40px', color: 'gray'}}>
            © 2024 Project Manager App
          </footer>
        </div>
      </body>
    </html>
  );
}