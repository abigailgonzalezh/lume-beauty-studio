export type BookingTimePreference =
  | "morning"
  | "afternoon"
  | "any";

export interface BookingRequest {
  name: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: BookingTimePreference;
  notes: string;
}

export type BookingErrors = Partial<
  Record<keyof BookingRequest, string>
>;
