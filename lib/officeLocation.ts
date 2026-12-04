export const OFFICE_ADDRESS =
  "Office G, 2nd Floor, Eagle Plaza, AKM Fazal-ul-Haq Road, Block G (G 7/3), Blue Area, Islamabad";

// Google Maps coordinates for the Eagle Plaza building.
export const OFFICE_COORDINATES = [33.71543685, 73.07126405] as const;

export const OFFICE_MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(OFFICE_COORDINATES.join(","));
