/**
 * Content generator for Site Factory.
 *
 * Produces realistic French marketing copy for Swiss businesses
 * based on their sector, company name, and city.
 */

import type { Prospect, SectorContent } from './types.js';

// ---------------------------------------------------------------------------
// Sector content database
// ---------------------------------------------------------------------------

interface SectorEntry {
  /** Multiple tagline options (pick per template variant) */
  taglines: string[];
  /** Long-form company description template.  Placeholders: {company}, {city}, {address} */
  descriptionTemplate: string;
  /** Typical services with icons */
  services: Array<{ title: string; description: string; icon: string }>;
}

const sectorDatabase: Record<string, SectorEntry> = {
  dentiste: {
    taglines: [
      'Votre sourire, notre priorite',
      'Des soins dentaires d\'excellence au coeur de {city}',
      'Un sourire eclatant, une equipe passionnee',
    ],
    descriptionTemplate:
      'Situe au coeur de {city}, {company} vous accueille dans un cadre moderne et chaleureux. ' +
      'Notre equipe de professionnels qualifies met tout en oeuvre pour vous offrir des soins dentaires ' +
      'de la plus haute qualite, alliant technologies de pointe et approche humaine. ' +
      'Que ce soit pour un simple controle ou un traitement complexe, nous vous accompagnons ' +
      'a chaque etape avec bienveillance et expertise.',
    services: [
      { title: 'Soins dentaires generaux', description: 'Controles, detartrages, traitements des caries et soins conservateurs pour maintenir votre sante bucco-dentaire.', icon: 'tooth' },
      { title: 'Implantologie', description: 'Remplacement de dents manquantes par des implants de derniere generation pour un resultat naturel et durable.', icon: 'implant' },
      { title: 'Orthodontie', description: 'Alignement dentaire pour enfants et adultes, incluant les gouttieres transparentes Invisalign.', icon: 'braces' },
      { title: 'Blanchiment dentaire', description: 'Retrouvez un sourire eclatant grace a nos techniques de blanchiment professionnelles et securisees.', icon: 'sparkle' },
      { title: 'Chirurgie orale', description: 'Extractions, greffes osseuses et interventions chirurgicales realisees avec precision et confort.', icon: 'scalpel' },
    ],
  },

  restaurant: {
    taglines: [
      'Une experience culinaire inoubliable',
      'La passion du gout, l\'art de recevoir',
      'Saveurs authentiques au coeur de {city}',
    ],
    descriptionTemplate:
      '{company} vous invite a decouvrir une cuisine raffinee et genereuse au coeur de {city}. ' +
      'Notre chef elabore chaque plat avec des produits frais et de saison, issus de producteurs locaux. ' +
      'Dans une ambiance conviviale et elegante, laissez-vous tenter par notre carte aux saveurs surprenantes ' +
      'et notre selection de vins soigneusement choisis. Que ce soit pour un dejeuner d\'affaires, ' +
      'un diner romantique ou une soiree entre amis, nous vous promettons un moment d\'exception.',
    services: [
      { title: 'Cuisine de saison', description: 'Une carte renouvelee au fil des saisons, mettant en valeur les meilleurs produits du terroir genevois et romand.', icon: 'utensils' },
      { title: 'Carte des vins', description: 'Une selection raffinee de vins suisses et internationaux, conseillee par notre sommelier.', icon: 'wine' },
      { title: 'Evenements prives', description: 'Privatisation de notre salle pour vos evenements : anniversaires, seminaires, mariages et celebrations.', icon: 'party' },
      { title: 'Service traiteur', description: 'Faites venir notre cuisine chez vous pour vos receptions et evenements professionnels.', icon: 'catering' },
    ],
  },

  architecte: {
    taglines: [
      'Concevoir l\'espace, construire l\'avenir',
      'L\'architecture qui inspire, les espaces qui vivent',
      'Vision, precision, creation',
    ],
    descriptionTemplate:
      '{company} est un bureau d\'architecture base a {city}, specialise dans la conception de projets residentiels, ' +
      'commerciaux et publics. Forts de notre expertise et de notre sensibilite artistique, nous transformons ' +
      'vos idees en espaces de vie fonctionnels et esthetiques. Chaque projet est une aventure unique ' +
      'ou nous allions innovation architecturale, respect de l\'environnement et attention aux details.',
    services: [
      { title: 'Architecture residentielle', description: 'Conception de villas, appartements et immeubles d\'habitation alliant confort, esthetique et durabilite.', icon: 'home' },
      { title: 'Architecture commerciale', description: 'Amenagement de bureaux, commerces et espaces de travail optimises pour la productivite et le bien-etre.', icon: 'building' },
      { title: 'Renovation et transformation', description: 'Rehabilitation de batiments existants en respectant le patrimoine tout en apportant modernite et performance energetique.', icon: 'renovation' },
      { title: 'Design d\'interieur', description: 'Conception d\'espaces interieurs harmonieux, du choix des materiaux a l\'amenagement du mobilier.', icon: 'interior' },
      { title: 'Developpement durable', description: 'Projets Minergie et eco-construction pour des batiments a haute performance energetique.', icon: 'leaf' },
    ],
  },

  avocat: {
    taglines: [
      'Le droit au service de vos interets',
      'Expertise juridique, engagement personnel',
      'Votre partenaire juridique de confiance a {city}',
    ],
    descriptionTemplate:
      '{company} est une etude d\'avocats etablie a {city}, offrant un conseil juridique personnalise ' +
      'aux particuliers et aux entreprises. Notre equipe d\'avocats experimentes vous accompagne avec ' +
      'rigueur et discretion dans toutes vos demarches juridiques, qu\'il s\'agisse de droit des affaires, ' +
      'de droit de la famille ou de litiges. Nous nous engageons a defendre vos droits avec determination ' +
      'et a trouver des solutions pragmatiques et efficaces.',
    services: [
      { title: 'Droit des affaires', description: 'Conseil et representation en droit commercial, droit des societes, fusions-acquisitions et contrats.', icon: 'briefcase' },
      { title: 'Droit de la famille', description: 'Accompagnement en matiere de divorce, garde d\'enfants, successions et regimes matrimoniaux.', icon: 'family' },
      { title: 'Droit du travail', description: 'Conseil aux employeurs et employes sur les contrats, licenciements et contentieux sociaux.', icon: 'gavel' },
      { title: 'Droit immobilier', description: 'Transactions immobilieres, baux, copropriete et litiges lies a la propriete.', icon: 'house' },
      { title: 'Litiges et contentieux', description: 'Representation devant les tribunaux cantonaux et federaux, arbitrage et mediation.', icon: 'scale' },
    ],
  },

  fleuriste: {
    taglines: [
      'L\'emotion en fleurs',
      'Des creations florales qui racontent votre histoire',
      'Fleurs fraiches et compositions sur mesure',
    ],
    descriptionTemplate:
      '{company} est votre fleuriste artisan a {city}. Chaque bouquet est une oeuvre unique, ' +
      'composee avec passion a partir de fleurs fraiches selectionnees quotidiennement. Que ce soit ' +
      'pour offrir, decorer ou celebrer, nous mettons notre creativite et notre savoir-faire a votre service ' +
      'pour sublimer chaque moment de votre vie.',
    services: [
      { title: 'Bouquets sur mesure', description: 'Compositions personnalisees pour toutes les occasions : anniversaires, declarations, remerciements.', icon: 'flower' },
      { title: 'Decoration evenementielle', description: 'Mise en fleurs de mariages, receptions, galas et evenements d\'entreprise.', icon: 'event' },
      { title: 'Abonnements floraux', description: 'Livraison reguliere de compositions fraiches pour votre domicile ou vos bureaux.', icon: 'calendar' },
      { title: 'Livraison express', description: 'Livraison de bouquets dans tout le canton de Geneve, meme le jour meme.', icon: 'truck' },
    ],
  },

  coiffeur: {
    taglines: [
      'Reveler votre beaute naturelle',
      'L\'art de la coiffure au service de votre style',
      'Votre salon de coiffure d\'exception a {city}',
    ],
    descriptionTemplate:
      'Bienvenue chez {company}, votre salon de coiffure au coeur de {city}. ' +
      'Notre equipe de coiffeurs passionnes et experimentes vous accueille dans un espace moderne et detendant. ' +
      'Coupes tendance, colorations sur mesure et soins capillaires : nous prenons soin de vos cheveux ' +
      'avec les meilleures techniques et produits professionnels.',
    services: [
      { title: 'Coupe et coiffage', description: 'Coupes femmes, hommes et enfants realisees par nos stylistes experimentes pour un look qui vous ressemble.', icon: 'scissors' },
      { title: 'Coloration et meches', description: 'Techniques de coloration avancees : balayage, ombre hair, couleur sur mesure avec des produits respectueux.', icon: 'palette' },
      { title: 'Soins capillaires', description: 'Diagnostics capillaires et soins personnalises pour des cheveux sains, brillants et revitalises.', icon: 'spa' },
      { title: 'Coiffure evenementielle', description: 'Chignons, coiffures de mariee et mises en beaute pour vos evenements speciaux.', icon: 'star' },
    ],
  },

  boulangerie: {
    taglines: [
      'Le gout du pain artisanal, chaque jour',
      'Tradition et passion depuis des generations',
      'Pains, viennoiseries et douceurs faits maison',
    ],
    descriptionTemplate:
      '{company} perpetue la tradition boulangere au coeur de {city}. Chaque matin, nos artisans boulangers ' +
      'preparent avec amour pains, viennoiseries et patisseries a partir de farines selectionnees et de recettes ' +
      'transmises de generation en generation. Decouvrez le gout authentique du pain fait avec passion.',
    services: [
      { title: 'Pains artisanaux', description: 'Large choix de pains au levain, pains speciaux et pains de campagne cuits au four a bois.', icon: 'bread' },
      { title: 'Viennoiseries', description: 'Croissants au beurre, pains au chocolat, brioches et gourmandises preparees chaque matin.', icon: 'croissant' },
      { title: 'Patisseries', description: 'Tartes, gateaux, entremets et creations sucrees pour toutes les occasions.', icon: 'cake' },
      { title: 'Commandes speciales', description: 'Gateaux d\'anniversaire, pieces montees et creations sur mesure pour vos celebrations.', icon: 'gift' },
    ],
  },

  fiduciaire: {
    taglines: [
      'Votre partenaire de confiance en gestion financiere',
      'Expertise comptable et conseil fiscal a {city}',
      'La rigueur au service de votre reussite',
    ],
    descriptionTemplate:
      '{company} offre une gamme complete de services fiduciaires aux entreprises et aux particuliers ' +
      'a {city}. Notre equipe d\'experts-comptables et de conseillers fiscaux vous accompagne avec professionnalisme ' +
      'dans la gestion de vos finances, la tenue de votre comptabilite et l\'optimisation de votre situation fiscale. ' +
      'Nous sommes votre partenaire de confiance pour toutes vos questions financieres et administratives.',
    services: [
      { title: 'Comptabilite et revision', description: 'Tenue de comptabilite, revision des comptes et etablissement des etats financiers selon les normes suisses.', icon: 'calculator' },
      { title: 'Conseil fiscal', description: 'Optimisation fiscale, declarations d\'impots et planification fiscale pour entreprises et particuliers.', icon: 'document' },
      { title: 'Creation d\'entreprise', description: 'Accompagnement dans la creation de votre societe : choix de la forme juridique, statuts et inscription au RC.', icon: 'rocket' },
      { title: 'Gestion des salaires', description: 'Externalisation de la gestion des salaires, assurances sociales et declarations AVS/LPP.', icon: 'payroll' },
      { title: 'Conseil en gestion', description: 'Analyse financiere, budgetisation et conseil strategique pour optimiser la performance de votre entreprise.', icon: 'chart' },
    ],
  },

  plombier: {
    taglines: [
      'Votre plombier de confiance, rapide et fiable',
      'Depannage et installations sanitaires a {city}',
      'Service professionnel, intervention rapide',
    ],
    descriptionTemplate:
      '{company} est votre plombier de reference a {city} et dans tout le canton. ' +
      'Que ce soit pour une urgence, une installation neuve ou une renovation, notre equipe de plombiers ' +
      'qualifies intervient rapidement et efficacement. Nous garantissons un travail soigne, des tarifs transparents ' +
      'et un service client irreprochable.',
    services: [
      { title: 'Depannage urgent', description: 'Intervention rapide 7j/7 pour fuites, debouchages, pannes de chauffe-eau et urgences sanitaires.', icon: 'wrench' },
      { title: 'Installations sanitaires', description: 'Pose de salles de bains, cuisines, WC et equipements sanitaires neufs ou en renovation.', icon: 'faucet' },
      { title: 'Chauffage', description: 'Installation, entretien et reparation de systemes de chauffage, chaudieres et chauffe-eau.', icon: 'flame' },
      { title: 'Renovation de salle de bains', description: 'Transformation complete de votre salle de bains, de la conception a la realisation cle en main.', icon: 'bath' },
    ],
  },

  menuiserie: {
    taglines: [
      'L\'art du bois au service de vos projets',
      'Menuiserie sur mesure, qualite artisanale',
      'Creations en bois uniques pour votre interieur',
    ],
    descriptionTemplate:
      '{company} est un atelier de menuiserie artisanale situe a {city}. Specialises dans le travail du bois ' +
      'sur mesure, nous realisons cuisines, placards, escaliers et agencements interieurs avec un souci constant ' +
      'de qualite et de finition. Chaque projet est concu en etroite collaboration avec nos clients pour repondre ' +
      'parfaitement a leurs attentes.',
    services: [
      { title: 'Cuisines sur mesure', description: 'Conception et realisation de cuisines entierement personnalisees, du plan a la pose.', icon: 'kitchen' },
      { title: 'Agencement interieur', description: 'Placards, bibliotheques, dressings et rangements sur mesure pour optimiser votre espace.', icon: 'cabinet' },
      { title: 'Escaliers', description: 'Fabrication d\'escaliers en bois massif, droits, tournants ou helicoidaux, sur mesure.', icon: 'stairs' },
      { title: 'Portes et fenetres', description: 'Fabrication et pose de portes interieures, portes d\'entree et fenetres en bois.', icon: 'door' },
    ],
  },

  serrurier: {
    taglines: [
      'Securite et serenite, jour et nuit',
      'Votre serrurier d\'urgence a {city}',
      'Ouverture, depannage et securisation',
    ],
    descriptionTemplate:
      '{company} est votre serrurier professionnel a {city}, disponible 24h/24 et 7j/7. ' +
      'Que vous soyez enferme dehors, que vous souhaitiez renforcer la securite de votre domicile ' +
      'ou installer un nouveau systeme de fermeture, notre equipe intervient rapidement avec le materiel adequat. ' +
      'Devis gratuit et tarifs transparents.',
    services: [
      { title: 'Ouverture de porte', description: 'Intervention rapide et sans degat pour ouverture de portes claquees, fermees a cle ou bloquees.', icon: 'key' },
      { title: 'Remplacement de serrures', description: 'Pose de serrures de haute securite, cylindres et systemes de fermeture multipoints.', icon: 'lock' },
      { title: 'Securisation', description: 'Audit de securite, blindage de portes, installation de coffres-forts et systemes d\'alarme.', icon: 'shield' },
      { title: 'Reproduction de cles', description: 'Copie de cles plates, cles a pompe, cles de securite et telecommandes d\'immeuble.', icon: 'copy' },
    ],
  },

  nettoyage: {
    taglines: [
      'La proprete au service de votre bien-etre',
      'Nettoyage professionnel pour particuliers et entreprises',
      'Des espaces impeccables, un service irreprochable',
    ],
    descriptionTemplate:
      '{company} propose des services de nettoyage professionnel a {city} et ses environs. ' +
      'Que ce soit pour l\'entretien regulier de vos bureaux, le nettoyage en profondeur de votre domicile ' +
      'ou un nettoyage de fin de bail, notre equipe qualifiee utilise des produits ecologiques et des methodes ' +
      'eprouvees pour des resultats impeccables.',
    services: [
      { title: 'Nettoyage de bureaux', description: 'Entretien regulier de vos locaux professionnels pour un environnement de travail sain et accueillant.', icon: 'office' },
      { title: 'Nettoyage de fin de bail', description: 'Remise en etat complete de votre logement selon les exigences de la regie, garantie d\'acceptation.', icon: 'sparkle' },
      { title: 'Nettoyage de vitres', description: 'Lavage de vitres interieures et exterieures pour bureaux, commerces et immeubles.', icon: 'window' },
      { title: 'Nettoyage apres chantier', description: 'Remise en etat complete apres travaux de construction ou de renovation.', icon: 'broom' },
    ],
  },

  boucherie: {
    taglines: [
      'La qualite artisanale dans votre assiette',
      'Viandes selectionnees, savoir-faire traditionnel',
      'Votre boucher artisan au coeur de {city}',
    ],
    descriptionTemplate:
      '{company} est une boucherie artisanale au coeur de {city}. Nous selectionnons avec soin nos viandes ' +
      'aupres d\'eleveurs locaux et suisses, privilegiant la qualite, la tracabilite et le bien-etre animal. ' +
      'Notre equipe de bouchers passionnes prepare chaque jour des pieces de choix et des specialites maison ' +
      'pour ravir les palais les plus exigeants.',
    services: [
      { title: 'Viandes de boucherie', description: 'Boeuf, veau, agneau, porc et volaille de premiere qualite, issus d\'elevages suisses selectionnes.', icon: 'meat' },
      { title: 'Charcuterie artisanale', description: 'Saucisses, terrines, pates et specialites maison preparees selon nos recettes traditionnelles.', icon: 'sausage' },
      { title: 'Plats prepares', description: 'Plats mijotes, fondues, gratins et preparations pretes a cuire pour vos repas du quotidien.', icon: 'pot' },
      { title: 'Service traiteur', description: 'Plateaux de viandes, assortiments de charcuterie et preparations sur mesure pour vos evenements.', icon: 'platter' },
    ],
  },

  traiteur: {
    taglines: [
      'L\'art de recevoir, le gout de l\'excellence',
      'Votre evenement, notre passion culinaire',
      'Saveurs d\'exception pour moments inoubliables',
    ],
    descriptionTemplate:
      '{company} est un service traiteur haut de gamme base a {city}. Nous concevons des menus sur mesure ' +
      'pour tous vos evenements : mariages, receptions d\'entreprise, cocktails et fetes privees. ' +
      'Nos chefs utilisent des produits frais et locaux pour creer des experiences gastronomiques memorables, ' +
      'avec un service attentionne jusque dans les moindres details.',
    services: [
      { title: 'Receptions et galas', description: 'Menus gastronomiques, service a table et organisation complete pour vos grandes receptions.', icon: 'champagne' },
      { title: 'Cocktails et aperitifs', description: 'Canapes, bouchees, verrines et creations originales pour vos cocktails dinatoires.', icon: 'cocktail' },
      { title: 'Mariages', description: 'Formules completes pour votre mariage : de l\'aperitif au dessert, avec service et decoration.', icon: 'rings' },
      { title: 'Evenements d\'entreprise', description: 'Dejeuners d\'affaires, seminaires, inaugurations et repas de fin d\'annee.', icon: 'corporate' },
    ],
  },

  opticien: {
    taglines: [
      'Votre vision, notre expertise',
      'Voir la vie avec style et precision',
      'L\'excellence optique au coeur de {city}',
    ],
    descriptionTemplate:
      '{company} est votre opticien de confiance a {city}. Notre equipe d\'opticiens diplomes vous offre ' +
      'un service personnalise pour trouver les lunettes parfaites, adaptees a votre vue et a votre style. ' +
      'Decouvrez notre large collection de montures de grandes marques et beneficiez de verres de derniere generation ' +
      'pour un confort visuel optimal.',
    services: [
      { title: 'Examen de la vue', description: 'Bilan visuel complet realise par nos opticiens diplomes avec des equipements de pointe.', icon: 'eye' },
      { title: 'Lunettes de vue', description: 'Large choix de montures de grandes marques et verres correcteurs haute definition.', icon: 'glasses' },
      { title: 'Lentilles de contact', description: 'Adaptation et suivi de lentilles de contact souples, rigides et progressives.', icon: 'lens' },
      { title: 'Lunettes de soleil', description: 'Collection de lunettes de soleil correctrices et non correctrices avec protection UV optimale.', icon: 'sun' },
    ],
  },

  esthetique: {
    taglines: [
      'Reveler votre beaute, sublimer votre peau',
      'Soins d\'exception pour une beaute naturelle',
      'Votre institut de beaute de reference a {city}',
    ],
    descriptionTemplate:
      '{company} est un institut de beaute prestigieux situe a {city}. Notre equipe d\'estheticiennes ' +
      'diplomees vous propose des soins du visage et du corps de haute qualite, dans un cadre raffinement ' +
      'et relaxant. Nous utilisons des produits de marques renommees pour des resultats visibles et durables.',
    services: [
      { title: 'Soins du visage', description: 'Nettoyages, hydratation, anti-age et traitements sur mesure adaptes a chaque type de peau.', icon: 'face' },
      { title: 'Soins du corps', description: 'Modelages, enveloppements, gommages et soins amincissants pour une silhouette tonifiee.', icon: 'body' },
      { title: 'Epilation', description: 'Epilation a la cire, epilation definitive au laser et techniques douces pour toutes les zones.', icon: 'leaf' },
      { title: 'Manucure et pedicure', description: 'Soins des mains et des pieds, pose de vernis semi-permanent et nail art.', icon: 'hand' },
    ],
  },

  pharmacie: {
    taglines: [
      'Votre sante, notre engagement quotidien',
      'Conseil pharmaceutique personnalise a {city}',
      'Au service de votre bien-etre depuis des annees',
    ],
    descriptionTemplate:
      '{company} est une pharmacie de quartier situee a {city}, au service de votre sante et de votre bien-etre. ' +
      'Notre equipe de pharmaciens qualifies vous accueille avec professionnalisme et bienveillance ' +
      'pour repondre a toutes vos questions de sante. Nous proposons une large gamme de medicaments, ' +
      'produits de parapharmacie et conseils personnalises.',
    services: [
      { title: 'Ordonnances et medicaments', description: 'Delivrance de medicaments sur ordonnance avec conseil pharmaceutique personnalise et suivi du traitement.', icon: 'pill' },
      { title: 'Parapharmacie', description: 'Produits de soin, cosmetiques, complements alimentaires et produits de bien-etre de marques selectionnees.', icon: 'bottle' },
      { title: 'Vaccination', description: 'Service de vaccination sans rendez-vous : grippe, encephalite a tiques et autres vaccins recommandes.', icon: 'syringe' },
      { title: 'Conseil sante', description: 'Bilans de sante, controle de la tension, glycemie et conseils nutrition par nos pharmaciens.', icon: 'heart' },
    ],
  },

  garage: {
    taglines: [
      'Votre garage de confiance pour tous vos vehicules',
      'Entretien, reparation et expertise automobile',
      'L\'excellence mecanique au service de votre auto',
    ],
    descriptionTemplate:
      '{company} est un garage automobile de reference a {city}. Notre equipe de mecaniciens experimentes ' +
      'prend en charge l\'entretien et la reparation de tous types de vehicules, toutes marques. ' +
      'Equipes d\'outils de diagnostic modernes, nous garantissons un travail de qualite, ' +
      'des delais respectes et des tarifs competitifs.',
    services: [
      { title: 'Entretien et revision', description: 'Services d\'entretien complets : vidange, filtres, freins, distribution et controles periodiques.', icon: 'wrench' },
      { title: 'Reparation mecanique', description: 'Diagnostic et reparation de pannes mecaniques, electriques et electroniques toutes marques.', icon: 'engine' },
      { title: 'Expertise MFK', description: 'Preparation et passage du controle technique cantonal (MFK) pour votre vehicule.', icon: 'clipboard' },
      { title: 'Pneus et jantes', description: 'Montage, equilibrage, stockage de pneus et vente de jantes aluminium.', icon: 'tire' },
    ],
  },

  physiotherapie: {
    taglines: [
      'Retrouvez votre mobilite, retrouvez votre liberte',
      'Soins de physiotherapie personnalises a {city}',
      'Votre partenaire sante pour bouger mieux',
    ],
    descriptionTemplate:
      '{company} est un cabinet de physiotherapie situe a {city}. Notre equipe de physiotherapeutes ' +
      'diplomes vous accompagne dans votre rehabilitation, la gestion de vos douleurs et l\'amelioration ' +
      'de votre condition physique. Grace a des techniques manuelles eprouvees et des equipements modernes, ' +
      'nous elaborons un plan de traitement sur mesure pour chaque patient.',
    services: [
      { title: 'Rehabilitation', description: 'Reeducation post-operatoire, post-traumatique et fonctionnelle pour retrouver votre mobilite.', icon: 'rehab' },
      { title: 'Therapie manuelle', description: 'Mobilisations articulaires, massages therapeutiques et techniques myofasciales pour soulager les douleurs.', icon: 'hands' },
      { title: 'Physiotherapie du sport', description: 'Prevention, traitement et rehabilitation des blessures sportives pour un retour rapide a l\'activite.', icon: 'running' },
      { title: 'Drainage lymphatique', description: 'Technique de massage specialisee pour reduire les oedemes et stimuler le systeme lymphatique.', icon: 'droplet' },
    ],
  },
};

