"use client";

import { io, type Socket } from "socket.io-client";
import type { RideState } from "./types";

export type ServerToClientEvents = {
  snapshot: (payload: unknown) => void;
  "driver:status": (payload: { driverId: string; online: boolean }) => void;
  "ride:created": (payload: RideState) => void;
  "ride:accepted": (payload: { rideId: string; driverId: string }) => void;
};

export type ClientToServerEvents = {
  "driver:status": (payload: { driverId: string; online: boolean }) => void;
  "ride:create": (payload: Partial<RideState>) => void;
  "ride:accept": (payload: { rideId: string; driverId: string }) => void;
};

let socket: Socket<ServerToClientEvents, ClientToServerEvents> | undefined;
export function getRealtimeSocket() {
  if (!socket) socket = io({ path: "/socket.io", transports: ["websocket", "polling"] });
  return socket;
}
