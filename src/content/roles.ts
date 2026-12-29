import type { Locale } from "@/i18n/config";

/*
 * The role choice ("who are you?"): a pop-up on the first visit, a section on the home page and
 * one page per role that shows what Upwise does for that person. Only describe what the site
 * does today, and keep subscription prices out: these pages are public.
 */

export const companyRoles = ["hr", "prevention", "manager", "agency"] as const;
export const providerRoles = ["centre", "trainer"] as const;
export const roles = [...companyRoles, ...providerRoles] as const;
export type Role = (typeof roles)[number];

export const isRole = (r: string): r is Role => (roles as readonly string[]).includes(r);
export const isProviderRole = (r: Role) => (providerRoles as readonly string[]).includes(r);

/**
 * Shortcuts on the role pages: a label per language, and either a search word per language or a
 * category. A shortcut without upcoming courses is hidden.
 */
type Topic = { label: Record<Locale, string>; q?: Record<Locale, string>; category?: string };
const same = (x: string) => ({ nl: x, fr: x, en: x });
const topics = {
  forklift: { label: { nl: "Heftruck", fr: "Chariot élévateur", en: "Forklift" }, q: { nl: "heftruck", fr: "chariot élévateur", en: "forklift" } },
  reachtruck: { label: { nl: "Reachtruck", fr: "Reach truck", en: "Reach truck" }, q: { nl: "reachtruck", fr: "reach truck", en: "reach truck" } },
  vca: { label: same("VCA"), q: same("VCA") },
  firstAid: { label: { nl: "EHBO", fr: "Secourisme", en: "First aid" }, q: { nl: "EHBO", fr: "secourisme", en: "first aid" } },
  fire: { label: { nl: "Brand blussen", fr: "Extincteurs", en: "Fire extinguishers" }, q: { nl: "brandblus", fr: "extincteur", en: "fire extinguisher" } },
  height: { label: { nl: "Werken op hoogte", fr: "Travail en hauteur", en: "Working at height" }, category: "working-at-height" },
  electrical: { label: { nl: "BA4 en BA5", fr: "BA4 et BA5", en: "BA4 and BA5" }, category: "electrical-safety" },
  confined: { label: { nl: "Besloten ruimten", fr: "Espaces confinés", en: "Confined spaces" }, q: { nl: "besloten ruimte", fr: "espace confiné", en: "confined space" } },
  asbestos: { label: { nl: "Asbest", fr: "Amiante", en: "Asbestos" }, q: { nl: "asbest", fr: "amiante", en: "asbestos" } },
  code95: { label: same("Code 95"), q: same("Code 95") },
  communication: { label: { nl: "Communicatie en weerbaarheid", fr: "Communication et résilience", en: "Communication and resilience" }, category: "personal-development" },
} satisfies Record<string, Topic>;

const t = topics;
export const roleTopics: Record<Role, Topic[]> = {
  hr: [t.firstAid, t.forklift, t.vca, t.communication],
  prevention: [t.vca, t.height, t.electrical, t.confined, t.asbestos, t.fire],
  manager: [t.forklift, t.firstAid, t.vca, t.electrical, t.code95],
  agency: [t.vca, t.forklift, t.reachtruck, t.code95],
  centre: [],
  trainer: [],
};

type RoleText = {
  /** Short name on the button. */
  name: string;
  title: string;
  lead: string;
  points: [title: string, text: string][];
};
type RoleContent = {
  title: string;
  text: string;
  seek: string;
  offer: string;
  browse: string;
  note: string;
  close: string;
  otherRole: string;
  viewingAs: string;
  goToPage: string;
  clear: string;
  popular: string;
  roles: Record<Role, RoleText>;
};

