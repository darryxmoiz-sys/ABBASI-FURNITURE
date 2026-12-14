import Enquiry from "@/components/Enquiry";
import { Title } from "@/components/ui";
export const metadata = { title: "Custom Work" };
const services = ["Kitchen cabinets", "Full-wall almiras", "Full-wall beds", "Custom furniture sets"];
const steps = [
  ["Measurement visit", "We come to your home, measure the space and hear what you need."],
  ["Design", "We prepare the layout and help you choose wood, finish and hardware."],
  ["Quotation", "You get a written price for the agreed design."],
  ["Advance", "You pay an agreed advance so we can buy material."],
  ["Making", "Your furniture is made in our karkhana."],
  ["Fitting", "Our team delivers, fits and checks everything with you."],
];
export default function CustomWork() {
  return (
    <>
      <Title text="Made to the exact size of your wall and room.">Custom work for your home</Title>
      <section><h2>Our services</h2><ul>{services.map((s) => <li key={s}>{s}</li>)}</ul></section>
      <section className="dark"><h2>How it works</h2><ol>{steps.map(([t, d]) => <li key={t}><b>{t}.</b> {d}</li>)}</ol></section>
      <section><h2>Book a measurement visit</h2><Enquiry heading="Measurement visit request" fields={["Area", "Work needed"]} /></section>
    </>
  );
}
