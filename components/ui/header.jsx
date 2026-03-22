"use client";

import { SignInButton, UserButton, useAuth } from "@clerk/nextjs";

function Header() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  return (
    <div>
      {isSignedIn ? <UserButton /> : <SignInButton />}
    </div>
  );
}

export default Header
