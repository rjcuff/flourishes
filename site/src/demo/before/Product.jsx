import { useState } from 'react';
import { addToCart, LINK } from '../shop.js';

export function Product() {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  function copyLink() {
    navigator.clipboard.writeText(LINK);
  }
  async function buy() {
    try {
      await addToCart();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="product-buttons">
      <button type="button" className="plain" onClick={() => setIsLiked(!isLiked)}>{isLiked ? 'Unlike' : 'Like'}</button>
      <button type="button" className="plain" onClick={() => setIsSaved(!isSaved)}>{isSaved ? 'Unsave' : 'Save'}</button>
      <button type="button" className="plain" onClick={copyLink}>Copy link</button>
      <button type="button" className="plain wide" onClick={buy}>Add to cart</button>
    </div>
  );
}
