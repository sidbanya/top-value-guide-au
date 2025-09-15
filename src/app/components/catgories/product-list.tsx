import Link from 'next/link';
import { Product } from '../../types';

interface ReviewListProps {
  reviews: {id: string, name: string}[];
}

export default function ReviewList({ reviews }: ReviewListProps) {
  return (
    <div>
      {reviews.map((product) => (
        <div key={product.id}>
          <Link href={`/review/${product.id}`}>
            <a>{product.name}</a>
          </Link>
        </div>
      ))}
    </div>
  );
}