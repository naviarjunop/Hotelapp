import { useEffect, useRef, useState } from 'react';
import useDebounce from '../hooks/useDebounce';

function FilterBar({ search, minPrice, maxPrice, onSearch, onApplyPrice, onClear }) {
  const [text, setText] = useState(search);
  const [min, setMin] = useState(minPrice);
  const [max, setMax] = useState(maxPrice);
  const [priceError, setPriceError] = useState('');

  const debounced = useDebounce(text, 500);
  const firstRun = useRef(true);

  // send the search to Redux only after the user stops typing
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    onSearch(debounced);
  }, [debounced, onSearch]);

  const applyPrice = (e) => {
    e.preventDefault();
    if (min !== '' && max !== '' && Number(min) > Number(max)) {
      setPriceError('Min price cannot be greater than max price');
      return;
    }
    setPriceError('');
    onApplyPrice({ minPrice: min, maxPrice: max });
  };

  const handleClear = () => {
    setText('');
    setMin('');
    setMax('');
    setPriceError('');
    onClear();
  };

  return (
    <aside className="filter-panel" aria-label="Search and filters">
      <div>
        <label htmlFor="search">Search by title</label>
        <input
          id="search"
          type="search"
          placeholder="Search hotels..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <form onSubmit={applyPrice} noValidate>
        <h4>Price range</h4>
        <div className="price-row">
          <div>
            <label htmlFor="minPrice">Min</label>
            <input
              id="minPrice"
              type="number"
              min="0"
              placeholder="0"
              value={min}
              onChange={(e) => setMin(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="maxPrice">Max</label>
            <input
              id="maxPrice"
              type="number"
              min="0"
              placeholder="10000"
              value={max}
              onChange={(e) => setMax(e.target.value)}
            />
          </div>
        </div>
        {priceError && <p className="error">{priceError}</p>}
        <button type="submit" className="apply-btn">Apply</button>
      </form>

      <button type="button" className="clear-btn" onClick={handleClear}>
        Clear all
      </button>
    </aside>
  );
}

export default FilterBar;