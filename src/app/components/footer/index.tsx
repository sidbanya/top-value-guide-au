import Link from "next/link";

export function Footer() {
  return (
    <footer id="footer">
      <div className="section">
        <div className="container">
          
          <div className="row">
            <div className="col-md-3 col-xs-6">
              <div className="footer">
                <h3 className="footer-title">About Us</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed
                  do eiusmod tempor incididunt ut.
                </p>
                <ul className="footer-links">
                  <li>
                    <a href="#">
                      <i className="fa fa-map-marker"></i>1734 Stonecoal Road
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fa fa-phone"></i>+021-95-51-84
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fa fa-envelope-o"></i>email@email.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-md-3 col-xs-6">
              <div className="footer">
                <h3 className="footer-title">Categories</h3>
                <ul className="footer-links">
                  <li>
                    <Link
                      href={`/categories`}
                      className="text-decoration-none"
                    >
                      Categories
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/home-kitchen`}
                      className="text-decoration-none"
                    >
                      Home & Kitchen
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/beauty-personal-care/`}
                      className="text-decoration-none"
                    >
                      Beauty & Personal care
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/health-household/`}
                      className="text-decoration-none"
                    >
                      Health & Household
                    </Link>
                  </li>
                  <li className="nav-item text-decoration-none">
                    <Link
                      href={`/baby-products/`}
                      className="text-decoration-none"
                    >
                      Baby Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/pet-supplies/`}
                      className="text-decoration-none"
                    >
                      Pet Supplies
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-md-3 col-xs-6">
              <div className="footer">
                <h3 className="footer-title">Information</h3>
                <ul className="footer-links">
                  <li>
                    <Link href={`/about-us`} className="text-decoration-none">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href={`/contact-us`} className="text-decoration-none">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/privacy-policy`}
                      className="text-decoration-none"
                    >
                      Privacy Policy
                    </Link>
                  </li>

                  <li>
                    <Link
                      href={`/terms-and-conditions`}
                      className="text-decoration-none"
                    >
                      Terms &amp; Conditions
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/frequently-asked-questions`}
                      className="text-decoration-none"
                    >
                      Frequently Asked Questions
                    </Link>
                  </li>
                  <li>
                    <Link href={`/disclaimer`} className="text-decoration-none">
                      Disclaimer
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-md-3 col-xs-6">
              <div className="footer">
                <h3 className="footer-title">Shopping Tools</h3>
                <ul className="footer-links">
                  <li>
                    <Link href={`/help`} className="text-decoration-none">
                      Help
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="bottom-footer" className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <ul className="footer-payments">
                <li>
                  <i className="fa fa-cc-visa"></i>
                </li>
                <li>
                  <i className="fa fa-credit-card"></i>
                </li>
                <li>
                  <i className="fa fa-cc-paypal"></i>
                </li>
                <li>
                  <i className="fa fa-cc-mastercard"></i>
                </li>
                <li>
                  <i className="fa fa-cc-discover"></i>
                </li>
                <li>
                  <i className="fa fa-cc-amex"></i>
                </li>
              </ul>

              <span className="copyright">
                Copyright © 2025 All rights reserved
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
