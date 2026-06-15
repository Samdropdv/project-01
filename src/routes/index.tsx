import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Truck, ShieldCheck, RotateCcw, Star, Minus, Plus, ChevronRight, X } from "lucide-react";
import p1 from "@/assets/product/p1.jpeg.asset.json";
import p2 from "@/assets/product/p2.jpeg.asset.json";
import p3 from "@/assets/product/p3.jpeg.asset.json";
import p4 from "@/assets/product/p4.jpeg.asset.json";
import p5 from "@/assets/product/p5.jpeg.asset.json";
import p6 from "@/assets/product/p6.jpeg.asset.json";
import p7 from "@/assets/product/p7.jpeg.asset.json";
import trioGlass from "@/assets/product/trio-glass.jpeg.asset.json";
import sizeChart from "@/assets/size-chart.png.asset.json";
import logoImg from "@/assets/aurelia-logo.png";
const heroImg = p1.url;
const trioImg = trioGlass.url;
const lifestyleImg = p3.url;
const detailImg = p4.url;
const gallerySources = [p1.url, p2.url, p3.url, p4.url, p5.url, p6.url, p7.url];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "3-Pack Women's Premium Flared Jeans — Aurelia London" },
      {
        name: "description",
        content:
          "Shop the Aurelia London 3-Pack Women's Premium Flared Jeans. Leg-lengthening fit, premium denim, tracked UK delivery. Was £139.99, now £49.99.",
      },
      { property: "og:title", content: "3-Pack Premium Flared Jeans — Aurelia London" },
      { property: "og:description", content: "Flattering leg-lengthening flared jeans in a 3-pack bundle. £49.99 with tracked UK delivery." },
      { property: "og:image", content: heroImg },
      { property: "og:type", content: "product" },
    ],
  }),
  component: ProductPage,
});

const sizes = ["XS", "S", "M", "L", "XL", "2XL"];
const CHECKOUT_URL = "https://aurelialondon.shop/cart/62349915554122:1";

