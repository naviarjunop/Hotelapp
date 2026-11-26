import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import HotelMap from '../components/HotelMap';
import { fetchHotelById, clearSelected } from '../stores/hotelSlice';

// distance between two coordinates in km (haversine formula)
const distanceKm = (a, b) => {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

function HotelDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected, loading, error } = useSelector((state) => state.hotels);

  const [user, setUser] = useState(null);
  const [geoError, setGeoError] = useState('');
  const [geoLoading, setGeoLoading] = useState(false);

  useEffect(() => {
    dispatch(clearSelected());
    dispatch(fetchHotelById(id));
  }, [dispatch, id]);

  const locate = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by this browser');
      return;
    }
    setGeoLoading(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUser({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoLoading(false);
      },
      (err) => {
        setGeoError(
          err.code === 1 ? 'Location permission was denied' : 'Could not get your location'
        );
        setGeoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // wait until the hotel for THIS id has loaded
  if (!selected || String(selected.id) !== String(id)) {
    return (
      <div>
        <Helmet>
          <title>Hotel details | Hotel App</title>
        </Helmet>
        {error ? <p className="error">{error}</p> : <p>{loading ? 'Loading hotel...' : ''}</p>}
        <Link to="/" className="back-link">← Back to hotels</Link>
      </div>
    );
  }

  const hotel = selected;
  const lat = Number(hotel.latitude);
  const lng = Number(hotel.longitude);
  const hasLocation = Number.isFinite(lat) && Number.isFinite(lng);
  const shortDesc = (hotel.description || '').slice(0, 155);
  const price = Number(hotel.price).toLocaleString('en-IN');

  return (
    <article className="detail">
      <Helmet>
        <title>{`${hotel.title} | Hotel App`}</title>
        <meta name="description" content={shortDesc} />
        <meta property="og:title" content={hotel.title} />
        <meta property="og:description" content={shortDesc} />
        {hotel.image && !hotel.image.startsWith('data:') && (
          <meta property="og:image" content={hotel.image} />
        )}
      </Helmet>

      <Link to="/" className="back-link">← Back to hotels</Link>

      <div className="detail-top">
        {hotel.image ? (
          <img className="detail-img" src={hotel.image} alt={`${hotel.title} hotel`} />
        ) : (
          <div className="detail-img no-img">No image</div>
        )}

        <div className="detail-info">
          <h2>{hotel.title}</h2>
          <p className="detail-price">₹{price} <span>per night</span></p>
          <p className="detail-desc">{hotel.description}</p>
          <p className="detail-coords">
            Latitude: {hotel.latitude} | Longitude: {hotel.longitude}
          </p>
          <Link to={`/edit/${hotel.id}`} className="btn-edit">Edit hotel</Link>
        </div>
      </div>

      <section className="detail-map">
        <h3>Location</h3>
        {hasLocation ? (
          <>
            <HotelMap lat={lat} lng={lng} title={hotel.title} user={user} />

            <div className="geo-row">
              <button type="button" className="apply-btn geo-btn" onClick={locate} disabled={geoLoading}>
                {geoLoading ? 'Finding you...' : 'Show my location'}
              </button>
              {user && (
                <span>
                  You are about {distanceKm(user, { lat, lng }).toFixed(1)} km from this hotel
                </span>
              )}
            </div>
            {geoError && <p className="error">{geoError}</p>}
          </>
        ) : (
          <p className="error">This hotel has no valid coordinates.</p>
        )}
      </section>
    </article>
  );
}

export default HotelDetail;