const nl: RoleContent = {
  title: "Waarmee kunnen we je helpen?",
  text: "Kies je rol en zie meteen wat Upwise voor jou doet.",
  seek: "Ik zoek opleidingen voor mijn team",
  offer: "Ik geef zelf opleidingen",
  browse: "Gewoon rondkijken",
  note: "We onthouden dit alleen in je eigen browser.",
  close: "Sluiten",
  otherRole: "Een andere rol?",
  viewingAs: "Je bekijkt Upwise als",
  goToPage: "Naar jouw pagina",
  clear: "Wissen",
  popular: "Vaak gezocht in jouw rol",
  roles: {
    hr: {
      name: "HR en opleidingen",
      title: "Alle opleidingen van je team op één plek",
      lead: "Van de eerste zoekopdracht tot het overzicht per medewerker: je regelt het zonder losse mails en Excel-lijsten.",
      points: [
        ["Vergelijk in één keer", "Zie data, plaatsen, lestaal en vrije plaatsen van verschillende opleiders naast elkaar."],
        ["Schrijf meerdere mensen in", "Voeg alle deelnemers toe in dezelfde boeking en krijg één bevestiging."],
        ["Volg op per medewerker", "In je bedrijfsaccount zie je wie welke opleiding volgde, met je boekingen en facturen erbij."],
      ],
    },
    prevention: {
      name: "Preventieadviseur",
      title: "De juiste veiligheidsopleiding voor elk risico",
      lead: "Zoek per veiligheidsdomein, van werken op hoogte tot gevaarlijke stoffen, en kijk bij elke opleiding wie ze geeft.",
      points: [
        ["Zoek per domein", "Heftruck, VCA, EHBO, brand, elektriciteit en meer, ingedeeld zoals jij ermee werkt."],
        ["Weet wie de opleiding geeft", "Bij elke aanbieding staat de opleider. Upwise controleert opleiders en hun erkenningen voor ze online komen."],
        ["Opleiding op je eigen werkvloer", "Beschrijf je groep en je situatie, en vergelijk de offertes van passende opleiders."],
      ],
    },
    manager: {
      name: "Zaakvoerder",
      title: "Je mensen opgeleid, zonder dagen zoekwerk",
      lead: "Geen HR-dienst? Geen probleem. Zoek, kies een datum en schrijf je mensen in.",
      points: [
        ["Dicht bij de deur", "Filter op regio, stad en datum, en zie meteen waar nog plaats is."],
        ["Eén factuur", "Boek je bij verschillende opleiders, dan loopt de facturatie toch via één partij."],
        ["Vrijblijvend een offerte", "Voor een hele ploeg vraag je een opleiding op je eigen locatie aan. Pas als je een offerte kiest, ligt iets vast."],
      ],
    },
    agency: {
      name: "Uitzendkantoor",
      title: "Uitzendkrachten snel klaar voor de job",
      lead: "Vind de eerstvolgende datum met vrije plaatsen, in de regio waar je kandidaat aan de slag gaat.",
      points: [
        ["Eerste vrije datum bovenaan", "Opleidingen staan standaard op de eerstvolgende datum met vrije plaatsen."],
        ["In de juiste regio en taal", "Filter op Vlaanderen, Brussel of Wallonië en op Nederlands, Frans of Engels."],
        ["Houd overzicht", "Bewaar je kandidaten in je bedrijfsaccount en zie welke opleidingen ze al volgden."],
      ],
    },
    centre: {
      name: "Opleidingscentrum",
      title: "Vul de vrije plaatsen in je kalender",
      lead: "Zet je opleidingen en data online en bereik bedrijven die klaar zijn om te boeken.",
      points: [
        ["Boekingen, geen losse leads", "Bedrijven boeken online en jij krijgt de deelnemerslijst voor de start."],
        ["Alles in één dashboard", "Beheer je opleidingen, data, prijzen en vrije plaatsen, en stuur offertes voor incompany-aanvragen."],
        ["Eerlijke volgorde", "Niemand koopt ongemerkt een hogere plaats. Betaalde zichtbaarheid krijgt altijd een label."],
      ],
    },
    trainer: {
      name: "Zelfstandige lesgever",
      title: "Jij geeft les, wij brengen de bedrijven",
      lead: "Ook zonder eigen verkoopteam kom je in beeld bij bedrijven in heel België.",
      points: [
        ["Een eigen pagina", "Toon wie je bent, welke erkenningen je hebt en welke opleidingen je geeft."],
        ["Aanvragen die bij je passen", "Krijg incompany-aanvragen voor je onderwerpen en stuur online je offerte."],
        ["Geen gedoe met facturen", "Wij factureren de klant en betalen je maandelijks uit, min de commissie."],
      ],
    },
  },
};

