import PageHead from "@/components/PageHead";

export const metadata = { title: "Our Location — BloodBee" };

// Habibullah Bahar University College, Shantinagar, Dhaka
const PLACE = "Habibullah Bahar University College, Shantinagar, Dhaka, Bangladesh";
const EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(PLACE)}&ll=23.7404,90.4105&z=16&output=embed`;
const OPEN = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE)}`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(PLACE)}`;

export default function Location() {
  return (
    <>
      <PageHead icon="fa-location-dot" eyebrow="Find Us" title="Our Location & Contact" sub="Reach out anytime — the hive is always buzzing." />
      <section className="location-section honeycomb-bg" style={{ padding: "4rem 0" }}>
        <div className="container location-grid">
          <ul className="location-list" style={{ marginTop: 0 }}>
            <li><div className="ic"><i className="fas fa-location-dot"></i></div><div><b>Head Office</b><span>Habibullah Bahar University College, Shantinagar, Dhaka, Bangladesh</span></div></li>
            <li><div className="ic"><i className="fas fa-phone"></i></div><div><b>Hotline</b><span>+8801919176131 / +880 1302879236 (24/7 Emergency)</span></div></li>
            <li><div className="ic"><i className="fas fa-envelope"></i></div><div><b>Email</b><span>tunazzina1054@gmail.com</span></div></li>
            <li><div className="ic"><i className="fas fa-clock"></i></div><div><b>Support Hours</b><span>Every day, 8:00 AM – 11:00 PM</span></div></li>
          </ul>
          <div>
            <div className="location-map-embed">
              <iframe title="BloodBee location: Habibullah Bahar University College, Dhaka" src={EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
            <div className="bank-actions" style={{ marginTop: ".9rem" }}>
              <a className="btn btn-outline btn-sm" href={OPEN} target="_blank" rel="noopener noreferrer"><i className="fas fa-up-right-from-square"></i> Open in Google Maps</a>
              <a className="btn btn-honey btn-sm" href={DIRECTIONS} target="_blank" rel="noopener noreferrer"><i className="fas fa-route"></i> Get Directions</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}