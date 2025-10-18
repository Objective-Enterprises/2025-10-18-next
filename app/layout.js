import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Link href="/">
          <h1>Dog App</h1>
        </Link>
        <div>
          <Link href='/about'>About</Link>
        </div>
        {children}
      </body>
    </html>
  );
}
