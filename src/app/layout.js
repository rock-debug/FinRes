import "./globals.css";

export const metadata = {
  title: "AI Investment Research Agent - Antigravity",
  description: "Deep multi-agent investment research dashboard across 6 key pillars. Powered by LangGraph and Gemini.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
