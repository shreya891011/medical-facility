export function MapView() {
  const ujjainCoords = "23.18263,75.77722";
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d29384.82110298135!2d${ujjainCoords.split(',')[1]}!3d${ujjainCoords.split(',')[0]}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1689234852146!5m2!1sen!2sin&q=ghat&z=14`;

  return (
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
  );
}
