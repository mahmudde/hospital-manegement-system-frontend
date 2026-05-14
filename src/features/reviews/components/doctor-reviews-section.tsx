"use client";

import { useEffect, useMemo, useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { getReviewsByDoctor, createReview, type Review } from "@/features/reviews/api";
import { getPatientAppointments } from "@/features/appointments/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/features/auth/store";

type Props = {
  doctorId: string;
};

export function DoctorReviewsSection({ doctorId }: Props) {
  const { session } = useAuthStore();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<Array<{ id: string; scheduledAt: string }>>([]);
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadReviews() {
      try {
        setIsLoading(true);
        setError(null);

        const result = await getReviewsByDoctor(doctorId);

        if (!cancelled) {
          setReviews(Array.isArray(result) ? result : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load reviews");
          setReviews([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    if (doctorId) {
      loadReviews();
    } else {
      setIsLoading(false);
      setReviews([]);
    }

    return () => {
      cancelled = true;
    };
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

        if (completedAppointments.length === 1) {
          setSelectedAppointmentId(completedAppointments[0].id);
        }
      } catch (error) {
        console.error("Failed to load appointments:", error);
      } finally {
        setIsLoadingAppointments(false);
      }
    }

    loadAppointments();
  }, [doctorId, session?.user?.id, session?.user?.role]);

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    return (
      reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    );
  }, [reviews]);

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

      // Reload reviews with a slight delay
      setTimeout(async () => {
        try {
          const result = await getReviewsByDoctor(doctorId);
          setReviews(Array.isArray(result) ? result : []);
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

  if (isLoading) {
    return <p className="text-muted-foreground">Loading reviews...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Patient Reviews</h2>
          <p className="text-muted-foreground">
            {averageRating.toFixed(1)} ({reviews.length} review{reviews.length === 1 ? "" : "s"})
          </p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Write a Review"}
        </Button>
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
          <h3 className="text-xl font-semibold mb-2">No Reviews Yet</h3>
          <p className="text-muted-foreground">
            Be the first to review this doctor.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {reviews.map((review) => (
            <div key={review.id} className="rounded-xl border p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium">
                  {review.patient?.name || "Anonymous Patient"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center gap-2 mb-2">
                {renderStars(review.rating)}
                <span className="text-sm text-muted-foreground">({review.rating}/5)</span>
              </div>

              {review.comment ? (
                <p className="text-muted-foreground">{review.comment}</p>
              ) : (
                <p className="text-muted-foreground">No comment provided.</p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
