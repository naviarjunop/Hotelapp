import { useState } from 'react';

const emptyValues = {
  title: '',
  description: '',
  latitude: '',
  longitude: '',
  price: '',
};

function HotelForm({ initialData = null, onSubmit, submitLabel = 'Save' }) {
  const [values, setValues] = useState(
    initialData
      ? {
          title: initialData.title ?? '',
          description: initialData.description ?? '',
          latitude: initialData.latitude ?? '',
          longitude: initialData.longitude ?? '',
          price: initialData.price ?? '',
        }
      : emptyValues
  );
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(initialData?.image || '');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });

  };