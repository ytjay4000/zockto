import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { StudioCreateButton } from "./StudioChrome";
import "./video-packages.css";

const packages = [
  { name: "Basic", price: 999, credits: 600, videos: 12, images: 75 },
  { name: "Creator", price: 2699, credits: 2400, videos: 48, images: 300 },
  { name: "Business", price: 26997, credits: 25500, videos: 510, images: 3187 },
];

const format = (value: number) => value.toLocaleString("en-IN");

export default function VideoPackages({ detailed }: { detailed: boolean }) {
  const { search } = useLocation();
  if (detailed) return <PlanComparison />;
  return (
    <section className="video-packs" id="packages" aria-labelledby="pack-heading">
      <div className="studio-container">
        <div className="pack-heading">
          <div>
            <p className="studio-eyebrow">30-day packages</p>
            <h2 id="pack-heading">Need more videos? <em>Pay less per ad.</em></h2>
          </div>
          <Link className="studio-button" to={`/pricing${search}#packages`}>
            Compare packages <ArrowRight size={16} />
          </Link>
        </div>
        <p className="pack-intro">Pay once for 30 days. No automatic renewal.</p>
        <div className="pack-grid">
          {packages.map(({ name, price, videos }) => (
            <article className={name === "Creator" ? "pack featured-pack" : "pack"} key={name}>
              <h3>{name} {name === "Creator" && <span>Most popular</span>}</h3>
              <p className="pack-price">₹{format(price)} <small>total</small></p>
              <p className="pack-volume">Up to <strong>{videos}</strong> edited video ads</p>
              <p className="pack-rate">≈ ₹{Math.round(price / videos)} per 10-second ad</p>
            </article>
          ))}
        </div>
        <p className="pack-note">Rates assume you use all credits for fully edited 10-second ads. Longer videos use more credits, so you’ll get fewer ads.</p>
      </div>
    </section>
  );
}

const trialFeatures = [
  "75 credits (no expiry)", "Fully edited video", "3 free image ads",
  "HD quality", "Limited templates", "48 languages", "Commercial usage rights", "WhatsApp support",
];

const commonFeatures = [
  "1080p quality", "200 Natural AI Actors", "Use your custom avatar",
  "Access to all templates", "48 languages", "Commercial rights",
];

function Features({ items }: { items: string[] }) {
  return (
    <ul className="plan-features">
      {items.map(item => <li key={item}><Check size={15} aria-hidden />{item}</li>)}
    </ul>
  );
}

function TrialCard() {
  return (
    <article className="plan-card">
      <h3>Trial Plan <span>One-time</span></h3>
      <p className="plan-amount">₹199</p>
      <p className="plan-term">One-time payment · No subscription or autopay</p>
      <StudioCreateButton placement="offer_cta_click">Get Trial — ₹199</StudioCreateButton>
      <strong>75 credits</strong>
      <div className="plan-usage">
        <h4>What this gets you</h4>
        <p>1 fully edited video ad</p>
        <strong>3 free image ads</strong>
        <p>Full commercial rights</p>
      </div>
      <Features items={trialFeatures} />
      <div className="plan-promise">
        <Link to="/terms-of-service#refund-policy">7-day money-back guarantee</Link>
        <p>Don’t like your video? Contact us within 7 days of purchase for a full refund.</p>
      </div>
    </article>
  );
}

function PackageCard({ plan, yearly }: { plan: typeof packages[number]; yearly: boolean }) {
  const { name, price, credits, videos, images } = plan;
  const creator = name === "Creator";
  const monthly = yearly ? price * 0.8 : price;
  const features = name === "Basic"
    ? [...commonFeatures.slice(0, 3), "Up to 30s per video", ...commonFeatures.slice(3)]
    : [creator ? "Everything in Basic" : "Everything in Creator", ...commonFeatures];
  const limits = [
    [videos * 10, "seconds of video ads"],
    [videos, "fully edited video ads"],
    [images, "image ads"],
    [credits, "seconds of AI avatar talking"],
  ] as const;
  const message = `Hi Zockto, how can I get the ${yearly ? "yearly" : "monthly"} ${name} package?`;

  return (
    <article className={creator ? "plan-card popular-plan" : "plan-card"}>
      {creator && <span className="plan-ribbon">Most popular</span>}
      <h3>{name} Plan</h3>
      <p className="plan-amount">₹{format(Math.round(monthly))}<small>/mo</small></p>
      <p className="plan-term">{yearly ? `Estimated ₹${format(Math.round(monthly * 12))} per year` : "One-time, 30-day validity"}</p>
      <a className="studio-button" href={`https://wa.me/917610336917?text=${encodeURIComponent(message)}`}>
        Get {name}
      </a>
      <strong>{format(credits)} credits per month</strong>
      <div className="plan-rates">
        <span>₹{Math.round(monthly / videos)} per video</span>
        <span>₹{(monthly / credits).toFixed(2)} per credit</span>
      </div>
      <div className="plan-usage">
        <h4>What this gets you</h4>
        {limits.map(([amount, label]) => (
          <p key={label}>Up to <strong>{format(amount)}</strong> {label}</p>
        ))}
      </div>
      <Features items={features} />
    </article>
  );
}

function PlanComparison() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="packages" className="plan-comparison studio-container" aria-label="Compare video ad plans">
      <div className="plan-promise">
        <ShieldCheck size={40} aria-hidden />
        <div>
          <h4>7-day money-back guarantee</h4>
          <h2>Love your video, or your money back.</h2>
          <p>Not happy with your first video? Tell us within 7 days of your trial purchase and we’ll refund your payment in full.</p>
          <Link to="/contact">Contact support ↗</Link>
          <Link to="/terms-of-service#refund-policy">Refund policy</Link>
        </div>
      </div>
      <div className="plan-period" role="group" aria-label="Billing period">
        <button aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
        <button aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly <span>Save 20%</span></button>
      </div>
      <div className="plan-grid">
        <TrialCard />
        {packages.map(plan => <PackageCard key={plan.name} plan={plan} yearly={yearly} />)}
      </div>
      <p className="pack-note">Package rates assume all credits go toward 10-second video ads. Each usage limit shows what you can make using all credits for that format. Package buttons open WhatsApp.</p>
    </section>
  );
}
