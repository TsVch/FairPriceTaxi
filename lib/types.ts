export type Role = "DRIVER" | "PASSENGER" | "ADMIN";
export type Tariff = "Economy" | "Comfort" | "Business";
export type RideStatus = "searching" | "accepted" | "active" | "completed";

export interface GeoPoint { lat: number; lng: number; }
export interface DriverState { id: string; name: string; lat: number; lng: number; online: boolean; free: boolean; rating: number; plan: "Free" | "Pro"; earningsToday: number; h3: string; }
export interface DemandState { id: string; lat: number; lng: number; h3: string; createdAt: number; tariff: Tariff; }
export interface FareBreakdown { baseFare: number; distanceCost: number; timeCost: number; ktod: number; kBalance: number; finalPrice: number; driverEarnings: number; platformFee: number; capped: boolean; }
export interface RideState { id: string; passengerName: string; driverId?: string; pickup: GeoPoint; dropoff: GeoPoint; status: RideStatus; estimate: number; lockedKBalance: number; startedAt?: number; distanceKm: number; elapsedMin: number; fare: FareBreakdown; }
