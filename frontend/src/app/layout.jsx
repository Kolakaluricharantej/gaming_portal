import "../styles/globals.css";
import AuthProvider from "../context/AuthContext";
import TournamentProvider from "../context/TournamentContext";

export const metadata = {
  title: "ArenaX",
  description: "Gaming Tournament Portal",
  icons: { icon: "/favicon.svg", apple: "/arenax-mark.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <AuthProvider>
          <TournamentProvider>
            {children}
          </TournamentProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
