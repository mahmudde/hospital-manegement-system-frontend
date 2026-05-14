"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

import { VideoRoom } from "@/features/video/components/video-room";
import { getAppointment } from "@/features/appointments/api";
import {
  getVideoSessionByAppointment,
  createVideoSession,
  getVideoSessionToken,
  markVideoSessionReady,
  updateVideoSessionStatus,
} from "@/features/video/api";
import {
  getPrescriptionByAppointment,
  type Prescription,
} from "@/features/prescriptions/api";
import { useAuthStore } from "@/features/auth/store";
import { Button } from "@/components/ui/button";
import { PrescriptionForm } from "@/components/prescriptions/prescription-form";
import type { VideoMeeting } from "@/features/video/types";
import type { Appointment } from "@/features/appointments/types";

type PageProps = {
  params: Promise<{ appointmentId: string }>;
};

export default function AppointmentVideoPage({ params }: PageProps) {
  const router = useRouter();
  const { session, hasHydrated } = useAuthStore();

  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [meeting, setMeeting] = useState<VideoMeeting | null>(null);
  const [kitToken, setKitToken] = useState<string | null>(null);
  const [prescription, setPrescription] = useState<Prescription | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isWaitingForDoctor, setIsWaitingForDoctor] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentRole = useMemo(() => {
    return session?.user?.role ?? "";
  }, [session]);

  const isDoctor = currentRole === "DOCTOR";
  const isPatient = currentRole === "PATIENT";

  useEffect(() => {
    if (!hasHydrated) return;

    let cancelled = false;

    async function loadVideoSession() {
      try {
        setIsLoading(true);
        setError(null);
        setIsWaitingForDoctor(false);

        const { appointmentId } = await params;

        if (!appointmentId) {
          throw new Error("Appointment id is missing");
        }

        const appointmentResult = await getAppointment(appointmentId);

        if (!appointmentResult) {
          throw new Error("Appointment not found");
        }

        if (cancelled) return;
        setAppointment(appointmentResult);

        if (appointmentResult.consultationType !== "ONLINE") {
          throw new Error(
            "This appointment is not an online consultation. Only ONLINE appointments support video calls."
          );
        }

        if (appointmentResult.paymentStatus !== "PAID") {
          throw new Error(
            "Payment is required before joining the video call. Please complete the payment first."
          );
        }

        if (!currentRole) {
          throw new Error("Unable to determine user role from session");
        }

        if (isDoctor) {
          let videoSession = await getVideoSessionByAppointment(appointmentId);

          if (!videoSession?.id) {
            const doctorProfileId =
              (appointmentResult as any).doctorProfileId ||
              (appointmentResult as any).doctor?.doctorProfile?.id;

            if (!doctorProfileId) {
              throw new Error(
                "Doctor profile id not found in appointment response. Backend must include doctorProfileId or doctor.doctorProfile.id in GET /appointments/:id."
              );
            }

            videoSession = await createVideoSession({
              appointmentId,
              doctorProfileId,
              provider: "ZEGO",
              roomId: `video-room-${appointmentId}`,
              roomName: `Consultation Room ${appointmentId}`,
            });
          }

          if (!videoSession?.id) {
            throw new Error("Failed to get or create video session");
          }

          await markVideoSessionReady(videoSession.id);

          if (cancelled) return;
          setMeeting(videoSession);

          const tokenData = await getVideoSessionToken(videoSession.id);

          if (
            !tokenData?.token ||
            !tokenData?.appId ||
            !tokenData?.roomId ||
            !tokenData?.userId ||
            !tokenData?.userName
          ) {
            throw new Error("Failed to get valid video session token data");
          }

          const generatedKitToken =
            ZegoUIKitPrebuilt.generateKitTokenForProduction(
              tokenData.appId,
              tokenData.token,
              tokenData.roomId,
              tokenData.userId,
              tokenData.userName
            );

          if (cancelled) return;
          setKitToken(generatedKitToken);

          const existingPrescription =
            await getPrescriptionByAppointment(appointmentId);

          if (!cancelled) {
            setPrescription(existingPrescription ?? null);
          }

          return;
        }

        if (isPatient) {
          const videoSession = await getVideoSessionByAppointment(appointmentId);

          if (!videoSession?.id) {
            if (!cancelled) setIsWaitingForDoctor(true);
            return;
          }

          if (
            videoSession.status !== "READY" &&
            videoSession.status !== "LIVE"
          ) {
            if (!cancelled) {
              setMeeting(videoSession);
              setIsWaitingForDoctor(true);
            }
            return;
          }

          if (!cancelled) {
            setMeeting(videoSession);
          }

          const tokenData = await getVideoSessionToken(videoSession.id);

          if (
            !tokenData?.token ||
            !tokenData?.appId ||
            !tokenData?.roomId ||
            !tokenData?.userId ||
            !tokenData?.userName
          ) {
            throw new Error("Failed to get valid video session token data");
          }

          const generatedKitToken =
            ZegoUIKitPrebuilt.generateKitTokenForProduction(
              tokenData.appId,
              tokenData.token,
              tokenData.roomId,
              tokenData.userId,
              tokenData.userName
            );

          if (!cancelled) {
            setKitToken(generatedKitToken);
          }

          return;
        }

        throw new Error("Unsupported user role for consultation");
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to initialize video session"
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadVideoSession();

    return () => {
      cancelled = true;
    };
  }, [params, hasHydrated, currentRole, isDoctor, isPatient]);

  if (!hasHydrated || isLoading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="mt-4 text-muted-foreground">
            Initializing video session...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center max-w-md">
          <div className="rounded-xl border border-dashed p-8">
            <h2 className="text-xl font-semibold mb-2">Video Session Error</h2>
            <p className="text-muted-foreground mb-4">{error}</p>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isWaitingForDoctor) {
    return (
      <div className="text-center max-w-md mx-auto py-20">
        <h2 className="text-2xl font-semibold mb-3">
          Doctor has not started the consultation yet
        </h2>
        <p className="text-muted-foreground mb-4">
          You will be able to join once the doctor starts the video session.
        </p>
        <Button onClick={() => window.location.reload()}>Check Again</Button>
      </div>
    );
  }

  if (!meeting || !kitToken) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">No video session found</p>
        </div>
      </div>
    );
  }

  const patientProfileId =
    (appointment as any)?.patient?.patientProfile?.id ?? "";

  return (
    <div className="space-y-6">
      <VideoRoom
        meeting={meeting}
        kitToken={kitToken}
        onJoined={async () => {
          if (isDoctor && meeting?.id) {
            try {
              await updateVideoSessionStatus(meeting.id, "LIVE");
            } catch (error) {
              console.error(
                "Failed to update video session status to LIVE:",
                error
              );
            }
          }
        }}
        onLeft={async () => {
          if (isDoctor && meeting?.id) {
            try {
              await updateVideoSessionStatus(meeting.id, "ENDED");
            } catch (error) {
              console.error(
                "Failed to update video session status to ENDED:",
                error
              );
            }
          }
        }}
      />

      {isDoctor && appointment ? (
        <div className="rounded-2xl border p-4">
          {!patientProfileId ? (
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-amber-800">
              Patient profile id is missing in appointment response. Update
              GET /appointments/:id to include patient.patientProfile.id.
            </div>
          ) : (
            <PrescriptionForm
              appointmentId={appointment.id}
              patientProfileId={patientProfileId}
              doctorId={session?.user?.id || ""}
              existingPrescription={prescription}
              onCreated={(createdPrescription) => {
                setPrescription(createdPrescription);
              }}
            />
          )}
        </div>
      ) : null}
    </div>
  );
}
