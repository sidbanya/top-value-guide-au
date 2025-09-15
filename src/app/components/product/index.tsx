import { ProductWithInsights } from "@/app/types";
import { Star } from "lucide-react";
import BadgeList from "../badge-list";
import { ScoreGauge } from "../score-gauge";
import { extractImageName } from "@/app/utilities/extract-image-name";
import { AMAZON_ASSOCIATE_TAG } from "@/app/constants";

interface ProductListProps {
  products: ProductWithInsights[];
}



const ProductCard = ({ product }: { product: ProductWithInsights }) => {
  const image = extractImageName(product.image_url!)

  return (
    <div className="row justify-content-center mb-4">
      <div className="col-12">
        <div className="card border rounded-3 shadow-sm">
          <div className="row g-0 flex-column flex-md-row">

            {/* Product image */}
            <div className="col-md-3 text-center p-3">
              <img
                src={String(`/img/${image}`)}
                alt={String(product.title)}
                className="img-fluid rounded"
                style={{ maxHeight: "200px", objectFit: "contain" }}
              />
            </div>

            {/* Details */}
            <div className="col-md-6 p-3">
              <h3 className="h5">{product.title}</h3>
              {product.brand && (
                <p className="mb-1 text-muted">Brand: {product.brand}</p>
              )}
              <p className="mb-1">
                Reviews: {product.reviews_count} | Rating:{" "}
                {Array.from(
                  { length: Math.round(product.rating) },
                  (_, i) => (
                    <Star key={i} size={16} className="star-icon text-warning" />
                  )
                )}
              </p>
              <BadgeList badges={product.badgesApplied.join(",")} />
              {product.bought_past_month && (
                <p className="text-muted small mb-0">
                  {product.bought_past_month} sold this month
                </p>
              )}
            </div>

            {/* Score & CTAs */}
            <div className="col-md-3 p-3 d-flex flex-column align-items-start justify-content-center">
              <h5 className="text-center px-5">Product Score</h5>
              <div className="gauge"><ScoreGauge score={product.insightsScore} /></div>
              <a
                href={`${product.url}?tag=${AMAZON_ASSOCIATE_TAG}`}
                target="_blank"
                rel="nofollow"
                className="btn view-on-amazon-button w-100 mb-2"
              >
                View on Amazon
              </a>
              <a
                href={`/product/${product.asin}`}
                className="btn view-product-button w-100 btn-sm"
              >
                View Detailed Product
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};




export default function ProductList({ products }: ProductListProps) {
  if (!products?.length) {
    return <div className="p-4 text-center text-gray-500">No products found</div>;
  }
  return (
    <div className="space-y-4">
      {products.map((product) => (
        <ProductCard key={product.asin || product.title} product={product} />
      ))}
    </div>
  );
}