/** Public project facts, grounded in the client website and its existing app tours. */
export const mrBikeDoctor = {
  name: 'Mr Bike Doctor',
  path: '/products/mr-bike-doctor',
  website: 'https://www.mrbikedoctor.com/',
  organizationId: 'https://www.mrbikedoctor.com/#organization',
  websiteId: 'https://www.mrbikedoctor.com/#website',
  customerAppId: 'https://www.mrbikedoctor.com/download#customer-app',
  partnerAppId: 'https://www.mrbikedoctor.com/download#partner-app',
  customerStore: 'https://play.google.com/store/apps/details?id=com.mrbikedoctor.customer',
  title: 'Mr Bike Doctor — Complete Digital Bike Service Platform',
  description: 'A comprehensive digital bike servicing platform developed and technically maintained by SCS Softwares, Indore, under the technical management of Rohan Sahu.',
  assets: '/images/projects/mr-bike-doctor',
} as const;

export const projectBreadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: mrBikeDoctor.name, path: mrBikeDoctor.path },
];

export const projectCapabilities = [
  { title: 'Real-time service tracking', text: 'Customers follow booking status from confirmation through service progress in the app. The public app tour also shows a pickup map.' },
  { title: 'Pickup and drop management', text: 'The customer experience includes pickup and return for services that require a workshop, with pickup status in booking details.' },
  { title: 'OTP verification workflows', text: 'Customer and service partner sign-in use mobile numbers and one-time verification codes, as shown in the existing app tours.' },
  { title: 'Payments and notifications', text: 'The partner app tour documents cash and UPI collection, booking alerts and wallet history. Customer notifications cover booking progress. Payments take place in the apps.' },
];
