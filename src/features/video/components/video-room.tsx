"use client";

import { useEffect, useRef } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import type { VideoMeeting } from "../types";

type Props = {
  meeting: VideoMeeting;
  kitToken: string;
  onJoined?: () => Promise<void> | void;
  onLeft?: () => Promise<void> | void;
};

export function VideoRoom({
  meeting,
  kitToken,
  onJoined,
  onLeft,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hasJoinedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current || hasJoinedRef.current) return;
    hasJoinedRef.current = true;

    const zp = ZegoUIKitPrebuilt.create(kitToken);

    zp.joinRoom({
      container: containerRef.current,
      sharedLinks: [],
      scenario: {
        mode: ZegoUIKitPrebuilt.OneONoneCall,
      },
      showScreenSharingButton: true,
      showPreJoinView: true,
      showLeavingView: false,
      turnOnMicrophoneWhenJoining: true,
      turnOnCameraWhenJoining: true,
      onJoinRoom: async () => {
        await onJoined?.();
      },
      onLeaveRoom: async () => {
        await onLeft?.();
        window.location.href = "/dashboard/appointments";
      },
    });

    return () => {
      try {
        zp.destroy();
      } catch {}
      hasJoinedRef.current = false;
    };
  }, [kitToken, onJoined, onLeft]);

  return (
    <div
      ref={containerRef}
      className="h-[calc(100vh-120px)] w-full overflow-hidden rounded-2xl"
    />
  );
}
