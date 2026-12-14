import Link from "next/link";
import { site, wa } from "@/lib/site";
import "./globals.css";

export const metadata = {
  title: { default: "Abbasi Furniture, Karachi", template: "%s | Abbasi Furniture" },
  description: "Bedroom sets for showrooms and custom furniture for homes, made in our own Karachi workshop.",
};
const links = [["/", "Home"], ["/products", "Products"], ["/custom-work", "Custom Work"], ["/showroom-supply", "Showroom Supply"], ["/our-work", "Our Work"], ["/about", "About Us"], ["/contact", "Contact"]];

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700&family=Work+Sans:wght@400;600&display=swap" /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <nav>
          <Link href="/" className="brand">Abbasi Furniture</Link>
          <div>{links.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</div>
        </nav>
        <main id="main">{children}</main>
        <footer>
          <b>Abbasi Furniture</b>
          <p>{site.address}<br />{site.timings}<br /><a href={`tel:${site.phone.replaceAll(" ", "")}`}>{site.phone}</a></p>
        </footer>
        <a className="float" href={wa("Assalam o alaikum, I have a question about your furniture.")} target="_blank" rel="noreferrer">WhatsApp us</a>
      </body>
    </html>
  );
}
