"use client";

import { useEffect, useState } from "react";
import { Loader2, Mail, Phone, Save, ShieldCheck, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { normalizeSession, useAuthStore } from "@/features/auth/store";
import { getMyProfile, updateMyProfile, type UserProfile } from "../api";

export function ProfileWorkspace() {
  const session = useAuthStore((state) => state.session);
  const setSession = useAuthStore((state) => state.setSession);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    getMyProfile()
      .then((data) => {
        setProfile(data);
        setName(data.name ?? "");
        setPhone(data.phone ?? "");
        setImage(data.image ?? "");
      })
      .catch((error) => {
        toast.error(error instanceof Error ? error.message : "Unable to load profile.");
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleSubmit = async () => {
    const payload = {
      name: name.trim() || undefined,
      phone: phone.trim() || undefined,
      image: image.trim() || undefined
    };

    if (!payload.name && !payload.phone && !payload.image) {
      toast.error("Update at least one profile field.");
      return;
    }

    setIsSaving(true);
    try {
      const updatedProfile = await updateMyProfile(payload);
      setProfile(updatedProfile);
      setName(updatedProfile.name ?? "");
      setPhone(updatedProfile.phone ?? "");
      setImage(updatedProfile.image ?? "");
      setSession(normalizeSession({ user: updatedProfile, token: session?.accessToken }, updatedProfile.email));
      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update profile.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="flex items-center gap-3 rounded-2xl border bg-card px-5 py-4 text-sm text-muted-foreground shadow-clinical">
          <Loader2 className="h-4 w-4 animate-spin text-primary" /> Loading profile...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Profile</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">Manage your identity, contact information, and account profile details.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
            <div>
              <CardDescription>Verification</CardDescription>
              <CardTitle className="mt-2 text-3xl">Ready</CardTitle>
            </div>
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><ShieldCheck className="h-5 w-5" /></div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">Authenticated with secure session.</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
            <div>
              <CardDescription>Email</CardDescription>
              <CardTitle className="mt-2 truncate text-lg">{profile?.email ?? session?.user.email ?? "Not set"}</CardTitle>
            </div>
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><Mail className="h-5 w-5" /></div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">Primary email cannot be changed here.</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
            <div>
              <CardDescription>Phone</CardDescription>
              <CardTitle className="mt-2 text-lg">{profile?.phone ?? "Not added"}</CardTitle>
            </div>
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><Phone className="h-5 w-5" /></div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">Update your active contact number.</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
            <div>
              <CardDescription>Role</CardDescription>
              <CardTitle className="mt-2 text-lg">{session?.user.role ?? profile?.appRole ?? "PATIENT"}</CardTitle>
            </div>
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><User className="h-5 w-5" /></div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">Role changes are managed by administrators.</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Edit profile</CardTitle>
          <CardDescription>Update your name, phone number, and profile image URL.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4 lg:grid-cols-2" onSubmit={(event) => { event.preventDefault(); void handleSubmit(); }}>
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Full name</label>
              <Input id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your full name" />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">Phone</label>
              <Input id="phone" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="01700000000" />
            </div>
            <div className="space-y-2 lg:col-span-2">
              <label htmlFor="image" className="text-sm font-medium">Profile image URL</label>
              <Input id="image" value={image} onChange={(event) => setImage(event.target.value)} placeholder="https://example.com/profile.jpg" />
            </div>
            <div className="lg:col-span-2">
              <Button type="submit" disabled={isSaving}>
                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save profile
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
