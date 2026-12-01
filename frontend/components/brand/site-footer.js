import Link from 'next/link';

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-wrap site-footer-inner">
        <Link href="/" className="site-footer-mark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/Finance_and_Operations_Signature_CarolinaBlue_White_rgb_h.png"
            alt="UNC Finance and Operations"
            width="474"
            height="150"
          />
        </Link>
        <div className="site-footer-copy">
          <p>
            <strong>Charlotte</strong> is an internal AI workspace for
            University of North Carolina at Chapel Hill Finance and Operations
            employees.
          </p>
          <p>
            <a href="https://www.unc.edu/about/accessibility/">Accessibility</a>
            {" · "}
            <a href="https://www.unc.edu/about/privacy-statement/">Privacy</a>
          </p>
          <p>© {year} University of North Carolina at Chapel Hill</p>
        </div>
      </div>
    </footer>
  );
}
