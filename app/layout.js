import './globals.css';

export const metadata = {
  title: 'WingShift | Restaurant Team Scheduling',
  description: 'WingShift helps restaurant teams simplify scheduling, communication, and shift management.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
