import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import "./video-packages.css";

const packages = [
  { name: "Basic", price: 999, credits: 600, videos: 12, images: 75 },
  { name: "Creator", price: 2699, credits: 2400, videos: 48, images: 300 },
  { name: "Business", price: 26997, credits: 25500, videos: 510, images: 3187 },
];

const format = (value: number) => value.toLocaleString("en-IN");

export default function VideoPackages({ detailed }: { detailed: boolean }) {
  const { search } = useLocation();
  return (
    <section className="video-packs" id="packages" aria-labelledby="pack-heading">
      <div className="studio-container">
        <div className="pack-heading">
          <div>
            <p className="studio-eyebrow">30-day packages</p>
            <h2 id="pack-heading">Need more videos? <em>Pay less per ad.</em></h2>
          </div>
          {!detailed && (
            <Link className="studio-button" to={`/pricing${search}#packages`}>
              Compare packages <ArrowRight size={16} />
            </Link>
          )}
        </div>
        <p className="pack-intro">Pay once for 30 days. No automatic renewal.</p>
        <div className="pack-grid">
          {packages.map(({ name, price, credits, videos, images }) => (
            <article className={name === "Creator" ? "pack featured-pack" : "pack"} key={name}>
              <h3>{name} {name === "Creator" && <span>Most popular</span>}</h3>
              <p className="pack-price">₹{format(price)} <small>total</small></p>
              <p className="pack-volume">Up to <strong>{videos}</strong> edited video ads</p>
              <p className="pack-rate">≈ ₹{Math.round(price / videos)} per 10-second ad</p>
              {detailed && (
                <>
                  <div className="pack-details">
                    <strong>{format(credits)} credits</strong>
                    <p>Use them for up to {format(videos * 10)} seconds of video ads, {format(images)} image ads or {format(credits)} seconds of AI avatar speech.</p>
                  </div>
                  <a className="studio-button" href={`https://wa.me/917610336917?text=${encodeURIComponent(`Hi Zockto, how can I get the ${name} package for ₹${format(price)}?`)}`}>
                    Ask about {name} on WhatsApp <ArrowUpRight size={16} />
                  </a>
                </>
              )}
            </article>
          ))}
        </div>
        <p className="pack-note">Rates assume you use all credits for fully edited 10-second ads. Longer videos use more credits, so you’ll get fewer ads.</p>
        {detailed && (
          <div className="pack-benefits">
            <h3>Included in every package</h3>
            <ul>
              {["1080p video", "200 AI actors", "Custom avatars", "All templates", "48 languages", "Commercial rights"].map(feature => (
                <li key={feature}><Check size={15} />{feature}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
