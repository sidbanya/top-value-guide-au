import { SITE_NAME } from "@/app/constants";

export default function Information() {
  return (
    <div id="hot-deal" className="section">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="hot-deal">
              <ul className="hot-deal-countdown">
                <li>
                  <div>
                    <h3>2K+</h3>
                    <span>Categories</span>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>1M+</h3>
                    <span>Products</span>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>2M+</h3>
                    <span>People</span>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>1K</h3>
                    <span>Sellers</span>
                  </div>
                </li>
              </ul>
              <h2 className="text-uppercase">{SITE_NAME}</h2>
              <p>Shopping Made Easy with Expert Guidance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
