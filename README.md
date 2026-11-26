# Hotel List App

A single page application for managing hotels (add, edit, delete, search, filter and view on a map).

## Tech stack
- React 19 + Vite
- Redux Toolkit (state and async API calls)
- React Router (SPA routing)
- React Helmet Async (SEO meta tags)
- Leaflet and react-leaflet (map)
- Axios, plain CSS

## Features
- Add and edit hotel with one reusable form (image preview and validation)
- Card list with search by title, price range filter and pagination
- Delete with confirmation modal and success popup
- Detail page with map (latitude and longitude) and browser Geolocation
- Responsive layout and image alt text

## Setup
1. Install packages: `npm install`
2. Start the mock API (port 5000): `npx json-server --watch db.json --port 5000`
3. Start the app in another terminal: `npm run dev`
4. Open the URL printed in the terminal (usually http://localhost:5173)

## Folder structure
src/
  components/  reusable UI (HotelForm, HotelCard, FilterBar, Pagination, modals, map)
  pages/       HotelList, HotelFormPage, HotelDetail
  stores/      Redux slices (hotels, filters) and store
  services/    API client and query helpers
  hooks/       useDebounce

## Connecting the real backend
- `src/services/api.js`: change `baseURL` to the Express API (for example http://localhost:5000/api)
- `src/services/hotelQuery.js`: switch to the `offset` and `limit` version
- `src/stores/hotelSlice.js`: in `buildPayload`, send `FormData` with the image file instead of base64