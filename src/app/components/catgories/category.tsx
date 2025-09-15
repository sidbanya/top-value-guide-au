import Link from "next/link";
import { Category } from "../../types";

interface SubCategoryListProps {
  categories: Category[];
  slugName?: string
}

export default function SubCategoryListById({
  categories, slugName
}: SubCategoryListProps) {
  return (
    <div className="row">
      {categories.map((category) => (
        <div key={category.id} className="card m-2 col-md-3">
          <div className="card-body">
            <div className="card-title"><Link
              className="text-decoration-none"
              href={`/${slugName}/${category.slug}`}
              aria-current="true"
            >
              {category.name}
            </Link></div>
            <div className="card-subtitle mb-2 text-body-secondary">{category.description}</div>
          </div>
        </div>

      ))}
    </div>
  );
}
