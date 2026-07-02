export const ROUTES = {
  home: '/',
  login: '/login',
  signup: '/signup',
  listings: '/listings',
  createListing: '/listings/create',
  listingDetail: (id: string) => `/listings/${id}`,
  seller: '/seller',
  orderDetail: (id: string) => `/orders/${id}`,
};