const allReviews: { n: string; l: string; t: string; q: string; d: string; s?: number }[] = [
  { n: "Sophie R.", l: "Manchester", t: "The most flattering jeans I own", q: "Honestly the most flattering jeans I own. I've already worn all three pairs this week. Sizing was spot on and delivery was quick.", d: "2 days ago" },
  { n: "Emma W.", l: "London", t: "Makes my legs look longer", q: "I'm 5'3 and these genuinely make my legs look longer. The fabric feels expensive and the stitching is well done.", d: "1 week ago" },
  { n: "Charlotte H.", l: "Edinburgh", t: "Came back for a second bundle", q: "Bought one bundle, came back for a second. Perfect with boots, trainers, anything. Highly recommend.", d: "2 weeks ago" },
  { n: "Olivia M.", l: "Bristol", t: "Beautiful denim quality", q: "The denim has a lovely weight to it — not too thin, not too stiff. All three pairs washed perfectly without fading.", d: "3 weeks ago" },
  { n: "Hannah K.", l: "Leeds", t: "True to size and so comfy", q: "Ordered a M and the fit was exactly right. So comfortable I wore them on a long train journey with no issues.", d: "3 weeks ago" },
  { n: "Amelia S.", l: "Birmingham", t: "Best bundle value I've seen", q: "Three pairs for under £50 and they look more expensive than jeans I've paid £80 for. Genuinely impressed.", d: "1 month ago" },
  { n: "Isla T.", l: "Glasgow", t: "Flares are back and I'm here for it", q: "Pairs beautifully with my ankle boots. Got compliments at work the first day I wore the dark wash.", d: "1 month ago" },
  { n: "Grace P.", l: "Liverpool", t: "Hugs in all the right places", q: "High-waisted and snug at the waist without digging in. Flare from the knee is so flattering.", d: "1 month ago" },
  { n: "Lily C.", l: "Nottingham", t: "Delivery was super fast", q: "Arrived in three days with tracked shipping. Packaging was lovely too. Will be ordering again.", d: "1 month ago" },
  { n: "Mia D.", l: "Sheffield", t: "Replaced all my old jeans", q: "Donated three pairs of old jeans after getting this bundle. These are now my everyday go-to.", d: "1 month ago" },
  { n: "Ella J.", l: "Cardiff", t: "Perfect for the office", q: "Smart enough for the office with a blazer, relaxed enough for the weekend with a tee. Versatile wardrobe staple.", d: "2 months ago" },
  { n: "Ava B.", l: "Newcastle", t: "Quality stitching", q: "Inspected all three pairs before wearing — stitching is even and reinforced at the stress points. Built to last.", d: "2 months ago" },
  { n: "Zoe L.", l: "Brighton", t: "Lengthens my legs so much", q: "I'm petite (5'2) and these honestly make me look taller. The flare just balances everything beautifully.", d: "2 months ago" },
  { n: "Freya N.", l: "Oxford", t: "Lovely colour selection", q: "The three washes work for every occasion. Light for summer, mid for everyday, dark for evenings out.", d: "2 months ago" },
  { n: "Daisy O.", l: "Cambridge", t: "My new uniform", q: "I've basically been living in these. Comfortable for the school run and put-together for meetings.", d: "2 months ago" },
  { n: "Rosie A.", l: "York", t: "Stretchy but holds shape", q: "Just enough stretch for comfort but they don't bag out at the knees after a full day of wear.", d: "2 months ago" },
  { n: "Poppy F.", l: "Bath", t: "Flattering on my curves", q: "I'm a curvy size L and these are so flattering. The high rise gives lovely shape without squeezing.", d: "3 months ago" },
  { n: "Sienna G.", l: "Cheltenham", t: "Highly recommend", q: "Bought as a treat and ended up gifting one pair to my sister. She immediately ordered her own bundle.", d: "3 months ago" },
  { n: "Phoebe E.", l: "Norwich", t: "Worth every penny", q: "I was sceptical at the price but the quality genuinely surprised me. Aurelia has earned a returning customer.", d: "3 months ago" },
  { n: "Maya V.", l: "Southampton", t: "Returns process was easy", q: "Sized up by mistake on one pair, exchange was painless and free. Customer service was lovely.", d: "3 months ago" },
  { n: "Eva H.", l: "Reading", t: "So many compliments", q: "Three friends asked where I got them in one week. Sent them all the link. Bundle is genuinely brilliant.", d: "3 months ago" },
  { n: "Nora W.", l: "Plymouth", t: "Comfortable from day one", q: "No awkward break-in period — soft from the first wear. Already washed twice and still look brand new.", d: "4 months ago" },
  { n: "Iris Q.", l: "Aberdeen", t: "Elegant flared cut", q: "The flare is just right — not overly dramatic, but enough to feel modern. Pairs perfectly with heels.", d: "4 months ago" },
];



function TrustStars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`w-5 h-5 flex items-center justify-center ${i < rating ? "bg-[#00B67A]" : "bg-muted"}`}
        >
          <Star className="w-3 h-3 fill-white text-white" strokeWidth={0} />
        </span>
      ))}
    </div>
  );
}

