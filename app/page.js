import Link from "next/link";
import Planner from "@/components/Planner";
import { Photo } from "@/components/ui";
import { products, projects } from "@/lib/site";

export default function Home() {
  const cats = [...new Set(products.map((p) => p.cat))];
  return (
    <>
      <section className="hero">
        <div>
          <h1>Furniture made in our own Karachi workshop</h1>
          <p>Tell us your wall. We measure it, draw it, make it in our karkhana and fit it.</p>
          <Link className="btn" href="/custom-work">For Your Home</Link>
          <Link className="btn line" href="/showroom-supply">For Showrooms</Link>
        </div>
        <Planner />
      </section>
      <div className="split">
        <div><h2>For your home</h2><p>Kitchen cabinets, full-wall almiras, full-wall beds and complete sets, made to measure.</p><Link className="btn" href="/custom-work">See how it works</Link></div>
        <div><h2>For showrooms</h2><p>Bedroom sets in quantity, direct from the workshop that makes them.</p><Link className="btn" href="/showroom-supply">Send a bulk enquiry</Link></div>
      </div>
      <section>
        <h2>Recent work from the karkhana</h2>
        <div className="grid work">{projects.slice(0, 3).map((p) => <figure key={p.title}><Photo src={p.img} label={p.title} /><figcaption>{p.title}</figcaption></figure>)}</div>
        <p><Link href="/our-work">See all our work</Link></p>
      </section>
      <section className="dark">
        <h2>What we make</h2>
        <ul className="index">{cats.map((c) => <li key={c}><Link href={`/products#${c.replaceAll(" ", "-")}`}>{c}</Link></li>)}</ul>
      </section>
      <section className="cta"><h2>Have a wall or a showroom to fill?</h2><Link className="btn" href="/contact">Contact the workshop</Link></section>
    </>
  );
}
