import { Perfume, useCart } from "../../../Context/CardContext";

export default function PerfumeCard({ perfume }: { perfume: Perfume }) {
  const { addToCart } = useCart();

  return (
    <div>
      <img src={perfume.image} alt={perfume.name} />
      <h2>{perfume.name}</h2>
      <p>{perfume.gender}</p>
      <p>${perfume.price}</p>
      <button
        onClick={() =>
          addToCart({
            uid: perfume.uid,
            name: perfume.name,
            price: perfume.price,
            gender: perfume.gender,
            image: perfume.image,
            description: perfume.description,
          })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}
