// Copy for the inner pages (the home copy is in ui.ts).
import type { Lang } from "./ui";

export const pages = {
  en: {
    house: { kicker: "The House · El Poblado", title: "A house", script: "made", titleB: "for healing", sub: "Private rooms with their own bathroom, gardens, terraces and quiet corners, in one of Medellín's most renowned neighbourhoods.", food: "Nutrition", foodTitle: "Made by our chefs, every day", foodBody: "Post-operative meals that are nourishing and delicious, adapted to what your body needs while it heals." },
    care: { foodTitle: "On your plate" },
    contact: { kicker: "Contact", title: "Write to us on", script: "WhatsApp", sub: "Reservations are made and confirmed on WhatsApp. Tell us your surgery date, your clinic and how many nights you need, and we'll take it from there.", wa: "WhatsApp", email: "Email", area: "Location", areaNote: "For our guests' security, we share the exact address once your stay is confirmed.", follow: "Follow us" },
    terms: { kicker: "Legal" },
    packages: { transportTitle: "Transportation" },
  },
  fr: {
    house: { kicker: "La maison · El Poblado", title: "Une maison", script: "pensée", titleB: "pour guérir", sub: "Des chambres privées avec salle de bain, des jardins, des terrasses et des coins tranquilles, dans l'un des quartiers les plus réputés de Medellín.", food: "Nutrition", foodTitle: "Préparé par nos chefs, chaque jour", foodBody: "Des repas post-opératoires nourrissants et savoureux, adaptés aux besoins de votre corps pendant la guérison." },
    care: { foodTitle: "Dans votre assiette" },
    contact: { kicker: "Contact", title: "Écrivez-nous sur", script: "WhatsApp", sub: "Les réservations se font et se confirment sur WhatsApp. Indiquez-nous la date de votre chirurgie, votre clinique et le nombre de nuits, et nous nous occupons du reste.", wa: "WhatsApp", email: "Courriel", area: "Emplacement", areaNote: "Pour la sécurité de nos invités, nous communiquons l'adresse exacte une fois le séjour confirmé.", follow: "Suivez-nous" },
    terms: { kicker: "Mentions légales" },
    packages: { transportTitle: "Transport" },
  },
  es: {
    house: { kicker: "La casa · El Poblado", title: "Una casa", script: "hecha", titleB: "para sanar", sub: "Habitaciones privadas con baño propio, jardines, terrazas y rincones tranquilos, en uno de los barrios más reconocidos de Medellín.", food: "Nutrición", foodTitle: "Preparada por nuestros chefs, cada día", foodBody: "Comidas postoperatorias nutritivas y deliciosas, adaptadas a lo que tu cuerpo necesita mientras sana." },
    care: { foodTitle: "En tu plato" },
    contact: { kicker: "Contacto", title: "Escríbenos por", script: "WhatsApp", sub: "Las reservas se hacen y se confirman por WhatsApp. Cuéntanos la fecha de tu cirugía, tu clínica y cuántas noches necesitas, y nosotros nos encargamos del resto.", wa: "WhatsApp", email: "Correo", area: "Ubicación", areaNote: "Por la seguridad de nuestros huéspedes, compartimos la dirección exacta cuando tu estadía está confirmada.", follow: "Síguenos" },
    terms: { kicker: "Legal" },
    packages: { transportTitle: "Transporte" },
  },
} satisfies Record<Lang, unknown>;

