// Shared by visible contact details and search-engine business data.
export const mumbaiOfficeAddress = {
  streetAddress: '205, 2nd Floor, Trade Corner, Sakinaka Junction, Saki Vihar Rd, Andheri East',
  addressLocality: 'Mumbai',
  addressRegion: 'Maharashtra',
  postalCode: '400072',
  addressCountry: 'IN',
} as const

export const mumbaiOfficeFullAddress = `${mumbaiOfficeAddress.streetAddress}, ${mumbaiOfficeAddress.addressLocality}, ${mumbaiOfficeAddress.addressRegion} ${mumbaiOfficeAddress.postalCode}`
