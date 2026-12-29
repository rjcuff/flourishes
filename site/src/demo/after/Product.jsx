import { copied, Flourish, liked, loading, saved } from 'flourishes';
import { addToCart, LINK } from '../shop.js';

export function Product() {
  return (
    <div className="product-buttons">
      <Flourish of={liked} className="felt">Like</Flourish>
      <Flourish of={saved} className="felt">Save</Flourish>
      <Flourish of={copied} className="felt" onClick={() => navigator.clipboard.writeText(LINK)}>Copy link</Flourish>
      <Flourish of={loading} className="felt wide" until={addToCart}>Add to cart</Flourish>
    </div>
  );
}
