"use client";
import { wa } from "@/lib/site";

export default function Enquiry({ heading, fields }) {
  function send(e) {
    e.preventDefault();
    const lines = [...new FormData(e.target)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    window.location.href = wa([heading, ...lines].join("\n"));
  }
  return (
    <form onSubmit={send}>
      {["Name", "Phone", ...fields].map((f) => (
        <label key={f}>{f}<input name={f} type={f === "Phone" ? "tel" : "text"} required={f === "Name" || f === "Phone"} /></label>
      ))}
      <label>Message<textarea name="Message" rows="4" /></label>
      <button className="btn">Send on WhatsApp</button>
      <small>WhatsApp opens with your details filled in. Press send there.</small>
    </form>
  );
}