/** <title> and meta description per page and language. */
export const meta: Record<Lang, Record<string, [string, string]>> = {
  en: {
    "/": ["Recovery House Medellín · Post-operative recovery house in El Poblado", "Recover after plastic surgery in a private, peaceful house in El Poblado, Medellín: 24/7 nursing assistance, chef-prepared nutrition, laundry and transport. See our packages and reserve on WhatsApp."],
    "/packages": ["Packages & prices · Recovery House Medellín", "Post-operative recovery packages in El Poblado, Medellín: 390.000 COP per day for 3 to 19 days, 370.000 COP per day for 20 days or more. Everything included, reserved on WhatsApp."],
    "/the-house": ["The house in El Poblado · Recovery House Medellín", "Private rooms with their own bathroom, gardens and terraces in El Poblado, Medellín. See the recovery house where you'll rest after surgery."],
    "/care": ["Post-operative care services · Recovery House Medellín", "24/7 nursing assistance, post-operative nutrition by our chefs, laundry and transportation: how we care for you after surgery in Medellín."],
    "/wellness": ["Hyperbaric chamber & IV serums · Recovery House Medellín", "Hyperbaric oxygen therapy and IV serums to support your post-operative recovery in Medellín. Special prices for our guests, on request."],
    "/faq": ["Questions about your recovery stay · Recovery House Medellín", "Prices, minimum stay, transportation, reservations and location: answers to the questions guests ask before staying at Recovery House Medellín."],
    "/contact": ["Contact & reservations on WhatsApp · Recovery House Medellín", "Reserve your post-operative recovery stay in El Poblado, Medellín on WhatsApp: +57 310 591 3708, or write to contact@recoveryhouseinmedellin.com."],
    "/terms": ["Policies and conditions · Recovery House Medellín", "Reservation, cancellation, payment, liability and privacy policies of Recovery House Medellín."],
  },
  fr: {
    "/": ["Recovery House Medellín · Maison de convalescence post-opératoire à El Poblado", "Récupérez après une chirurgie esthétique dans une maison privée et paisible à El Poblado, Medellín : assistance infirmière 24 h/24, repas de nos chefs, blanchisserie et transport. Forfaits et réservation sur WhatsApp."],
    "/packages": ["Forfaits et tarifs · Recovery House Medellín", "Forfaits de convalescence à El Poblado, Medellín : 390.000 COP par jour de 3 à 19 jours, 370.000 COP par jour à partir de 20 jours. Tout compris, réservation sur WhatsApp."],
    "/the-house": ["La maison à El Poblado · Recovery House Medellín", "Chambres privées avec salle de bain, jardins et terrasses à El Poblado, Medellín. Découvrez la maison où vous vous reposerez après votre chirurgie."],
    "/care": ["Soins post-opératoires · Recovery House Medellín", "Assistance infirmière 24 h/24, nutrition post-opératoire, blanchisserie et transport : comment nous prenons soin de vous après votre chirurgie à Medellín."],
    "/wellness": ["Caisson hyperbare et sérums IV · Recovery House Medellín", "Oxygénothérapie hyperbare et sérums intraveineux pour soutenir votre récupération à Medellín. Tarifs spéciaux pour nos invités, sur demande."],
    "/faq": ["Questions sur votre séjour · Recovery House Medellín", "Tarifs, durée minimale, transport, réservation et emplacement : les réponses aux questions des invités de Recovery House Medellín."],
    "/contact": ["Contact et réservation sur WhatsApp · Recovery House Medellín", "Réservez votre séjour de convalescence à El Poblado, Medellín, sur WhatsApp : +57 310 591 3708, ou écrivez à contact@recoveryhouseinmedellin.com."],
    "/terms": ["Politiques et conditions · Recovery House Medellín", "Politiques de réservation, d'annulation, de paiement, de responsabilité et de confidentialité de Recovery House Medellín."],
  },
  es: {
    "/": ["Recovery House Medellín · Casa de recuperación postoperatoria en El Poblado", "Recupérate después de tu cirugía plástica en una casa privada y tranquila en El Poblado, Medellín: enfermería 24/7, nutrición de nuestros chefs, lavandería y transporte. Paquetes y reservas por WhatsApp."],
    "/packages": ["Paquetes y precios · Recovery House Medellín", "Paquetes de recuperación postoperatoria en El Poblado, Medellín: 390.000 COP por día de 3 a 19 días, 370.000 COP por día desde 20 días. Todo incluido, reserva por WhatsApp."],
    "/the-house": ["La casa en El Poblado · Recovery House Medellín", "Habitaciones privadas con baño, jardines y terrazas en El Poblado, Medellín. Conoce la casa donde descansarás después de tu cirugía."],
    "/care": ["Cuidados postoperatorios · Recovery House Medellín", "Enfermería 24/7, nutrición postoperatoria de nuestros chefs, lavandería y transporte: así te cuidamos después de tu cirugía en Medellín."],
    "/wellness": ["Cámara hiperbárica y sueros IV · Recovery House Medellín", "Oxigenoterapia hiperbárica y sueros intravenosos para apoyar tu recuperación en Medellín. Precios especiales para nuestros huéspedes, bajo solicitud."],
    "/faq": ["Preguntas sobre tu estadía · Recovery House Medellín", "Precios, estadía mínima, transporte, reservas y ubicación: respuestas a las preguntas de nuestros huéspedes en Recovery House Medellín."],
    "/contact": ["Contacto y reservas por WhatsApp · Recovery House Medellín", "Reserva tu estadía de recuperación en El Poblado, Medellín, por WhatsApp: +57 310 591 3708, o escribe a contact@recoveryhouseinmedellin.com."],
    "/terms": ["Políticas y condiciones · Recovery House Medellín", "Políticas de reserva, cancelación, pago, responsabilidad y privacidad de Recovery House Medellín."],
  },
};
