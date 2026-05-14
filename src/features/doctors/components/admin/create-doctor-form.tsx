"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, Stethoscope, User, Briefcase, DollarSign, MapPin, Building2, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createDoctorByAdmin, getDepartments, getSpecializations } from "../../admin-api";
import type { CreateDoctorInput } from "../../types";

const doctorSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  title: z.string().min(2, "Title is required"),
  bio: z.string().min(20, "Bio must be at least 20 characters"),
  licenseNumber: z.string().min(5, "License number is required"),
  yearsOfExperience: z.coerce.number().min(0, "Years of experience cannot be negative"),
  consultationFeeInPerson: z.coerce.number().min(0, "Fee cannot be negative"),
  consultationFeeOnline: z.coerce.number().min(0, "Fee cannot be negative"),
  isAvailableForOnline: z.boolean().default(true),
  isAvailableForInPerson: z.boolean().default(true),
  departmentIds: z.array(z.string()).min(1, "Select at least one department"),
  specializationIds: z.array(z.string()).min(1, "Select at least one specialization"),
});

type FormValues = z.infer<typeof doctorSchema>;

export function CreateDoctorForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const { data: departments = [], isLoading: isLoadingDepts } = useQuery({
    queryKey: ["departments"],
    queryFn: getDepartments
  });

  const { data: specializations = [], isLoading: isLoadingSpecs } = useQuery({
    queryKey: ["specializations"],
    queryFn: getSpecializations
  });

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<FormValues>({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      isAvailableForOnline: true,
      isAvailableForInPerson: true,
      departmentIds: [],
      specializationIds: [],
    }
  });

  const selectedDepts = watch("departmentIds");
  const selectedSpecs = watch("specializationIds");

  const { mutate, isPending } = useMutation({
    mutationFn: (data: FormValues) => createDoctorByAdmin(data as CreateDoctorInput),
    onSuccess: (response) => {
      toast.success(response.message || "Doctor created successfully.");
      toast.info("Login credentials have been sent to the doctor's email.");
      reset();
      router.push("/dashboard/admin/doctors");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to create doctor.");
    }
  });

  const onSubmit = (data: FormValues) => {
    mutate(data);
  };

  const toggleSelection = (field: "departmentIds" | "specializationIds", id: string) => {
    const current = watch(field);
    if (current.includes(id)) {
      setValue(field, current.filter(i => i !== id), { shouldValidate: true });
    } else {
      setValue(field, [...current, id], { shouldValidate: true });
    }
  };

  if (isLoadingDepts || isLoadingSpecs) {
    return (
      <div className="flex h-96 flex-col items-center justify-center gap-4 text-muted-foreground">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="animate-pulse font-medium">Loading form dependencies...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Basic Info */}
        <Card className="overflow-hidden border-primary/10 shadow-clinical transition-all hover:border-primary/20">
          <CardHeader className="bg-primary/5">
            <CardTitle className="flex items-center gap-2"><User className="h-5 w-5 text-primary" /> Basic Information</CardTitle>
            <CardDescription>Primary identity and account credentials.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Full Name</label>
              <Input {...register("name")} placeholder="Dr. Sarah Khan" className={errors.name ? "border-destructive" : ""} />
              {errors.name && <p className="text-xs font-medium text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email Address</label>
              <Input {...register("email")} type="email" placeholder="sarah.khan@example.com" className={errors.email ? "border-destructive" : ""} />
              {errors.email && <p className="text-xs font-medium text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Password</label>
              <div className="relative">
                <Input {...register("password")} type={showPassword ? "text" : "password"} placeholder="••••••••" className={errors.password ? "border-destructive pr-10" : "pr-10"} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs font-medium text-destructive">{errors.password.message}</p>}
              <p className="text-[10px] text-muted-foreground">Credentials will be emailed to the doctor upon successful creation.</p>
            </div>
          </CardContent>
        </Card>

        {/* Professional Info */}
        <Card className="overflow-hidden border-primary/10 shadow-clinical transition-all hover:border-primary/20">
          <CardHeader className="bg-primary/5">
            <CardTitle className="flex items-center gap-2"><Briefcase className="h-5 w-5 text-primary" /> Professional Profile</CardTitle>
            <CardDescription>Expertise, license, and clinical background.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Title / Designation</label>
                <Input {...register("title")} placeholder="Consultant Cardiologist" className={errors.title ? "border-destructive" : ""} />
                {errors.title && <p className="text-xs font-medium text-destructive">{errors.title.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Years of Experience</label>
                <Input {...register("yearsOfExperience")} type="number" placeholder="10" className={errors.yearsOfExperience ? "border-destructive" : ""} />
                {errors.yearsOfExperience && <p className="text-xs font-medium text-destructive">{errors.yearsOfExperience.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">License Number</label>
              <Input {...register("licenseNumber")} placeholder="DOC-2026-1002" className={errors.licenseNumber ? "border-destructive" : ""} />
              {errors.licenseNumber && <p className="text-xs font-medium text-destructive">{errors.licenseNumber.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Short Biography</label>
              <Textarea {...register("bio")} placeholder="Describe the doctor's expertise and background..." className={`min-h-24 ${errors.bio ? "border-destructive" : ""}`} />
              {errors.bio && <p className="text-xs font-medium text-destructive">{errors.bio.message}</p>}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fees & Availability */}
      <Card className="overflow-hidden border-primary/10 shadow-clinical transition-all hover:border-primary/20">
        <CardHeader className="bg-primary/5">
          <CardTitle className="flex items-center gap-2"><DollarSign className="h-5 w-5 text-primary" /> Fees & Availability</CardTitle>
          <CardDescription>Configure consultation pricing and service modes.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border p-3">
                  <div className="space-y-0.5">
                    <label className="text-sm font-medium leading-none">Online Consultations</label>
                    <p className="text-xs text-muted-foreground">Available for video calls</p>
                  </div>
                  <input type="checkbox" {...register("isAvailableForOnline")} className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary" />
                </div>
                <div className="flex items-center justify-between rounded-xl border p-3">
                  <div className="space-y-0.5">
                    <label className="text-sm font-medium leading-none">In-person Consultations</label>
                    <p className="text-xs text-muted-foreground">Available for chamber visits</p>
                  </div>
                  <input type="checkbox" {...register("isAvailableForInPerson")} className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary" />
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Online Fee (৳)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-bold">৳</span>
                  <Input {...register("consultationFeeOnline")} type="number" className="pl-7" />
                </div>
                {errors.consultationFeeOnline && <p className="text-xs font-medium text-destructive">{errors.consultationFeeOnline.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">In-person Fee (৳)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-bold">৳</span>
                  <Input {...register("consultationFeeInPerson")} type="number" className="pl-7" />
                </div>
                {errors.consultationFeeInPerson && <p className="text-xs font-medium text-destructive">{errors.consultationFeeInPerson.message}</p>}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Departments & Specializations */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="overflow-hidden border-primary/10 shadow-clinical transition-all hover:border-primary/20">
          <CardHeader className="bg-primary/5">
            <CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5 text-primary" /> Departments</CardTitle>
            <CardDescription>Select clinical departments.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-2 sm:grid-cols-2">
              {departments.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => toggleSelection("departmentIds", dept.id)}
                  className={`flex items-center justify-between rounded-xl border p-3 text-left transition-all ${selectedDepts.includes(dept.id) ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted/50"}`}
                >
                  <span className="text-sm font-medium">{dept.name}</span>
                  {selectedDepts.includes(dept.id) && <div className="h-2 w-2 rounded-full bg-primary" />}
                </button>
              ))}
            </div>
            {errors.departmentIds && <p className="mt-2 text-xs font-medium text-destructive">{errors.departmentIds.message}</p>}
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-primary/10 shadow-clinical transition-all hover:border-primary/20">
          <CardHeader className="bg-primary/5">
            <CardTitle className="flex items-center gap-2"><GraduationCap className="h-5 w-5 text-primary" /> Specializations</CardTitle>
            <CardDescription>Select areas of expertise.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-2 sm:grid-cols-2">
              {specializations.map((spec) => (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => toggleSelection("specializationIds", spec.id)}
                  className={`flex items-center justify-between rounded-xl border p-3 text-left transition-all ${selectedSpecs.includes(spec.id) ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted/50"}`}
                >
                  <span className="text-sm font-medium">{spec.name}</span>
                  {selectedSpecs.includes(spec.id) && <div className="h-2 w-2 rounded-full bg-primary" />}
                </button>
              ))}
            </div>
            {errors.specializationIds && <p className="mt-2 text-xs font-medium text-destructive">{errors.specializationIds.message}</p>}
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={() => router.back()} disabled={isPending}>Cancel</Button>
        <Button type="submit" size="lg" className="px-12 font-bold" disabled={isPending}>
          {isPending ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Creating Profile...</> : <><Stethoscope className="mr-2 h-5 w-5" /> Create Doctor Account</>}
        </Button>
      </div>
    </form>
  );
}
