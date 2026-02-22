import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Location {
    country: string;
    city: string;
    streetAddress: string;
}
export interface PublicSalesInquiry {
    id: bigint;
    status: Status;
    contactPerson: ContactPerson;
    additionalRequirements: string;
    deliveryLocation: Location;
    products: Array<ProductQuantity>;
    preferredContactMethod: string;
}
export interface ProductQuantity {
    productId: string;
    quantity: bigint;
}
export interface ContactPerson {
    name: string;
    email: string;
    phone: string;
}
export enum Status {
    closed = "closed",
    pending = "pending",
    reviewed = "reviewed",
    quoted = "quoted"
}
export interface backendInterface {
    cancelCurrentInquiry(): Promise<void>;
    getCurrentUserInquiry(): Promise<PublicSalesInquiry>;
    getUserInquiries(): Promise<Array<PublicSalesInquiry>>;
    submitContactForm(name: string, email: string, message: string): Promise<void>;
    submitInquiry(deliveryLocation: Location, products: Array<ProductQuantity>, contactPerson: ContactPerson, additionalRequirements: string, preferredContactMethod: string): Promise<void>;
    updateCurrentUserInquiry(deliveryLocation: Location, products: Array<ProductQuantity>, contactPerson: ContactPerson, additionalRequirements: string, preferredContactMethod: string): Promise<PublicSalesInquiry>;
}
