import Enquiry from "@/components/Enquiry";
import { Title } from "@/components/ui";
import { site, wa } from "@/lib/site";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <Title text="Call, message or visit the workshop.">Contact</Title>
      <section>
        <p><b>Phone:</b> <a href={`tel:${site.phone.replaceAll(" ", "")}`}>{site.phone}</a><br />
          <b>WhatsApp:</b> <a href={wa("Assalam o alaikum")}>Send a message</a><br />
          <b>Address:</b> {site.address}<br /><b>Timings:</b> {site.timings}</p>
        <iframe title="Map to our workshop" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} />
      </section>
      <section><h2>Send an enquiry</h2><Enquiry heading="Website enquiry" fields={["Subject"]} /></section>
    </>
  );
}
