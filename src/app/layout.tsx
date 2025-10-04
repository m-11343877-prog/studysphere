import './globals.css';

export const metadata = {
  title: 'EduConnect',
  description: 'Community Discussions',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <script>
          tailwind.config = {{
            darkMode: 'class',
          }}
        </script>
      </head>
      <body>{children}</body>
    </html>
  );
}
