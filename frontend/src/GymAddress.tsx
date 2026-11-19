import { LocationIcon } from "./Icons";
import { site } from "./siteData";

export function GymAddress() {
  return (
    <address>
      <a className="gym-address" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
        <LocationIcon />
        <span>{site.addressLine}<br />{site.cityLine}</span>
      </a>
    </address>
  );
}
