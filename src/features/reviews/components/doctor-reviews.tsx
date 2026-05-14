"use client";

import { useEffect, useState } from "react";
import { Star, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getReviewsByDoctor, createReview, type Review } from "../api";
import { getPatientAppointments } from "@/features/appointments/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/features/auth/store";

interface DoctorReviewsProps {
  doctorId: string;
  appointmentId?: string;
}

export function DoctorReviews({ doctorId, appointmentId: propAppointmentId }: DoctorReviewsProps) {
  const { session } = useAuthStore();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(propAppointmentId || null);
  const [appointments, setAppointments] = useState<Array<{ id: string; scheduledAt: string }>>([]);
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(false);

  useEffect(() => {
    async function loadReviews() {
      try {
        const result = await getReviewsByDoctor(doctorId);
        setReviews(result);
      } catch (error) {
        console.error("Failed to load doctor reviews:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadReviews();
  }, [doctorId]);

  useEffect(() => {
    async function loadAppointments() {
      if (!session?.user?.id || session.user.role !== "PATIENT") return;

      setIsLoadingAppointments(true);
      try {
        const result = await getPatientAppointments();
        const completedAppointments = result
          .filter((apt: any) => apt.doctorId === doctorId && apt.status === "COMPLETED")
          .map((apt: any) => ({
            id: apt.id,
            scheduledAt: apt.scheduledAt,
          }));
        setAppointments(completedAppointments);

        // Auto-select if only one appointment or if propAppointmentId matches
        if (propAppointmentId) {
          setSelectedAppointmentId(propAppointmentId);
        } else if (completedAppointments.length === 1) {
          setSelectedAppointmentId(completedAppointments[0].id);
        }
      } catch (error) {
        console.error("Failed to load appointments:", error);
      } finally {
        setIsLoadingAppointments(false);
      }
    }

    loadAppointments();
  }, [doctorId, session?.user?.id, session?.user?.role, propAppointmentId]);

  const handleSubmit = async () => {
    if (!session?.user?.id) {
      toast.error("Please login to leave a review.");
      return;
    }

    if (!selectedAppointmentId) {
      toast.error("Review can only be submitted after completing an appointment.");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please add a comment.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createReview({
        appointmentId: selectedAppointmentId,
        doctorId,
        rating,
        comment,
      });
      toast.success("Review submitted successfully.");
      setComment("");
      setRating(5);
      setShowForm(false);

      // Reload reviews with a slight delay to ensure backend processes it
      setTimeout(async () => {
        try {
          const result = await getReviewsByDoctor(doctorId);
          console.log("Reloaded reviews after submission:", result);
          setReviews(result);
        } catch (error) {
          console.error("Failed to reload reviews:", error);
        }
      }, 500);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to submit review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating: number, interactive = false, onRatingChange?: (rating: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRatingChange?.(star)}
            className={`${
              interactive ? "cursor-pointer hover:scale-110 transition-transform" : ""
            }`}
          >
            <Star
              className={`h-5 w-5 ${
                star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="mt-4 text-center text-muted-foreground">Loading reviews...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Patient Reviews</h2>
          <div className="flex items-center gap-2 mt-1">
            {renderStars(Math.round(parseFloat(averageRating)))}
            <span className="text-sm text-muted-foreground">
              {averageRating} ({reviews.length} review{reviews.length !== 1 ? "s" : ""})
            </span>
          </div>
        </div>
        {session?.user?.role === "PATIENT" && appointments.length > 0 && (
          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "Write a Review"}
          </Button>
        )}
      </div>

      {showForm && (
        <div className="rounded-xl border p-6 space-y-4 bg-muted/30">
          <h3 className="font-medium">Leave a Review</h3>
          <div>
            <label className="text-sm font-medium mb-2 block">Select Appointment</label>
            {isLoadingAppointments ? (
              <p className="text-sm text-muted-foreground">Loading appointments...</p>
            ) : appointments.length > 0 ? (
              <select
                value={selectedAppointmentId || ""}
                onChange={(e) => setSelectedAppointmentId(e.target.value)}
                className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {appointments.map((apt) => (
                  <option key={apt.id} value={apt.id}>
                    {new Date(apt.scheduledAt).toLocaleString()}
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-sm text-muted-foreground">No completed appointments with this doctor.</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Rating</label>
            {renderStars(rating, true, setRating)}
          </div>
          <div>
            <label htmlFor="review-comment" className="text-sm font-medium mb-2 block">
              Your Experience
            </label>
            <Textarea
              id="review-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this doctor..."
              rows={3}
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Submit Review
            </Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {reviews.length === 0 ? (
        <div className="rounded-xl border p-8 text-center">
          <Star className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Reviews Yet</h3>
          <p className="text-muted-foreground">
            Be the first to review this doctor.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="rounded-xl border p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    {renderStars(review.rating)}
                    <span className="text-sm text-muted-foreground">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {review.patient && (
                    <p className="font-medium mb-2">Patient: {review.patient.name}</p>
                  )}
                  <p className="text-muted-foreground">{review.comment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
