"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, MessageSquare, Star, ThumbsUp, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createReview } from "../api";

export function ReviewsWorkspace() {
  const [doctorId, setDoctorId] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!doctorId || !comment) {
      toast.error("Add doctor ID and review comment.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createReview({ doctorId, rating, comment });
      toast.success("Review submitted for moderation.");
      setComment("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to submit review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div><h2 className="text-3xl font-black tracking-tight">Reviews</h2><p className="mt-2 max-w-3xl text-muted-foreground">Submit reviews after completed consultations and track doctor feedback history.</p></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[{ label: "Given", value: "0", helper: "Reviews submitted by you.", icon: Star }, { label: "Pending", value: "0", helper: "Completed appointments awaiting review.", icon: MessageSquare }, { label: "Helpful", value: "0", helper: "Feedback marked helpful.", icon: ThumbsUp }, { label: "Doctors", value: "0", helper: "Doctors reviewed from your care journey.", icon: UserCheck }].map((stat) => (
          <Card key={stat.label}><CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0"><div><CardDescription>{stat.label}</CardDescription><CardTitle className="mt-2 text-3xl">{stat.value}</CardTitle></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><stat.icon className="h-5 w-5" /></div></CardHeader><CardContent className="text-sm text-muted-foreground">{stat.helper}</CardContent></Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader><CardTitle>Submit doctor review</CardTitle><CardDescription>Use completed consultation data when backend review eligibility is available.</CardDescription></CardHeader>
          <CardContent><form className="space-y-4" onSubmit={(event) => { event.preventDefault(); void handleSubmit(); }}><Input value={doctorId} onChange={(event) => setDoctorId(event.target.value)} placeholder="Doctor ID from completed appointment" /><Input type="number" min={1} max={5} value={rating} onChange={(event) => setRating(Number(event.target.value))} /><Textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Share your consultation experience." /><Button type="submit" disabled={isSubmitting}>{isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Star className="h-4 w-4" />} Submit Review</Button></form></CardContent>
        </Card>
        <Card><CardHeader><CardTitle>Review actions</CardTitle></CardHeader><CardContent className="grid gap-3"><Button variant="outline" asChild><Link href="/dashboard/appointments">Review appointments</Link></Button><Button variant="outline" asChild><Link href="/explore">Explore doctors</Link></Button><Button variant="outline" asChild><Link href="/dashboard/support">Report issue</Link></Button></CardContent></Card>
      </div>
    </div>
  );
}
