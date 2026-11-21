import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import HotelCard from '../components/HotelCard';
import ConfirmModal from '../components/ConfirmModal';
import SuccessPopup from '../components/SuccessPopup';
import { fetchHotels, deleteHotel, clearMessage } from '../stores/hotelSlice';

function HotelList() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.hotels);

  const [toDelete, setToDelete] = useState(null);
  const [popup, setPopup] = useState('');
  const closePopup = useCallback(() => setPopup(''), []);

  useEffect(() => {
    dispatch(clearMessage());
    dispatch(fetchHotels());
  }, [dispatch]);

  const confirmDelete = async () => {
    const result = await dispatch(deleteHotel(toDelete.id));
    setToDelete(null);
    if (result.meta.requestStatus === 'fulfilled') {
      setPopup('Hotel deleted successfully');
    }
  };

  return (
    <div>
      <h2 className="page-title">Hotels</h2>

      {loading && <p>Loading hotels...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && list.length === 0 && <p>No hotels found.</p>}

      <div className="hotel-list">
        {list.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} onDelete={setToDelete} />
        ))}
      </div>

      <ConfirmModal
        open={Boolean(toDelete)}
        title="Delete hotel?"
        message={`Are you sure you want to delete "${toDelete?.title}"? This cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />

      <SuccessPopup message={popup} onClose={closePopup} />
    </div>
  );
}

export default HotelList;