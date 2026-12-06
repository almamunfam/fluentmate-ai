import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FluentMate AI — Learn English. Speak Confidently. Grow Every Day.",
  description:
    "FluentMate AI is an AI-powered English learning platform for Bangladeshi learners, from beginner (A1) to proficient (C2), with Bangla explanations.",
};

/**
 * Theme is stored only in the browser (localStorage) for this UI-only
 * phase — nothing is sent to a server. Dark is the default because the
 * approved visual direction is a dark theme; the toggle switches to light.
 */
const themeInitScript = `try{var t=localStorage.getItem('fluentmate-theme');if(t==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
