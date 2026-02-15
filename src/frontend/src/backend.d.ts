import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PartyEssentials {
    disposables: boolean;
    heatingConsole: boolean;
    waterDispenser: boolean;
}
export type Time = bigint;
export interface FoodCombo {
    nonVegPlatter: boolean;
    vegPlatter: boolean;
}
export interface PartnerProfile {
    id: bigint;
    serviceType: ServiceType;
    principal: Principal;
    name: string;
    available: boolean;
}
export interface CreateBookingInput {
    serviceType?: ServiceType;
    contact?: string;
    foodCombos?: FoodCombo;
    date?: string;
    partyEssentials?: PartyEssentials;
    eventService?: EventServiceType;
    notes?: string;
    location?: string;
    timeSlab?: string;
}
export interface Booking {
    id: bigint;
    status: BookingStatus;
    serviceType?: ServiceType;
    contact?: string;
    foodCombos?: FoodCombo;
    customer: Principal;
    date?: string;
    createdAt: Time;
    partyEssentials?: PartyEssentials;
    eventService?: EventServiceType;
    notes?: string;
    location?: string;
    partner?: bigint;
    timeSlab?: string;
}
export interface UserProfile {
    name: string;
    partnerId?: bigint;
    isPartner: boolean;
}
export enum BookingStatus {
    assigned = "assigned",
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    inProgress = "inProgress"
}
export enum EventServiceType {
    venueBooking = "venueBooking",
    eventManagement = "eventManagement",
    lighting = "lighting",
    temporaryStructure = "temporaryStructure",
    soundSystem = "soundSystem",
    billboardAds = "billboardAds",
    branding = "branding",
    stageSetup = "stageSetup"
}
export enum ServiceType {
    waiter = "waiter",
    butler = "butler"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignBookingToPartner(bookingId: bigint, partnerId: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBooking(input: CreateBookingInput): Promise<bigint>;
    createPartnerProfile(name: string, serviceType: ServiceType): Promise<bigint>;
    getAllBookings(): Promise<Array<Booking>>;
    getAllPartners(): Promise<Array<PartnerProfile>>;
    getBooking(bookingId: bigint): Promise<Booking>;
    getBookingsByCustomer(customer: Principal): Promise<Array<Booking>>;
    getBookingsByPartner(partnerId: bigint): Promise<Array<Booking>>;
    getBookingsByStatus(status: BookingStatus): Promise<Array<Booking>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPartnerAssignments(partnerId: bigint): Promise<Array<bigint>>;
    getPartnerProfile(partnerId: bigint): Promise<PartnerProfile>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateBookingForPartner(bookingId: bigint, status: BookingStatus): Promise<void>;
    updateBookingStatus(bookingId: bigint, status: BookingStatus): Promise<void>;
    updatePartnerAvailability(partnerId: bigint, available: boolean): Promise<void>;
}
