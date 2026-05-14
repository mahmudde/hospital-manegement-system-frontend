"use client";

import { useEffect, useState } from "react";
import { Star, Loader2 } from "lucide-react";
import { getReviewsByDoctor, type Review } from "@/features/reviews/api";
import { useAuthStore } from "@/features/auth/store";

export default function ReviewsPage() {
  const { session } = useAuthStore();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadReviews() {
      if (!session?.user?.id) {
        setIsLoading(false);
        return;
      }

      try {
        const doctorId = session.user.id;
        const result = await getReviewsByDoctor(doctorId);
        setReviews(result);
        setError(null);
      } catch (error) {
        console.error("Failed to load reviews:", error);
        setError(error instanceof Error ? error.message : "Failed to load reviews. Please check if the backend server is running.");
      } finally {
        setIsLoading(false);
      }
    }

    loadReviews();
  }, [session?.user?.id]);

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="mt-4 text-center text-muted-foreground">Loading reviews...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <h2 className="text-lg font-semibold text-red-900 mb-2">Error Loading Reviews</h2>
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Patient Reviews</h1>
        <p className="text-muted-foreground">View reviews from patients who have completed appointments with you.</p>
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-xl border p-8 text-center">
          <Star className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Reviews Yet</h2>
          <p className="text-muted-foreground">
            You haven't received any reviews from patients yet.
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
                  <p className="text-muted-foreground">{review.comment || "No comment provided."}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
