import { useParams } from 'react-router-dom';
import HotelForm from '../components/HotelForm';

function HotelFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const handleSubmit = (data) => {
    console.log(isEdit ? 'UPDATE' : 'CREATE', data); // real API call on Day 3
  };

  return (
    <div>
      <h2>{isEdit ? 'Edit Hotel' : 'Add Hotel'}</h2>
      <HotelForm onSubmit={handleSubmit} submitLabel={isEdit ? 'Update' : 'Add Hotel'} />
    </div>
  );
}

export default HotelFormPage;