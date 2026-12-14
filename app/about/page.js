import { Photo, Title } from "@/components/ui";
export const metadata = { title: "About Us" };
export default function About() {
  return (
    <>
      <Title text="A furniture maker with its own karkhana in Karachi.">About us</Title>
      <section><h2>Our story</h2><p>Abbasi Furniture makes its furniture in its own workshop. We supply showrooms with bedroom sets and build custom work for families.</p><p>[Add who started the business, in which year, and how it grew.]</p></section>
      <section><h2>Our workshop</h2><div className="grid"><Photo label="Cutting area" /><Photo label="Assembly" /><Photo label="Polishing" /></div></section>
      <section><h2>Our team</h2><div className="grid">{["Owner", "Head carpenter", "Polish and finishing"].map((r) => <figure key={r}><Photo label={r} /><figcaption>[Name], {r.toLowerCase()}</figcaption></figure>)}</div></section>
    </>
  );
}
