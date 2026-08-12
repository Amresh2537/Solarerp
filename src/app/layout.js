import "./globals.css";

export const metadata = {
  title: "SolarFlow | Solar business platform",
  description: "One platform to manage your solar business.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
