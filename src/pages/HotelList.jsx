import { useEffect, useMemo, useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import HotelCard from '../components/HotelCard';
import ConfirmModal from '../components/ConfirmModal';
import SuccessPopup from '../components/SuccessPopup';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import { fetchHotels, deleteHotel, clearMessage } from '../stores/hotelSlice';
import { setSearch, setPriceRange, setPage, resetFilters } from '../stores/filterSlice';
import { toApiParams } from '../services/hotelQuery';


function HotelList() {
  const dispatch = useDispatch();
  const { list, total, loading, error } = useSelector((state) => state.hotels);
  const filters = useSelector((state) => state.filters);

  const [toDelete, setToDelete] = useState(null);
  const [popup, setPopup] = useState('');
  const closePopup = useCallback(() => setPopup(''), []);

  const params = useMemo(() => toApiParams(filters), [filters]);

  // fetch again whenever search, price or page changes
  useEffect(() => {
    dispatch(clearMessage());
    dispatch(fetchHotels(params));
  }, [dispatch, params]);

  const handleSearch = useCallback((text) => dispatch(setSearch(text)), [dispatch]);
  const handlePrice = useCallback((range) => dispatch(setPriceRange(range)), [dispatch]);
  const handleClear = useCallback(() => dispatch(resetFilters()), [dispatch]);
  const handlePage = useCallback(
    (page) => {
      dispatch(setPage(page));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [dispatch]
  );

  const totalPages = Math.max(1, Math.ceil(total / filters.limit));

  const confirmDelete = async () => {
    const wasOnlyItem = list.length === 1 && filters.page > 1;
    const result = await dispatch(deleteHotel(toDelete.id));
    setToDelete(null);
    if (result.meta.requestStatus === 'fulfilled') {
      setPopup('Hotel deleted successfully');
      if (wasOnlyItem) dispatch(setPage(filters.page - 1));
      else dispatch(fetchHotels(params)); // refresh the page and the total
    }
  };

  return (
    <div>
            <Helmet>
        <title>Hotels | Hotel App</title>
        <meta name="description" content="Browse, search and filter hotels by name and price." />
      </Helmet>
                <div className="hotel-list">
            {list.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} onDelete={setToDelete} />
            ))}
          </div>
      <h2 className="page-title">Hotels</h2>

      <div className="list-layout">
        <FilterBar
          search={filters.search}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onSearch={handleSearch}
          onApplyPrice={handlePrice}
          onClear={handleClear}
        />

        <section>
          <p className="result-count">
            {total} {total === 1 ? 'hotel' : 'hotels'} found
          </p>

          {loading && <p>Loading hotels...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && list.length === 0 && (
            <p>No hotels found. Try changing your search or filters.</p>
          )}

          <div className="hotel-list">
            {list.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} onDelete={setToDelete} />
            ))}
          </div> 

          <Pagination page={filters.page} totalPages={totalPages} onPageChange={handlePage} />
        </section>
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