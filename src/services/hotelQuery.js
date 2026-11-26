const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// json-server (temporary API)
export const toApiParams = ({ search, minPrice, maxPrice, page, limit }) => {
  const params = { _page: page, _limit: limit };
  if (search.trim()) params.title_like = escapeRegex(search.trim());
  if (minPrice !== '') params.price_gte = Number(minPrice);
  if (maxPrice !== '') params.price_lte = Number(maxPrice);
  return params;
};

// Real Express API later: replace the function above with this one
// export const toApiParams = ({ search, minPrice, maxPrice, page, limit }) => ({
//   title: search.trim() || undefined,
//   minPrice: minPrice || undefined,
//   maxPrice: maxPrice || undefined,
//   offset: (page - 1) * limit,
//   limit,
// });