// ---------------------------------------------------------------------------
// Fallback for unknown sectors
// ---------------------------------------------------------------------------

const fallbackEntry: SectorEntry = {
  taglines: [
    'L\'excellence au service de nos clients',
    'Qualite, professionnalisme et proximite',
    'Votre partenaire de confiance a {city}',
  ],
  descriptionTemplate:
    '{company} est une entreprise de reference a {city}. ' +
    'Notre equipe de professionnels qualifies met son expertise a votre disposition ' +
    'pour vous offrir des prestations de haute qualite. Nous nous engageons a satisfaire ' +
    'chacun de nos clients avec un service personnalise et attentif.',
  services: [
    { title: 'Conseil personnalise', description: 'Un accompagnement sur mesure adapte a vos besoins et a vos objectifs.', icon: 'chat' },
    { title: 'Service professionnel', description: 'Des prestations realisees par des experts qualifies avec le plus grand soin.', icon: 'star' },
    { title: 'Qualite garantie', description: 'Un engagement qualite pour votre entiere satisfaction a chaque prestation.', icon: 'check' },
    { title: 'Proximite et reactivite', description: 'Une equipe disponible et reactive pour repondre rapidement a vos demandes.', icon: 'clock' },
  ],
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Look up the sector entry, falling back to a generic entry for unknown sectors.
 */
function getSectorEntry(sector: string): SectorEntry {
  const key = sector.toLowerCase().trim();
  return sectorDatabase[key] ?? fallbackEntry;
}

/**
 * Replace placeholders in a string.
 */
function interpolate(template: string, vars: Record<string, string>): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replaceAll(`{${key}}`, value);
  }
  return result;
}

/**
 * Generate content for a specific template variant (0, 1, or 2).
 *
 * Each variant picks a different tagline and slightly reshuffles emphasis.
 */
export function generateContent(prospect: Prospect, variantIndex: number): SectorContent {
  const entry = getSectorEntry(prospect.sector);
  const vars = {
    company: prospect.companyName,
    city: prospect.city,
    address: prospect.address,
  };

  // Pick a tagline based on variant index
  const tagline = interpolate(
    entry.taglines[variantIndex % entry.taglines.length],
    vars,
  );

  // Generate the description
  const description = interpolate(entry.descriptionTemplate, vars);

  // Return all services (templates may choose to display a subset)
  const services = entry.services.map((s) => ({
    title: s.title,
    description: interpolate(s.description, vars),
    icon: s.icon,
  }));

  return {
    taglines: entry.taglines.map((t) => interpolate(t, vars)),
    description,
    services,
  };
}

/**
 * Get all known sector keys.
 */
export function getKnownSectors(): string[] {
  return Object.keys(sectorDatabase);
}
