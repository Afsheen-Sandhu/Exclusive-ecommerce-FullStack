"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { User, LogIn } from "lucide-react";
import axios from "axios";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { clearCart } from "@/lib/redux/slices/CartSlice";
import { clearWishlist } from "@/lib/redux/slices/WishlistSlices";
import { toast } from "react-hot-toast";

export function UserMenu() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();

  // Fetch logged-in user
  const fetchUser = async () => {
    try {
      const res = await axios.get("/api/auth/me", { withCredentials: true });
      setUser(res.data.user);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [pathname]);

  useEffect(() => {
    const onUserUpdated = () => fetchUser();
    if (typeof window !== "undefined") {
      window.addEventListener("user-updated", onUserUpdated);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("user-updated", onUserUpdated);
      }
    };
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout", {}, { withCredentials: true });
      // Clear client state and persisted storage
      dispatch(clearCart());
      dispatch(clearWishlist());
      setUser(null);
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (e) {
      toast.error("Logout failed");
    }
  };

  // If no user → show login icon
  if (!user) {
    return (
      <LogIn
        className="w-4 h-4 sm:w-5 sm:h-5 text-primary cursor-pointer"
        onClick={() => router.push("/login")}
      />
    );
  }

  // If logged in → show dropdown with avatar
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <img
          src={user.profilePic ? user.profilePic : "/av1.png"}
          alt="User Avatar"
          className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border cursor-pointer"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40 sm:w-44">
        <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {/* ✅ Profile depends on role */}
        <DropdownMenuItem asChild>
          <Link href={user.role === "admin" ? "/admin/dashboard/profile" : "/profile"}>
            Profile
          </Link>
        </DropdownMenuItem>

        {user.role === "admin" && (
          <DropdownMenuItem asChild>
            <Link href="/admin/dashboard">
              Dashboard
            </Link>
          </DropdownMenuItem>
        )}

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={handleLogout} className="text-red-500">
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
