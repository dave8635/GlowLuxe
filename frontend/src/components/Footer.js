import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <h3>✦ GlowLuxe</h3>
          <p>Premium cosmetics for the modern you.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <p>Skincare</p><p>Makeup</p><p>Fragrance</p>
        </div>
        <div>
          <h4>Customer Care</h4>
          <p>Contact Us</p><p>Shipping</p><p>Returns</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 GlowLuxe Cosmetics. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;