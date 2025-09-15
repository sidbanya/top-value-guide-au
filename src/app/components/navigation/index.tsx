import Link from "next/link";

export function Navigation() {
  return (
    <nav
      id="navigation"
      aria-label="Navigation"
    >
      <div className="container">
        <button
          className="navbar-toggler collapsed d-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
          aria-controls="navbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="responsive-nav">
          <ul className="main-nav nav navbar-nav flex-row py-2">
            <li className="text-decoration-none">
              <Link href={`/`} className="text-decoration-none">
                Home
              </Link>
            </li>
            <li>
              <Link href={`/categories`} className="text-decoration-none">
                Categories
              </Link>
            </li>
            <li>
              <Link href={`/home-kitchen`} className="text-decoration-none">
                Home & Kitchen
              </Link>
            </li>
            <li>
              <Link href={`/beauty-personal-care/`} className="text-decoration-none">
                Beauty & Personal care
              </Link>
            </li>
            <li>
              <Link href={`/health-household/`} className="text-decoration-none">
              Health & Household
              </Link>
            </li>
            <li className="nav-item text-decoration-none">
              <Link href={`/baby-products/`} className="text-decoration-none">
              Baby Products
              </Link>
            </li>
            <li>
              <Link href={`/pet-supplies/`} className="text-decoration-none">
              Pet Supplies
              </Link>
            </li>
           
          </ul>
        </div>
      </div>
    </nav>
  );
}
