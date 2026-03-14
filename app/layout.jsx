import "./globals.css";

export const metadata = {
  title: "Premium Photography",
  description: "Portfolio fotograf"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}