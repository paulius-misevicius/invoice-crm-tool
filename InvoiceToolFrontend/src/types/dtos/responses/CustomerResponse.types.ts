import type { ContactPlatform } from "../../../enums";

export interface CustomerResponse {
  id: number;
  sellerId: number;
  name: string;
  address: string;
  registrationNumber: string;
  vatNumber: string;
  createdOn: string;
  contactPlatform: ContactPlatform;
  contactName: string;
  isActive: boolean;
}
