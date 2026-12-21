import Image from "next/image";

// ProVerv Consulting logo. "light" swaps the wordmark text to white for dark backgrounds.
export default function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/brand/proverv-logo-light.png" : "/brand/proverv-logo.png"}
      alt="ProVerv Consulting"
      width={324}
      height={120}
      priority={!light}
      className={`logo ${className}`}
    />
  );
}
