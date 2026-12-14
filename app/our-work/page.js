import Gallery from "@/components/Gallery";
import { Title } from "@/components/ui";
export const metadata = { title: "Our Work" };
export default function Work() {
  return (<><Title text="Kitchens, almiras, beds and full rooms.">Our work</Title><section><Gallery /></section></>);
}
