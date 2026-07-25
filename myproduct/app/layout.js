import "./globals.css";

export const metadata = {
  title: "Screening Desk — AI Recruiting + Psychometrics",
  description: "AI-assisted candidate screening with psychometric insight.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
