"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { InputField } from "@/components/ui/inputs";
import { Button } from "@/components/ui/buttons";
import { User, Mail, Lock, Save, Eye, EyeClosed } from "lucide-react";
import ProfileImage from "@/components/profile/ProfileImage";
import { toast } from "react-hot-toast";

type Props = {
  user: any;
  setUser: React.Dispatch<React.SetStateAction<any>>;
};

export default function AdminProfileForm({ user, setUser }: Props) {
  const [loading, setLoading] = useState(false);
  const [formChanged, setFormChanged] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false
  });

  useEffect(() => {
    setFormChanged(false);
  }, [user]);

  const handleInputChange = () => {
    setFormChanged(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("newPassword") || undefined,
      profilePic: user.profilePic,
    } as any;

    try {
      const res = await axios.put("/api/auth/update", data, { withCredentials: true });
      if (res.data.user) {
        setUser(res.data.user);
        toast.success("Profile updated successfully!");
      } else {
        toast.error("Failed to update profile.");
      }
    } catch (error) {
      toast.error("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border bg-[var(--background)]">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left: Profile Image */}
        <div className="md:col-span-4">
          <div className="p-4 border rounded bg-[var(--background)]">
            <ProfileImage user={user} onUpload={setUser} />
          </div>
        </div>

        {/* Right: Form */}
        <div className="md:col-span-8">
          <div className="p-6 border rounded">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary text-primary-content rounded">
                <User size={18} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">Personal Information</h2>
                <p className="text-sm opacity-80">Update your admin account details</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-1">
                  <User size={16} />
                  <span>Full Name</span>
                </label>
                <InputField
                  defaultValue={user.name}
                  name="name"
                  onChange={handleInputChange}
                  className="w-full"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-1">
                  <Mail size={16} />
                  <span>Email Address</span>
                </label>
                <InputField
                  defaultValue={user.email}
                  name="email"
                  type="email"
                  onChange={handleInputChange}
                  className="w-full"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-secondary text-secondary-content rounded">
                    <Lock size={16} />
                  </div>
                  <h3 className="font-semibold">Change Password</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative">
                    <InputField name="oldPassword" type={showPasswords.old ? "text" : "password"} placeholder="Current password" onChange={handleInputChange} />
                    <button
                      type="button"
                      onClick={() => setShowPasswords((p) => ({ ...p, old: !p.old }))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPasswords.old ? <EyeClosed size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <div className="relative">
                    <InputField name="newPassword" type={showPasswords.new ? "text" : "password"} placeholder="New password" onChange={handleInputChange} />
                    <button
                      type="button"
                      onClick={() => setShowPasswords((p) => ({ ...p, new: !p.new }))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPasswords.new ? <EyeClosed size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <div className="relative">
                    <InputField name="confirmPassword" type={showPasswords.confirm ? "text" : "password"} placeholder="Confirm password" onChange={handleInputChange} />
                    <button
                      type="button"
                      onClick={() => setShowPasswords((p) => ({ ...p, confirm: !p.confirm }))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPasswords.confirm ? <EyeClosed size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="solid"
                  className={`px-2  whitespace-nowrap ${loading ? "bg-gray-400 whi cursor-not-allowed" : formChanged ? "bg-primary" : "bg-gray-500"}`}
                  label="Save Changes"
                  size="xl"
                  disabled={loading}
                >
                  {loading ? (
                    <span>Saving...</span>
                  ) : (
                    <span className="flex items-center gap-2"><Save size={18} /> Save Changes</span>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}


