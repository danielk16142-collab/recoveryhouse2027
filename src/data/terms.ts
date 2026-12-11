// "General Policies and Conditions", copied word for word from the current site
// (recoveryhouseinmedellin.com/policies-and-conditions). French and Spanish are translations of it:
// have them reviewed before launch.
import type { Lang } from "../i18n/ui";

type Item = { t: string; b: string; sub?: string[] };
type Section = { h: string; items: Item[]; after?: string };
export type Terms = { title: string; intro: string; sections: Section[]; updated: string };

const en: Terms = {
  title: "General Policies and Conditions",
  intro: "Recovery House Medellín",
  updated: "",
  sections: [
    {
      h: "1. Reservation and Confirmation Policy",
      items: [
        { t: "Advance Booking", b: "All reservations must be made in advance and will be confirmed in writing via email or text message. The confirmation will include the stay dates, room type, and agreed-upon services." },
        { t: "Reservation Deposit", b: "A deposit of 25% of the total stay cost is required to secure the reservation. This deposit confirms availability and guarantees the room for the requested dates." },
        { t: "Formal Confirmation", b: "Only formally confirmed reservations with the deposit paid are guaranteed availability. The confirmation will outline any applicable cancellation or modification policies." },
        { t: "Extension of Reservations", b: "Requests for stay extensions are subject to availability and will be confirmed only after checking the property’s occupancy schedule. The extension is valid only when a written confirmation is issued, an invoice for additional days is provided, and payment is made. Without these requirements, the availability of the room cannot be guaranteed." },
      ],
    },
    {
      h: "2. Reservation Modification and Cancellation Policy",
      items: [
        { t: "Reservation Modifications", b: "Reservation modifications must be requested in advance and are subject to availability. Requests not confirmed in writing cannot be guaranteed. Once the client has checked into the house, no modifications or refunds will be accepted for early check-out, as we uphold our commitment to keeping the room available for the full reserved stay." },
        {
          t: "Cancellation Policy",
          b: "Reservations may be cancelled at any time; however, due to the nature of our service and the fact that we reserve the space exclusively for each patient, the following policy applies:",
          sub: [
            "All reservations are subject to a 50% cancellation fee, as we commit to keeping the room reserved for your stay.",
            "Cancellations made 12 days or more before the scheduled check-in date will receive a 50% refund of the total reservation amount paid.",
            "Cancellations made less than 12 days before the scheduled check-in date will incur a 100% penalty of the amount paid, and no refund will be issued.",
            "Approved refunds may take up to 60 days to be processed from the date the cancellation request is formally submitted.",
          ],
        },
      ],
      after: "This policy allows us to maintain availability for each patient while ensuring we can continue providing high-quality recovery care services.",
    },
    {
      h: "3. Payment Policy",
      items: [
        { t: "Accepted Payment Methods", b: "Payment can be made via transfer, credit or debit card, online, or cash." },
        { t: "Payment fees", b: "Payments with credit and international cards have a 5% transaction fee." },
        { t: "Outstanding Balance", b: "The remaining balance of the stay must be paid prior to check-in or as agreed upon in the reservation confirmation." },
        { t: "Non-Refundable Policy", b: "Once the reservation is confirmed and payment is made, amounts paid are non-refundable, except in exceptional situations at management’s discretion." },
      ],
    },
    {
      h: "4. Liability and Limitation of Medical Services Policy",
      items: [
        { t: "Nature of Services Provided", b: "Recovery House Medellín is a specialized post-operative lodging facility and not a medical center. Services provided are for rest and basic follow-up but do not include direct medical care." },
        { t: "Insurance Requirement", b: "All patients must have a medical insurance policy provided by their surgeon or medical institution, which should cover any medical eventualities related to their procedure." },
        { t: "Follow-Up and Notification Services", b: "Recovery House Medellín provides basic follow-up on patients' progress and notifies the treating surgeon of general updates. This does not constitute diagnosis or medical treatment." },
        { t: "Emergency Protocol", b: "In case of a medical emergency, the Recovery House Medellín team is trained to notify the physician and coordinate an ambulance for prompt care at a medical facility. We do not assume direct responsibility for the patient’s medical treatment." },
        { t: "Limitation of Liability", b: "Recovery House Medellín is not liable for any medical complications, adverse reactions, or outcomes from the guest's surgery. Medical responsibility rests solely with the treating surgeon and medical institution." },
        { t: "Consent and Acceptance of Conditions", b: "All guests must sign an informed consent outlining these policies before the start of their stay." },
      ],
    },
    {
      h: "5. Personal Belongings and Lost Items Policy",
      items: [
        { t: "Personal Belongings Responsibility", b: "Recovery House Medellín is not responsible for personal items left in the room or common areas. It is the guest's sole responsibility to ensure all belongings are collected upon departure." },
        { t: "Forgotten Items", b: "Should a personal item be found by staff after the guest’s departure, the guest must coordinate its retrieval or shipment at their own cost and risk. Recovery House Medellín is not responsible for lost, forgotten, or damaged items." },
      ],
    },
    {
      h: "6. Data Protection and Confidentiality Policy",
      items: [
        { t: "Handling of Personal Data", b: "Recovery House Medellín complies with Law 1581 of 2012 for the protection of personal data. Health information and personal data of guests will be treated with strict confidentiality and shared only with third parties under the guest’s explicit authorization." },
        { t: "Consent to Share Medical Information", b: "Should the guest require additional medical services, their consent will be requested to share relevant information with external providers." },
      ],
    },
    {
      h: "7. Conduct Policy",
      items: [
        { t: "Compliance with Rules of Conduct", b: "Guests are expected to respect coexistence rules and respect others. Recovery House Medellín reserves the right to terminate a stay due to inappropriate behavior." },
        { t: "Responsibility for Damages", b: "Any damage to facilities caused by the guest is their responsibility, and they must cover repair or replacement costs." },
        { t: "Valuables and Security", b: "Recovery House Medellín is not responsible for loss or damage to personal items and recommends not leaving valuables unattended." },
      ],
    },
    {
      h: "8. Complaints and Conflict Resolution Policy",
      items: [
        { t: "Submitting Complaints", b: "Complaints or issues must be submitted in writing through official communication channels." },
        { t: "Conciliation Process", b: "Recovery House Medellín will attempt to resolve any disputes amicably. If an agreement cannot be reached, parties may resort to legal channels." },
      ],
    },
    {
      h: "9. Communication Policy",
      items: [
        { t: "Official Channels", b: "All official communications regarding reservations, payments, cancellations, or modifications must be made through the authorized contact channels of Recovery House Medellín." },
        { t: "Response Time", b: "Recovery House Medellín will respond to requests within a maximum of 48 hours to ensure timely attention." },
      ],
    },
  ],
};

