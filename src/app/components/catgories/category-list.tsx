import Link from "next/link";
import { Category } from "../../types";
import SubCategoryList from "./sub-category-list";

export interface CategoryListProps {
  categories: Category[];
}

export async function CategoryList(props: CategoryListProps) {

  
  return (
    <div className="section">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="section-title  pb-2 border-bottom text-center">
              <h3 className="title ">Categories</h3>
            </div>
          </div>
        </div>
        <div className="row">
          {props.categories.map((category) => (
            <div key={category.slug} className="col-md-4 py-2">
              <div className="card shadow-sm">
                <div className="card-body px-0 py-0">
                  <div className="list-group">
                    <div className="text-bg-theme list-group-item d-flex gap-3 py-3">
                      {category.name}
                      <br />
                    </div>
                    <SubCategoryList parentId={category.id} parentSlug={category.slug} />
                    <Link
                      href={`/${category.slug}`}
                      className="list-group-item list-group-item-action d-flex gap-3 py-3"
                      aria-current="true"
                    >
                      <div className="d-flex gap-2 w-100 justify-content-between">
                        View All <i className="fa fa-2x fa-arrow-circle-right color-icon"></i>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
