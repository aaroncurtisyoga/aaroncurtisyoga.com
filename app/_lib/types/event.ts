export interface CreateEventData {
  title: string;
  startDateTime: string;
  endDateTime: string;
  price?: string;
  isFree?: boolean;
  /** Category ids. At least one. */
  categories: string[];
  location: {
    name: string;
    formattedAddress: string;
    placeId: string;
    lat?: number | null;
    lng?: number | null;
  };
  description?: string;
  maxAttendees?: number;
  imageUrl?: string;
  isHostedExternally: boolean;
  externalRegistrationUrl?: string;
}

export interface UpdateEventData {
  id?: string;
  title?: string;
  startDateTime?: string;
  endDateTime?: string;
  price?: string;
  isFree?: boolean;
  /** Category ids. When given, replaces the event's whole set. */
  categories?: string[];
  location?: {
    name?: string;
    formattedAddress?: string;
    placeId?: string;
    lat?: number;
    lng?: number;
  };
  description?: string;
  maxAttendees?: number;
  imageUrl?: string;
  isHostedExternally?: boolean;
  externalRegistrationUrl?: string;
}

export interface SyncEventData {
  title: string;
  startDateTime: string | Date;
  endDateTime: string | Date;
  sourceType: string;
  sourceId: string;
  externalUrl: string;
  isExternal: boolean;
  lastSynced: Date;
  locationId: string;
  categoryId: string;
  isFree: boolean;
  isHostedExternally: boolean;
  price: string;
  description: string;
  isActive: boolean;
}
