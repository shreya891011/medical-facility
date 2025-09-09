"use client";

import { useEffect, useState } from "react";
import { Loader2, MapPin, AlertTriangle } from "lucide-react";

export function MapView() {
  const ujjainCoords = "23.18263,75.77722";
  const [coords, setCoords] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoords(`${latitude},${longitude}`);
          setLoading(false);
        },
        (err) => {
          setError(`Error: ${err.message}. Defaulting to Ujjain.`);
          console.warn(`Geolocation error: ${err.message}`);
          setCoords(ujjainCoords);
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    } else {
      setError("Geolocation is not supported by this browser. Defaulting to Ujjain.");
      setCoords(ujjainCoords);
      setLoading(false);
    }
  }, []);

  const mapUrl = `https://maps.google.com/maps?q=${coords}&z=14&output=embed`;

  return (
    <div className="relative w-full h-full">
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 z-10">
          <Loader2 className="w-8 h-8 animate-spin text-primary mb-2" />
          <p className="text-muted-foreground">Fetching your location...</p>
        </div>
      )}
      {error && !loading && (
        <div className="absolute top-2 left-2 z-10 bg-destructive/90 text-destructive-foreground p-2 rounded-md text-xs flex items-center gap-2">
         <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}
      {!loading && coords && (
        <iframe
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Kumbh Mela Area Map"
        ></iframe>
      )}
       {!loading && !coords && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 z-10">
          <MapPin className="w-8 h-8 text-destructive mb-2" />
          <p className="text-muted-foreground text-center max-w-xs">
            Could not display the map. Please ensure location services are enabled.
          </p>
        </div>
      )}
    </div>
  );
}