const fr: RoleContent = {
  title: "Comment pouvons-nous vous aider ?",
  text: "Choisissez votre rôle et découvrez ce qu'Upwise fait pour vous.",
  seek: "Je cherche des formations pour mon équipe",
  offer: "Je donne des formations",
  browse: "Je regarde simplement",
  note: "Ce choix est conservé uniquement dans votre navigateur.",
  close: "Fermer",
  otherRole: "Un autre rôle ?",
  viewingAs: "Vous consultez Upwise en tant que",
  goToPage: "Vers votre page",
  clear: "Effacer",
  popular: "Souvent recherché dans votre rôle",
  roles: {
    hr: {
      name: "RH et formation",
      title: "Toutes les formations de votre équipe au même endroit",
      lead: "De la première recherche au suivi par collaborateur, sans e-mails épars ni fichiers Excel.",
      points: [
        ["Comparez en une fois", "Dates, lieux, langue et places libres de plusieurs organismes, côte à côte."],
        ["Inscrivez plusieurs personnes", "Ajoutez tous les participants dans la même réservation et recevez une seule confirmation."],
        ["Suivez chaque collaborateur", "Votre compte entreprise montre qui a suivi quelle formation, avec vos réservations et factures."],
      ],
    },
    prevention: {
      name: "Conseiller en prévention",
      title: "La bonne formation en sécurité pour chaque risque",
      lead: "Cherchez par domaine, du travail en hauteur aux substances dangereuses, et voyez qui donne chaque formation.",
      points: [
        ["Cherchez par domaine", "Chariot élévateur, VCA, secourisme, incendie, électricité et plus, classés comme vous travaillez."],
        ["Sachez qui donne la formation", "Chaque offre mentionne l'organisme. Upwise vérifie les organismes et leurs agréments avant la mise en ligne."],
        ["Une formation sur votre lieu de travail", "Décrivez votre groupe et votre situation, puis comparez les offres des organismes concernés."],
      ],
    },
    manager: {
      name: "Dirigeant",
      title: "Vos équipes formées, sans des jours de recherche",
      lead: "Pas de service RH ? Pas de problème. Cherchez, choisissez une date et inscrivez vos collaborateurs.",
      points: [
        ["Près de chez vous", "Filtrez par région, ville et date, et voyez tout de suite où il reste des places."],
        ["Une seule facture", "Même si vous réservez chez plusieurs organismes, la facturation passe par un seul interlocuteur."],
        ["Une offre sans engagement", "Pour toute une équipe, demandez une formation dans vos locaux. Rien n'est fixé tant que vous n'avez pas choisi une offre."],
      ],
    },
    agency: {
      name: "Agence d'intérim",
      title: "Des intérimaires vite prêts pour le poste",
      lead: "Trouvez la prochaine date avec des places libres, dans la région où votre candidat va travailler.",
      points: [
        ["La première date libre en haut", "Par défaut, les formations sont classées par prochaine date avec des places libres."],
        ["Dans la bonne région et la bonne langue", "Filtrez par Flandre, Bruxelles ou Wallonie, et par néerlandais, français ou anglais."],
        ["Gardez une vue d'ensemble", "Enregistrez vos candidats dans votre compte entreprise et voyez les formations déjà suivies."],
      ],
    },
    centre: {
      name: "Centre de formation",
      title: "Remplissez les places libres de votre calendrier",
      lead: "Mettez vos formations et vos dates en ligne et touchez des entreprises prêtes à réserver.",
      points: [
        ["Des réservations, pas de simples contacts", "Les entreprises réservent en ligne et vous recevez la liste des participants avant le début."],
        ["Tout dans un tableau de bord", "Gérez formations, dates, prix et places libres, et envoyez vos offres pour les demandes en entreprise."],
        ["Un classement honnête", "Personne n'achète discrètement une meilleure place. La visibilité payante est toujours signalée."],
      ],
    },
    trainer: {
      name: "Formateur indépendant",
      title: "Vous formez, nous amenons les entreprises",
      lead: "Même sans équipe commerciale, faites-vous connaître auprès d'entreprises de toute la Belgique.",
      points: [
        ["Votre propre page", "Montrez qui vous êtes, vos agréments et les formations que vous donnez."],
        ["Des demandes qui vous correspondent", "Recevez des demandes en entreprise sur vos thèmes et envoyez votre offre en ligne."],
        ["Pas de soucis de facturation", "Nous facturons le client et vous payons chaque mois, commission déduite."],
      ],
    },
  },
};

