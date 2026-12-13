const products = [
  { id: 'cologne', name: 'Unisex Cologne', ratings: '4.0', quantity: 0 },
  { id: 'iwatch', name: 'Apple iWatch', ratings: '3.5', quantity: 0 },
  { id: 'mug', name: 'Unique Mug', ratings: '4.5', quantity: 0 },
  { id: 'wallet', name: 'Mens Wallet', ratings: '4.0', quantity: 0 }
].map((product) => ({
  ...product,
  image: process.env.PUBLIC_URL + '/products/' + product.id + '.jpg'
}));

export default products;
