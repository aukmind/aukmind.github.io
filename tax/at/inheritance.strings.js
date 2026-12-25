window.TAX_STRINGS = {
  title: { en: 'Austrian Inheritance Tax', nl: 'Oostenrijkse erfbelasting', fr: 'Droits de succession en Autriche' },
  eyebrow: { en: 'Austria · deaths in 2026 · no inheritance tax since 2008', nl: 'Oostenrijk · overlijdens in 2026 · geen erfbelasting sinds 2008', fr: 'Autriche · décès en 2026 · pas de droits de succession depuis 2008' },
  lead: {
    en: 'What you pay on what you inherit in Austria: no inheritance tax, for any heir or any amount, since 1 August 2008. The only tax left is a transfer tax when you inherit land or a home in Austria: 0.5% to 3.5% of its value.',
    nl: 'Wat je betaalt op wat je erft in Oostenrijk: geen erfbelasting, voor geen enkele erfgenaam of bedrag, sinds 1 augustus 2008. De enige belasting die overblijft is een overdrachtsbelasting als je grond of een woning in Oostenrijk erft: 0,5% tot 3,5% van de waarde.',
    fr: 'Ce que vous payez sur ce dont vous héritez en Autriche : aucun droit de succession, pour aucun héritier ni aucun montant, depuis le 1er août 2008. Le seul impôt qui reste est une taxe de mutation quand vous héritez d\'un terrain ou d\'un logement en Autriche : 0,5% à 3,5% de sa valeur.',
  },
  'rel.partner': { en: 'Spouse or registered partner', nl: 'Echtgeno(o)t(e) of geregistreerde partner', fr: 'Conjoint ou partenaire enregistré' },
  'rel.cohab': { en: 'Unmarried partner (Lebensgefährte)', nl: 'Ongehuwde partner (Lebensgefährte)', fr: 'Concubin (Lebensgefährte)' },
  'rel.child': { en: 'Child or stepchild', nl: 'Kind of stiefkind', fr: 'Enfant ou beau-fils/belle-fille' },
  'rel.grandchild': { en: 'Grandchild', nl: 'Kleinkind', fr: 'Petit-enfant' },
  'rel.parent': { en: 'Parent or grandparent', nl: 'Ouder of grootouder', fr: 'Parent ou grand-parent' },
  'rel.sibling': { en: 'Brother or sister', nl: 'Broer of zus', fr: 'Frère ou sœur' },
  'rel.nephew': { en: 'Niece or nephew', nl: 'Nicht of neef', fr: 'Nièce ou neveu' },
  'rel.other': {
    en: 'Someone else (a friend…)',
    nl: 'Iemand anders (een vriend…)',
    fr: 'Quelqu\'un d\'autre (un ami…)',
  },
  land: { en: 'Of which land or a home in Austria (its tax value, Grundstückswert)', nl: 'Waarvan grond of een woning in Oostenrijk (de fiscale waarde, Grundstückswert)', fr: 'Dont terrain ou logement en Autriche (sa valeur fiscale, Grundstückswert)' },
  landHint: {
    en: 'The value this tax uses. It usually comes from a formula of the finance ministry or from a property price index, and is often below the market price.',
    nl: 'De waarde die deze belasting gebruikt. Ze komt meestal uit een formule van het ministerie van Financiën of uit een vastgoedprijsindex, en ligt vaak onder de marktprijs.',
    fr: 'La valeur utilisée par cette taxe. Elle vient en général d\'une formule du ministère des Finances ou d\'un indice des prix immobiliers, et elle est souvent sous le prix du marché.',
  },
  home: {
    en: 'It was my main home (up to 150 m²)',
    nl: 'Het was mijn hoofdwoning (tot 150 m²)',
    fr: 'C\'était ma résidence principale (jusqu\'à 150 m²)',
  },
  homeHint: {
    en: 'A husband, wife or registered partner whose main home it was at the time of death pays no transfer tax on it. Above 150 m², the extra part is taxed; that isn\'t calculated here.',
    nl: 'Een echtgeno(o)t(e) of geregistreerde partner voor wie het bij het overlijden de hoofdwoning was, betaalt er geen overdrachtsbelasting op. Boven 150 m² wordt het extra deel belast; dat is hier niet berekend.',
    fr: 'Le conjoint ou partenaire enregistré dont c\'était la résidence principale au moment du décès ne paie pas de taxe de mutation dessus. Au-delà de 150 m², la part en plus est taxée ; ce n\'est pas calculé ici.',
  },
  prior: { en: 'Land already received from the same person in the last 5 years', nl: 'Grond die je de laatste 5 jaar al van dezelfde persoon kreeg', fr: 'Terrains déjà reçus de la même personne ces 5 dernières années' },
  priorHint: {
    en: 'Land the same person gave you before is added on, so the new share starts at a higher rate.',
    nl: 'Grond die dezelfde persoon je eerder gaf, wordt erbij geteld, zodat het nieuwe deel aan een hoger tarief begint.',
    fr: 'Les terrains que la même personne vous a déjà donnés s\'ajoutent : la nouvelle part commence donc à un taux plus haut.',
  },
  more: { en: 'More situations', nl: 'Meer situaties', fr: 'Autres situations' },
  totalTax: { en: 'Transfer tax on inherited land', nl: 'Overdrachtsbelasting op geërfde grond', fr: 'Taxe de mutation sur les biens hérités' },
  otherRels: { en: 'The same inheritance for every heir', nl: 'Dezelfde erfenis voor elke erfgenaam', fr: 'Le même héritage pour chaque héritier' },
  relation: { en: 'Relationship', nl: 'Verwantschap', fr: 'Lien' },
  chartTitle: { en: 'Average transfer tax on an inherited property, by its value', nl: 'Gemiddelde overdrachtsbelasting op een geërfde woning, volgens de waarde', fr: 'Taxe de mutation moyenne sur un bien hérité, selon sa valeur' },
  'chart.heir': { en: 'Any heir', nl: 'Elke erfgenaam', fr: 'Tout héritier' },
  'chart.home': {
    en: 'Partner, own main home',
    nl: 'Partner, eigen hoofdwoning',
    fr: 'Conjoint, sa résidence principale',
  },
  refEyebrow: { en: 'Rules used · deaths in 2026', nl: 'Gebruikte regels · overlijdens in 2026', fr: 'Règles utilisées · décès en 2026' },

  'line.none': { en: 'No inheritance tax since 2008', nl: 'Geen erfbelasting sinds 2008', fr: 'Pas de droits de succession depuis 2008' },
  'line.grest': { en: 'Real estate transfer tax (step rates)', nl: 'Overdrachtsbelasting (schijventarief)', fr: 'Taxe de mutation (taux par tranches)' },
  'line.homeFree': {
    en: 'Partner\'s main home: exempt',
    nl: 'Hoofdwoning van de partner: vrijgesteld',
    fr: 'Résidence principale du conjoint : exonérée',
  },
  'line.prior': {
    en: a => `Rates counted after the ${a} you already got in the last 5 years.`,
    nl: a => `Tarieven geteld na de ${a} die je de laatste 5 jaar al kreeg.`,
    fr: a => `Taux comptés après les ${a} déjà reçus ces 5 dernières années.`,
  },
  'line.fee': {
    en: a => `Plus 1.1% to put your name in the land register, about ${a}. It's a court fee, not a tax.`,
    nl: a => `Plus 1,1% om je naam in het kadaster te laten zetten, ongeveer ${a}. Het is een gerechtskost, geen belasting.`,
    fr: a => `Plus 1,1% pour inscrire votre nom au registre foncier, environ ${a}. Ce sont des frais de justice, pas un impôt.`,
  },
  'line.feeFamily': {
    en: a => `Plus 1.1% to put your name in the land register. Within the family it's worked out on a lower value: at most ${a}, usually far less.`,
    nl: a => `Plus 1,1% om je naam in het kadaster te laten zetten. Binnen de familie wordt dat op een lagere waarde berekend: hoogstens ${a}, meestal veel minder.`,
    fr: a => `Plus 1,1% pour inscrire votre nom au registre foncier. En famille, c'est calculé sur une valeur plus basse : au plus ${a}, souvent bien moins.`,
  },
  'line.cohab': {
    en: 'A partner you weren\'t married to only inherits through a will (or, as a last resort, if there are no relatives at all). Either way, there is no tax.',
    nl: 'Een partner met wie je niet getrouwd was, erft alleen via een testament (of, als allerlaatste, als er helemaal geen verwanten zijn). Hoe dan ook is er geen belasting.',
    fr: 'Un partenaire non marié n\'hérite que par testament (ou, en tout dernier recours, s\'il n\'y a aucun parent). Dans les deux cas, il n\'y a pas d\'impôt.',
  },

  refGrestH: { en: 'Transfer tax on inherited land (GrEStG §7)', nl: 'Overdrachtsbelasting op geërfde grond (GrEStG §7)', fr: 'Taxe de mutation sur les terrains hérités (GrEStG §7)' },
  refGrestNote: {
    en: 'On the tax value (Grundstückswert) of your share, for every heir: an inheritance always counts as something given for free. Land from the same person in the last 5 years is added before the rates are applied.',
    nl: 'Op de fiscale waarde (Grundstückswert) van jouw deel, voor elke erfgenaam: een erfenis telt altijd als iets dat je gratis krijgt. Grond van dezelfde persoon uit de laatste 5 jaar wordt erbij geteld vóór de tarieven gelden.',
    fr: 'Sur la valeur fiscale (Grundstückswert) de votre part, pour tout héritier : un héritage compte toujours comme un bien reçu gratuitement. Les terrains reçus de la même personne ces 5 dernières années sont ajoutés avant d\'appliquer les taux.',
  },
  refNoneH: { en: 'What applies instead', nl: 'Wat in de plaats geldt', fr: 'Ce qui s\'applique à la place' },
  'who.abolished': {
    en: 'In 2007 the Constitutional Court struck down the inheritance tax, because land was valued unfairly. Instead of fixing it, Parliament let it end on 31 July 2008. Gift tax ended with it. Large gifts now only have to be reported to the tax office.',
    nl: 'In 2007 vernietigde het Grondwettelijk Hof de erfbelasting, omdat grond oneerlijk werd gewaardeerd. In plaats van ze te herstellen, liet het parlement ze op 31 juli 2008 aflopen. De schenkbelasting verdween mee. Grote schenkingen moeten nu alleen gemeld worden bij de belastingdienst.',
    fr: 'En 2007, la Cour constitutionnelle a annulé les droits de succession, parce que les terrains étaient évalués de façon injuste. Au lieu de les corriger, le Parlement les a laissés prendre fin le 31 juillet 2008. Les droits de donation ont disparu avec eux. Les grosses donations doivent seulement être déclarées au fisc.',
  },
  'who.gifts': {
    en: 'Gifts over 50 000 € in a year between close relatives (15 000 € over 5 years between other people) must be reported within 3 months. They aren\'t taxed, unless it is land.',
    nl: 'Schenkingen boven € 50.000 in een jaar tussen naaste verwanten (€ 15.000 over 5 jaar tussen andere mensen) moeten binnen 3 maanden gemeld worden. Ze worden niet belast, behalve als het grond is.',
    fr: 'Les donations de plus de 50 000 € sur un an entre proches (15 000 € sur 5 ans entre autres personnes) doivent être déclarées dans les 3 mois. Elles ne sont pas taxées, sauf s\'il s\'agit de terrains.',
  },
  'who.home': {
    en: 'A husband, wife or registered partner who inherits the home they lived in pays no transfer tax, up to 150 m² of living space.',
    nl: 'Een echtgeno(o)t(e) of geregistreerde partner die de woning erft waarin die woonde, betaalt geen overdrachtsbelasting, tot 150 m² woonoppervlakte.',
    fr: 'Le conjoint ou partenaire enregistré qui hérite du logement où il vivait ne paie pas de taxe de mutation, jusqu\'à 150 m² habitables.',
  },
  'who.fee': {
    en: 'Putting an inherited property in your name costs a 1.1% court fee. Within the family, it\'s worked out on three times the old tax value (Einheitswert), and at most on 30% of the market value.',
    nl: 'Een geërfde woning op je naam zetten kost 1,1% gerechtskosten. Binnen de familie wordt dat berekend op drie keer de oude fiscale waarde (Einheitswert), en hoogstens op 30% van de marktwaarde.',
    fr: 'Mettre un bien hérité à votre nom coûte 1,1% de frais de justice. En famille, c\'est calculé sur trois fois l\'ancienne valeur fiscale (Einheitswert), et au plus sur 30% de la valeur de marché.',
  },
  'who.farm': {
    en: 'Farm and forest land is taxed on its old tax value (Einheitswert) instead: 2% within the family, 3.5% for others. Not calculated here.',
    nl: 'Land- en bosbouwgrond wordt in de plaats belast op de oude fiscale waarde (Einheitswert): 2% binnen de familie, 3,5% voor anderen. Hier niet berekend.',
    fr: 'Les terres agricoles et forestières sont taxées à la place sur l\'ancienne valeur fiscale (Einheitswert) : 2% en famille, 3,5% pour les autres. Non calculé ici.',
  },
  'who.insurance': {
    en: 'Life insurance paid to the person named on it isn\'t taxed. If you later sell land you inherited, 30% tax is due on the profit, counted from the price the person who died paid.',
    nl: 'Een levensverzekering die uitbetaald wordt aan wie erop vermeld staat, wordt niet belast. Verkoop je later geërfde grond, dan betaal je 30% belasting op de winst, gerekend vanaf de prijs die de overledene betaalde.',
    fr: 'L\'assurance vie versée à la personne désignée n\'est pas taxée. Si vous revendez plus tard un terrain hérité, 30% d\'impôt sont dus sur le gain, calculé depuis le prix payé par le défunt.',
  },
  'who.abroad': {
    en: 'If the person who died lived abroad, or owned things there, that country\'s inheritance tax may still apply. Land abroad pays no Austrian transfer tax.',
    nl: 'Woonde de overledene in het buitenland, of had die daar bezittingen, dan kan de erfbelasting van dat land nog gelden. Grond in het buitenland betaalt geen Oostenrijkse overdrachtsbelasting.',
    fr: 'Si le défunt vivait à l\'étranger, ou y possédait des biens, les droits de succession de ce pays peuvent encore s\'appliquer. Un terrain à l\'étranger ne paie pas la taxe de mutation autrichienne.',
  },

  'src.vfgh': { en: 'Inheritance tax in Austria: VfGH G 54/06 and repeal (Wikipedia)', nl: 'Erfbelasting in Oostenrijk: VfGH G 54/06 en afschaffing (Wikipedia)', fr: 'Droits de succession en Autriche : VfGH G 54/06 et abrogation (Wikipedia)' },
  'src.grest7': { en: 'GrEStG §7: transfer tax rates', nl: 'GrEStG §7: tarieven overdrachtsbelasting', fr: 'GrEStG §7 : taux de la taxe de mutation' },
  'src.grest3': { en: 'GrEStG §3: home exemption', nl: 'GrEStG §3: vrijstelling woning', fr: 'GrEStG §3 : exonération du logement' },
  'src.usp': { en: 'USP: real estate transfer tax', nl: 'USP: overdrachtsbelasting', fr: 'USP : taxe de mutation' },
  'src.ggg': {
    en: 'GGG §26a: land registry fee within the family',
    nl: 'GGG §26a: kadasterkosten binnen de familie',
    fr: 'GGG §26a : frais du registre foncier en famille',
  },
  disclaimer: {
    en: 'This is only an estimate to help you get an idea. A notary handles the estate (Verlassenschaft) and works out the fees.',
    nl: 'Dit is alleen een schatting om je een idee te geven. Een notaris handelt de erfenis (Verlassenschaft) af en berekent de kosten.',
    fr: 'Ceci n\'est qu\'une estimation pour vous donner une idée. Un notaire règle la succession (Verlassenschaft) et calcule les frais.',
  },

  // Known gaps
  'gap.fee': {
    en: 'The land register fee isn\'t in the total. Within the family it depends on the old tax value (Einheitswert), which we don\'t ask, so that line shows 1.1% of the full value as a maximum. You have to ask for the lower base yourself. An unmarried partner only gets it if you shared a main home.',
    nl: 'De kadasterkosten zitten niet in het totaal. Binnen de familie hangen ze af van de oude fiscale waarde (Einheitswert), die we niet vragen. Die regel toont dus 1,1% van de volle waarde als maximum. Je moet de lagere basis zelf aanvragen. Een ongehuwde partner krijgt ze alleen als jullie een gezamenlijke hoofdwoning hadden.',
    fr: 'Les frais du registre foncier ne sont pas dans le total. En famille, ils dépendent de l\'ancienne valeur fiscale (Einheitswert), que nous ne demandons pas : la ligne affiche donc 1,1% de la valeur entière comme maximum. C\'est à vous de demander la base réduite. Un partenaire non marié ne l\'obtient que si vous aviez une résidence principale commune.',
  },
  'gap.value': {
    en: 'The page doesn\'t work out the tax value (Grundstückswert): you type it in. The ministry\'s formula, the price index or an expert valuation can give quite different values.',
    nl: 'De pagina berekent de fiscale waarde (Grundstückswert) niet: je vult ze zelf in. De formule van het ministerie, de prijsindex of een schatting door een expert kunnen erg verschillende waarden geven.',
    fr: 'La page ne calcule pas la valeur fiscale (Grundstückswert) : vous la saisissez. La formule du ministère, l\'indice des prix ou une expertise peuvent donner des valeurs très différentes.',
  },
  'gap.home150': {
    en: 'The home exemption is all or nothing here. In reality, above 150 m² of living space the extra part is taxed.',
    nl: 'De vrijstelling voor de woning is hier alles of niets. In werkelijkheid wordt boven 150 m² woonoppervlakte het extra deel belast.',
    fr: 'L\'exonération du logement est ici tout ou rien. En réalité, au-delà de 150 m² habitables, la part en plus est taxée.',
  },
  'gap.business': {
    en: 'Business land handed on together with a business gets 900 000 € tax-free (GrEStG §3). A family farm gets 365 000 €, and farm and forest land is taxed on its old tax value. None of this is calculated.',
    nl: 'Bedrijfsgrond die samen met een bedrijf wordt doorgegeven, krijgt € 900.000 belastingvrij (GrEStG §3). Een familieboerderij krijgt € 365.000, en land- en bosbouwgrond wordt belast op de oude fiscale waarde. Dat wordt allemaal niet berekend.',
    fr: 'Les terrains d\'entreprise transmis avec l\'entreprise ont 900 000 € sans impôt (GrEStG §3). Une ferme familiale a 365 000 €, et les terres agricoles et forestières sont taxées sur l\'ancienne valeur fiscale. Rien de cela n\'est calculé.',
  },
  'gap.prior': {
    en: 'The 5-year add-on only counts land you enter as received from the same person. Transfers of the same property by other people aren\'t combined.',
    nl: 'De optelling over 5 jaar telt alleen grond die je invult als ontvangen van dezelfde persoon. Overdrachten van hetzelfde goed door andere mensen worden niet samengeteld.',
    fr: 'L\'ajout sur 5 ans ne compte que les terrains que vous indiquez comme reçus de la même personne. Les transmissions du même bien par d\'autres personnes ne sont pas additionnées.',
  },
  'gap.unsourced': {
    en: 'That life insurance paid to the person named on it isn\'t taxed has no official source checked for 2026.',
    nl: 'Dat een levensverzekering voor wie erop vermeld staat niet belast wordt, heeft geen officiële bron die voor 2026 werd nagekeken.',
    fr: 'Que l\'assurance vie versée à la personne désignée ne soit pas taxée n\'a pas de source officielle vérifiée pour 2026.',
  },
  'gap.vfgh': {
    en: 'The end of the inheritance tax is sourced to Wikipedia, not to the Court\'s ruling (G 54/06) itself.',
    nl: 'Het einde van de erfbelasting is gestaafd met Wikipedia, niet met de uitspraak van het Hof (G 54/06) zelf.',
    fr: 'La fin des droits de succession est sourcée par Wikipédia, pas par l\'arrêt de la Cour (G 54/06) lui-même.',
  },
  'gap.abroad': {
    en: 'Inheritance tax in other countries, on things owned abroad or when the person who died lived abroad, isn\'t calculated. See "What applies instead".',
    nl: 'Erfbelasting in andere landen, op bezit in het buitenland of als de overledene in het buitenland woonde, wordt niet berekend. Zie "Wat in de plaats geldt".',
    fr: 'Les droits de succession d\'autres pays, sur des biens à l\'étranger ou si le défunt vivait à l\'étranger, ne sont pas calculés. Voir « Ce qui s\'applique à la place ».',
  },
  'who.charity': {
    en: 'A charity that inherits land pays no transfer tax on it.',
    nl: 'Een goed doel dat grond erft, betaalt er geen overdrachtsbelasting op.',
    fr: 'Une association d\'utilité publique qui hérite d\'un terrain ne paie pas de taxe de mutation dessus.',
  },
  'src.bao': {
    en: 'BAO §121a: reporting gifts',
    nl: 'BAO §121a: schenkingen melden',
    fr: 'BAO §121a : déclaration des donations',
  },
  'src.immo': {
    en: 'EStG §30a: 30% tax on selling land',
    nl: 'EStG §30a: 30% belasting bij verkoop van grond',
    fr: 'EStG §30a : impôt de 30% sur la vente de terrains',
  },
};
