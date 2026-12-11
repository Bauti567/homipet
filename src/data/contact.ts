// Número de WhatsApp de HOMIPET en formato internacional, sin "+", espacios ni guiones.
// Mientras el usuario no confirme el número definitivo, este valor es provisional.
export const WHATSAPP_NUMBER = "573204587120";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function productWhatsappLink(productName: string) {
  return whatsappLink(
    `Hola HOMIPET, quiero consultar el precio real y las medidas del colchón ${productName}.`,
  );
}
