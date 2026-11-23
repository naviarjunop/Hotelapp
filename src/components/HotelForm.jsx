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

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const err = {};
    const lat = Number(values.latitude);
    const lng = Number(values.longitude);
    const price = Number(values.price);

    if (!values.title.trim()) err.title = 'Title is required';
    else if (values.title.trim().length < 3) err.title = 'Title must be at least 3 characters';

    if (!values.description.trim()) err.description = 'Description is required';

    if (values.latitude === '' || isNaN(lat) || lat < -90 || lat > 90)
      err.latitude = 'Latitude must be between -90 and 90';

    if (values.longitude === '' || isNaN(lng) || lng < -180 || lng > 180)
      err.longitude = 'Longitude must be between -180 and 180';

    if (values.price === '' || isNaN(price) || price <= 0)
      err.price = 'Price must be greater than 0';

    if (!imageFile && !preview) err.image = 'Image is required';
    else if (imageFile && !imageFile.type.startsWith('image/'))
      err.image = 'Only image files are allowed';
    else if (imageFile && imageFile.size > 2 * 1024 * 1024)
      err.image = 'Image must be under 2 MB';

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length === 0) {
      onSubmit({ ...values, imageFile });
    }
  };

  return (
    <form className="hotel-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="image">Image</label>
      <input id="image" type="file" accept="image/*" onChange={handleImage} />
      {preview && <img src={preview} alt="Hotel preview" className="preview" />}
      {errors.image && <p className="error">{errors.image}</p>}

      <label htmlFor="title">Title</label>
      <input id="title" name="title" value={values.title} onChange={handleChange} />
      {errors.title && <p className="error">{errors.title}</p>}

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        rows="4"
        value={values.description}
        onChange={handleChange}
      />
      {errors.description && <p className="error">{errors.description}</p>}

      <div className="row">
        <div>
          <label htmlFor="latitude">Latitude</label>
          <input id="latitude" name="latitude" value={values.latitude} onChange={handleChange} />
          {errors.latitude && <p className="error">{errors.latitude}</p>}
        </div>
        <div>
          <label htmlFor="longitude">Longitude</label>
          <input id="longitude" name="longitude" value={values.longitude} onChange={handleChange} />
          {errors.longitude && <p className="error">{errors.longitude}</p>}
        </div>
      </div>

      <label htmlFor="price">Price</label>
      <input id="price" type="number" name="price" value={values.price} onChange={handleChange} />
      {errors.price && <p className="error">{errors.price}</p>}

      <button type="submit" className="submit-btn">{submitLabel}</button>
    </form>
  );
}

export default HotelForm;