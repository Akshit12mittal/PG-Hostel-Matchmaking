import type { Metadata } from 'next';
import { DM_Sans, DM_Serif_Display } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import ToastContainer from '@/components/common/ToastContainer';

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: '--font-serif-display',
  subsets: ['latin'],
  weight: '400',
});

export const metadata: Metadata = {
  title: 'RoomSync — Student Accommodation & Roommate Matchmaking',
  description:
    'Find verified student PGs near campus, compare living spaces, and connect with roommates who share your daily habits.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerifDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F1E8] text-[#292C29] font-sans">
        <AppProvider>
          <div className="flex-1 flex flex-col">{children}</div>
          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