const fr: Terms = {
  title: "Politiques et conditions générales",
  intro: "Recovery House Medellín",
  updated: "",
  sections: [
    {
      h: "1. Politique de réservation et de confirmation",
      items: [
        { t: "Réservation à l'avance", b: "Toutes les réservations doivent être effectuées à l'avance et seront confirmées par écrit, par courriel ou par message. La confirmation indiquera les dates du séjour, le type de chambre et les services convenus." },
        { t: "Acompte de réservation", b: "Un acompte de 25 % du coût total du séjour est requis pour garantir la réservation. Cet acompte confirme la disponibilité et garantit la chambre pour les dates demandées." },
        { t: "Confirmation formelle", b: "Seules les réservations formellement confirmées et dont l'acompte a été payé bénéficient d'une disponibilité garantie. La confirmation précisera les politiques d'annulation ou de modification applicables." },
        { t: "Prolongation du séjour", b: "Les demandes de prolongation sont soumises à disponibilité et ne seront confirmées qu'après vérification du calendrier d'occupation de la maison. La prolongation n'est valable qu'après l'émission d'une confirmation écrite, d'une facture pour les jours supplémentaires et le paiement de celle-ci. Sans ces conditions, la disponibilité de la chambre ne peut être garantie." },
      ],
    },
    {
      h: "2. Politique de modification et d'annulation",
      items: [
        { t: "Modification de la réservation", b: "Les modifications de réservation doivent être demandées à l'avance et sont soumises à disponibilité. Les demandes non confirmées par écrit ne peuvent être garanties. Une fois le client arrivé à la maison, aucune modification ni aucun remboursement ne sera accepté en cas de départ anticipé, car nous nous engageons à garder la chambre disponible pendant toute la durée réservée." },
        {
          t: "Politique d'annulation",
          b: "Les réservations peuvent être annulées à tout moment ; toutefois, en raison de la nature de notre service et du fait que nous réservons l'espace exclusivement pour chaque patient, la politique suivante s'applique :",
          sub: [
            "Toutes les réservations sont soumises à des frais d'annulation de 50 %, car nous nous engageons à garder la chambre réservée pour votre séjour.",
            "Les annulations effectuées 12 jours ou plus avant la date d'arrivée prévue donnent droit à un remboursement de 50 % du montant total de la réservation payé.",
            "Les annulations effectuées moins de 12 jours avant la date d'arrivée prévue entraînent une pénalité de 100 % du montant payé, et aucun remboursement ne sera effectué.",
            "Le traitement des remboursements approuvés peut prendre jusqu'à 60 jours à compter de la date de la demande formelle d'annulation.",
          ],
        },
      ],
      after: "Cette politique nous permet de maintenir la disponibilité pour chaque patient tout en continuant à offrir des services de convalescence de grande qualité.",
    },
    {
      h: "3. Politique de paiement",
      items: [
        { t: "Moyens de paiement acceptés", b: "Le paiement peut être effectué par virement, carte de crédit ou de débit, en ligne ou en espèces." },
        { t: "Frais de paiement", b: "Les paiements par carte de crédit et par carte internationale comportent des frais de transaction de 5 %." },
        { t: "Solde restant", b: "Le solde du séjour doit être payé avant l'arrivée ou selon les modalités convenues dans la confirmation de réservation." },
        { t: "Non-remboursement", b: "Une fois la réservation confirmée et le paiement effectué, les montants versés ne sont pas remboursables, sauf situations exceptionnelles à la discrétion de la direction." },
      ],
    },
    {
      h: "4. Politique de responsabilité et de limitation des services médicaux",
      items: [
        { t: "Nature des services", b: "Recovery House Medellín est un établissement d'hébergement post-opératoire spécialisé et non un centre médical. Les services fournis concernent le repos et un suivi de base, mais n'incluent pas de soins médicaux directs." },
        { t: "Assurance obligatoire", b: "Tous les patients doivent disposer d'une police d'assurance médicale fournie par leur chirurgien ou leur établissement médical, couvrant toute éventualité médicale liée à leur intervention." },
        { t: "Suivi et notification", b: "Recovery House Medellín assure un suivi de base de l'évolution des patients et informe le chirurgien traitant des nouvelles générales. Ceci ne constitue ni un diagnostic ni un traitement médical." },
        { t: "Protocole d'urgence", b: "En cas d'urgence médicale, l'équipe de Recovery House Medellín est formée pour prévenir le médecin et coordonner une ambulance afin d'assurer une prise en charge rapide dans un établissement médical. Nous n'assumons aucune responsabilité directe quant au traitement médical du patient." },
        { t: "Limitation de responsabilité", b: "Recovery House Medellín n'est pas responsable des complications médicales, réactions indésirables ou résultats de la chirurgie de l'invité. La responsabilité médicale incombe exclusivement au chirurgien traitant et à l'établissement médical." },
        { t: "Consentement et acceptation des conditions", b: "Tous les invités doivent signer un consentement éclairé reprenant ces politiques avant le début de leur séjour." },
      ],
    },
    {
      h: "5. Politique relative aux effets personnels et objets perdus",
      items: [
        { t: "Responsabilité des effets personnels", b: "Recovery House Medellín n'est pas responsable des objets personnels laissés dans la chambre ou les espaces communs. Il incombe exclusivement à l'invité de s'assurer d'emporter toutes ses affaires à son départ." },
        { t: "Objets oubliés", b: "Si un objet personnel est trouvé par le personnel après le départ de l'invité, celui-ci doit organiser sa récupération ou son envoi à ses frais et à ses risques. Recovery House Medellín n'est pas responsable des objets perdus, oubliés ou endommagés." },
      ],
    },
    {
      h: "6. Politique de protection des données et de confidentialité",
      items: [
        { t: "Traitement des données personnelles", b: "Recovery House Medellín respecte la loi 1581 de 2012 sur la protection des données personnelles. Les informations de santé et les données personnelles des invités sont traitées en toute confidentialité et ne sont communiquées à des tiers qu'avec l'autorisation explicite de l'invité." },
        { t: "Consentement au partage d'informations médicales", b: "Si l'invité a besoin de services médicaux supplémentaires, son consentement sera demandé pour partager les informations pertinentes avec des prestataires externes." },
      ],
    },
    {
      h: "7. Politique de conduite",
      items: [
        { t: "Respect des règles de conduite", b: "Les invités doivent respecter les règles de vie commune et les autres personnes. Recovery House Medellín se réserve le droit de mettre fin à un séjour en cas de comportement inapproprié." },
        { t: "Responsabilité des dommages", b: "Tout dommage aux installations causé par l'invité relève de sa responsabilité, et il doit en couvrir les frais de réparation ou de remplacement." },
        { t: "Objets de valeur et sécurité", b: "Recovery House Medellín n'est pas responsable de la perte ou de la détérioration des objets personnels et recommande de ne pas laisser d'objets de valeur sans surveillance." },
      ],
    },
    {
      h: "8. Politique de réclamations et de résolution des conflits",
      items: [
        { t: "Dépôt des réclamations", b: "Les réclamations ou problèmes doivent être soumis par écrit via les canaux de communication officiels." },
        { t: "Processus de conciliation", b: "Recovery House Medellín s'efforcera de résoudre tout différend à l'amiable. Si aucun accord n'est trouvé, les parties pourront recourir aux voies légales." },
      ],
    },
    {
      h: "9. Politique de communication",
      items: [
        { t: "Canaux officiels", b: "Toutes les communications officielles concernant les réservations, paiements, annulations ou modifications doivent passer par les canaux de contact autorisés de Recovery House Medellín." },
        { t: "Délai de réponse", b: "Recovery House Medellín répondra aux demandes dans un délai maximal de 48 heures afin d'assurer une attention rapide." },
      ],
    },
  ],
};

