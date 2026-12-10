type Page = "home" | "village" | "schemes" | "services" | "tax" | "certificates";
type NavbarProps = { page: Page; onNavigate: (page: Page) => void };

export default function Navbar({ page, onNavigate }: NavbarProps) {
  return (
    <nav className="dashboard-nav" aria-label="Main navigation">
      <a className={page === "home" ? "active" : ""} href="#home" onClick={(event) => { event.preventDefault(); onNavigate("home"); }}>⌂ <span>मुख्यपृष्ठ</span></a>
      <a className={page === "village" ? "active" : ""} href="#village-info" onClick={(event) => { event.preventDefault(); onNavigate("village"); }}>गावाची माहिती</a>
      <details className="nav-services">
        <summary>सेवा</summary>
        <div className="nav-services-menu">
          <a className={page === "schemes" ? "active" : ""} href="#government-schemes" onClick={(event) => { event.preventDefault(); onNavigate("schemes"); event.currentTarget.closest("details")?.removeAttribute("open"); }}>शासकीय योजना</a>
          <a className={page === "services" ? "active" : ""} href="#service-applications" onClick={(event) => { event.preventDefault(); onNavigate("services"); event.currentTarget.closest("details")?.removeAttribute("open"); }}>सेवा व अर्ज</a>
          <a className={page === "certificates" ? "active" : ""} href="#certificates-page" onClick={(event) => { event.preventDefault(); onNavigate("certificates"); event.currentTarget.closest("details")?.removeAttribute("open"); }}>दाखले</a>
        </div>
      </details>
      <a className={`nav-tax-payment${page === "tax" ? " active" : ""}`} href="#tax-payment" onClick={(event) => { event.preventDefault(); onNavigate("tax"); }}>कर भरणा</a>
    </nav>
  );
}



