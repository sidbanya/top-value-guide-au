import { SITE_NAME } from "@/app/constants";

export function Hero() {
  return (
    <div className="container col-xxl-8 px-4 py-5">
      <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
        <div className="col-lg-6">
          <img
            src="/img/hero.webp"
            className="d-block mx-lg-auto img-fluid"
            alt={SITE_NAME}
            width="700"
            height="500"
            loading="lazy"
          />
        </div>
        <div className="col-lg-6">
          <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
            {" "}
            Stop Guessing. Start Winning.
          </h1>
          <p className="lead">
            {" "}
            Let’s face it—shopping can be a nightmare with all the options out
            there. But don’t sweat it. We’ve sifted through the noise to bring
            you the top-rated products and brutally honest reviews. No fluff, no
            BS—just the best picks to make your life easier. Ready to shop
            smarter?
          </p>
        </div>
      </div>
    </div>
  );
}