function ProductPage() {
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItem, setCartItem] = useState<{ size: string; qty: number } | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [visibleReviews, setVisibleReviews] = useState(5);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const gallery = gallerySources;

  const handleAddToBag = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    setCartItem({ size, qty });
    setCartOpen(true);
  };

  const cartQty = cartItem?.qty ?? 0;
  const cartTotal = (49.99 * cartQty).toFixed(2);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Announcement bar */}
      <div className="bg-primary text-primary-foreground text-[11px] tracking-luxe uppercase py-2.5 text-center">
        Complimentary tracked delivery across the United Kingdom
      </div>

      {/* Header */}
      <header className="border-b border-border/60 bg-background/80 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between">
          <nav className="hidden md:flex gap-8 text-xs tracking-luxe uppercase text-muted-foreground flex-1">
            <a href="#" className="hover:text-foreground transition">New In</a>
            <a href="#" className="hover:text-foreground transition">Denim</a>
            <a href="#" className="hover:text-foreground transition">Edits</a>
          </nav>
          <a href="#" className="flex-shrink-0 mx-auto md:mx-0">
            <img src={logoImg} alt="Aurelia London" className="h-7 sm:h-8 md:h-10 w-auto" />
          </a>
          <div className="flex items-center gap-4 md:gap-6 text-xs tracking-luxe uppercase text-muted-foreground flex-1 justify-end">
            <a href="#" className="hidden md:block hover:text-foreground transition">Search</a>
            <a href="#" className="hidden md:block hover:text-foreground transition">Account</a>
            <button onClick={() => setCartOpen(true)} className="hover:text-foreground transition">
              <span className="hidden md:inline">Bag ({cartQty})</span>
              <span className="md:hidden">Bag</span>
              {cartQty > 0 && <span className="md:hidden ml-1">({cartQty})</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 text-xs text-muted-foreground flex items-center gap-1.5 truncate">
        <a href="#" className="hover:text-foreground shrink-0">Home</a>
        <ChevronRight className="w-3 h-3 shrink-0" />
        <a href="#" className="hover:text-foreground shrink-0">Denim</a>
        <ChevronRight className="w-3 h-3 shrink-0" />
        <span className="text-foreground truncate">3-Pack Premium Flared Jeans</span>
      </div>

      {/* Product */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 lg:py-14 grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16">
        {/* Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-3 sm:gap-4">
          <div className="flex md:flex-col gap-2 sm:gap-3 overflow-x-auto pb-1 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            {gallery.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`shrink-0 w-16 h-16 sm:w-20 sm:h-20 overflow-hidden border transition ${
                  activeImg === i ? "border-primary" : "border-border/60 hover:border-foreground/40"
                }`}
              >
                <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
          <div className="flex-1 bg-secondary aspect-square overflow-hidden">
            <img
              src={gallery[activeImg]}
              alt="Premium flared jeans"
              className="w-full h-full object-cover"
              width={1080}
              height={1080}
            />
          </div>
        </div>

        {/* Details */}
        <div className="lg:pt-4 lg:sticky lg:top-28 lg:self-start">
          <p className="text-[11px] tracking-luxe uppercase text-gold mb-3">Best Seller · Limited Edition</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-balance">
            3-Pack Women's Premium Flared Jeans
          </h1>
          <p className="mt-3 text-muted-foreground italic font-display text-lg">
            Flattering leg-lengthening fit
          </p>

          {/* Reviews */}
          <div className="mt-4 flex items-center gap-2.5 flex-wrap">
            <TrustStars rating={5} />
            <span className="text-sm font-medium text-foreground">4.9</span>
            <span className="text-xs text-muted-foreground">· 2,418 reviews on Trustpilot</span>
          </div>

          {/* Scarcity */}
          <div className="mt-5 inline-flex items-center gap-2 bg-sale/10 border border-sale/40 text-sale px-3 py-2 rounded-sm">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sale opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sale"></span>
            </span>
            <span className="text-[11px] sm:text-xs font-semibold tracking-wide uppercase">
              Only the First 100 Customers Can Claim This Offer
            </span>
          </div>

          {/* Price */}
          <div className="mt-5 flex items-baseline gap-3 flex-wrap">
            <span className="font-display text-3xl text-primary">£49.99</span>
            <span className="text-base text-muted-foreground line-through">£139.99</span>
            <span className="text-[11px] tracking-luxe uppercase bg-sale text-primary-foreground px-2 py-1">
              Save 64%
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Bundle price · Three pairs included · VAT included</p>

          {/* Size */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] tracking-luxe uppercase">
                Size {sizeError && <span className="text-sale normal-case tracking-normal ml-2">Please select a size</span>}
              </p>
              <button
                type="button"
                onClick={() => setSizeChartOpen(true)}
                className="text-[11px] tracking-luxe uppercase underline underline-offset-4 text-muted-foreground hover:text-foreground"
              >
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => { setSize(s); setSizeError(false); }}
                  className={`h-12 text-sm border transition ${
                    size === s
                      ? "border-primary bg-primary text-primary-foreground"
                      : sizeError ? "border-sale/60 bg-card" : "border-border/60 hover:border-foreground/40 bg-card"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <div className="flex items-center border border-border/60 bg-card shrink-0">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 h-14 hover:bg-muted transition">
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-4 h-14 hover:bg-muted transition">
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              onClick={handleAddToBag}
              className="flex-1 h-14 bg-primary text-primary-foreground text-xs tracking-luxe uppercase hover:bg-primary/90 transition"
            >
              Add to Bag — £{(49.99 * qty).toFixed(2)}
            </button>
          </div>
          <a
            href={CHECKOUT_URL}
            className="mt-3 w-full h-14 border border-primary text-primary text-xs tracking-luxe uppercase hover:bg-primary hover:text-primary-foreground transition flex items-center justify-center"
          >
            Buy it Now
          </a>

          {/* Trust */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border/60">
            <div className="text-center flex sm:block items-center gap-3">
              <Truck className="w-5 h-5 mx-auto sm:mx-auto text-primary shrink-0" />
              <p className="text-[10px] tracking-luxe uppercase mt-0 sm:mt-2 text-left sm:text-center">Tracked UK Delivery</p>
            </div>
            <div className="text-center flex sm:block items-center gap-3">
              <RotateCcw className="w-5 h-5 mx-auto sm:mx-auto text-primary shrink-0" />
              <p className="text-[10px] tracking-luxe uppercase mt-0 sm:mt-2 text-left sm:text-center">30-Day Returns</p>
            </div>
            <div className="text-center flex sm:block items-center gap-3">
              <ShieldCheck className="w-5 h-5 mx-auto sm:mx-auto text-primary shrink-0" />
              <p className="text-[10px] tracking-luxe uppercase mt-0 sm:mt-2 text-left sm:text-center">Secure Checkout</p>
            </div>
          </div>

          {/* Satisfaction Guarantee */}
          <div className="mt-6 border border-border/60 bg-card rounded-sm p-4 sm:p-5 flex gap-3 sm:gap-4">
            <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base sm:text-lg leading-tight text-foreground">Satisfaction Guarantee</p>
              <p className="text-xs sm:text-sm font-medium text-foreground/80 mt-0.5">Shop with confidence.</p>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Your purchase is backed by our 30-Day Satisfaction Guarantee. If you're not completely satisfied with your order, our customer support team will be happy to assist you in accordance with our Returns Policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Size Chart */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14">
        <p className="text-[11px] tracking-luxe uppercase text-gold mb-4 text-center">Size Chart</p>
        <div className="bg-card border border-border/60 overflow-hidden">
          <img
            src={sizeChart.url}
            alt="Size chart with waist, hip and length measurements for sizes S to 2XL"
            className="w-full h-auto"
            loading="lazy"
          />
        </div>
      </section>

      {/* Description */}
      <section className="bg-card border-y border-border/60 mt-10 sm:mt-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20 text-center">
          <p className="text-[11px] tracking-luxe uppercase text-gold mb-4">The Story</p>
          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl text-balance leading-[1.15]">
            Enhance your silhouette with timeless denim
          </h2>
          <div className="mt-8 space-y-5 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            <p>
              If you're tired of jeans that lose their shape, fail to flatter your figure, or simply don't fit
              as they should, this bundle was made for you.
            </p>
            <p>
              The <span className="text-foreground">3-Pack Women's Premium Flared Jeans</span> combines style,
              comfort and versatility in beautifully designed pieces that enhance your curves while creating a
              longer, more elegant silhouette.
            </p>
            <p>
              The flattering flared-leg design helps balance your proportions, visually lengthen your legs and
              provide a comfortable fit that complements a wide range of body shapes.
            </p>
            <p className="font-display italic text-xl text-foreground">
              "Whether for work, a casual day out or a special occasion — confidence, comfort and effortless style."
            </p>
          </div>
        </div>
      </section>

      {/* What you'll receive */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20 grid md:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
        <div className="aspect-square overflow-hidden bg-secondary order-2 md:order-1">
          <img src={trioImg} alt="Three pairs of premium flared jeans" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="order-1 md:order-2">
          <p className="text-[11px] tracking-luxe uppercase text-gold mb-4">Inside the bundle</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-balance leading-tight">
            What you'll receive
          </h2>
          <ul className="mt-8 space-y-4">
            {[
              "3 Premium Flared Jeans",
              "Versatile colours that pair effortlessly with any outfit or occasion",
              "Leg-lengthening fit designed to create a flattering silhouette",
              "Comfortable, durable fabric for everyday wear",
              "Reinforced stitching for enhanced durability and long-lasting quality",
              "Inclusive size guide to help you find the perfect fit",
              "Tracked delivery across the United Kingdom for complete peace of mind",
            ].map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <span className="mt-1 w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
                <span className="text-muted-foreground leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why women love it */}
      <section className="bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] tracking-luxe uppercase text-gold mb-4">Loved by thousands</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-balance leading-tight">
              Why women love this bundle
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: "Flattering Fit", d: "Enhances your shape without ever feeling restrictive." },
              { t: "Effortlessly Styleable", d: "Pairs with tops, shirts, blazers and coats for any occasion." },
              { t: "Versatile Wear", d: "Perfect for work, weekends and special occasions." },
              { t: "Timelessly Modern", d: "An elegant design that never goes out of fashion." },
            ].map((b, i) => (
              <div key={i} className="bg-card border border-border/60 p-8">
                <span className="font-display text-3xl text-gold">0{i + 1}</span>
                <h3 className="font-display text-xl mt-4">{b.t}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle */}
      <section className="grid md:grid-cols-2">
        <div className="aspect-[4/5] md:aspect-auto overflow-hidden bg-secondary">
          <img src={lifestyleImg} alt="Styled on a London street" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="flex items-center bg-primary text-primary-foreground p-6 sm:p-10 md:p-16">
          <div>
            <p className="text-[11px] tracking-luxe uppercase text-gold mb-4">From our atelier to your wardrobe</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl leading-[1.15] text-balance">
              Crafted in London. Made to last.
            </h2>
            <p className="mt-6 text-primary-foreground/80 leading-relaxed max-w-md">
              Every Aurelia London piece is designed with the modern woman in mind — refined silhouettes,
              considered details and a fit that moves with you.
            </p>
            <a
              href={CHECKOUT_URL}
              className="mt-8 inline-flex w-full sm:w-auto items-center justify-center border border-primary-foreground/40 px-8 py-4 text-xs tracking-luxe uppercase hover:bg-primary-foreground hover:text-primary transition"
            >
              Claim your bundle — £49.99
            </a>
          </div>
        </div>
      </section>

      {/* Reviews — Trustpilot style */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
            <span>Excellent</span>
            <TrustStars rating={5} />
            <span className="text-muted-foreground">
              Based on <span className="text-foreground font-semibold">2,418</span> reviews
            </span>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
            <span className="inline-block w-4 h-4 bg-[#00B67A]" style={{ clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" }} />
            <span>Trustpilot</span>
          </div>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {allReviews.slice(0, visibleReviews).map((r, i) => (
            <article key={i} className="border border-border/60 bg-card p-6 flex flex-col">
              <TrustStars rating={r.s ?? 5} />
              <h3 className="mt-4 font-semibold text-base text-foreground">{r.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{r.q}</p>
              <div className="mt-5 pt-4 border-t border-border/60 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-foreground">
                  {r.n.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{r.n}</p>
                  <p className="text-xs text-muted-foreground">{r.l} · {r.d}</p>
                </div>
                <span className="text-[10px] font-medium text-[#00B67A] inline-flex items-center gap-1">
                  <Check className="w-3 h-3" strokeWidth={3} /> Verified
                </span>
              </div>
            </article>
          ))}
        </div>
        {visibleReviews < allReviews.length && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setVisibleReviews((v) => Math.min(v + 5, allReviews.length))}
              className="text-xs tracking-luxe uppercase underline underline-offset-4 text-foreground hover:text-primary transition"
            >
              Show more reviews ({allReviews.length - visibleReviews} remaining)
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <img src={logoImg} alt="Aurelia London" className="h-8 w-auto" />
            <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
              Considered British design for the modern woman.
            </p>
          </div>
          {[
            { t: "Shop", l: ["New In", "Denim", "Edits", "Sale"] },
            { t: "Help", l: ["Delivery", "Returns", "Size Guide", "Contact"] },
            { t: "Aurelia", l: ["Our Story", "Journal", "Press", "Stockists"] },
          ].map((c) => (
            <div key={c.t}>
              <p className="text-[11px] tracking-luxe uppercase mb-4">{c.t}</p>
              <ul className="space-y-2 text-muted-foreground">
                {c.l.map((i) => <li key={i}><a href="#" className="hover:text-foreground transition">{i}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border/60 py-5 text-center text-[11px] tracking-luxe uppercase text-muted-foreground">
          © {new Date().getFullYear()} Aurelia London · United Kingdom
        </div>
      </footer>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50 animate-in fade-in"
            onClick={() => setCartOpen(false)}
          />
          <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl flex flex-col animate-in slide-in-from-right">
            <div className="flex items-center justify-between px-6 h-16 border-b border-border/60">
              <p className="text-[11px] tracking-luxe uppercase">Your Bag ({cartQty})</p>
              <button onClick={() => setCartOpen(false)} className="p-1 hover:bg-muted transition" aria-label="Close cart">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cartItem ? (
                <div className="flex gap-4">
                  <div className="w-24 h-32 bg-secondary overflow-hidden flex-shrink-0">
                    <img src={heroImg} alt="Flared jeans bundle" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-base leading-snug">3-Pack Premium Flared Jeans</p>
                    <p className="text-xs text-muted-foreground mt-1">Size: {cartItem.size}</p>
                    <p className="text-xs text-muted-foreground">Qty: {cartItem.qty}</p>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-primary">£{(49.99 * cartItem.qty).toFixed(2)}</span>
                      <span className="text-xs text-muted-foreground line-through">£{(139.99 * cartItem.qty).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center mt-12">Your bag is empty.</p>
              )}

              {cartItem && (
                <div className="mt-8 p-4 bg-accent/30 border border-border/60 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-primary flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">Complimentary tracked UK delivery included.</p>
                </div>
              )}
            </div>

            {cartItem && (
              <div className="border-t border-border/60 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] tracking-luxe uppercase">Subtotal</span>
                  <span className="font-display text-xl text-primary">£{cartTotal}</span>
                </div>
                <a
                  href={CHECKOUT_URL}
                  className="w-full h-14 bg-primary text-primary-foreground text-xs tracking-luxe uppercase hover:bg-primary/90 transition flex items-center justify-center"
                >
                  Checkout — £{cartTotal}
                </a>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full text-xs tracking-luxe uppercase text-muted-foreground hover:text-foreground transition"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Size Chart Modal */}
      {sizeChartOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSizeChartOpen(false)}
          />
          <div className="relative bg-background max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between px-5 py-3 border-b border-border/60 bg-background">
              <p className="text-[11px] tracking-luxe uppercase">Size Guide</p>
              <button
                onClick={() => setSizeChartOpen(false)}
                className="p-1 hover:bg-muted transition"
                aria-label="Close size guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={sizeChart.url}
              alt="Size chart with waist, hip and length measurements"
              className="w-full h-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
