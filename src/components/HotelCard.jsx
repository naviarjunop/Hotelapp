import { Link } from 'react-router-dom';

const snippet = (text = '', max = 110) =>
  text.length > max ? text.slice(0, max).trim() + '...' : text;

function HotelCard({ hotel, onDelete }) {
  return (
    <article className="hotel-card">
      <Link to={`/hotel/${hotel.id}`} className="card-img">
        {hotel.image ? (
          <img src={hotel.image} alt={hotel.title} />
        ) : (
          <div className="no-img">No image</div>
        )}
      </Link>

      <div className="card-body">
        <Link to={`/hotel/${hotel.id}`} className="card-title">
          <h3>{hotel.title}</h3>
        </Link>
        <p className="card-desc">{snippet(hotel.description)}</p>
      </div>

      <div className="card-side">
        <p className="card-price">₹{Number(hotel.price).toLocaleString('en-IN')}</p>
        <div className="card-actions">
          <Link to={`/edit/${hotel.id}`} className="btn-edit">Edit</Link>
          <button type="button" className="btn-delete" onClick={() => onDelete(hotel)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;