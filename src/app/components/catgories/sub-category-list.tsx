import Link from "next/link";
import { Category } from "../../types";
import { CategoryModel } from "../../model/category";

interface SubCategoryListProps {
  parentId: number;
  parentSlug: string;
}

export default async function SubCategoryList({
  parentId,
  parentSlug
}: SubCategoryListProps) {
  const subCategoryList: Category[] = await CategoryModel.getSubcategories(parentId);
  return (
    <div>
      {subCategoryList.slice(0, 3).map((category) => (
        <div key={category.id}>
          <Link
            href={`/${parentSlug}/${category.slug}`}
            className="list-group-item list-group-item-action d-flex gap-3 py-3"
            aria-current="true"
          >
            <div className="d-flex gap-2 w-100 justify-content-between">
              {category.name} <i className="fa fa-2x fa-arrow-circle-right color-icon"></i>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