const en: RoleContent = {
  title: "How can we help you?",
  text: "Pick your role and see what Upwise does for you.",
  seek: "I'm looking for training for my team",
  offer: "I give training myself",
  browse: "Just looking around",
  note: "We only remember this in your own browser.",
  close: "Close",
  otherRole: "A different role?",
  viewingAs: "You are viewing Upwise as",
  goToPage: "Go to your page",
  clear: "Clear",
  popular: "Often searched in your role",
  roles: {
    hr: {
      name: "HR and training",
      title: "All your team's training in one place",
      lead: "From the first search to a record per employee, without scattered e-mails and spreadsheets.",
      points: [
        ["Compare in one go", "See dates, places, teaching language and free seats from several providers side by side."],
        ["Enrol several people", "Add all participants to the same booking and get one confirmation."],
        ["Keep track per employee", "Your company account shows who took which course, along with your bookings and invoices."],
      ],
    },
    prevention: {
      name: "Prevention adviser",
      title: "The right safety training for every risk",
      lead: "Search by safety domain, from working at height to hazardous substances, and see who gives each course.",
      points: [
        ["Search by domain", "Forklift, VCA, first aid, fire, electricity and more, grouped the way you work."],
        ["Know who gives the course", "Every offer names the provider. Upwise checks providers and their recognitions before they go online."],
        ["Training on your own work floor", "Describe your group and situation, and compare quotes from matching providers."],
      ],
    },
    manager: {
      name: "Business owner",
      title: "Your people trained, without days of searching",
      lead: "No HR department? No problem. Search, pick a date and enrol your people.",
      points: [
        ["Close to home", "Filter by region, city and date, and see straight away where there are seats left."],
        ["One invoice", "Even if you book with several providers, invoicing runs through one party."],
        ["A quote without obligation", "For a whole crew, ask for training at your own site. Nothing is fixed until you pick a quote."],
      ],
    },
    agency: {
      name: "Temp agency",
      title: "Temporary workers ready for the job, fast",
      lead: "Find the next date with free seats, in the region where your candidate will work.",
      points: [
        ["First free date on top", "By default, courses are ranked by the next date with free seats."],
        ["In the right region and language", "Filter by Flanders, Brussels or Wallonia and by Dutch, French or English."],
        ["Keep the overview", "Save your candidates in your company account and see which courses they already took."],
      ],
    },
    centre: {
      name: "Training centre",
      title: "Fill the free seats in your calendar",
      lead: "Put your courses and dates online and reach companies that are ready to book.",
      points: [
        ["Bookings, not loose leads", "Companies book online and you get the participant list before the start."],
        ["Everything in one dashboard", "Manage courses, dates, prices and free seats, and send quotes for in-company requests."],
        ["Fair ranking", "Nobody quietly buys a higher spot. Paid visibility always carries a label."],
      ],
    },
    trainer: {
      name: "Independent trainer",
      title: "You teach, we bring the companies",
      lead: "Get noticed by companies across Belgium, even without a sales team.",
      points: [
        ["Your own page", "Show who you are, which recognitions you hold and which courses you give."],
        ["Requests that suit you", "Get in-company requests on your topics and send your quote online."],
        ["No invoicing hassle", "We invoice the customer and pay you out every month, minus the commission."],
      ],
    },
  },
};

export const roleContent: Record<Locale, RoleContent> = { nl, fr, en };
