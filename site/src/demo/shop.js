// A shop that is a bit slow, like a real one.
export const addToCart = () => new Promise((resolve) => { setTimeout(resolve, 1200); });
export const LINK = 'https://example.com/desk-lamp';
