
export function Disclosure() {
  return (
    <div className="alert alert-warning alert-dismissible fade show shadow-sm rounded" role="alert">
      <strong>Disclosure:</strong> We may earn a commission when you buy through links on our site. 
      <strong>As an Amazon Associate, we earn from qualifying purchases.</strong> 
      This helps keep our reviews free and unbiased.
    </div>
  );
}

export function FooterDisclosure() {
  return (
    <div className="p-3 border border-warning rounded bg-warning text-dark">
      <h6 className="fw-bold mb-2">Affiliate Disclosure</h6>
      <p className="small mb-0">
        We may earn a commission when you buy through links on our site.
        <strong>As an Amazon Associate, we earn from qualifying purchases.</strong>
        This helps keep our content free and unbiased.
      </p>
    </div>
  );
}
