import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Todo App",
  description: "Fullstack Todo Application with Authentication",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
