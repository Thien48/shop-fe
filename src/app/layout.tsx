import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased bg-background-light dark:bg-background-dark font-display text-gray-800 transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}
