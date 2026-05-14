import { apiRequest } from "@/lib/api";
import type { VideoMeeting, VideoSessionStatus } from "./types";

export type VideoSessionJoinToken = {
  appId: number;
  roomId: string;
  userId: string;
  userName: string;
  token: string; // raw server token
  expiresInSeconds?: number;
  provider?: "ZEGO";
  videoSessionId?: string;
  appointmentId?: string;
  role?: string;
};

export async function getAppointmentMeeting(appointmentId: string): Promise<VideoMeeting> {
  const response = await apiRequest<VideoMeeting | { data: VideoMeeting }>(`/appointments/${appointmentId}/meeting`);
  const result = "data" in response ? response.data : response;
  console.log("getAppointmentMeeting response:", result);
  return result;
}

export async function createAppointmentMeeting(appointmentId: string): Promise<VideoMeeting> {
  const response = await apiRequest<VideoMeeting | { data: VideoMeeting }>(`/appointments/${appointmentId}/meeting`, {
    method: "POST"
  });
  const result = "data" in response ? response.data : response;
  console.log("createAppointmentMeeting response:", result);
  return result;
}

export async function createVideoSession(payload: {
  appointmentId: string;
  doctorProfileId: string;
  provider?: "ZEGO" | "AGORA";
  roomId?: string;
  roomName?: string;
}) {
  const body = {
    appointmentId: payload.appointmentId,
    doctorProfileId: payload.doctorProfileId,
    provider: payload.provider ?? "ZEGO",
    roomId: payload.roomId ?? `video-room-${payload.appointmentId}`,
    roomName:
      payload.roomName ?? `Consultation Room ${payload.appointmentId}`,
  };

  console.log("createVideoSession request body:", body);

  const response = await apiRequest<any>("/sessions/video", {
    method: "POST",
    body: JSON.stringify(body),
  });

  return response?.data ?? response;
}

export async function getVideoSessionByAppointment(appointmentId: string): Promise<VideoMeeting | null> {
  try {
    const response = await apiRequest<any>(`/sessions/video/appointment/${appointmentId}`, {
      headers: {
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    });

    console.log("getVideoSessionByAppointment raw response:", response);

    const session = response?.data ?? response ?? null;

    if (!session || typeof session !== "object") {
      return null;
    }

    if (!session.id) {
      return null;
    }

    return session as VideoMeeting;
  } catch (error) {
    console.warn("getVideoSessionByAppointment failed:", error);
    return null;
  }
}

export async function getVideoSessionToken(
  videoSessionId: string
): Promise<VideoSessionJoinToken> {
  const response = await apiRequest<VideoSessionJoinToken | { data: VideoSessionJoinToken }>(
    `/sessions/video/${videoSessionId}/token`,
    { method: "POST" }
  );

  return "data" in response ? response.data : response;
}

export async function updateVideoSessionStatus(
  videoSessionId: string,
  status: VideoSessionStatus,
): Promise<VideoMeeting> {
  const response = await apiRequest<VideoMeeting | { data: VideoMeeting }>(`/sessions/video/${videoSessionId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });

  const result = "data" in response ? response.data : response;
  console.log("updateVideoSessionStatus response:", result);
  return result;
}

export async function markVideoSessionReady(videoSessionId: string): Promise<VideoMeeting> {
  const response = await apiRequest<VideoMeeting | { data: VideoMeeting }>(
    `/sessions/video/${videoSessionId}/ready`,
    {
      method: "POST",
    }
  );

  return "data" in response ? response.data : response;
}

