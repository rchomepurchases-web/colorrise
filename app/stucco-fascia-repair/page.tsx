import ServicePage, { serviceMetadata } from "../services/ServicePage";
import { services } from "../services/data";

export const metadata = serviceMetadata(services.stucco);
export default function Page() {
  return <ServicePage service={services.stucco} />;
}
