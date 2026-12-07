import { contactCopy } from "@/content/contact";

/** Static Google Maps embed of Prishtina, toned to sit in the palette. */
export function Map({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded bg-sand-200 ${className}`}>
      <iframe
        title={contactCopy.mapTitle}
        src="https://maps.google.com/maps?q=Prishtina%2C%20Kosovo&z=13&output=embed"
        className="block h-full w-full border-0 [filter:grayscale(1)_sepia(0.25)_contrast(0.95)]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
