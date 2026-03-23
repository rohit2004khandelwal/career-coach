"use client";

import { SignInButton, UserButton, useAuth } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

function Header() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  return (
    <header className="w-full border-b bg-background">
      <nav className="flex items-center justify-between px-6 py-3 max-w-7xl mx-auto">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logocc.png"
            alt="CareerVerse"
            width={100}
            height={50}
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          
          {isSignedIn && (
            <Link href="/dashboard">
              <Button variant="outline">
                Industry Insights
              </Button>
            </Link>
          )}

          {/* Auth Buttons */}
          {isSignedIn ? <UserButton /> : <SignInButton />}
        
        </div>

      </nav>
    </header>
  );
}

export default Header;