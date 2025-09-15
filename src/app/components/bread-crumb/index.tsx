import React from "react";
import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string; // href is optional for the last (active) breadcrumb
};

interface BreadcrumbProps {
  items: BreadcrumbItem[]; // Array of breadcrumb items
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <div id="breadcrumb" className="section">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <ul className="breadcrumb-tree">
              {/* Static Home Link */}
              <li>
                <Link href="/">
                  Home
                </Link>
              </li>

              {/* Dynamic Links */}
              {items.map((item, index) => (
                <li
                  key={index}
                  className={index === items.length - 1 ? "active" : undefined}
                >
                  {item.href ? (
                    <Link href={item.href}>
                      {item.label}
                    </Link>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
