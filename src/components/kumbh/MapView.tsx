import Image from 'next/image';

export function MapView() {
  return (
    <Image
      src="https://picsum.photos/seed/kumbhmela/1200/800"
      alt="Map of Kumbh Mela area with camp locations"
      fill
      className="object-cover"
      data-ai-hint="map city"
      priority
    />
  );
}
