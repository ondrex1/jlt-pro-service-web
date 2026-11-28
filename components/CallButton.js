import { PHONE_HREF } from "@/lib/data";

// Odkaz tel: funguje jen na telefonu. Na počítači by kliknutí nic neudělalo,
// proto tam stejné tlačítko vede na sekci Kontakt s číslem a e-mailem.
export default function CallButton({ className = "", label, deskLabel = label }) {
  return (
    <>
      <a className={`${className} only-touch`} href={PHONE_HREF}>
        {label}
      </a>
      <a className={`${className} only-desk`} href="#kontakt">
        {deskLabel}
      </a>
    </>
  );
}
