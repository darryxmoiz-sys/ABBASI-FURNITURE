import { Photo, Title } from "@/components/ui";
import { products, wa } from "@/lib/site";
export const metadata = { title: "Products" };

export default function Products() {
  return (
    <>
      <Title text="Sizes and wood can be changed to suit your room.">Products</Title>
      {[...new Set(products.map((p) => p.cat))].map((c) => (
        <section key={c} id={c.replaceAll(" ", "-")}>
          <h2>{c}</h2>
          <div className="grid">
            {products.filter((p) => p.cat === c).map((p) => (
              <article key={p.name}>
                <Photo src={p.img} label={p.name} />
                <h3>{p.name}</h3>
                <p>Size: {p.size}<br />Material: {p.material}</p>
                <a className="btn" href={wa(`Please share the price of: ${p.name} (${p.size})`)} target="_blank" rel="noreferrer">Ask price on WhatsApp</a>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