const es: Terms = {
  title: "Políticas y condiciones generales",
  intro: "Recovery House Medellín",
  updated: "",
  sections: [
    {
      h: "1. Política de reserva y confirmación",
      items: [
        { t: "Reserva anticipada", b: "Todas las reservas deben hacerse con anticipación y se confirmarán por escrito, por correo electrónico o mensaje de texto. La confirmación incluirá las fechas de la estadía, el tipo de habitación y los servicios acordados." },
        { t: "Depósito de reserva", b: "Se requiere un depósito del 25 % del costo total de la estadía para asegurar la reserva. Este depósito confirma la disponibilidad y garantiza la habitación para las fechas solicitadas." },
        { t: "Confirmación formal", b: "Solo las reservas confirmadas formalmente y con el depósito pagado tienen disponibilidad garantizada. La confirmación indicará las políticas de cancelación o modificación aplicables." },
        { t: "Extensión de la reserva", b: "Las solicitudes de extensión de la estadía están sujetas a disponibilidad y solo se confirmarán después de revisar el calendario de ocupación de la casa. La extensión es válida únicamente cuando se emite una confirmación escrita, se entrega la factura de los días adicionales y se realiza el pago. Sin estos requisitos, no se puede garantizar la disponibilidad de la habitación." },
      ],
    },
    {
      h: "2. Política de modificación y cancelación de reservas",
      items: [
        { t: "Modificación de reservas", b: "Las modificaciones de la reserva deben solicitarse con anticipación y están sujetas a disponibilidad. Las solicitudes no confirmadas por escrito no pueden garantizarse. Una vez que el cliente ha ingresado a la casa, no se aceptan modificaciones ni reembolsos por salida anticipada, ya que mantenemos nuestro compromiso de tener la habitación disponible durante toda la estadía reservada." },
        {
          t: "Política de cancelación",
          b: "Las reservas pueden cancelarse en cualquier momento; sin embargo, por la naturaleza de nuestro servicio y porque reservamos el espacio exclusivamente para cada paciente, aplica la siguiente política:",
          sub: [
            "Todas las reservas están sujetas a una tarifa de cancelación del 50 %, ya que nos comprometemos a mantener la habitación reservada para tu estadía.",
            "Las cancelaciones realizadas 12 días o más antes de la fecha de ingreso programada recibirán un reembolso del 50 % del valor total de la reserva pagado.",
            "Las cancelaciones realizadas con menos de 12 días de anticipación a la fecha de ingreso programada tendrán una penalidad del 100 % del valor pagado y no habrá reembolso.",
            "Los reembolsos aprobados pueden tardar hasta 60 días en procesarse a partir de la fecha en que se presenta formalmente la solicitud de cancelación.",
          ],
        },
      ],
      after: "Esta política nos permite mantener la disponibilidad para cada paciente y seguir ofreciendo servicios de cuidado en la recuperación de alta calidad.",
    },
    {
      h: "3. Política de pagos",
      items: [
        { t: "Medios de pago aceptados", b: "El pago puede hacerse por transferencia, tarjeta de crédito o débito, en línea o en efectivo." },
        { t: "Recargos de pago", b: "Los pagos con tarjeta de crédito y tarjetas internacionales tienen un recargo del 5 % por transacción." },
        { t: "Saldo pendiente", b: "El saldo restante de la estadía debe pagarse antes del ingreso o según lo acordado en la confirmación de la reserva." },
        { t: "Política de no reembolso", b: "Una vez confirmada la reserva y realizado el pago, los valores pagados no son reembolsables, salvo situaciones excepcionales a discreción de la administración." },
      ],
    },
    {
      h: "4. Política de responsabilidad y limitación de servicios médicos",
      items: [
        { t: "Naturaleza de los servicios", b: "Recovery House Medellín es un alojamiento especializado en recuperación postoperatoria y no un centro médico. Los servicios prestados son de descanso y seguimiento básico, y no incluyen atención médica directa." },
        { t: "Requisito de seguro", b: "Todos los pacientes deben contar con una póliza de seguro médico proporcionada por su cirujano o institución médica, que cubra cualquier eventualidad médica relacionada con su procedimiento." },
        { t: "Seguimiento y notificación", b: "Recovery House Medellín realiza un seguimiento básico de la evolución de los pacientes e informa al cirujano tratante sobre novedades generales. Esto no constituye diagnóstico ni tratamiento médico." },
        { t: "Protocolo de emergencia", b: "En caso de una emergencia médica, el equipo de Recovery House Medellín está capacitado para avisar al médico y coordinar una ambulancia para una atención rápida en un centro médico. No asumimos responsabilidad directa por el tratamiento médico del paciente." },
        { t: "Limitación de responsabilidad", b: "Recovery House Medellín no es responsable de complicaciones médicas, reacciones adversas ni resultados de la cirugía del huésped. La responsabilidad médica recae exclusivamente en el cirujano tratante y la institución médica." },
        { t: "Consentimiento y aceptación de las condiciones", b: "Todos los huéspedes deben firmar un consentimiento informado con estas políticas antes del inicio de su estadía." },
      ],
    },
    {
      h: "5. Política de pertenencias personales y objetos olvidados",
      items: [
        { t: "Responsabilidad sobre pertenencias", b: "Recovery House Medellín no se hace responsable de los objetos personales dejados en la habitación o en las áreas comunes. Es responsabilidad exclusiva del huésped asegurarse de recoger todas sus pertenencias al salir." },
        { t: "Objetos olvidados", b: "Si el personal encuentra un objeto personal después de la salida del huésped, este deberá coordinar su recogida o envío por su propia cuenta y riesgo. Recovery House Medellín no se hace responsable de objetos perdidos, olvidados o dañados." },
      ],
    },
    {
      h: "6. Política de protección de datos y confidencialidad",
      items: [
        { t: "Tratamiento de datos personales", b: "Recovery House Medellín cumple con la Ley 1581 de 2012 de protección de datos personales. La información de salud y los datos personales de los huéspedes se tratan con estricta confidencialidad y solo se comparten con terceros con la autorización explícita del huésped." },
        { t: "Consentimiento para compartir información médica", b: "Si el huésped requiere servicios médicos adicionales, se solicitará su consentimiento para compartir la información pertinente con proveedores externos." },
      ],
    },
    {
      h: "7. Política de convivencia",
      items: [
        { t: "Cumplimiento de las normas de convivencia", b: "Se espera que los huéspedes respeten las normas de convivencia y a los demás. Recovery House Medellín se reserva el derecho de terminar una estadía por comportamiento inapropiado." },
        { t: "Responsabilidad por daños", b: "Cualquier daño a las instalaciones causado por el huésped es su responsabilidad, y deberá cubrir los costos de reparación o reposición." },
        { t: "Objetos de valor y seguridad", b: "Recovery House Medellín no se hace responsable por la pérdida o daño de objetos personales y recomienda no dejar objetos de valor sin vigilancia." },
      ],
    },
    {
      h: "8. Política de quejas y resolución de conflictos",
      items: [
        { t: "Presentación de quejas", b: "Las quejas o inconvenientes deben presentarse por escrito a través de los canales de comunicación oficiales." },
        { t: "Proceso de conciliación", b: "Recovery House Medellín buscará resolver cualquier diferencia de manera amistosa. Si no se llega a un acuerdo, las partes podrán acudir a las vías legales." },
      ],
    },
    {
      h: "9. Política de comunicación",
      items: [
        { t: "Canales oficiales", b: "Todas las comunicaciones oficiales sobre reservas, pagos, cancelaciones o modificaciones deben hacerse a través de los canales de contacto autorizados de Recovery House Medellín." },
        { t: "Tiempo de respuesta", b: "Recovery House Medellín responderá las solicitudes en un plazo máximo de 48 horas para garantizar una atención oportuna." },
      ],
    },
  ],
};

export const terms: Record<Lang, Terms> = { en, fr, es };
