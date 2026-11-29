import PageHead from "@/components/PageHead";

export const metadata = { title: "Our Location — BloodBee" };

export default function Location() {
  return (
    <>
      <PageHead icon="fa-location-dot" eyebrow="Find Us" title="Our Location & Contact" sub="Reach out anytime — the hive is always buzzing." />
      <section className="location-section honeycomb-bg" style={{ padding: "4rem 0" }}>
        <div className="container location-grid">
          <ul className="location-list" style={{ marginTop: 0 }}>
            <li><div className="ic"><i className="fas fa-location-dot"></i></div><div><b>Head Office</b><span>House 12, Road 5, Habibullah Bahar Blood Donation Club, Dhaka 1209, Bangladesh</span></div></li>
            <li><div className="ic"><i className="fas fa-phone"></i></div><div><b>Hotline</b><span>+880 1XXX-XXXXXX (24/7 Emergency)</span></div></li>
            <li><div className="ic"><i className="fas fa-envelope"></i></div><div><b>Email</b><span>hello@bloodbee.bd</span></div></li>
            <li><div className="ic"><i className="fas fa-clock"></i></div><div><b>Support Hours</b><span>Every day, 8:00 AM – 11:00 PM</span></div></li>
          </ul>
          <div className="location-map">
            <i className="fas fa-map-location-dot"></i>
            <span>Map Embed Placeholder</span>
            <small>Paste your Google Maps embed in app/location/page.js</small>
          </div>
        </div>
      </section>
    </>
  );
}
