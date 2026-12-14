import Link from "next/link";
import Enquiry from "@/components/Enquiry";
import { Photo, Title } from "@/components/ui";
import { site } from "@/lib/site";
export const metadata = { title: "Showroom Supply" };

export default function Supply() {
  return (
    <>
      <Title text="Bedroom sets in quantity, direct from our karkhana.">Showroom supply</Title>
      <section>
        <h2>Catalogue</h2>
        <div className="grid">{["Classic sheesham set", "Modern laminate set", "Upholstered bed set"].map((n) => <figure key={n}><Photo label={n} /><figcaption>{n}</figcaption></figure>)}</div>
        <p>Each set has a bed, two bedside tables and a dressing table. <Link href="/products">See sizes and materials</Link>.</p>
      </section>
      <section className="dark">
        <h2>Order details</h2>
        <p><b>Minimum order:</b> {site.minOrder}<br /><b>Production time:</b> {site.leadTime}<br /><b>Delivery areas:</b> {site.areas.join(", ")}</p>
      </section>
      <section><h2>Bulk enquiry</h2><Enquiry heading="Bulk enquiry" fields={["Showroom name", "City", "Number of sets", "Design"]} /></section>
    </>
  );
}
