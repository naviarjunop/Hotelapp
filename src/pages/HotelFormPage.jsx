import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import HotelForm from '../components/HotelForm';
import { Helmet } from 'react-helmet-async';
import {
  createHotel,
  updateHotel,
  fetchHotelById,
  clearSelected,
  clearMessage,
} from '../stores/hotelSlice';

function HotelFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selected, loading, error } = useSelector((state) => state.hotels);

  useEffect(() => {
    dispatch(clearMessage());
    if (isEdit) dispatch(fetchHotelById(id));
    else dispatch(clearSelected());
  }, [dispatch, id, isEdit]);

  const handleSubmit = async (data) => {
    const action = isEdit
      ? updateHotel({ id, data: { ...data, image: selected?.image } })
      : createHotel(data);
    const result = await dispatch(action);
    if (result.meta.requestStatus === 'fulfilled') navigate('/');
  };

  if (isEdit && !selected) {
    return <p>{error || 'Loading hotel...'}</p>;
  }

  return (
    <div>
      <Helmet>
        <title>{isEdit ? 'Edit hotel | Hotel App' : 'Add hotel | Hotel App'}</title>
        <meta name="description" content="Add or edit hotel details." />
      </Helmet>

      <h2>{isEdit ? 'Edit Hotel' : 'Add Hotel'}</h2>
      ...
      <h2>{isEdit ? 'Edit Hotel' : 'Add Hotel'}</h2>
      {error && <p className="error">{error}</p>}
      <HotelForm
        key={selected?.id ?? 'new'}
        initialData={isEdit ? selected : null}
        onSubmit={handleSubmit}
        submitLabel={loading ? 'Saving...' : isEdit ? 'Update' : 'Add Hotel'}
      />
    </div>
  );
}

export default HotelFormPage;
