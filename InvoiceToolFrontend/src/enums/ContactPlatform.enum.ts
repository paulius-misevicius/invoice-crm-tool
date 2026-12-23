export enum ContactPlatform {
  Facebook = 0,
  Instagram = 1,
  Email = 2,
}

export const CONTACT_PLATFORMS = new Map<ContactPlatform, string>([
  [ContactPlatform.Facebook, "Facebook"],
  [ContactPlatform.Instagram, "Instagram"],
  [ContactPlatform.Email, "Email"],
]);

export const CONTACT_PLATFORMS_OPTIONS = [...CONTACT_PLATFORMS];
