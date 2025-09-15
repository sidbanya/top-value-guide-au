import Link from "next/link";

export  function Header(){
    return (
        <header>
                <div id="header">
                <div className="container">
					<div className="row">
						<div className="col-md-3">
							<div className="header-logo">
							<Link href="/" className="logo">TopValueGuide.com</Link>
							
							</div>
						</div>

					</div>
				</div>
                </div>
        </header>
    );
}