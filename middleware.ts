// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // Ελέγχουμε αν η διαδρομή είναι /admin
  if (req.nextUrl.pathname.startsWith("/admin")) {
    const basicAuth = req.headers.get("authorization");

    if (basicAuth) {
      const authValue = basicAuth.split(" ")[1];
      // Αποκωδικοποίηση από base64
      const [user, pwd] = atob(authValue).split(":");

      // Έλεγχος με τα env variables
      if (
        user === process.env.ADMIN_USER &&
        pwd === process.env.ADMIN_PASSWORD
      ) {
        return NextResponse.next();
      }
    }

    // Αν δεν δώσει σωστό κωδικό, επιστρέφουμε 401 και ξαναζητάμε login
    return new NextResponse("Authentication Required", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Secure Area"',
      },
    });
  }

  return NextResponse.next();
}

// Ρυθμίζουμε να τρέχει μόνο στο /admin και τα υπο-μονοπάτια του
export const config = {
  matcher: "/admin/:path*",
};