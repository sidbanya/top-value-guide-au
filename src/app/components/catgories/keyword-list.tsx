import Link from "next/link";
import { Keywords } from "../../types";

interface KeywordListProps {
  Keywords: Keywords[];
  slugName?: string
}

export default function KeywordListById({
    Keywords, slugName
}: KeywordListProps) {
  return (
    <div className="row">
      {Keywords.map((Keyword) => (
        <div key={Keyword.id} className="card m-2 col-12">
          <div className="card-body">
            <div className="card-title"><Link
              className="text-decoration-none text-capitalize"
              href={`/${slugName || 'review'}/best-${Keyword.slug.toLowerCase()}`}
              aria-current="true"
            >
              {Keyword.keyword}
            </Link></div>
            <div className="card-subtitle mb-2 text-body-secondary">{Keyword.description}</div>
          </div>
        </div>

      ))}
    </div>
  );
}
