"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import AdminProfileForm from "@/components/admin/profile/AdminProfileForm";

export default function AdminProfilePage() {
  const [admin, setAdmin] = useState<any>(null);

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await axios.get("/api/auth/me", { withCredentials: true });
        setAdmin(res.data.user);
      } catch (error) {
        setAdmin(null);
      }
    };
    fetchAdmin();
  }, []);

  if (!admin) return <p className="p-6">Loading...</p>;

  return (

    <div className="bg-[var(--background)] ">

    <div className="flex items-center gap-4 mb-12">
      <div className="p-3 bg-primary rounded-xl shadow-lg">
        <svg className="w-8 h-8 text-base-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </div>
      <div>
        <h1 className="text-4xl font-bold mb-2">Admin Profile</h1>
        <p className="text-lg">
          Update your admin account details
        </p>
      </div>
    </div>

      
      <div className="w-full">
        <AdminProfileForm user={admin} setUser={setAdmin} />
      </div>
    </div>
  );
}