import "./globals.css";
import { PrimeReactProvider } from "primereact/api";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          enableSystem
          defaultTheme="system"
          disableTransitionOnChange>
          <PrimeReactProvider>{children}</PrimeReactProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
