export type VideoSessionStatus =
  | "PENDING"
  | "READY"
  | "LIVE"
  | "ENDED"
  | "FAILED"
  | "CANCELLED";

export type VideoMeeting = {
  id: string;
  appointmentId: string;
  roomId: string;
  roomName?: string;
  status: VideoSessionStatus;
  startsAt?: string;
  doctorName?: string;
  patientName?: string;
  doctorUserId?: string;
  patientUserId?: string;
  provider?: "ZEGO" | "AGORA";
};
