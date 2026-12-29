/**
 * A short, plain description per course type, matched on the provider's course name. The first
 * rule that fits wins, so specific rules come first. Courses without a match keep the general
 * text of their category (see seed.ts).
 *
 * Forklift and first aid follow MCL's own topic pages; MCL publishes no text per course, so the
 * other descriptions are ours, based on the course name.
 *
 * Course names stay in the provider's language, and search looks in the description too. So use
 * the everyday word for the subject in each language: that is how a French or English visitor
 * finds a course with a Dutch name.
 */
type L3 = [nl: string, fr: string, en: string];

const rules: [RegExp, L3][] = [
  // Code 95 and ADR
  [/brandbestrijding/i, [
    "Wat je als chauffeur doet bij een beginnende brand aan je voertuig of lading.",
    "Ce que vous faites comme chauffeur en cas de début d'incendie du véhicule ou du chargement.",
    "What to do as a driver when a fire starts in your vehicle or load.",
  ]],
  [/EHBO Code 95|premiers secours/i, [
    "Eerste hulp (EHBO) voor chauffeurs: juist handelen bij een ongeval onderweg.",
    "Premiers secours (secourisme) pour chauffeurs : bien réagir lors d'un accident sur la route.",
    "First aid for drivers: how to act after an accident on the road.",
  ]],
  [/ecodriving|conduite économique/i, [
    "Zuiniger en rustiger leren rijden, met individuele begeleiding achter het stuur.",
    "Apprendre à conduire de façon plus économique et plus souple, avec un accompagnement individuel au volant.",
    "Learn to drive more economically and smoothly, with individual coaching behind the wheel.",
  ]],
  [/ladingzekering|arrimage/i, [
    "Lading goed verdelen en vastzetten, zodat er onderweg niets schuift of valt.",
    "Bien répartir et arrimer le chargement pour que rien ne glisse ni ne tombe en route.",
    "Spread and secure a load properly, so nothing shifts or falls on the way.",
  ]],
  [/actualisering veiligheid/i, [
    "Je kennis van veilig rijden en werken met de vrachtwagen weer bijwerken.",
    "Remettre à jour vos connaissances de la conduite et du travail en sécurité avec un camion.",
    "Refresh what you know about driving and working safely with a truck.",
  ]],
  [/ergonomie/i, [
    "Als chauffeur gezond zitten, tillen, laden en lossen.",
    "S'asseoir, soulever, charger et décharger sans se blesser quand on est chauffeur.",
    "Sit, lift, load and unload as a driver without hurting your back.",
  ]],
  [/rusttijden|temps de conduite/i, [
    "Hoe lang je mag rijden, wanneer je rust en hoe je de tachograaf juist gebruikt.",
    "Combien de temps vous pouvez conduire, quand vous reposer et comment bien utiliser le tachygraphe.",
    "How long you may drive, when to rest and how to use the tachograph correctly.",
  ]],
  [/dode hoek/i, [
    "Aanrijdingen in de dode hoek en schade bij het manoeuvreren voorkomen.",
    "Éviter les accidents d'angle mort et les dégâts lors des manœuvres.",
    "Prevent blind-spot accidents and damage while manoeuvring.",
  ]],
  [/situation d.urgence|noodsituaties/i, [
    "Rustig en juist reageren bij pech, een ongeval of een andere noodsituatie onderweg.",
    "Réagir calmement et correctement en cas de panne, d'accident ou d'autre urgence sur la route.",
    "Respond calmly and correctly to a breakdown, accident or other emergency on the road.",
  ]],
  [/criminaliteit/i, [
    "Diefstal en andere criminaliteit onderweg herkennen en voorkomen.",
    "Reconnaître et prévenir le vol et d'autres formes de criminalité sur la route.",
    "Recognise and prevent theft and other crime on the road.",
  ]],
  [/transport asbestafval/i, [
    "Asbestafval veilig laden, vervoeren en afleveren.",
    "Charger, transporter et livrer des déchets d'amiante en toute sécurité.",
    "Load, transport and deliver asbestos waste safely.",
  ]],
  [/wegcode internationaal/i, [
    "Verkeersregels voor vrachtwagens en bussen in het buitenland.",
    "Le code de la route à l'étranger pour camions et autocars.",
    "Traffic rules abroad for trucks and buses.",
  ]],
  [/wegcode nationaal|code de la route national/i, [
    "De Belgische verkeersregels voor vrachtwagens en bussen opfrissen.",
    "Rafraîchir le code de la route belge pour camions et autocars.",
    "Refresh the Belgian traffic rules for trucks and buses.",
  ]],
  [/onder vrijstelling/i, [
    "Kleine hoeveelheden gevaarlijke stoffen vervoeren onder een ADR-vrijstelling: wat mag en wat niet.",
    "Transporter de petites quantités de matières dangereuses sous exemption ADR : ce qui est permis ou non.",
    "Carry small quantities of dangerous goods under an ADR exemption: what is allowed and what is not.",
  ]],
  [/imago/i, [
    "Hoe je als chauffeur je bedrijf goed vertegenwoordigt bij klanten en in het verkeer.",
    "Comment bien représenter votre entreprise auprès des clients et sur la route.",
    "How to represent your company well with customers and on the road.",
  ]],
  [/ADR bijscholing.*tank/i, [
    "Je ADR-certificaat verlengen voor gevaarlijke goederen in verpakkingen en in tanks.",
    "Renouveler votre certificat ADR pour les marchandises dangereuses en colis et en citerne.",
    "Renew your ADR certificate for dangerous goods in packages and in tanks.",
  ]],
  [/ADR bijscholing/i, [
    "Je ADR-certificaat verlengen voor gevaarlijke goederen in verpakkingen, zoals vaten en dozen.",
    "Renouveler votre certificat ADR pour les marchandises dangereuses en colis, comme des fûts et des cartons.",
    "Renew your ADR certificate for dangerous goods in packages, such as drums and boxes.",
  ]],
  [/ADR initi.*tank/i, [
    "Eerste ADR-opleiding voor chauffeurs die gevaarlijke goederen vervoeren in verpakkingen en in tanks.",
    "Première formation ADR pour les chauffeurs qui transportent des marchandises dangereuses en colis et en citerne.",
    "First ADR course for drivers who carry dangerous goods in packages and in tanks.",
  ]],
  [/ADR initi/i, [
    "Eerste ADR-opleiding voor chauffeurs die gevaarlijke goederen vervoeren in verpakkingen, zoals vaten en dozen.",
    "Première formation ADR pour les chauffeurs qui transportent des marchandises dangereuses en colis, comme des fûts et des cartons.",
    "First ADR course for drivers who carry dangerous goods in packages, such as drums and boxes.",
  ]],
  // Internal transport and lifting
  [/train the trainer/i, [
    "Leer hoe je collega's zelf opleidt in intern transport.",
    "Apprenez à former vous-même vos collègues au transport interne.",
    "Learn how to train your own colleagues in internal transport.",
  ]],
  [/reachtruck|m[âa]t r[ée]tractable/i, [
    "Veilig rijden en stapelen met een reachtruck, de smalle truck voor hoge rekken in het magazijn.",
    "Conduire et gerber en sécurité avec un reach truck (chariot à mât rétractable), pour les rayonnages hauts de l'entrepôt.",
    "Drive and stack safely with a reach truck, the narrow truck for high warehouse racks.",
  ]],
  [/heftruck|chariot [ée]l[ée]vateur/i, [
    "Veilig en efficiënt leren werken met een heftruck: veilig rijden en correct stapelen, in realistische werksituaties.",
    "Apprendre à travailler en sécurité et efficacement avec un chariot élévateur (clark) : bien conduire et gerber, dans des situations de travail réalistes.",
    "Learn to work safely and efficiently with a forklift: safe driving and correct stacking, in realistic work situations.",
  ]],
  [/stapelaar/i, [
    "Pallets veilig verplaatsen en stapelen met een elektrische stapelaar.",
    "Déplacer et empiler des palettes en sécurité avec un gerbeur électrique.",
    "Move and stack pallets safely with an electric stacker.",
  ]],
  [/rolbrug|pont roulant/i, [
    "Lasten veilig hijsen en verplaatsen met een rolbrug, de kraan die boven in de hal over rails rijdt.",
    "Lever et déplacer des charges en sécurité avec un pont roulant, la grue qui roule en hauteur dans le hall.",
    "Lift and move loads safely with an overhead crane, which runs on rails high up in the hall.",
  ]],
  [/aanslaan van lasten/i, [
    "Lasten juist vastmaken aan een kraan met kettingen, stroppen of kabels.",
    "Bien élinguer des charges à une grue avec des chaînes, des élingues ou des câbles.",
    "Attach loads to a crane correctly with chains, slings or cables (rigging).",
  ]],
  // Working at height
  [/hoogwerker|nacelle/i, [
    "Veilig werken op hoogte vanuit een hoogwerker.",
    "Travailler en hauteur en sécurité depuis une nacelle élévatrice.",
    "Work at height safely from an aerial work platform.",
  ]],
  [/module III.*steiger/i, [
    "Voor wie toezicht houdt op het opbouwen van een steiger en controleert of ze veilig is.",
    "Pour ceux qui surveillent le montage d'un échafaudage et contrôlent sa sécurité (travail en hauteur).",
    "For people who supervise building a scaffold and check that it is safe (working at height).",
  ]],
  [/werken op hoogte/i, [
    "De basis om veilig op hoogte te werken en vallen te voorkomen.",
    "Les bases pour travailler en hauteur en sécurité et éviter les chutes.",
    "The basics of working at height safely and preventing falls.",
  ]],
  // Safety, first aid, electricity
  [/VCA VOL/i, [
    "VCA voor leidinggevenden: veilig werken organiseren en je ploeg aansturen.",
    "VCA pour les cadres opérationnels : organiser la sécurité et diriger votre équipe.",
    "VCA for supervisors: organise safe work and lead your team.",
  ]],
  [/VCA/i, [
    "De basisregels om veilig te werken, voor uitvoerende medewerkers.",
    "Les règles de base du travail en sécurité, pour le personnel opérationnel.",
    "The basic rules of working safely, for operational staff.",
  ]],
  [/basisveiligheidsopleiding/i, [
    "De basis van veilig werken op een bouwplaats.",
    "Les bases du travail en sécurité sur un chantier de construction.",
    "The basics of working safely on a construction site.",
  ]],
  [/EHBO bijscholing/i, [
    "Je kennis van eerste hulp opfrissen als hulpverlener in je bedrijf.",
    "Recyclage de secourisme : rafraîchir vos connaissances de secouriste en entreprise.",
    "Refresh your first aid skills as a first aider in your company.",
  ]],
  [/EHBO/i, [
    "Direct en doeltreffend leren helpen als hulpverlener op het werk, van kleine verwondingen tot levensbedreigende situaties. Je oefent in realistische scenario's.",
    "Formation de base en secourisme : aider vite et bien au travail, de la petite blessure à la situation vitale. Vous vous exercez dans des scénarios réalistes.",
    "Learn to give first aid quickly and effectively at work, from small injuries to life-threatening situations. You practise in realistic scenarios.",
  ]],
  [/brandblus/i, [
    "Een beginnende brand veilig blussen met een brandblusser of een ander klein blusmiddel.",
    "Éteindre un début d'incendie en sécurité avec un extincteur ou un autre petit moyen d'extinction.",
    "Put out a small fire safely with a fire extinguisher or other small equipment.",
  ]],
  [/\bBA4\b/, [
    "Voor wie in de buurt van elektrische installaties werkt en de gevaren moet kennen. Je werkgever geeft de bevoegdheid BA4.",
    "Pour ceux qui travaillent à proximité d'installations électriques et doivent en connaître les dangers. L'employeur attribue l'habilitation BA4.",
    "For people who work near electrical installations and need to know the dangers. The employer grants the BA4 authorisation.",
  ]],
  [/\bBA5\b/, [
    "Voor technici die zelf aan elektrische installaties werken. Je werkgever geeft de bevoegdheid BA5.",
    "Pour les techniciens qui interviennent eux-mêmes sur des installations électriques. L'employeur attribue l'habilitation BA5.",
    "For technicians who work on electrical installations themselves. The employer grants the BA5 authorisation.",
  ]],
  [/asbest verwijderen/i, [
    "Kleine asbestwerken veilig uitvoeren volgens de regels voor eenvoudige handelingen.",
    "Effectuer de petits travaux d'amiante en sécurité selon les règles des traitements simples.",
    "Carry out minor asbestos work safely under the rules for simple operations.",
  ]],
  [/adembescherming/i, [
    "Werken met een persluchttoestel op plaatsen waar de lucht niet veilig is.",
    "Travailler avec un appareil respiratoire à air comprimé là où l'air n'est pas sûr.",
    "Work with a compressed-air breathing set in places where the air is not safe.",
  ]],
  [/veiligheidswacht/i, [
    "Toezicht houden terwijl collega's in een besloten ruimte werken, en juist alarm slaan.",
    "Surveiller des collègues qui travaillent dans un espace confiné et bien donner l'alerte.",
    "Watch over colleagues working in a confined space, and raise the alarm correctly.",
  ]],
  // Technical and personal
  [/herkeuring PE/i, [
    "Je kwalificatie voor het lassen van PE-leidingen vernieuwen.",
    "Renouveler votre qualification pour le soudage de conduites en PE.",
    "Renew your qualification for welding PE pipes.",
  ]],
  [/stuiklassen/i, [
    "PE-leidingen lassen met drie technieken: elektro-, zadel- en stuiklassen.",
    "Souder des conduites en PE avec trois techniques : électrosoudage, selles et soudage bout à bout.",
    "Weld PE pipes with three techniques: electrofusion, saddle and butt welding.",
  ]],
  [/zadellassen/i, [
    "PE-leidingen lassen met elektro- en zadellassen.",
    "Souder des conduites en PE par électrosoudage et avec des selles.",
    "Weld PE pipes with electrofusion and saddle welding.",
  ]],
  [/ACT voor HR/i, [
    "Mentaal weerbaar blijven onder druk, voor wie in HR werkt.",
    "Garder sa résistance mentale sous pression, pour ceux qui travaillent en RH.",
    "Stay mentally resilient under pressure, for people who work in HR.",
  ]],
  [/verbindend communiceren/i, [
    "Duidelijk en met respect communiceren, ook als het moeilijk loopt.",
    "Communiquer clairement et avec respect, même quand c'est difficile.",
    "Communicate clearly and respectfully, even when things get difficult.",
  ]],
];

export const courseText = (title: string): L3 | undefined => rules.find(([re]) => re.test(title))?.[1];
