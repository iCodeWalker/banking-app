import { signOut } from "@/lib/actions/user.actions";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const Footer = ({ user, type = "desktop" }: FooterProps) => {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await signOut();
      router.push("/sign-in");
    } catch {
      setIsSigningOut(false);
    }
  };
  return (
    <footer className="footer">
      <div className={type == "mobile" ? "footer_name-mobile" : "footer_name"}>
        <p className="text-xl font-bold text-gray-700">{user?.firstName[0]}</p>
      </div>

      <div
        className={type == "mobile" ? "footer_email-mobile" : "footer_email"}
      >
        <h1 className="text-14 truncate font-normal text-gray-700 font-semibold">
          {user?.firstName}
        </h1>

        <p className="text-14 truncate font-normal text-gray-600">
          {user?.email}
        </p>
      </div>

      <div className="footer_image" onClick={handleSignOut}>
        {isSigningOut ? (
          <Loader2 className="size-5 animate-spin text-blue-600" />
        ) : (
          <Image src={"/icons/logout.svg"} fill alt="logout" />
        )}
      </div>
    </footer>
  );
};

export default Footer;
