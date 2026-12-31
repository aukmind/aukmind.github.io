window.TAX_STRINGS = {
  title: { en: `Swedish Buying Power`, nl: `Zweedse koopkracht`, fr: `Pouvoir d'achat en Suède` },
  eyebrow: { en: `Sweden · income year 2026 · employee`, nl: `Zweden · inkomstenjaar 2026 · werknemer`, fr: `Suède · revenus 2026 · salarié` },
  eyebrowMinister: { en: `Sweden · income year 2026 · member of government`, nl: `Zweden · inkomstenjaar 2026 · regeringslid`, fr: `Suède · revenus 2026 · membre du gouvernement` },
  lead: {
    en: `Every tax on a Swedish salary in 2026, from what your employer pays to what you can buy.`,
    nl: `Alle belastingen op een Zweeds loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen.`,
    fr: `Tous les prélèvements sur un salaire suédois en 2026, de ce que paie votre employeur à ce que vous pouvez acheter.`,
  },
  salaryPh: { en: `e.g. 38300`, nl: `bv. 38300`, fr: `p. ex. 38300` },

  // Inputs panel
  coupleHint: {
    en: `In Sweden each person is taxed on their own income. A partner changes how child benefit is split, and how much help for low incomes you get.`,
    nl: `In Zweden betaalt ieder belasting op het eigen inkomen. Een partner verandert hoe de kinderbijslag verdeeld wordt, en hoeveel steun voor lage inkomens je krijgt.`,
    fr: `En Suède, chacun est imposé sur ses propres revenus. Un conjoint change le partage des allocations familiales, et le montant des aides aux bas revenus.`,
  },
  cadre: { en: `Member of the Church of Sweden`, nl: `Lid van de Zweedse Kerk`, fr: `Membre de l'Église de Suède` },
  includePa: { en: `Count child benefit and help for low incomes`, nl: `Kinderbijslag en steun voor lage inkomens meetellen`, fr: `Compter les allocations familiales et les aides aux bas revenus` },
  commune: { en: `Municipality (kommun)`, nl: `Gemeente (kommun)`, fr: `Commune (kommun)` },
  searchCommune: { en: `Search a municipality`, nl: `Zoek een gemeente`, fr: `Rechercher une commune` },
  searchN: { en: n => `Search ${n} municipalities`, nl: n => `Zoek in ${n} gemeenten`, fr: n => `Rechercher parmi ${n} communes` },
  communesError: {
    en: `Couldn't load the municipality list (communes.js next to this page). Set the rate by hand below.`,
    nl: `Kon de lijst met gemeenten niet laden (communes.js naast deze pagina). Stel het tarief hieronder zelf in.`,
    fr: `Impossible de charger la liste des communes (communes.js à côté de cette page). Réglez le taux à la main ci-dessous.`,
  },
  komLabel: { en: `Municipal + regional tax:`, nl: `Gemeente- + regiobelasting:`, fr: `Impôt communal + régional :` },
  komHint: {
    en: (k, b, c) => `Municipal + regional tax ${k} · burial fee ${b} · church fee ${c}`,
    nl: (k, b, c) => `Gemeente- + regiobelasting ${k} · begrafenisbijdrage ${b} · kerkbijdrage ${c}`,
    fr: (k, b, c) => `Impôt communal + régional ${k} · taxe funéraire ${b} · contribution d'Église ${c}`,
  },
  vatStandard: { en: `(Swedish standard rate is 25%)`, nl: `(het Zweedse normale tarief is 25%)`, fr: `(le taux normal suédois est de 25%)` },
  employerSize: { en: `Year of birth`, nl: `Geboortejaar`, fr: `Année de naissance` },
  'size.std': { en: `1959 to 2002`, nl: `1959 tot 2002`, fr: `1959 à 2002` },
  'size.youth': { en: `2003 to 2007`, nl: `2003 tot 2007`, fr: `2003 à 2007` },
  'size.senior': { en: `1958 or earlier`, nl: `1958 of vroeger`, fr: `1958 ou avant` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `A minister's fee (arvode) is taxed exactly like a salary. The State pays the usual employer fees on top, like any employer.`,
    nl: `Het honorarium (arvode) van een minister wordt belast precies zoals een loon. De staat betaalt er de gewone werkgeversbijdragen bovenop, zoals elke werkgever.`,
    fr: `L'indemnité (arvode) d'un ministre est imposée exactement comme un salaire. L'État paie en plus les cotisations patronales habituelles, comme tout employeur.`,
  },
  minSalaryHint: {
    en: `Fee for the year, at the amount in force since 1 July 2026. By default, the official amount.`,
    nl: `Honorarium voor het jaar, tegen het bedrag dat sinds 1 juli 2026 geldt. Standaard het officiële bedrag.`,
    fr: `Indemnité de l'année, au montant en vigueur depuis le 1er juillet 2026. Par défaut, le montant officiel.`,
  },
  'tip.ministerRules': {
    en: `Ministers' fees are set by a board of the parliament, the Statsrådsarvodesnämnden. Since 1 July 2026: kr 211,000 a month for the Prime Minister and kr 166,500 for other ministers, about 3.4% more than before. A minister who is also an MP doesn't get the MP fee while in government. The fee is taxed like any salary, with the same deductions and credits. Extra living costs for working away from home are paid back and not counted here.`,
    nl: `De honoraria van ministers worden vastgelegd door een raad van het parlement, de Statsrådsarvodesnämnden. Sinds 1 juli 2026: kr 211.000 per maand voor de premier en kr 166.500 voor de andere ministers, ongeveer 3,4% meer dan ervoor. Een minister die ook Kamerlid is, krijgt geen Kamervergoeding zolang hij in de regering zit. Het honorarium wordt belast zoals elk loon, met dezelfde aftrekken en kortingen. Extra woonkosten om ver van huis te werken, worden terugbetaald en tellen hier niet mee.`,
    fr: `Les indemnités des ministres sont fixées par une commission du Parlement, la Statsrådsarvodesnämnden. Depuis le 1er juillet 2026 : 211 000 kr par mois pour le Premier ministre et 166 500 kr pour les autres ministres, environ 3,4% de plus qu'avant. Un ministre qui est aussi député ne touche pas l'indemnité de député tant qu'il est au gouvernement. L'indemnité est imposée comme tout salaire, avec les mêmes abattements et réductions. Les frais de vie en plus pour travailler loin de chez soi sont remboursés et ne sont pas comptés ici.`,
  },
  'bd.minGross': { en: `Minister's fee (arvode)`, nl: `Honorarium van de minister (arvode)`, fr: `Indemnité de ministre (arvode)` },
  'bd.stateCost': { en: `Total paid by the State`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: (pm, min) => `${pm} a month for the Prime Minister, ${min} for other ministers, from 1 July 2026.`,
    nl: (pm, min) => `${pm} per maand voor de premier, ${min} voor de andere ministers, vanaf 1 juli 2026.`,
    fr: (pm, min) => `${pm} par mois pour le Premier ministre, ${min} pour les autres ministres, à partir du 1er juillet 2026.`,
  },
  'tip.stateCost': {
    en: `The fee + the 31.42% employer fees the State pays on top. The tax rates on work and in total are measured against this amount.`,
    nl: `Het honorarium + de werkgeversbijdragen van 31,42% die de staat erbovenop betaalt. De belasting op arbeid en de totale belasting worden aan dit bedrag afgemeten.`,
    fr: `L'indemnité + les cotisations patronales de 31,42% que l'État paie en plus. Les taux de prélèvement sur le travail et au total sont calculés sur ce montant.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.speaker': { en: `Speaker of the Riksdag`, nl: `Voorzitter van de Riksdag`, fr: `Président du Riksdag` },
  'stat.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.mp': { en: `Member of the Riksdag`, nl: `Lid van de Riksdag`, fr: `Député au Riksdag` },
  'pol.stat.pm': { en: `Official fee since 1 July 2026`, nl: `Officieel honorarium sinds 1 juli 2026`, fr: `Indemnité officielle depuis le 1er juillet 2026` },
  'pol.stat.speaker': { en: `Same fee as the Prime Minister`, nl: `Hetzelfde honorarium als de premier`, fr: `Même indemnité que le Premier ministre` },
  'pol.stat.minister': { en: `Official fee since 1 July 2026`, nl: `Officieel honorarium sinds 1 juli 2026`, fr: `Indemnité officielle depuis le 1er juillet 2026` },
  'pol.stat.mp': { en: `Basic fee since 1 January 2026, without extra pay for committee work`, nl: `Basishonorarium sinds 1 januari 2026, zonder extra voor werk in commissies`, fr: `Indemnité de base depuis le 1er janvier 2026, sans le supplément pour le travail en commission` },
  'polTitle.gov': { en: `Other public offices, gross pay`, nl: `Andere openbare ambten, brutoloon`, fr: `Autres fonctions publiques, rémunération brute` },
  'polTitle.corp': { en: `Heads of state-owned companies, 2025 pay`, nl: `Topmensen van staatsbedrijven, loon 2025`, fr: `Dirigeants d'entreprises publiques, rémunération 2025` },
  'pol.rb': { en: `Governor, Sveriges Riksbank`, nl: `Gouverneur, Sveriges Riksbank`, fr: `Gouverneur de la Sveriges Riksbank` },
  'pol.sbab': { en: `CEO, SBAB Bank (State-owned)`, nl: `CEO, SBAB Bank (staatsbank)`, fr: `Directeur général de SBAB Bank (publique)` },
  'pol.sveaskog': { en: `CEO, Sveaskog (State forests)`, nl: `CEO, Sveaskog (staatsbossen)`, fr: `Directeur général de Sveaskog (forêts publiques)` },
  'polNote.pm': {
    en: `Taxed exactly like a salary: same deductions, credits and fees. The head marks the employee salary that leaves the same net pay, with your settings. The dot is the real fee.`,
    nl: `Belast precies zoals een loon: dezelfde aftrekken, kortingen en bijdragen. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, met jouw instellingen. Het bolletje is het echte honorarium.`,
    fr: `Imposée exactement comme un salaire : mêmes abattements, réductions et cotisations. La tête marque le salaire d'un salarié qui donne le même net, avec vos réglages. Le point est l'indemnité réelle.`,
  },
  'polNote.minister': {
    en: `Taxed exactly like a salary: same deductions, credits and fees. The head marks the employee salary that leaves the same net pay, with your settings. The dot is the real fee.`,
    nl: `Belast precies zoals een loon: dezelfde aftrekken, kortingen en bijdragen. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, met jouw instellingen. Het bolletje is het echte honorarium.`,
    fr: `Imposée exactement comme un salaire : mêmes abattements, réductions et cotisations. La tête marque le salaire d'un salarié qui donne le même net, avec vos réglages. Le point est l'indemnité réelle.`,
  },
  'polNote.mp': {
    en: `The fee is taxed like a salary and builds up a pension. The Riksdag pays the social fees on top. MPs who live far from Stockholm get tax-free daily allowances, which aren't counted.`,
    nl: `Het honorarium wordt belast als een loon en bouwt pensioen op. De Riksdag betaalt de sociale bijdragen erbovenop. Kamerleden die ver van Stockholm wonen, krijgen belastingvrije dagvergoedingen, die niet meetellen.`,
    fr: `L'indemnité est imposée comme un salaire et ouvre des droits à la retraite. Le Riksdag paie en plus les cotisations sociales. Les députés qui vivent loin de Stockholm reçoivent des indemnités journalières non imposées, qui ne sont pas comptées.`,
  },
  'polTipNote.rb': {
    en: `Salary and other pay in 2025, from the Riksbank's annual report: kr 3.6 million (3.4 million in 2024).`,
    nl: `Loon en andere vergoedingen in 2025, uit het jaarverslag van de Riksbank: 3,6 miljoen kr (3,4 miljoen in 2024).`,
    fr: `Salaire et autres rémunérations en 2025, d'après le rapport annuel de la Riksbank : 3,6 millions de kr (3,4 millions en 2024).`,
  },
  'polTipNote.sbab': {
    en: `2025: base salary kr 6,642,000. The top of the range adds perks and the kr 1,939,000 paid into their pension. State-owned companies pay their CEO no bonus.`,
    nl: `2025: basisloon kr 6.642.000. De bovenkant telt voordelen en de kr 1.939.000 voor het pensioen mee. Staatsbedrijven betalen hun CEO geen bonus.`,
    fr: `2025 : salaire de base 6 642 000 kr. Le haut de la fourchette ajoute les avantages et les 1 939 000 kr versés pour la retraite. Les entreprises publiques ne versent pas de bonus à leur directeur.`,
  },
  'polTipNote.sveaskog': {
    en: `2025: base salary kr 5,323,000. The top of the range adds perks and the kr 1,650,000 paid into their pension. No bonus.`,
    nl: `2025: basisloon kr 5.323.000. De bovenkant telt voordelen en de kr 1.650.000 voor het pensioen mee. Geen bonus.`,
    fr: `2025 : salaire de base 5 323 000 kr. Le haut de la fourchette ajoute les avantages et les 1 650 000 kr versés pour la retraite. Pas de bonus.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Pay is per year, shown on the chart as the year's pay ÷ months paid. Members of government and parliament are taxed like employees, so they sit where an employee takes home the same net pay. Fees: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Het loon is per jaar, op de grafiek als jaarloon ÷ betaalde maanden. Regerings- en parlementsleden worden belast als werknemers, dus ze staan waar een werknemer hetzelfde netto overhoudt. Honoraria: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. La rémunération est annuelle, placée sur le graphique en montant de l'année ÷ mois payés. Les membres du gouvernement et du parlement sont imposés comme des salariés : ils sont placés là où un salarié touche le même net. Indemnités : ${links}.`,
  },

  // Chart zones
  'zone.pension': { en: `Pension fee starts`, nl: `Pensioenbijdrage begint`, fr: `Début de la cotisation retraite` },
  'zoneTitle.pension': { en: z => `Why does a raise cost so much at ${z.from}?`, nl: z => `Waarom kost opslag zoveel bij ${z.from}?`, fr: z => `Pourquoi une hausse coûte-t-elle autant à ${z.from} ?` },
  'zoneBody.pension': {
    en: (z, fee, at, ok, fl) => `Below ${at} a year there is no pension fee. One krona above it, the 7% fee is due on ${fl ? 'your whole taxed profit' : 'your whole pay'}: ${fee} at once. Normally you get the same amount back as lower income tax, but here you still pay too little tax for that. From ${ok} on, the fee is fully given back and costs you nothing.`,
    nl: (z, fee, at, ok, fl) => `Onder ${at} per jaar is er geen pensioenbijdrage. Eén kroon erboven is de 7% verschuldigd op ${fl ? 'je hele belaste winst' : 'je hele loon'}: ${fee} in één keer. Normaal krijg je hetzelfde bedrag terug via lagere inkomstenbelasting, maar hier betaal je daar nog te weinig belasting voor. Vanaf ${ok} krijg je de bijdrage volledig terug en kost ze je niets.`,
    fr: (z, fee, at, ok, fl) => `En dessous de ${at} par an, il n'y a pas de cotisation retraite. Une couronne au-dessus, les 7% sont dus sur ${fl ? 'tout votre bénéfice imposé' : 'tout votre salaire'} : ${fee} d'un coup. Normalement, le même montant vous est rendu en baissant votre impôt, mais ici vous payez encore trop peu d'impôt pour cela. À partir de ${ok}, la cotisation est entièrement rendue et ne vous coûte rien.`,
  },
  'zone.taxStart': { en: `Income tax starts`, nl: `Inkomstenbelasting begint`, fr: `Début de l'impôt` },
  'zoneTitle.taxStart': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.taxStart': {
    en: (z, rate, fl) => `Below this point your tax credit for working wipes out the whole municipal tax. You only pay small fees${fl ? ' and your own social contributions' : ''}. Above it, the credit grows more slowly than the tax (${rate} of taxed income), so you start to pay municipal tax.`,
    nl: (z, rate, fl) => `Onder dit punt veegt je belastingkorting voor werkenden de hele gemeentebelasting weg. Je betaalt alleen kleine bijdragen${fl ? ' en je eigen sociale bijdragen' : ''}. Daarboven groeit de korting trager dan de belasting (${rate} van je belast inkomen), dus begin je gemeentebelasting te betalen.`,
    fr: (z, rate, fl) => `En dessous de ce point, votre crédit d'impôt pour le travail efface tout l'impôt communal. Vous ne payez que de petites taxes${fl ? ' et vos propres cotisations sociales' : ''}. Au-dessus, le crédit augmente moins vite que l'impôt (${rate} du revenu imposé) : vous commencez à payer l'impôt communal.`,
  },
  'zone.taxStartSenior': { en: `Income tax starts`, nl: `Inkomstenbelasting begint`, fr: `Début de l'impôt` },
  'zoneTitle.taxStartSenior': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.taxStartSenior': {
    en: (z, rate) => `People this age get a much bigger tax-free amount and their own tax credit for working. Together they wipe out the whole municipal tax (${rate} of taxed income) up to here. By now the credit barely grows or not at all, so above this point you pay municipal tax on part of every raise.`,
    nl: (z, rate) => `Op deze leeftijd krijg je een veel groter belastingvrij bedrag en een eigen belastingkorting voor werkenden. Samen vegen ze tot hier de hele gemeentebelasting weg (${rate} van je belast inkomen). De korting groeit hier nauwelijks of niet meer, dus betaal je hierboven gemeentebelasting op een deel van elke opslag.`,
    fr: (z, rate) => `À cet âge, vous avez un montant non imposé bien plus grand et votre propre crédit d'impôt pour le travail. Ensemble, ils effacent tout l'impôt communal (${rate} du revenu imposé) jusqu'ici. Le crédit n'augmente presque plus, ou plus du tout, à ce niveau : au-dessus, vous payez l'impôt communal sur une partie de chaque hausse.`,
  },
  'zone.creditSlow': { en: `Work credit slows`, nl: `Arbeidskorting vertraagt`, fr: `Le crédit ralentit` },
  'zoneTitle.creditSlow': { en: z => `Why the small step at ${z.from}?`, nl: z => `Waarom de kleine sprong bij ${z.from}?`, fr: z => `Pourquoi la petite marche à ${z.from} ?` },
  'zoneBody.creditSlow': {
    en: (z, a, b) => `The tax credit for working grows with your pay. Below this point it takes back ${a} of each extra krona from the municipal tax, above it only ${b}. The tax itself doesn't change.`,
    nl: (z, a, b) => `De belastingkorting voor werkenden groeit mee met je loon. Onder dit punt haalt ze ${a} van elke extra kroon van de gemeentebelasting af, daarboven nog maar ${b}. De belasting zelf verandert niet.`,
    fr: (z, a, b) => `Le crédit d'impôt pour le travail augmente avec votre salaire. En dessous de ce point, il retire de l'impôt communal ${a} de chaque couronne en plus, au-dessus seulement ${b}. L'impôt lui-même ne change pas.`,
  },
  'zone.youthCap': { en: `Youth cut ends`, nl: `Jongerenkorting stopt`, fr: `Fin de la baisse jeunes` },
  'zoneTitle.youthCap': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.youthCap': {
    en: (z, cap, lo, hi) => `Since 1 April 2026 your employer pays ${lo} instead of ${hi} on your pay, but only on the first ${cap} a month. Each krona above that costs the full ${hi}. The step is smaller than the gap between the two rates because the cut covers 9 of the 12 months of 2026.`,
    nl: (z, cap, lo, hi) => `Sinds 1 april 2026 betaalt je werkgever ${lo} in plaats van ${hi} op je loon, maar alleen op de eerste ${cap} per maand. Elke kroon daarboven kost de volle ${hi}. De sprong is kleiner dan het verschil tussen de twee tarieven, omdat de verlaging 9 van de 12 maanden van 2026 geldt.`,
    fr: (z, cap, lo, hi) => `Depuis le 1er avril 2026, votre employeur paie ${lo} au lieu de ${hi} sur votre salaire, mais seulement sur les premiers ${cap} par mois. Chaque couronne au-delà coûte les ${hi} complets. La marche est plus petite que l'écart entre les deux taux, car la baisse vaut pour 9 des 12 mois de 2026.`,
  },
  'zone.creditMax': { en: `Work credit maxed`, nl: `Arbeidskorting op max`, fr: `Crédit au maximum` },
  'zoneTitle.creditMax': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.creditMax': {
    en: (z, at, b, fl) => `Up to ${at} a year of ${fl ? 'taxed profit' : 'pay'}, the tax credit for working grows and takes back ${b} of each extra krona. Above that it stays the same, so the full municipal tax falls on every raise. You keep the credit: since 2025 it no longer shrinks at high income.`,
    nl: (z, at, b, fl) => `Tot ${at} ${fl ? 'belaste winst' : 'loon'} per jaar groeit de belastingkorting voor werkenden en haalt ze ${b} van elke extra kroon terug. Daarboven blijft ze gelijk, dus valt de volle gemeentebelasting op elke opslag. Je houdt de korting: sinds 2025 krimpt ze niet meer bij hoge inkomens.`,
    fr: (z, at, b, fl) => `Jusqu'à ${at} de ${fl ? 'bénéfice imposé' : 'salaire'} par an, le crédit d'impôt pour le travail augmente et rend ${b} de chaque couronne en plus. Au-delà il ne bouge plus : l'impôt communal complet s'applique à chaque hausse. Vous gardez le crédit : depuis 2025, il ne diminue plus pour les hauts revenus.`,
  },
  'zone.seniorMax': { en: `Tax-free amount maxed`, nl: `Vrij bedrag op max`, fr: `Abattement au maximum` },
  'zoneTitle.seniorMax': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.seniorMax': {
    en: (z, at, fl) => `Until ${at} a year of ${fl ? 'taxed profit' : 'pay'}, the extra tax-free amount for your age grows with your income, so only part of a raise is taxed. Above it the amount stays the same, and all of a raise is taxed.`,
    nl: (z, at, fl) => `Tot ${at} ${fl ? 'belaste winst' : 'loon'} per jaar groeit het extra belastingvrije bedrag voor jouw leeftijd mee met je inkomen, dus wordt maar een deel van een opslag belast. Daarboven blijft het bedrag gelijk en wordt de hele opslag belast.`,
    fr: (z, at, fl) => `Jusqu'à ${at} de ${fl ? 'bénéfice imposé' : 'salaire'} par an, le montant non imposé en plus lié à votre âge augmente avec votre revenu : seule une partie d'une hausse est imposée. Au-delà il ne bouge plus, et toute la hausse est imposée.`,
  },
  'zone.state': { en: `State tax 20%`, nl: `Staatsbelasting 20%`, fr: `Impôt d'État 20%` },
  'zoneTitle.state': { en: z => `Why the big step at ${z.from}?`, nl: z => `Waarom de grote sprong bij ${z.from}?`, fr: z => `Pourquoi la grande marche à ${z.from} ?` },
  'zoneBody.state': {
    en: (z, at) => `Here your taxed income passes ${at} a year. Above it, a 20% state income tax comes on top of the municipal tax. Swedes call this point the "brytpunkt". It is the last step: the rate stays the same above it.`,
    nl: (z, at) => `Hier gaat je belast inkomen boven ${at} per jaar. Daarboven komt 20% staatsinkomstenbelasting bovenop de gemeentebelasting. Zweden noemen dit punt de "brytpunkt". Het is de laatste sprong: daarboven blijft het tarief gelijk.`,
    fr: (z, at) => `Ici, votre revenu imposé dépasse ${at} par an. Au-delà, un impôt d'État de 20% s'ajoute à l'impôt communal. Les Suédois appellent ce point le « brytpunkt ». C'est la dernière marche : le taux ne bouge plus ensuite.`,
  },
  'zone.seniorFade': { en: `Tax-free amount shrinks`, nl: `Vrij bedrag krimpt`, fr: `L'abattement diminue` },
  'zoneTitle.seniorFade': { en: z => `Why the big step at ${z.from}?`, nl: z => `Waarom de grote sprong bij ${z.from}?`, fr: z => `Pourquoi la grande marche à ${z.from} ?` },
  'zoneBody.seniorFade': {
    en: (z, end, at) => `From here the extra tax-free amount for your age shrinks by 62 öre for each krona you earn, so 1 krona more adds 1.62 krona to your taxed income. That stops at ${end}. At almost the same point your taxed income passes ${at} a year and the 20% state income tax takes over, so the rate doesn't come back down.`,
    nl: (z, end, at) => `Vanaf hier krimpt het extra belastingvrije bedrag voor jouw leeftijd met 62 öre per kroon die je verdient, dus 1 kroon meer telt voor 1,62 kroon in je belast inkomen. Dat stopt bij ${end}. Bijna op hetzelfde punt gaat je belast inkomen boven ${at} per jaar en neemt de staatsbelasting van 20% het over, dus zakt het tarief niet meer.`,
    fr: (z, end, at) => `À partir d'ici, le montant non imposé en plus lié à votre âge baisse de 62 öre par couronne gagnée : 1 couronne de plus ajoute 1,62 couronne à votre revenu imposé. Cela s'arrête à ${end}. Presque au même point, votre revenu imposé dépasse ${at} par an et l'impôt d'État de 20% prend le relais : le taux ne redescend donc pas.`,
  },
  'zone.cutStart': { en: `Contribution cut starts`, nl: `Bijdragekorting begint`, fr: `Début de la réduction` },
  'zoneTitle.cutStart': { en: z => `Why the dip before ${z.to}?`, nl: z => `Waarom de dip voor ${z.to}?`, fr: z => `Pourquoi le creux avant ${z.to} ?` },
  'zoneBody.cutStart': {
    en: (z, at, v) => `Once your profit after the standard deduction passes ${at} a year, you get 7.5% of the whole profit off your contributions. That is ${v} at once, so growing past ${z.to} pays off more than usual.`,
    nl: (z, at, v) => `Zodra je winst na de forfaitaire aftrek boven ${at} per jaar gaat, gaat 7,5% van de hele winst van je bijdragen af. Dat is ${v} in één keer, dus levert groeien tot voorbij ${z.to} meer op dan anders.`,
    fr: (z, at, v) => `Dès que votre bénéfice après l'abattement forfaitaire dépasse ${at} par an, vos cotisations baissent de 7,5% de tout le bénéfice. Cela fait ${v} d'un coup : dépasser ${z.to} rapporte donc plus que d'habitude.`,
  },
  'zone.cutMax': { en: `Two breaks run out`, nl: `Twee voordelen stoppen`, fr: `Deux avantages s'arrêtent` },
  'zoneTitle.cutMax': { en: z => `Why the step between ${z.from} and ${z.to}?`, nl: z => `Waarom de sprong tussen ${z.from} en ${z.to}?`, fr: z => `Pourquoi la marche entre ${z.from} et ${z.to} ?` },
  'zoneBody.cutMax': {
    en: (z, a, b, max) => `Two things happen almost together. At ${z.from} the tax credit for working starts to grow more slowly: it takes back ${b} of each extra krona of taxed profit instead of ${a}. At ${z.to} the 7.5% cut in your contributions reaches its maximum of ${max} a year. Above that, each krona pays the full contributions.`,
    nl: (z, a, b, max) => `Twee dingen gebeuren bijna tegelijk. Bij ${z.from} gaat de belastingkorting voor werkenden trager groeien: ze haalt ${b} van elke extra kroon belaste winst terug in plaats van ${a}. Bij ${z.to} bereikt de korting van 7,5% op je bijdragen haar maximum van ${max} per jaar. Daarboven betaalt elke kroon de volle bijdragen.`,
    fr: (z, a, b, max) => `Deux choses arrivent presque ensemble. À ${z.from}, le crédit d'impôt pour le travail augmente moins vite : il rend ${b} de chaque couronne de bénéfice imposé en plus, au lieu de ${a}. À ${z.to}, la réduction de 7,5% sur vos cotisations atteint son maximum de ${max} par an. Au-delà, chaque couronne paie les cotisations complètes.`,
  },

  // Freelance
  'f.eyebrow': { en: `Sweden · income year 2026 · sole trader`, nl: `Zweden · inkomstenjaar 2026 · zelfstandige`, fr: `Suède · revenus 2026 · indépendant` },
  'f.lead': {
    en: `Every tax on a Swedish sole trader in 2026, from what your clients pay you to what you can buy.`,
    nl: `Alle belastingen voor een Zweedse zelfstandige in 2026, van wat je klanten je betalen tot wat jij ermee kunt kopen.`,
    fr: `Tous les prélèvements sur un indépendant suédois en 2026, de ce que paient vos clients à ce que vous pouvez acheter.`,
  },
  'fl.firma': { en: `Sole trader (enskild firma)`, nl: `Eenmanszaak (enskild firma)`, fr: `Entreprise individuelle (enskild firma)` },
  'flHint.firma': { en: `Registered for F-tax, no business expenses.`, nl: `Geregistreerd voor F-skatt, zonder beroepskosten.`, fr: `Inscrit à la F-skatt, sans frais professionnels.` },
  'flTip.firma': {
    en: `You and the business are one and the same for tax. You pay your own social contributions (egenavgifter), and your profit is taxed like a salary, with the same tax credit for working. There is no turnover limit.`,
    nl: `Jij en de zaak zijn één voor de belasting. Je betaalt je eigen sociale bijdragen (egenavgifter), en je winst wordt belast zoals een loon, met dezelfde belastingkorting voor werkenden. Er is geen omzetgrens.`,
    fr: `Vous et l'entreprise ne faites qu'un pour l'impôt. Vous payez vos propres cotisations sociales (egenavgifter), et votre bénéfice est imposé comme un salaire, avec le même crédit d'impôt pour le travail. Il n'y a pas de limite de chiffre d'affaires.`,
  },
  'comp.ega': { en: `Own contributions (egenavgifter)`, nl: `Eigen sociale bijdragen (egenavgifter)`, fr: `Cotisations personnelles (egenavgifter)` },
  'bd.off': { en: `Standard deduction for contributions`, nl: `Forfaitaire aftrek voor bijdragen`, fr: `Abattement forfaitaire pour cotisations` },
  'bd.profit': { en: `Taxed profit (överskott)`, nl: `Belaste winst (överskott)`, fr: `Bénéfice imposé (överskott)` },
  'tip.off': {
    en: p => `Your contributions can be deducted from your income, but they aren't known yet when the year ends. So you deduct ${p} of your profit instead (schablonavdrag). It needs no proof.`,
    nl: p => `Je bijdragen zijn aftrekbaar van je inkomen, maar ze zijn nog niet bekend als het jaar eindigt. Daarom trek je ${p} van je winst af (schablonavdrag). Je hoeft niets te bewijzen.`,
    fr: p => `Vos cotisations sont déductibles de votre revenu, mais on ne les connaît pas encore en fin d'année. Vous déduisez donc ${p} de votre bénéfice (schablonavdrag). Aucun justificatif n'est demandé.`,
  },
  'tip.offNext': {
    en: (off, real, diff) => `You deduct ${off}, but the real contributions are ${real}. The difference of ${diff} is added to your profit of the next year and taxed then. It isn't counted here.`,
    nl: (off, real, diff) => `Je trekt ${off} af, maar de echte bijdragen zijn ${real}. Het verschil van ${diff} komt bij je winst van het volgende jaar en wordt dan belast. Het telt hier niet mee.`,
    fr: (off, real, diff) => `Vous déduisez ${off}, mais les vraies cotisations sont de ${real}. La différence de ${diff} s'ajoute à votre bénéfice de l'année suivante et est imposée à ce moment-là. Elle n'est pas comptée ici.`,
  },
  'tip.profit': {
    en: `What is left of your turnover after the standard deduction. Your contributions, your income tax and the tax credit for working are all worked out on it.`,
    nl: `Wat er van je omzet overblijft na de forfaitaire aftrek. Je bijdragen, je inkomstenbelasting en de belastingkorting voor werkenden worden er allemaal op berekend.`,
    fr: `Ce qui reste de votre chiffre d'affaires après l'abattement forfaitaire. Vos cotisations, votre impôt et le crédit d'impôt pour le travail sont tous calculés dessus.`,
  },
  'tip.ega': {
    en: `28.97% of your taxed profit, with no upper limit: old-age pension 10.21%, health 3.64%, parents 2.00%, widows and orphans 0.30%, work injuries 0.10%, job market 0.10%, and a general payroll tax of 12.62%. Once the profit passes kr 40,000, 7.5% of it comes off again, at most kr 15,000 a year. The health part assumes the usual 7 days before sick pay starts.`,
    nl: `28,97% van je belaste winst, zonder bovengrens: ouderdomspensioen 10,21%, ziekte 3,64%, ouders 2,00%, weduwen en wezen 0,30%, arbeidsongevallen 0,10%, arbeidsmarkt 0,10%, en een algemene loonbelasting van 12,62%. Zodra de winst boven kr 40.000 gaat, gaat er weer 7,5% van af, hoogstens kr 15.000 per jaar. Het deel voor ziekte rekent met de gewone 7 dagen voor het ziekengeld begint.`,
    fr: `28,97% de votre bénéfice imposé, sans plafond : retraite 10,21%, maladie 3,64%, parents 2,00%, veuves et orphelins 0,30%, accidents du travail 0,10%, marché du travail 0,10%, et une taxe générale sur les salaires de 12,62%. Dès que le bénéfice dépasse 40 000 kr, 7,5% de ce bénéfice sont retirés, au plus 15 000 kr par an. La part maladie suppose le délai habituel de 7 jours avant les indemnités.`,
  },
  'tip.egaSenior': {
    en: `Born in 1958 or earlier: only the 10.21% for old-age pensions. The 7.5% cut doesn't apply.`,
    nl: `Geboren in 1958 of vroeger: alleen de 10,21% voor het ouderdomspensioen. De korting van 7,5% geldt niet.`,
    fr: `Nés en 1958 ou avant : seulement les 10,21% pour la retraite. La réduction de 7,5% ne s'applique pas.`,
  },
  'tip.egaCut': { en: `7.5% cut, at most kr 15,000`, nl: `Korting 7,5%, hoogstens kr 15.000`, fr: `Réduction de 7,5%, au plus 15 000 kr` },
  'tip.flSize': {
    en: `Born 1959 or later: you pay 28.97% contributions and deduct 25% of your profit first. Born 1958 or earlier: 10.21% and 10%, and you get the bigger tax-free amounts for people 66 or older. The lower rate for young people is only for employees, so it changes nothing here.`,
    nl: `Geboren in 1959 of later: je betaalt 28,97% bijdragen en trekt eerst 25% van je winst af. Geboren in 1958 of vroeger: 10,21% en 10%, en je krijgt de grotere belastingvrije bedragen voor 66-plussers. Het lagere tarief voor jongeren geldt alleen voor werknemers, dus het verandert hier niets.`,
    fr: `Nés en 1959 ou après : vous payez 28,97% de cotisations et déduisez d'abord 25% de votre bénéfice. Nés en 1958 ou avant : 10,21% et 10%, et vous avez les montants non imposés plus grands des 66 ans et plus. Le taux réduit pour les jeunes ne vaut que pour les salariés : il ne change rien ici.`,
  },
  'tip.flPf': {
    en: (min, cap) => `7% of your taxed profit, for your state pension, once that profit reaches ${min} a year, and on at most ${cap}. The same amount is given back by lowering your income tax. So it only costs you when your income tax is too small to give it all back.`,
    nl: (min, cap) => `7% van je belaste winst, voor je staatspensioen, zodra die winst ${min} per jaar bereikt, en op hoogstens ${cap}. Hetzelfde bedrag krijg je terug doordat je inkomstenbelasting daalt. Het kost je dus alleen iets als je inkomstenbelasting te klein is om alles terug te geven.`,
    fr: (min, cap) => `7% de votre bénéfice imposé, pour votre retraite publique, dès que ce bénéfice atteint ${min} par an, et sur au plus ${cap}. Le même montant vous est rendu en baissant votre impôt sur le revenu. Elle ne vous coûte donc que si votre impôt est trop faible pour tout rendre.`,
  },
  'tip.flTaxable': {
    en: calc => `Taxed profit − the tax-free amount${calc}. The municipal tax, state tax, burial fee, church fee and public service fee are all worked out on it.`,
    nl: calc => `Belaste winst − het belastingvrije bedrag${calc}. De gemeentebelasting, staatsbelasting, begrafenisbijdrage, kerkbijdrage en omroepbijdrage worden er allemaal op berekend.`,
    fr: calc => `Bénéfice imposé − le montant non imposé${calc}. L'impôt communal, l'impôt d'État, la taxe funéraire, la contribution d'Église et la redevance audiovisuelle sont tous calculés dessus.`,
  },
  'tip.flJsa': {
    en: `The same tax credit as for employees, because you work in the business yourself. It only lowers the municipal tax. It grows with your taxed profit up to kr 478,336 a year, then stays the same.`,
    nl: `Dezelfde belastingkorting als voor werknemers, omdat je zelf in de zaak werkt. Ze verlaagt alleen de gemeentebelasting. Ze groeit met je belaste winst tot kr 478.336 per jaar, en blijft dan gelijk.`,
    fr: `Le même crédit d'impôt que pour les salariés, parce que vous travaillez vous-même dans l'entreprise. Il ne baisse que l'impôt communal. Il augmente avec votre bénéfice imposé jusqu'à 478 336 kr par an, puis ne bouge plus.`,
  },
  'tip.flNet': {
    en: calc => `What you keep over the year${calc}. Turnover − your contributions − pension fee − income taxes after credits − fees, + child benefit and + or − other benefits if you count them.`,
    nl: calc => `Wat je over het jaar overhoudt${calc}. Omzet − je bijdragen − pensioenbijdrage − inkomstenbelasting na kortingen − andere bijdragen, + kinderbijslag en + of − andere steun als je die meetelt.`,
    fr: calc => `Ce que vous gardez sur l'année${calc}. Chiffre d'affaires − vos cotisations − cotisation retraite − impôts sur le revenu après réductions − taxes, + allocations familiales et + ou − les autres aides si vous les comptez.`,
  },
  'tip.flYours': { en: `What you keep.`, nl: `Wat je overhoudt.`, fr: `Ce que vous gardez.` },
  'tip.flYoursVat': {
    en: `What you keep, minus the VAT hidden in the price of everything you buy with it.`,
    nl: `Wat je overhoudt, min de btw die verstopt zit in de prijs van alles wat je ermee koopt.`,
    fr: `Ce que vous gardez, moins la TVA cachée dans le prix de tout ce que vous achetez avec.`,
  },
  'ref.fl': {
    en: { h: `2 · Sole trader (enskild firma)`, li: [
      `Taxed profit = profit − a standard deduction of <span class="num">25%</span> (10% if born 1958 or earlier).`,
      `Own contributions <span class="num">28.97%</span> of it, no upper limit (10.21% if born 1958 or earlier). Above kr 40,000, a cut of 7.5% of the profit, at most <span class="num">kr 15,000</span>.`,
      `Then the same income tax, credits and fees as an employee, on the taxed profit.`,
    ] },
    nl: { h: `2 · Eenmanszaak (enskild firma)`, li: [
      `Belaste winst = winst − een forfaitaire aftrek van <span class="num">25%</span> (10% als je in 1958 of vroeger geboren bent).`,
      `Eigen bijdragen <span class="num">28,97%</span> daarvan, geen bovengrens (10,21% als je in 1958 of vroeger geboren bent). Boven kr 40.000 een korting van 7,5% van de winst, hoogstens <span class="num">kr 15.000</span>.`,
      `Daarna dezelfde inkomstenbelasting, kortingen en bijdragen als een werknemer, op de belaste winst.`,
    ] },
    fr: { h: `2 · Entreprise individuelle (enskild firma)`, li: [
      `Bénéfice imposé = bénéfice − un abattement forfaitaire de <span class="num">25%</span> (10% si vous êtes né en 1958 ou avant).`,
      `Cotisations personnelles de <span class="num">28,97%</span> de ce montant, sans plafond (10,21% si vous êtes né en 1958 ou avant). Au-delà de 40 000 kr, une réduction de 7,5% du bénéfice, au plus <span class="num">15 000 kr</span>.`,
      `Puis les mêmes impôts, réductions et taxes qu'un salarié, sur le bénéfice imposé.`,
    ] },
  },

  // Tax components
  'comp.er': { en: `Employer fees (arbetsgivaravgifter)`, nl: `Werkgeversbijdragen (arbetsgivaravgifter)`, fr: `Cotisations patronales (arbetsgivaravgifter)` },
  'comp.pf': { en: `Pension fee (allmän pensionsavgift)`, nl: `Pensioenbijdrage (allmän pensionsavgift)`, fr: `Cotisation retraite (allmän pensionsavgift)` },
  'comp.kom': { en: `Municipal + regional tax, after credits`, nl: `Gemeente- + regiobelasting, na kortingen`, fr: `Impôt communal + régional, après réductions` },
  'comp.stat': { en: `State income tax`, nl: `Staatsinkomstenbelasting`, fr: `Impôt d'État sur le revenu` },
  'comp.fee': { en: `Burial + public service fees`, nl: `Begrafenis- + publieke-omroepbijdrage`, fr: `Taxe funéraire + redevance audiovisuelle` },
  'comp.kyrka': { en: `Church fee`, nl: `Kerkbijdrage`, fr: `Contribution d'Église` },
  'comp.bb': { en: `Child benefit (barnbidrag)`, nl: `Kinderbijslag (barnbidrag)`, fr: `Allocations familiales (barnbidrag)` },
  bbReceived: { en: `+ Child benefit, paid by Försäkringskassan`, nl: `+ Kinderbijslag, betaald door Försäkringskassan`, fr: `+ Allocations familiales, versées par la Försäkringskassan` },
  'bd.ga': { en: `Basic deduction (grundavdrag)`, nl: `Basisaftrek (grundavdrag)`, fr: `Abattement de base (grundavdrag)` },
  'bd.taxable': { en: `Taxable earned income`, nl: `Belastbaar arbeidsinkomen`, fr: `Revenu d'activité imposable` },
  'bd.komGross': { en: `Municipal + regional tax`, nl: `Gemeente- + regiobelasting`, fr: `Impôt communal + régional` },
  'bd.jsa': { en: `Earned income credit (jobbskatteavdrag)`, nl: `Arbeidskorting (jobbskatteavdrag)`, fr: `Crédit d'impôt sur le travail (jobbskatteavdrag)` },
  'bd.fi': { en: `Earned income reduction (förvärvsinkomst)`, nl: `Korting op arbeidsinkomen (förvärvsinkomst)`, fr: `Réduction sur revenus d'activité (förvärvsinkomst)` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries, the usual case in Sweden. Paid holidays are part of the monthly salary.`,
    nl: `12 maandlonen, het gewone geval in Zweden. Betaald verlof zit in het maandloon.`,
    fr: `12 salaires mensuels, le cas habituel en Suède. Les congés payés sont compris dans le salaire mensuel.`,
  },
  'tip.f1211': {
    en: `Adds the holiday supplement (semestertillägg): 0.43% of a monthly salary for each of 25 holiday days, as in most office-worker agreements.`,
    nl: `Voegt de vakantietoeslag (semestertillägg) toe: 0,43% van een maandloon voor elk van 25 vakantiedagen, zoals in de meeste cao's voor bedienden.`,
    fr: `Ajoute le supplément de congés (semestertillägg) : 0,43% d'un salaire mensuel pour chacun des 25 jours de congé, comme dans la plupart des conventions des employés de bureau.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: `Couples don't file together in Sweden. Each partner is taxed on their own income, so your partner's pay changes nothing in your tax. Child benefit goes half to each parent, unless they choose otherwise.`,
    nl: `Koppels doen in Zweden geen gezamenlijke aangifte. Ieder betaalt belasting op het eigen inkomen, dus het loon van je partner verandert niets aan jouw belasting. De kinderbijslag gaat voor de helft naar elke ouder, tenzij ze anders kiezen.`,
    fr: `Les couples ne déclarent pas ensemble en Suède. Chacun est imposé sur ses propres revenus, le salaire de votre conjoint ne change donc rien à votre impôt. Les allocations familiales vont pour moitié à chaque parent, sauf s'ils choisissent autrement.`,
  },
  'tip.church': {
    en: rate => `Members of the Church of Sweden pay a church fee on their taxed income. Each parish sets its own rate: ${rate} here (the average of the parishes in your municipality; 1.06% for the whole country). Everyone pays the burial fee, member or not.`,
    nl: rate => `Leden van de Zweedse Kerk betalen een kerkbijdrage op hun belast inkomen. Elke parochie bepaalt haar eigen tarief: hier ${rate} (het gemiddelde van de parochies in je gemeente; 1,06% voor het hele land). Iedereen betaalt de begrafenisbijdrage, lid of niet.`,
    fr: rate => `Les membres de l'Église de Suède paient une contribution sur leur revenu imposé. Chaque paroisse fixe son taux : ${rate} ici (la moyenne des paroisses de votre commune ; 1,06% pour tout le pays). Tout le monde paie la taxe funéraire, membre ou non.`,
  },
  'tip.bbToggle': {
    en: `The social insurance agency (Försäkringskassan) pays child benefit for every child under 16, whatever you earn. It doesn't change with your pay. So it lowers your average tax rate, but not what you lose on the next krona you earn.`,
    nl: `De sociale verzekeringsdienst (Försäkringskassan) betaalt kinderbijslag voor elk kind onder 16, wat je ook verdient. Het verandert niet met je loon. Het verlaagt dus je gemiddelde belastingtarief, maar niet wat je verliest op de volgende kroon die je verdient.`,
    fr: `La caisse d'assurance sociale (Försäkringskassan) verse les allocations familiales pour chaque enfant de moins de 16 ans, quel que soit le revenu. Elles ne changent pas avec le salaire. Elles baissent donc votre taux moyen, mais pas ce que vous perdez sur la prochaine couronne gagnée.`,
  },
  'tip.komRule': {
    en: (lo, hi) => `Each municipality and each region sets its own income tax rate, on your taxed income. Together they go from ${lo} to ${hi} in 2026, 32.38% on average. Pick your municipality above or set the rate here.`,
    nl: (lo, hi) => `Elke gemeente en elke regio bepaalt haar eigen inkomstenbelasting, op je belast inkomen. Samen gaat dat van ${lo} tot ${hi} in 2026, gemiddeld 32,38%. Kies je gemeente hierboven of stel het tarief hier in.`,
    fr: (lo, hi) => `Chaque commune et chaque région fixe son propre taux d'impôt, sur votre revenu imposé. Ensemble, de ${lo} à ${hi} en 2026, 32,38% en moyenne. Choisissez votre commune ci-dessus ou réglez le taux ici.`,
  },
  'tip.komShort': {
    en: `Most of your income tax: the municipal + regional rate × your taxed income. Then three discounts come off: one for the pension fee, the tax credit for working, and a small reduction on work income.`,
    nl: `Het grootste deel van je inkomstenbelasting: het gemeente- + regiotarief × je belast inkomen. Daarna gaan er drie kortingen af: een voor de pensioenbijdrage, de belastingkorting voor werkenden, en een kleine korting op arbeidsinkomen.`,
    fr: `L'essentiel de votre impôt sur le revenu : le taux communal + régional × votre revenu imposé. Puis trois réductions sont retirées : une pour la cotisation retraite, le crédit d'impôt pour le travail, et une petite réduction sur les revenus du travail.`,
  },
  'tip.kom': {
    en: (name, rate) => `${name ? name + ': ' : ''}${rate} on your taxed income, the municipal and regional rates added together. The discounts below come off it, but it never goes below zero.`,
    nl: (name, rate) => `${name ? name + ': ' : ''}${rate} op je belast inkomen, het gemeente- en regiotarief samen. De kortingen hieronder gaan ervan af, maar het gaat nooit onder nul.`,
    fr: (name, rate) => `${name ? name + ' : ' : ''}${rate} sur votre revenu imposé, les taux communal et régional additionnés. Les réductions ci-dessous s'en retirent, sans jamais passer sous zéro.`,
  },
  'tip.capped': { en: v => `full credit ${v}, but it can't be more than the tax`, nl: v => `volledige korting ${v}, maar niet meer dan de belasting`, fr: v => `crédit complet ${v}, mais pas plus que l'impôt` },
  'tip.size': {
    en: `Born 1959 to 2002: employer fees of 31.42%. Born 2003 to 2007: from 1 April 2026, the employer pays 20.81% on pay up to kr 25,000 a month (9 of the 12 months of 2026). Born 1958 or earlier: the employer only pays the 10.21% fee for old-age pensions, and you get the bigger tax-free amounts for people 66 or older.`,
    nl: `Geboren 1959 tot 2002: werkgeversbijdragen van 31,42%. Geboren 2003 tot 2007: vanaf 1 april 2026 betaalt de werkgever 20,81% op het loon tot kr 25.000 per maand (9 van de 12 maanden van 2026). Geboren 1958 of vroeger: de werkgever betaalt alleen de bijdrage van 10,21% voor het ouderdomspensioen, en jij krijgt de grotere belastingvrije bedragen voor 66-plussers.`,
    fr: `Nés de 1959 à 2002 : cotisations patronales de 31,42%. Nés de 2003 à 2007 : depuis le 1er avril 2026, l'employeur paie 20,81% sur le salaire jusqu'à 25 000 kr par mois (9 des 12 mois de 2026). Nés en 1958 ou avant : l'employeur ne paie que la cotisation de 10,21% pour la retraite, et vous avez les montants non imposés plus grands des 66 ans et plus.`,
  },
  'tip.costShort': { en: `Gross salary + what the employer pays on top in fees.`, nl: `Brutoloon + wat de werkgever er bovenop aan bijdragen betaalt.`, fr: `Salaire brut + ce que l'employeur paie en plus en cotisations.` },
  'tip.er': {
    en: `Your employer pays these on top of your gross salary, on all of it, with no upper limit: old-age pension 10.21%, health 3.55%, parents 2.00%, widows and orphans 0.30%, work injuries 0.10%, job market 2.64%, and a general payroll tax of 12.62%.`,
    nl: `Je werkgever betaalt deze bovenop je brutoloon, op het hele loon, zonder bovengrens: ouderdomspensioen 10,21%, ziekte 3,55%, ouders 2,00%, weduwen en wezen 0,30%, arbeidsongevallen 0,10%, arbeidsmarkt 2,64%, en een algemene loonbelasting van 12,62%.`,
    fr: `Votre employeur les paie en plus de votre salaire brut, sur tout le salaire, sans plafond : retraite 10,21%, maladie 3,55%, parents 2,00%, veuves et orphelins 0,30%, accidents du travail 0,10%, marché du travail 2,64%, et une taxe générale sur les salaires de 12,62%.`,
  },
  'tip.erSenior': {
    en: `For workers born in 1958 or earlier, the employer only pays the 10.21% fee for old-age pensions.`,
    nl: `Voor werknemers geboren in 1958 of vroeger betaalt de werkgever alleen de bijdrage van 10,21% voor het ouderdomspensioen.`,
    fr: `Pour les salariés nés en 1958 ou avant, l'employeur ne paie que la cotisation de 10,21% pour la retraite.`,
  },
  'tip.youthCut': { en: `Lower fees for young workers, April to December`, nl: `Lagere bijdragen voor jonge werknemers, april tot december`, fr: `Cotisations réduites pour les jeunes, d'avril à décembre` },
  'tip.erM': {
    en: `Not counted: pensions and insurance from sector agreements (ITP, SAF-LO, AFA). They are insurance, not tax.`,
    nl: `Niet meegeteld: pensioenen en verzekeringen uit cao's (ITP, SAF-LO, AFA). Het zijn verzekeringen, geen belastingen.`,
    fr: `Non comptées : les retraites et assurances des conventions collectives (ITP, SAF-LO, AFA). Ce sont des assurances, pas des impôts.`,
  },
  'tip.pf': {
    en: (min, cap) => `7% of your pay, taken for your state pension, but only once you earn ${min} a year, and on at most ${cap}. The same amount is given back by lowering your income tax. So it only costs you when your income tax is too small to give it all back.`,
    nl: (min, cap) => `7% van je loon, afgehouden voor je staatspensioen, maar pas zodra je ${min} per jaar verdient, en op hoogstens ${cap}. Hetzelfde bedrag krijg je terug doordat je inkomstenbelasting daalt. Het kost je dus alleen iets als je inkomstenbelasting te klein is om alles terug te geven.`,
    fr: (min, cap) => `7% de votre salaire, prélevés pour votre retraite publique, mais seulement dès que vous gagnez ${min} par an, et sur au plus ${cap}. Le même montant vous est rendu en baissant votre impôt sur le revenu. Elle ne vous coûte donc que si votre impôt est trop faible pour tout rendre.`,
  },
  'tip.pfCredit': { en: `Pension fee given back`, nl: `Pensioenbijdrage teruggegeven`, fr: `Cotisation retraite rendue` },
  'tip.ga': {
    en: (lo, max, min) => `An amount of your income that isn't taxed: ${lo} at low pay, rising to ${max}, then falling back to ${min} at high pay. It is never more than your income.`,
    nl: (lo, max, min) => `Een deel van je inkomen waarop je geen belasting betaalt: ${lo} bij een laag loon, oplopend tot ${max}, daarna terug dalend tot ${min} bij een hoog loon. Nooit meer dan je inkomen.`,
    fr: (lo, max, min) => `Une part de votre revenu qui n'est pas imposée : ${lo} pour un bas salaire, jusqu'à ${max}, puis qui redescend à ${min} pour un haut salaire. Jamais plus que votre revenu.`,
  },
  'tip.gaSenior': {
    en: `From 66, an extra tax-free amount is added on top.`,
    nl: `Vanaf 66 komt er een extra belastingvrij bedrag bovenop.`,
    fr: `À partir de 66 ans, un montant non imposé en plus s'ajoute.`,
  },
  'tip.taxable': {
    en: calc => `Gross pay − the tax-free amount${calc}. The municipal tax, state tax, burial fee, church fee and public service fee are all worked out on it.`,
    nl: calc => `Brutoloon − het belastingvrije bedrag${calc}. De gemeentebelasting, staatsbelasting, begrafenisbijdrage, kerkbijdrage en omroepbijdrage worden er allemaal op berekend.`,
    fr: calc => `Salaire brut − le montant non imposé${calc}. L'impôt communal, l'impôt d'État, la taxe funéraire, la contribution d'Église et la redevance audiovisuelle sont tous calculés dessus.`,
  },
  'tip.jsa': {
    en: `A tax credit that rewards working. It only lowers the municipal tax. It grows with your pay up to 8.08 times a yearly reference amount (kr 478,336), then stays the same. Since 2025 it no longer shrinks at high pay. It is worth more in municipalities with a high tax rate.`,
    nl: `Een belastingkorting die werken beloont. Ze verlaagt alleen de gemeentebelasting. Ze groeit met je loon tot 8,08 keer een jaarlijks referentiebedrag (kr 478.336), en blijft dan gelijk. Sinds 2025 krimpt ze niet meer bij hoge lonen. In gemeenten met een hoog tarief is ze meer waard.`,
    fr: `Un crédit d'impôt qui récompense le travail. Il ne baisse que l'impôt communal. Il augmente avec votre salaire jusqu'à 8,08 fois un montant de référence annuel (478 336 kr), puis ne bouge plus. Depuis 2025, il ne diminue plus pour les hauts salaires. Il vaut plus dans les communes à taux élevé.`,
  },
  'tip.jsaSenior': {
    en: `From 66 the credit is simpler: 22% of work income up to kr 103,600, then it grows more slowly, reaching kr 37,255 from kr 310,208.`,
    nl: `Vanaf 66 is de korting eenvoudiger: 22% van het arbeidsinkomen tot kr 103.600, daarna groeit ze trager, tot kr 37.255 vanaf kr 310.208.`,
    fr: `À partir de 66 ans, le crédit est plus simple : 22% des revenus du travail jusqu'à 103 600 kr, puis il augmente plus lentement, jusqu'à 37 255 kr à partir de 310 208 kr.`,
  },
  'tip.fi': {
    en: `0.75% of taxed income above kr 40,000, at most kr 1,500, taken off the municipal tax.`,
    nl: `0,75% van het belast inkomen boven kr 40.000, hoogstens kr 1.500, afgetrokken van de gemeentebelasting.`,
    fr: `0,75% du revenu imposé au-delà de 40 000 kr, au plus 1 500 kr, retirés de l'impôt communal.`,
  },
  'tip.stat': {
    en: at => `20% of taxed income above ${at}.`,
    nl: at => `20% van het belast inkomen boven ${at}.`,
    fr: at => `20% du revenu imposé au-delà de ${at}.`,
  },
  'tip.fee': {
    en: (begr, ps) => `Two small fees on your taxed income, which no credit can lower: the burial fee (${begr} here), and the fee for public radio and TV, 1% up to ${ps} a year.`,
    nl: (begr, ps) => `Twee kleine bijdragen op je belast inkomen, die geen enkele korting verlaagt: de begrafenisbijdrage (hier ${begr}), en de bijdrage voor de publieke radio en tv, 1% tot hoogstens ${ps} per jaar.`,
    fr: (begr, ps) => `Deux petites taxes sur votre revenu imposé, qu'aucune réduction ne baisse : la taxe funéraire (${begr} ici), et la redevance pour la radio et la télé publiques, 1% jusqu'à ${ps} par an.`,
  },
  'tip.begr': { en: `Burial fee`, nl: `Begrafenisbijdrage`, fr: `Taxe funéraire` },
  'tip.ps': { en: `Public service fee (1%, capped)`, nl: `Bijdrage publieke omroep (1%, begrensd)`, fr: `Redevance audiovisuelle (1%, plafonnée)` },
  'tip.bb': {
    en: child => `${child} a month per child under 16, plus extra for big families from the second child. Paid whatever you earn. A couple usually splits it half and half.`,
    nl: child => `${child} per maand per kind onder 16, plus extra voor grote gezinnen vanaf het tweede kind. Betaald wat je ook verdient. Een koppel verdeelt het meestal half om half.`,
    fr: child => `${child} par mois par enfant de moins de 16 ans, plus un supplément pour les familles nombreuses dès le deuxième enfant. Versées quel que soit le revenu. Un couple les partage en général moitié-moitié.`,
  },
  'tip.vatM': {
    en: `Left out: the 12% rate (hotels, restaurants), 6% on food from April 2026 to the end of 2027, the 6% rate (books, transport), and spending with no VAT, like rent. So the real amount is lower than this.`,
    nl: `Niet meegerekend: het tarief van 12% (hotels, restaurants), 6% op voeding van april 2026 tot eind 2027, het tarief van 6% (boeken, vervoer), en uitgaven zonder btw, zoals huur. Het echte bedrag ligt dus lager.`,
    fr: `Non pris en compte : le taux de 12% (hôtels, restaurants), 6% sur l'alimentation d'avril 2026 à fin 2027, le taux de 6% (livres, transports), et les dépenses sans TVA, comme le loyer. Le montant réel est donc plus bas.`,
  },
  'tip.net': {
    en: calc => `What lands in your bank account over the year${calc}. Gross − pension fee − income taxes after credits − fees, + child benefit and + or − other benefits if you count them.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Bruto − pensioenbijdrage − inkomstenbelasting na kortingen − bijdragen, + kinderbijslag en + of − andere steun als je die meetelt.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Brut − cotisation retraite − impôts sur le revenu après réductions − taxes, + allocations familiales et + ou − les autres aides si vous les comptez.`,
  },

  // Rules used
  refEyebrow: {
    en: `Rules used · income year 2026 (final tax set in 2027)`,
    nl: `Gebruikte regels · inkomstenjaar 2026 (definitieve aanslag in 2027)`,
    fr: `Règles utilisées · revenus 2026 (impôt définitif fixé en 2027)`,
  },
  'ref.er': {
    en: { h: `1 · Employer fees`, li: [
      `<span class="num">31.42%</span> of all pay, no upper limit: old-age pension 10.21%, health 3.55%, parents 2.00%, widows and orphans 0.30%, work injuries 0.10%, job market 2.64%, general payroll tax 12.62%.`,
      `Born 2003 to 2007: <span class="num">20.81%</span> on pay up to kr 25,000 a month, from 1 April 2026 to 30 September 2027.`,
      `Born 1938 to 1958: only <span class="num">10.21%</span>.`,
    ] },
    nl: { h: `1 · Werkgeversbijdragen`, li: [
      `<span class="num">31,42%</span> van het hele loon, geen bovengrens: ouderdomspensioen 10,21%, ziekte 3,55%, ouders 2,00%, weduwen en wezen 0,30%, arbeidsongevallen 0,10%, arbeidsmarkt 2,64%, algemene loonbelasting 12,62%.`,
      `Geboren 2003 tot 2007: <span class="num">20,81%</span> op het loon tot kr 25.000 per maand, van 1 april 2026 tot 30 september 2027.`,
      `Geboren 1938 tot 1958: alleen <span class="num">10,21%</span>.`,
    ] },
    fr: { h: `1 · Cotisations patronales`, li: [
      `<span class="num">31,42%</span> de tout le salaire, sans plafond : retraite 10,21%, maladie 3,55%, parents 2,00%, veuves et orphelins 0,30%, accidents du travail 0,10%, marché du travail 2,64%, taxe générale sur les salaires 12,62%.`,
      `Nés de 2003 à 2007 : <span class="num">20,81%</span> sur le salaire jusqu'à 25 000 kr par mois, du 1er avril 2026 au 30 septembre 2027.`,
      `Nés de 1938 à 1958 : seulement <span class="num">10,21%</span>.`,
    ] },
  },
  'ref.taxable': {
    en: br => ({ h: `3 · Income tax`, li: [
      `Taxed income = gross − a tax-free amount (<span class="num">kr 25,042</span> to <span class="num">kr 45,584</span>, falling back to kr 17,346 at high pay). Yearly reference amount (prisbasbelopp) kr 59,200.`,
      `Municipal + regional tax on all taxed income: <span class="num">28.93%</span> to <span class="num">35.65%</span>, 32.38% on average.`,
      `State income tax on taxed income:${br}`,
    ] }),
    nl: br => ({ h: `3 · Inkomstenbelasting`, li: [
      `Belast inkomen = bruto − een belastingvrij bedrag (<span class="num">kr 25.042</span> tot <span class="num">kr 45.584</span>, terug dalend tot kr 17.346 bij hoge lonen). Jaarlijks referentiebedrag (prisbasbelopp) kr 59.200.`,
      `Gemeente- + regiobelasting op het hele belast inkomen: <span class="num">28,93%</span> tot <span class="num">35,65%</span>, gemiddeld 32,38%.`,
      `Staatsinkomstenbelasting op het belast inkomen:${br}`,
    ] }),
    fr: br => ({ h: `3 · Impôt sur le revenu`, li: [
      `Revenu imposé = brut − un montant non imposé (<span class="num">25 042 kr</span> à <span class="num">45 584 kr</span>, qui redescend à 17 346 kr pour les hauts salaires). Montant de référence annuel (prisbasbelopp) 59 200 kr.`,
      `Impôt communal + régional sur tout le revenu imposé : <span class="num">28,93%</span> à <span class="num">35,65%</span>, 32,38% en moyenne.`,
      `Impôt d'État sur le revenu imposé :${br}`,
    ] }),
  },
  'ref.credits': {
    en: { h: `4 · Pension fee and tax credits`, li: [
      `Pension fee <span class="num">7%</span> of pay from kr 25,042, on at most kr 673,038. All of it is given back by lowering income tax.`,
      `Tax credit for working (jobbskatteavdrag): based on pay up to <span class="num">3.027</span> times the yearly reference amount, minus the tax-free amount, × the municipal rate. It doesn't shrink at high pay.`,
      `Small reduction on work income: 0.75% of taxed income above kr 40,000, at most <span class="num">kr 1,500</span>.`,
    ] },
    nl: { h: `4 · Pensioenbijdrage en belastingkortingen`, li: [
      `Pensioenbijdrage <span class="num">7%</span> van het loon vanaf kr 25.042, op hoogstens kr 673.038. Je krijgt alles terug doordat de inkomstenbelasting daalt.`,
      `Belastingkorting voor werkenden (jobbskatteavdrag): op basis van het loon tot <span class="num">3,027</span> keer het jaarlijkse referentiebedrag, min het belastingvrije bedrag, × het gemeentetarief. Ze krimpt niet bij hoge lonen.`,
      `Kleine korting op arbeidsinkomen: 0,75% van het belast inkomen boven kr 40.000, hoogstens <span class="num">kr 1.500</span>.`,
    ] },
    fr: { h: `4 · Cotisation retraite et réductions d'impôt`, li: [
      `Cotisation retraite <span class="num">7%</span> du salaire dès 25 042 kr, sur au plus 673 038 kr. Elle est entièrement rendue en baissant l'impôt sur le revenu.`,
      `Crédit d'impôt pour le travail (jobbskatteavdrag) : calculé sur le salaire jusqu'à <span class="num">3,027</span> fois le montant de référence annuel, moins le montant non imposé, × le taux communal. Il ne diminue pas pour les hauts salaires.`,
      `Petite réduction sur les revenus du travail : 0,75% du revenu imposé au-delà de 40 000 kr, au plus <span class="num">1 500 kr</span>.`,
    ] },
  },
  'ref.fees': {
    en: { h: `5 · Fees`, li: [
      `Burial fee <span class="num">0.292%</span> (Stockholm 0.07%, Tranås 0.285%). Church fee 0.67% to 1.85% depending on the parish, members only.`,
      `Public radio and TV fee: 1% of taxed income, at most <span class="num">kr 1,184</span>.`,
      `Rates from the tax agency's (Skatteverket) 2026 file for all 290 municipalities, checked against Statistics Sweden (SCB).`,
    ] },
    nl: { h: `5 · Bijdragen`, li: [
      `Begrafenisbijdrage <span class="num">0,292%</span> (Stockholm 0,07%, Tranås 0,285%). Kerkbijdrage 0,67% tot 1,85% naargelang de parochie, alleen voor leden.`,
      `Bijdrage publieke radio en tv: 1% van het belast inkomen, hoogstens <span class="num">kr 1.184</span>.`,
      `Tarieven uit het bestand 2026 van de belastingdienst (Skatteverket) voor alle 290 gemeenten, nagekeken met het statistiekbureau (SCB).`,
    ] },
    fr: { h: `5 · Taxes`, li: [
      `Taxe funéraire <span class="num">0,292%</span> (Stockholm 0,07%, Tranås 0,285%). Contribution d'Église de 0,67% à 1,85% selon la paroisse, pour les membres.`,
      `Redevance radio et télé publiques : 1% du revenu imposé, au plus <span class="num">1 184 kr</span>.`,
      `Taux du fichier 2026 du fisc (Skatteverket) pour les 290 communes, vérifiés avec l'office statistique (SCB).`,
    ] },
  },
  'ref.bb': {
    en: { h: `6 · Child benefit`, li: [
      `<span class="num">kr 1,250</span> a month per child under 16.`,
      `Extra for big families: kr 150 for 2 children, kr 730 for 3, kr 1,740 for 4, kr 2,990 for 5, +kr 1,250 for each one after that.`,
    ] },
    nl: { h: `6 · Kinderbijslag`, li: [
      `<span class="num">kr 1.250</span> per maand per kind onder 16.`,
      `Extra voor grote gezinnen: kr 150 voor 2 kinderen, kr 730 voor 3, kr 1.740 voor 4, kr 2.990 voor 5, +kr 1.250 voor elk kind daarna.`,
    ] },
    fr: { h: `6 · Allocations familiales`, li: [
      `<span class="num">1 250 kr</span> par mois par enfant de moins de 16 ans.`,
      `Supplément familles nombreuses : 150 kr pour 2 enfants, 730 kr pour 3, 1 740 kr pour 4, 2 990 kr pour 5, +1 250 kr pour chaque enfant suivant.`,
    ] },
  },
  'ref.vat': {
    en: { h: `7 · VAT on spending`, li: [
      `Standard rate <span class="num">25%</span>, applied to all your net pay as if you spent all of it. Use the slider to try other rates.`,
      `The VAT hidden in a price = price × r / (100 + r). At 25% that's 25 / 125 = <span class="num">20%</span> of what you pay.`,
    ] },
    nl: { h: `7 · Btw op uitgaven`, li: [
      `Normaal tarief <span class="num">25%</span>, toegepast op je hele nettoloon alsof je alles uitgeeft. Gebruik de schuifregelaar om andere tarieven te proberen.`,
      `De btw in een prijs = prijs × r / (100 + r). Bij 25% is dat 25 / 125 = <span class="num">20%</span> van wat je betaalt.`,
    ] },
    fr: { h: `7 · TVA sur les dépenses`, li: [
      `Taux normal <span class="num">25%</span>, appliqué à tout votre salaire net comme si vous le dépensiez entièrement. Utilisez le curseur pour essayer d'autres taux.`,
      `La TVA cachée dans un prix = prix × r / (100 + r). À 25%, cela fait 25 / 125 = <span class="num">20%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `8 · Government and parliament`, li: [
      `Prime Minister and Speaker <span class="num">kr 211,000</span>/month, ministers <span class="num">kr 166,500</span>, since 1 July 2026. Members of the Riksdag <span class="num">kr 81,400</span> since 1 January 2026.`,
      `All are taxed like salaries, and employer fees are paid on top as on any pay.`,
    ] },
    nl: { h: `8 · Regering en parlement`, li: [
      `Premier en Kamervoorzitter <span class="num">kr 211.000</span>/maand, ministers <span class="num">kr 166.500</span>, sinds 1 juli 2026. Leden van de Riksdag <span class="num">kr 81.400</span> sinds 1 januari 2026.`,
      `Allemaal belast als lonen, en er worden werkgeversbijdragen bovenop betaald zoals op elk loon.`,
    ] },
    fr: { h: `8 · Gouvernement et parlement`, li: [
      `Premier ministre et président du Riksdag <span class="num">211 000 kr</span>/mois, ministres <span class="num">166 500 kr</span>, depuis le 1er juillet 2026. Députés <span class="num">81 400 kr</span> depuis le 1er janvier 2026.`,
      `Tous sont imposés comme des salaires, et les cotisations patronales sont payées en plus comme sur toute paie.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Pensions and insurance from sector agreements (ITP, SAF-LO, AFA), deductions for travel to work and for a second home near work, tax credits for home repairs and household help (ROT/RUT), child support, and income from savings.`,
      `Workers aged 66 born in 1959 get the bigger senior tax-free amount but full employer fees: pick the closest age group. Amounts are the final tax for the year, smoothed: the tax office rounds the tax-free amount up to the next kr 100. Sweden has no minimum wage set by law, so none is shown.`,
      `Bostadsbidrag for people aged 18 to 28 without children, help for seniors, sick pay and unemployment benefit next to work. They also shrink when pay rises.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Pensioenen en verzekeringen uit cao's (ITP, SAF-LO, AFA), aftrek voor woon-werkverkeer en voor een tweede woning bij het werk, belastingkortingen voor verbouwingen en huishoudhulp (ROT/RUT), kinderalimentatie, en inkomen uit spaargeld.`,
      `Werknemers van 66 geboren in 1959 krijgen het grotere belastingvrije bedrag voor ouderen maar volledige werkgeversbijdragen: kies de dichtste leeftijdsgroep. De bedragen zijn de definitieve belasting voor het jaar, afgevlakt: de belastingdienst rondt het belastingvrije bedrag af naar boven op 100 kronen. Zweden heeft geen wettelijk minimumloon, dus er wordt er geen getoond.`,
      `Bostadsbidrag voor wie 18 tot 28 is zonder kinderen, steun voor senioren, en een ziekte- of werkloosheidsuitkering naast werk. Ook die krimpen als het loon stijgt.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Les retraites et assurances des conventions collectives (ITP, SAF-LO, AFA), les déductions pour les trajets et pour un second logement près du travail, les crédits d'impôt pour travaux et aide à domicile (ROT/RUT), les pensions alimentaires et les revenus de l'épargne.`,
      `Les salariés de 66 ans nés en 1959 ont le montant non imposé plus grand des seniors mais des cotisations patronales pleines : choisissez la tranche d'âge la plus proche. Les montants sont l'impôt définitif de l'année, lissé : le fisc arrondit le montant non imposé à la centaine supérieure. La Suède n'a pas de salaire minimum légal, aucun n'est donc affiché.`,
      `Le bostadsbidrag des 18 à 28 ans sans enfant, les aides aux seniors, les indemnités de maladie ou de chômage à côté d'un travail. Elles baissent aussi quand le salaire monte.`,
    ] },
  },

  inheritLink: {
    en: `Sweden has no inheritance tax: see what that means →`,
    nl: `Zweden heeft geen erfbelasting: zie wat dat betekent →`,
    fr: `La Suède n'a pas de droits de succession : voyez ce que cela implique →`,
  },
  disclaimer: {
    en: `This is only an estimate to help you get an idea. Your final tax decision from Skatteverket has the final word.`,
    nl: `Dit is alleen een schatting om je een idee te geven. Je definitieve aanslag van Skatteverket is bepalend.`,
    fr: `Ceci n'est qu'une estimation pour vous donner une idée. Seule votre imposition définitive par Skatteverket fait foi.`,
  },

  'src.skv433': { en: `Skatteverket: technical description SKV 433 (2026)`, nl: `Skatteverket: technische beschrijving SKV 433 (2026)`, fr: `Skatteverket : description technique SKV 433 (2026)` },
  'src.skvRates': { en: `Skatteverket: amounts and rates 2026`, nl: `Skatteverket: bedragen en tarieven 2026`, fr: `Skatteverket : montants et taux 2026` },
  'src.skvData': { en: `Skatteverket: tax rates by parish 2026`, nl: `Skatteverket: tarieven per parochie 2026`, fr: `Skatteverket : taux par paroisse 2026` },
  'src.scb': { en: `SCB: municipal taxes 2026`, nl: `SCB: gemeentebelastingen 2026`, fr: `SCB : impôts communaux 2026` },
  'src.skvPct': { en: `Skatteverket: rates for 2026 (PDF)`, nl: `Skatteverket: tarieven 2026 (pdf)`, fr: `Skatteverket : taux 2026 (PDF)` },
  'src.ega': { en: `Skatteverket: own contributions (egenavgifter)`, nl: `Skatteverket: eigen bijdragen (egenavgifter)`, fr: `Skatteverket : cotisations personnelles (egenavgifter)` },
  'src.foodVat': { en: `Riksdag: lower VAT on food`, nl: `Riksdag: lagere btw op voeding`, fr: `Riksdag : TVA réduite sur l'alimentation` },
  'src.agFees': { en: `Employer fees 2026 (Livsmedelsföretagen)`, nl: `Werkgeversbijdragen 2026 (Livsmedelsföretagen)`, fr: `Cotisations patronales 2026 (Livsmedelsföretagen)` },
  'src.youth': { en: `Skatteverket: lower fees for young people`, nl: `Skatteverket: lagere bijdragen voor jongeren`, fr: `Skatteverket : cotisations réduites pour les jeunes` },
  'src.bb': { en: `Försäkringskassan: current amounts`, nl: `Försäkringskassan: huidige bedragen`, fr: `Försäkringskassan : montants actuels` },
  'src.vat': { en: `Skatteverket: VAT rates`, nl: `Skatteverket: btw-tarieven`, fr: `Skatteverket : taux de TVA` },
  'src.wages': { en: `Ekonomifakta: median and mean wage (SCB)`, nl: `Ekonomifakta: mediaan- en gemiddeld loon (SCB)`, fr: `Ekonomifakta : salaires médian et moyen (SCB)` },
  'src.minPay': { en: `Government Offices: ministers' fees`, nl: `Regeringskansliet: honoraria van ministers`, fr: `Regeringskansliet : indemnités des ministres` },
  'src.mpPay': { en: `Riksdag: members' fees`, nl: `Riksdag: honoraria van de leden`, fr: `Riksdag : indemnités des députés` },
  'src.rb': { en: `Riksbank: annual report 2025`, nl: `Riksbank: jaarverslag 2025`, fr: `Riksbank : rapport annuel 2025` },
  'src.sbab': { en: `SBAB: remuneration report 2025`, nl: `SBAB: bezoldigingsverslag 2025`, fr: `SBAB : rapport de rémunération 2025` },
  'src.sveaskog': { en: `Sveaskog: remuneration report 2025`, nl: `Sveaskog: bezoldigingsverslag 2025`, fr: `Sveaskog : rapport de rémunération 2025` },

  // Known gaps
  'gap.next': {
    en: `Already decided for 2027, not counted here: the yearly reference amount goes to kr 59,600, the separate work credit for older people starts at 67 instead of 66, and MPs get kr 84,000 a month.`,
    nl: `Al beslist voor 2027, hier niet meegeteld: het jaarlijkse referentiebedrag gaat naar kr 59.600, de aparte arbeidskorting voor ouderen begint op 67 in plaats van 66, en Kamerleden krijgen kr 84.000 per maand.`,
    fr: `Déjà décidé pour 2027, pas compté ici : le montant de référence annuel passe à 59 600 kr, le crédit d'impôt propre aux seniors commence à 67 ans au lieu de 66, et les députés touchent 84 000 kr par mois.`,
  },
  'gap.schablon': {
    en: `Freelance: the page shows the tax bill of a first year, with the full 25% deduction. That deduction is larger than the real contributions, and the difference is added to your profit a year later. From the second year on, a sole trader with a steady income pays a bit more than shown, about 2 to 3.5% of turnover for most incomes.`,
    nl: `Zelfstandige: de pagina toont de aanslag van een eerste jaar, met de volle aftrek van 25%. Die aftrek is groter dan de echte bijdragen, en het verschil komt een jaar later bij je winst. Vanaf het tweede jaar betaalt een zelfstandige met een stabiel inkomen dus iets meer dan hier staat, ongeveer 2 tot 3,5% van de omzet bij de meeste inkomens.`,
    fr: `Indépendant : la page montre l'impôt d'une première année, avec l'abattement complet de 25%. Il est plus grand que les vraies cotisations, et la différence s'ajoute à votre bénéfice un an plus tard. Dès la deuxième année, un indépendant au revenu stable paie donc un peu plus qu'affiché, environ 2 à 3,5% du chiffre d'affaires pour la plupart des revenus.`,
  },
  'gap.flLeft': {
    en: `Freelance: we assume 7 waiting days for sick pay (other choices move the rate from 28.23% to 29.08%), no business in the northern support area (extra cut of up to kr 18,000), and none of the ways to put profit aside for later years or move it to capital income (periodiseringsfond, expansionsfond, räntefördelning). The limited company (aktiebolag) isn't calculated.`,
    nl: `Zelfstandige: we rekenen met 7 wachtdagen voor ziekengeld (andere keuzes brengen het tarief van 28,23% tot 29,08%), geen zaak in het noordelijke steungebied (extra korting tot kr 18.000), en geen van de manieren om winst naar latere jaren of naar kapitaalinkomen te verschuiven (periodiseringsfond, expansionsfond, räntefördelning). De vennootschap (aktiebolag) wordt niet berekend.`,
    fr: `Indépendant : on suppose 7 jours de carence pour les indemnités maladie (les autres choix font aller le taux de 28,23% à 29,08%), pas d'activité dans la zone d'aide du nord (réduction en plus jusqu'à 18 000 kr), et aucun des moyens de reporter le bénéfice ou de le passer en revenu du capital (periodiseringsfond, expansionsfond, räntefördelning). La société (aktiebolag) n'est pas calculée.`,
  },
  'gap.creditOrder': {
    en: `The discounts come off the municipal tax in the order the monthly tax tables use: first the pension fee, then the tax credit for working, then the small reduction on work income. We assume the final tax uses the same order.`,
    nl: `De kortingen gaan van de gemeentebelasting af in de volgorde van de maandelijkse belastingtabellen: eerst de pensioenbijdrage, dan de belastingkorting voor werkenden, dan de kleine korting op arbeidsinkomen. We nemen aan dat de definitieve belasting dezelfde volgorde gebruikt.`,
    fr: `Les réductions sont retirées de l'impôt communal dans l'ordre des barèmes mensuels : d'abord la cotisation retraite, puis le crédit d'impôt pour le travail, puis la petite réduction sur les revenus du travail. On suppose que l'impôt définitif suit le même ordre.`,
  },
  'gap.rounding': {
    en: `The tax-free amount is smoothed instead of rounded up to the next kr 100. Compared with the tax agency's 2026 monthly table 32, the result is at most kr 3 a month off.`,
    nl: `Het belastingvrije bedrag is afgevlakt in plaats van naar boven afgerond op 100 kronen. Vergeleken met de maandtabel 32 van de belastingdienst voor 2026 wijkt de uitkomst hooguit kr 3 per maand af.`,
    fr: `Le montant non imposé est lissé au lieu d'être arrondi à la centaine de couronnes supérieure. Comparé au barème mensuel 32 du fisc pour 2026, l'écart est d'au plus 3 kr par mois.`,
  },
  'gap.youth': {
    en: `The lower 20.81% employer fee for young workers, on pay up to kr 25,000 a month (from 1 April 2026), is spread as 9/12 of the year, not month by month. Birth years 2003 to 2007 follow the tax agency; some payroll firms describe the ages differently.`,
    nl: `De lagere werkgeversbijdrage van 20,81% voor jonge werknemers, op loon tot kr 25.000 per maand (vanaf 1 april 2026), wordt gespreid als 9/12 van het jaar, niet maand per maand. De geboortejaren 2003 tot 2007 volgen de belastingdienst; sommige loonbureaus omschrijven de leeftijden anders.`,
    fr: `La cotisation patronale réduite de 20,81% pour les jeunes, sur le salaire jusqu'à 25 000 kr par mois (depuis le 1er avril 2026), est répartie sur 9/12 de l'année, pas mois par mois. Les années de naissance 2003 à 2007 suivent le fisc ; certains cabinets de paie décrivent les âges autrement.`,
  },
  'gap.age': {
    en: `Age groups are rough. People born in 1959 get the bigger senior tax-free amount but full employer fees, and the employer pays nothing for people born before 1938. Pick the closest group.`,
    nl: `De leeftijdsgroepen zijn ruw. Wie in 1959 geboren is, krijgt het grotere belastingvrije bedrag voor ouderen maar volledige werkgeversbijdragen, en voor wie vóór 1938 geboren is, betaalt de werkgever niets. Kies de dichtste groep.`,
    fr: `Les tranches d'âge sont approximatives. Les personnes nées en 1959 ont le montant non imposé plus grand des seniors mais des cotisations patronales pleines, et l'employeur ne paie rien pour celles nées avant 1938. Choisissez la tranche la plus proche.`,
  },
  'gap.church': {
    en: `A municipality's church fee is the simple average of its parishes; your own parish can differ (0.67% to 1.85%). If you set the rate by hand, the burial and church fees use the national averages, 0.26% and 1.06%.`,
    nl: `De kerkbijdrage van een gemeente is het gewone gemiddelde van haar parochies; jouw parochie kan afwijken (0,67% tot 1,85%). Stel je het tarief zelf in, dan gelden de landelijke gemiddelden voor begrafenis- en kerkbijdrage, 0,26% en 1,06%.`,
    fr: `La contribution d'Église d'une commune est la simple moyenne de ses paroisses ; votre paroisse peut différer (0,67% à 1,85%). Si vous réglez le taux à la main, les taxes funéraire et d'Église prennent les moyennes nationales, 0,26% et 1,06%.`,
  },
  'gap.vatFood': {
    en: `VAT uses one rate on all your net pay (25% by default). Food has been at 6% since 1 April 2026 (12% before), until the end of 2027. That isn't weighed in, so the real VAT is lower.`,
    nl: `De btw gebruikt één tarief op je hele nettoloon (standaard 25%). Voeding zit sinds 1 april 2026 op 6% (daarvoor 12%), tot eind 2027. Dat is niet meegewogen, dus de echte btw ligt lager.`,
    fr: `La TVA utilise un seul taux sur tout votre salaire net (25% par défaut). L'alimentation est à 6% depuis le 1er avril 2026 (12% avant), jusqu'à fin 2027. Ce n'est pas pris en compte : la vraie TVA est donc plus basse.`,
  },
  'gap.bb': {
    en: `Child benefit (kr 1,250 per child plus the big-family extra) is split half and half in a couple. That is what happens when parents don't choose otherwise.`,
    nl: `De kinderbijslag (kr 1.250 per kind plus de extra voor grote gezinnen) wordt in een koppel half om half verdeeld. Zo gaat het als ouders niets anders kiezen.`,
    fr: `Les allocations familiales (1 250 kr par enfant plus le supplément familles nombreuses) sont partagées moitié-moitié dans un couple. C'est ce qui se passe si les parents ne choisissent rien d'autre.`,
  },
  'gap.wages': {
    en: `Median kr 38,300 (half of full-time workers earn more, half less) and average kr 42,900 a month are 2025 full-time figures from Statistics Sweden (SCB) via Ekonomifakta. 2026 figures aren't out yet.`,
    nl: `Mediaan kr 38.300 (de helft van de voltijders verdient meer, de helft minder) en gemiddelde kr 42.900 per maand zijn voltijdse cijfers van 2025 van het statistiekbureau (SCB) via Ekonomifakta. Die van 2026 zijn er nog niet.`,
    fr: `Médiane de 38 300 kr (la moitié des temps pleins gagne plus, l'autre moitié moins) et moyenne de 42 900 kr par mois : chiffres temps plein 2025 de l'office statistique (SCB) via Ekonomifakta. Ceux de 2026 ne sont pas encore publiés.`,
  },
  'gap.minYear': {
    en: `The Prime Minister's kr 211,000 and ministers' kr 166,500 a month apply from 1 July 2026, but are counted for all 12 months. Before July they got about kr 204,000 and kr 161,000.`,
    nl: `De kr 211.000 van de premier en kr 166.500 van ministers per maand gelden vanaf 1 juli 2026, maar zijn voor alle 12 maanden geteld. Vóór juli kregen ze ongeveer kr 204.000 en kr 161.000.`,
    fr: `Les 211 000 kr du Premier ministre et les 166 500 kr des ministres par mois s'appliquent depuis le 1er juillet 2026, mais sont comptés sur les 12 mois. Avant juillet, ils touchaient environ 204 000 kr et 161 000 kr.`,
  },
  'gap.minFees': {
    en: `We assume employer fees are paid on ministers' pay as on any salary. The parliament says so for its members; for ministers we found nothing in writing.`,
    nl: `We nemen aan dat op het loon van ministers werkgeversbijdragen betaald worden zoals op elk loon. Het parlement zegt dat voor zijn leden; voor ministers vonden we niets op papier.`,
    fr: `On suppose que les cotisations patronales sont payées sur la paie des ministres comme sur tout salaire. Le Parlement le dit pour ses membres ; pour les ministres, nous n'avons rien trouvé d'écrit.`,
  },
  'gap.corpPay': {
    en: `Pay of the Riksbank governor (kr 3.6M) and the SBAB and Sveaskog CEOs comes from their 2025 reports. The higher figure for the CEOs includes what is paid into their pension.`,
    nl: `Het loon van de gouverneur van de Riksbank (3,6 miljoen kr) en de CEO's van SBAB en Sveaskog komt uit hun verslagen over 2025. Het hoogste bedrag voor de CEO's omvat wat er in hun pensioen gestort wordt.`,
    fr: `La rémunération du gouverneur de la Riksbank (3,6 millions de kr) et des directeurs de SBAB et Sveaskog vient de leurs rapports 2025. Le montant haut des directeurs comprend ce qui est versé pour leur retraite.`,
  },
  'gap.notIncl': {
    en: `Pensions from sector agreements, work deductions, the home repair and household help credits (ROT/RUT), child support and income from savings are left out: see "What's not included".`,
    nl: `Pensioenen uit cao's, aftrekposten voor werk, de kortingen voor verbouwingen en huishoudhulp (ROT/RUT), kinderalimentatie en inkomen uit spaargeld zijn weggelaten: zie "Wat niet is meegerekend".`,
    fr: `Les retraites des conventions collectives, les déductions liées au travail, les crédits pour travaux et aide à domicile (ROT/RUT), les pensions alimentaires et les revenus de l'épargne sont laissés de côté : voir « Ce qui n'est pas inclus ».`,
  },

  // Benefits for low incomes
  'comp.ben': { en: `Benefits for low incomes`, nl: `Steun voor lage inkomens`, fr: `Aides aux bas revenus` },
  benReceived: { en: `+ Benefits for low incomes, paid to the household`, nl: `+ Steun voor lage inkomens, betaald aan het gezin`, fr: `+ Aides aux bas revenus, versées au foyer` },
  benLost: { en: `Benefits your pay costs the household`, nl: `Steun die je loon het gezin kost`, fr: `Aides que votre salaire fait perdre au foyer` },
  'ben.bo': { en: `Housing allowance (bostadsbidrag)`, nl: `Woontoeslag (bostadsbidrag)`, fr: `Aide au logement (bostadsbidrag)` },
  'ben.care': { en: `Daycare below the highest fee`, nl: `Opvang onder de hoogste prijs`, fr: `Garde sous le tarif maximal` },
  'ben.fs': { en: `Welfare top-up (försörjningsstöd)`, nl: `Bijstand als aanvulling (försörjningsstöd)`, fr: `Complément d'aide sociale (försörjningsstöd)` },
  'opt.welfare': { en: `Count the welfare top-up (försörjningsstöd)`, nl: `Bijstand als aanvulling meetellen (försörjningsstöd)`, fr: `Compter le complément d'aide sociale (försörjningsstöd)` },
  'tip.benMonth': { en: `Benefits per month`, nl: `Steun per maand`, fr: `Aides par mois` },
  'tip.benWithout': { en: `Without your pay, per month`, nl: `Zonder jouw loon, per maand`, fr: `Sans votre salaire, par mois` },
  'tip.benYear': { en: `Your share, per year`, nl: `Jouw deel, per jaar`, fr: `Votre part, par an` },
  'tip.ben': {
    en: `Help for households with low income. Bostadsbidrag helps families with children pay for housing. Försörjningsstöd is welfare: it fills the gap when everything else isn't enough to live on. If you pay for daycare, the lower fee at low income is counted here too. Each one shrinks when the household earns more.`,
    nl: `Steun voor gezinnen met een laag inkomen. Bostadsbidrag helpt gezinnen met kinderen hun woning te betalen. Försörjningsstöd is bijstand: die vult aan als al de rest niet genoeg is om van te leven. Betaal je voor opvang, dan telt de lagere prijs bij een laag inkomen hier ook mee. Elk ervan krimpt als het gezin meer verdient.`,
    fr: `Des aides pour les foyers à faible revenu. Le bostadsbidrag aide les familles avec enfants à payer leur logement. Le försörjningsstöd est l'aide sociale : il complète quand tout le reste ne suffit pas pour vivre. Si vous payez une garde, le tarif réduit des bas revenus est aussi compté ici. Chacune baisse quand le foyer gagne plus.`,
  },
  'tip.benM': {
    en: `Calculated for a household with no savings, paying an average rent. You have to apply for each of them.`,
    nl: `Berekend voor een gezin zonder spaargeld, met een gemiddelde huur. Je moet elk ervan zelf aanvragen.`,
    fr: `Calculé pour un foyer sans épargne, avec un loyer moyen. Il faut demander chacune de ces aides.`,
  },
  'tip.paToggle': {
    en: `Counts bostadsbidrag (housing allowance for families), försörjningsstöd (welfare top-up) and child benefit. The first two aren't taxes, but they work like one in reverse: they shrink when you earn more. Turn it off to see taxes only.`,
    nl: `Telt bostadsbidrag (woontoeslag voor gezinnen), försörjningsstöd (bijstand als aanvulling) en kinderbijslag mee. De eerste twee zijn geen belastingen, maar ze werken als een omgekeerde belasting: ze krimpen als je meer verdient. Zet het uit om alleen de belastingen te zien.`,
    fr: `Compte le bostadsbidrag (aide au logement des familles), le försörjningsstöd (complément d'aide sociale) et les allocations familiales. Les deux premiers ne sont pas des impôts, mais ils agissent comme un impôt à l'envers : ils baissent quand vous gagnez plus. Désactivez pour ne voir que les impôts.`,
  },
  'tip.rent': {
    en: rent => `Only used for the benefits. We assume ${rent} a month, the average housing cost for a household like yours in 2026 according to Försäkringskassan. Low is small towns, average is the Gothenburg area, high is the Stockholm area. It mostly changes the welfare top-up: housing allowance already stops counting rent well below these amounts.`,
    nl: rent => `Alleen gebruikt voor de steun. We rekenen met ${rent} per maand, de gemiddelde woonkost voor een gezin als het jouwe in 2026 volgens Försäkringskassan. Laag zijn kleine gemeenten, gemiddeld is de regio Göteborg, hoog is de regio Stockholm. Het verandert vooral de bijstand: de woontoeslag telt huur al veel lager dan deze bedragen niet meer mee.`,
    fr: rent => `Utilisé seulement pour les aides. Nous comptons ${rent} par mois, le coût moyen du logement d'un foyer comme le vôtre en 2026 selon la Försäkringskassan. Bas : petites communes. Moyens : région de Göteborg. Élevés : région de Stockholm. Cela change surtout l'aide sociale : l'aide au logement ne compte plus le loyer bien avant ces montants.`,
  },
  'tip.welfare': {
    en: `Every town must top up a household that can't live on its income, using amounts set by the government plus the real rent. Every krona of take-home pay comes off it, so a raise brings nothing until you no longer need it. You only get it with practically no savings. Turn it off if that isn't you: the housing allowance then shows on its own. Children are counted as 7 to 10 years old.`,
    nl: `Elke gemeente moet het inkomen aanvullen van een gezin dat er niet van kan leven, met bedragen van de regering plus de echte huur. Elke kroon nettoloon gaat ervan af, dus opslag levert niets op tot je de steun niet meer nodig hebt. Je krijgt hem alleen als je bijna geen spaargeld hebt. Zet het uit als dat niet voor jou geldt: dan zie je de woontoeslag apart. Kinderen tellen als 7 tot 10 jaar oud.`,
    fr: `Chaque commune doit compléter le revenu d'un foyer qui ne peut pas en vivre, avec des montants fixés par le gouvernement plus le loyer réel. Chaque couronne de salaire net en est retirée : une hausse ne rapporte donc rien tant que vous en avez besoin. Il faut n'avoir presque aucune épargne. Désactivez-le si ce n'est pas votre cas : l'aide au logement apparaît alors seule. Les enfants sont comptés comme ayant 7 à 10 ans.`,
  },
  'tip.care': {
    en: (max, cap) => `Turn this on if you pay for daycare. We assume a first child of 4 in preschool, and a second of 8 and a third of 10 in after-school care. Other children cost nothing. The fee is a share of what the household earns, up to ${max} a month from ${cap} of pay. We count what you save compared with that highest fee. The fee you still pay does not come off your net pay.`,
    nl: (max, cap) => `Zet dit aan als je voor opvang betaalt. We gaan uit van een eerste kind van 4 in de voorschool, en een tweede van 8 en een derde van 10 in de naschoolse opvang. Andere kinderen kosten niets. De prijs is een deel van wat het gezin verdient, tot ${max} per maand vanaf ${cap} loon. We tellen wat je bespaart tegenover die hoogste prijs. De prijs die je zelf nog betaalt, gaat niet van je nettoloon af.`,
    fr: (max, cap) => `Activez ceci si vous payez une garde. Nous supposons un premier enfant de 4 ans à l'école maternelle, puis un deuxième de 8 ans et un troisième de 10 ans en garderie après l'école. Les autres enfants ne coûtent rien. Le tarif est une part de ce que gagne le foyer, jusqu'à ${max} par mois à partir de ${cap} de salaire. Nous comptons ce que vous économisez par rapport à ce maximum. Le tarif qui reste à payer n'est pas retiré de votre net.`,
  },
  'zone.topup': { en: `Welfare takes raises`, nl: `Bijstand slokt opslag op`, fr: `L'aide sociale absorbe tout` },
  'zoneTitle.topup': {
    en: z => `Why does a raise bring almost nothing up to ${z.to}?`,
    nl: z => `Waarom levert opslag bijna niets op tot ${z.to}?`,
    fr: z => `Pourquoi une hausse ne rapporte-t-elle presque rien jusqu'à ${z.to} ?`,
  },
  'zoneBody.topup': {
    en: (z, more) => `Below ${z.to}${z.per}, your household earns too little to live on by Swedish rules, so the town pays the rest (försörjningsstöd). Each krona you take home is a krona less from the town. Someone who has had this help for 6 months can keep a quarter of their pay for up to two years, which isn't counted here.${more ? ' Past this zone, housing allowance is left, and it shrinks more slowly.' : ' Past this zone, you keep a normal share of each raise.'}`,
    nl: (z, more) => `Onder ${z.to}${z.per} verdient je gezin volgens de Zweedse regels te weinig om van te leven, dus betaalt de gemeente de rest (försörjningsstöd). Elke kroon die je netto overhoudt, is een kroon minder van de gemeente. Wie deze steun al 6 maanden krijgt, mag tot twee jaar lang een kwart van het loon houden. Dat is hier niet meegeteld.${more ? ' Voorbij deze zone blijft de woontoeslag over, en die krimpt trager.' : ' Voorbij deze zone hou je een normaal deel van elke opslag.'}`,
    fr: (z, more) => `Sous ${z.to}${z.per}, votre foyer gagne trop peu pour vivre selon les règles suédoises, et la commune paie le reste (försörjningsstöd). Chaque couronne nette gagnée est une couronne de moins de la commune. Celui qui touche cette aide depuis 6 mois peut garder un quart de son salaire pendant deux ans au plus, ce qui n'est pas compté ici.${more ? " Après cette zone, il reste l'aide au logement, qui baisse moins vite." : ' Après cette zone, vous gardez une part normale de chaque hausse.'}`,
  },
  'zone.fade': { en: `Housing allowance fades`, nl: `Woontoeslag loopt af`, fr: `L'aide au logement baisse` },
  'zoneTitle.fade': {
    en: z => `Why does a raise bring less up to ${z.to}?`,
    nl: z => `Waarom levert opslag minder op tot ${z.to}?`,
    fr: z => `Pourquoi une hausse rapporte-t-elle moins jusqu'à ${z.to} ?`,
  },
  'zoneBody.fade': {
    en: (z, max, taper, lo, joint, two) => `Families with children get bostadsbidrag, still ${max} a month where this zone starts. It loses ${taper} of the pay before tax above ${lo} a month${joint ? ' for each parent' : ''}. You pay income tax on the same money.${two ? ' Your partner\'s pay already used up part of it.' : ''} Past ${z.to}${z.per} it is gone, and you keep a normal share of each raise again.`,
    nl: (z, max, taper, lo, joint, two) => `Gezinnen met kinderen krijgen bostadsbidrag, nog ${max} per maand waar deze zone begint. Er gaat ${taper} af van het brutoloon boven ${lo} per maand${joint ? ' voor elke ouder' : ''}. Op hetzelfde geld betaal je ook belasting.${two ? ' Het loon van je partner heeft al een deel opgebruikt.' : ''} Voorbij ${z.to}${z.per} is de toeslag weg, en hou je weer een normaal deel van elke opslag.`,
    fr: (z, max, taper, lo, joint, two) => `Les familles avec enfants touchent le bostadsbidrag, encore ${max} par mois au début de cette zone. Il perd ${taper} du salaire brut au-delà de ${lo} par mois${joint ? ' pour chaque parent' : ''}. Sur le même argent, vous payez aussi l'impôt.${two ? ' Le salaire de votre partenaire en a déjà consommé une partie.' : ''} Après ${z.to}${z.per}, il a disparu, et vous gardez de nouveau une part normale de chaque hausse.`,
  },
  'zone.care': { en: `Daycare fee follows pay`, nl: `Opvang volgt het loon`, fr: `La garde suit le salaire` },
  'zoneTitle.care': {
    en: z => `Why does daycare cost more up to ${z.to}?`,
    nl: z => `Waarom kost de opvang meer tot ${z.to}?`,
    fr: z => `Pourquoi la garde coûte-t-elle plus jusqu'à ${z.to} ?`,
  },
  'zoneBody.care': {
    en: (z, rate, cap, two, free) => `The daycare fee for your children is ${rate} of what the household earns before tax, after a first ${free} a month that is free. So part of every raise goes to daycare.${two ? ' Your partner\'s pay counts too.' : ''} Once the household earns ${cap} a month, you pay the highest fee and it stops rising.`,
    nl: (z, rate, cap, two, free) => `De opvang van je kinderen kost ${rate} van wat het gezin bruto verdient, na een eerste ${free} per maand die niet meetelt. Een deel van elke opslag gaat dus naar de opvang.${two ? ' Het loon van je partner telt mee.' : ''} Vanaf ${cap} gezinsloon per maand betaal je de hoogste prijs en stijgt die niet meer.`,
    fr: (z, rate, cap, two, free) => `La garde de vos enfants coûte ${rate} de ce que le foyer gagne avant impôt, après ${free} par mois qui ne comptent pas. Une partie de chaque hausse va donc à la garde.${two ? ' Le salaire de votre partenaire compte aussi.' : ''} Dès que le foyer gagne ${cap} par mois, vous payez le tarif maximal et il n'augmente plus.`,
  },
  'ref.ben': {
    en: { h: `9 · Benefits for low incomes`, li: [
      `Bostadsbidrag for families, per month: <span class="num">half</span> of the rent between kr 1,400 and kr 6,800 (1 child), kr 7,900 (2) or kr 8,600 (3 or more), + kr 1,500, kr 2,000 or kr 2,650 for the children. At most kr 4,200, kr 5,200 or kr 6,200.`,
      `It loses <span class="num">20%</span> of gross pay above kr 12,500 a month for a single parent, or above kr 6,250 for each parent in a couple. Under kr 100 nothing is paid.`,
      `Försörjningsstöd: what you need − take-home pay − child benefit − bostadsbidrag. Needs per month: kr 3,940 single or kr 7,100 couple, + kr 3,820 per child, + kr 1,280 to kr 2,830 for shared costs, + rent.`,
      `Daycare (only if switched on): <span class="num">3%</span> of household pay for a first child in preschool, 1% each for the next two in after-school care. The first kr 10,000 a month is free, and pay above kr 61,560 doesn't count.`,
    ] },
    nl: { h: `9 · Steun voor lage inkomens`, li: [
      `Bostadsbidrag voor gezinnen, per maand: <span class="num">de helft</span> van de huur tussen kr 1.400 en kr 6.800 (1 kind), kr 7.900 (2) of kr 8.600 (3 of meer), + kr 1.500, kr 2.000 of kr 2.650 voor de kinderen. Hoogstens kr 4.200, kr 5.200 of kr 6.200.`,
      `Er gaat <span class="num">20%</span> af van het brutoloon boven kr 12.500 per maand voor een alleenstaande ouder, of boven kr 6.250 voor elke ouder in een koppel. Onder kr 100 wordt niets betaald.`,
      `Försörjningsstöd: wat je nodig hebt − nettoloon − kinderbijslag − bostadsbidrag. Nodig per maand: kr 3.940 alleen of kr 7.100 als koppel, + kr 3.820 per kind, + kr 1.280 tot kr 2.830 voor gedeelde kosten, + huur.`,
      `Opvang (alleen als je het aanzet): <span class="num">3%</span> van het gezinsloon voor een eerste kind in de voorschool, 1% voor elk van de volgende twee in de naschoolse opvang. De eerste kr 10.000 per maand telt niet mee, en loon boven kr 61.560 ook niet.`,
    ] },
    fr: { h: `9 · Aides aux bas revenus`, li: [
      `Bostadsbidrag des familles, par mois : <span class="num">la moitié</span> du loyer entre 1 400 kr et 6 800 kr (1 enfant), 7 900 kr (2) ou 8 600 kr (3 ou plus), + 1 500 kr, 2 000 kr ou 2 650 kr pour les enfants. Au plus 4 200 kr, 5 200 kr ou 6 200 kr.`,
      `Il perd <span class="num">20%</span> du salaire brut au-delà de 12 500 kr par mois pour un parent isolé, ou au-delà de 6 250 kr pour chaque parent d'un couple. Sous 100 kr, rien n'est versé.`,
      `Försörjningsstöd : ce qu'il faut pour vivre − salaire net − allocations familiales − bostadsbidrag. Besoins par mois : 3 940 kr seul ou 7 100 kr en couple, + 3 820 kr par enfant, + 1 280 kr à 2 830 kr de frais communs, + loyer.`,
      `Garde (si activée) : <span class="num">3%</span> du salaire du foyer pour un premier enfant en maternelle, 1% pour chacun des deux suivants en garderie après l'école. Les 10 000 premières couronnes par mois ne comptent pas, ni le salaire au-delà de 61 560 kr.`,
    ] },
  },
  'src.bo': { en: `Försäkringskassan: housing allowance for families`, nl: `Försäkringskassan: woontoeslag voor gezinnen`, fr: `Försäkringskassan : aide au logement des familles` },
  'src.boLaw': { en: `Social insurance code, chapter 97 (Riksdag)`, nl: `Socialezekerheidswet, hoofdstuk 97 (Riksdag)`, fr: `Code de la sécurité sociale, chapitre 97 (Riksdag)` },
  'src.rents': { en: `Försäkringskassan: average housing costs 2026`, nl: `Försäkringskassan: gemiddelde woonkosten 2026`, fr: `Försäkringskassan : coûts moyens du logement 2026` },
  'src.norm': { en: `SFS 2025:1046: welfare amounts for 2026`, nl: `SFS 2025:1046: bijstandsbedragen 2026`, fr: `SFS 2025:1046 : montants 2026 de l'aide sociale` },
  'src.care': { en: `SFS 2026:3: highest daycare fees`, nl: `SFS 2026:3: hoogste prijs van de opvang`, fr: `SFS 2026:3 : tarif maximal de la garde` },
  'gap.benWho': {
    en: `Benefits assume you apply for everything you can get, have no savings, and that both parents live with the children. For bostadsbidrag, savings above kr 100,000 count as extra income, and the home can't be too large. Amounts aren't rounded down to the next kr 100.`,
    nl: `De steun gaat ervan uit dat je alles aanvraagt waar je recht op hebt, geen spaargeld hebt, en dat de ouders bij de kinderen wonen. Voor bostadsbidrag telt spaargeld boven kr 100.000 als extra inkomen, en mag de woning niet te groot zijn. De bedragen zijn niet afgerond op kr 100 naar beneden.`,
    fr: `Les aides supposent que vous demandez tout ce à quoi vous avez droit, sans épargne, et que les parents vivent avec les enfants. Pour le bostadsbidrag, l'épargne au-delà de 100 000 kr compte comme un revenu en plus, et le logement ne doit pas être trop grand. Les montants ne sont pas arrondis à la centaine inférieure.`,
  },
  'gap.benRent': {
    en: `Rents are Försäkringskassan's average housing costs for 2026 by region and number of children. The average level uses the Gothenburg area. With a lower rent, the welfare top-up ends at a lower pay.`,
    nl: `De huren zijn de gemiddelde woonkosten van Försäkringskassan voor 2026, per regio en aantal kinderen. Het gemiddelde niveau is de regio Göteborg. Met een lagere huur stopt de bijstand bij een lager loon.`,
    fr: `Les loyers sont les coûts moyens du logement 2026 de la Försäkringskassan, par région et nombre d'enfants. Le niveau moyen est la région de Göteborg. Avec un loyer plus bas, l'aide sociale s'arrête à un salaire plus bas.`,
  },
  'gap.benWelfare': {
    en: `Försörjningsstöd uses the national amounts for children aged 7 to 10. Teenagers get up to kr 1,140 a month more, younger children less. Electricity, travel to work, union fees and home insurance also count as needs but are left out, so the real help is a bit larger. Freelancers and seniors don't get it here: towns usually ask a business owner to look for a job first, and seniors have other help.`,
    nl: `Försörjningsstöd gebruikt de nationale bedragen voor kinderen van 7 tot 10 jaar. Tieners krijgen tot kr 1.140 per maand meer, jongere kinderen minder. Elektriciteit, woon-werkverkeer, vakbond en woonverzekering tellen ook als nodige kosten maar zijn weggelaten, dus de echte steun is iets hoger. Zelfstandigen en senioren krijgen hem hier niet: gemeenten vragen een ondernemer meestal eerst werk te zoeken, en senioren hebben andere steun.`,
    fr: `Le försörjningsstöd utilise les montants nationaux pour des enfants de 7 à 10 ans. Les adolescents reçoivent jusqu'à 1 140 kr de plus par mois, les plus jeunes moins. L'électricité, les trajets, le syndicat et l'assurance habitation comptent aussi comme besoins mais sont laissés de côté : la vraie aide est un peu plus élevée. Les indépendants et les seniors ne l'ont pas ici : les communes demandent en général à un entrepreneur de chercher d'abord un emploi, et les seniors ont d'autres aides.`,
  },
  'gap.benCare': {
    en: `Daycare uses the national fee ceiling in force since 1 July 2026 for the whole year. Before July, the first kr 10,000 of pay wasn't free. Many towns charge less at low pay, and children aged 3 to 5 have free hours that lower the fee. Neither is counted.`,
    nl: `De opvang gebruikt het nationale maximum dat sinds 1 juli 2026 geldt, voor het hele jaar. Vóór juli telde de eerste kr 10.000 loon wel mee. Veel gemeenten vragen minder bij een laag loon, en kinderen van 3 tot 5 hebben gratis uren die de prijs verlagen. Dat is allebei niet meegeteld.`,
    fr: `La garde utilise le plafond national en vigueur depuis le 1er juillet 2026, pour toute l'année. Avant juillet, les 10 000 premières couronnes de salaire comptaient. Beaucoup de communes demandent moins aux bas salaires, et les enfants de 3 à 5 ans ont des heures gratuites qui baissent le tarif. Rien de cela n'est compté.`,
  },
  'gap.benYouth': {
    en: `People aged 18 to 28 without children can also get bostadsbidrag, at most about kr 1,300 a month. It loses a third of income above kr 41,000 a year (kr 58,000 for a couple), so it is gone at a low part-time wage. It isn't counted.`,
    nl: `Wie 18 tot 28 is zonder kinderen, kan ook bostadsbidrag krijgen, hoogstens ongeveer kr 1.300 per maand. Er gaat een derde af van het inkomen boven kr 41.000 per jaar (kr 58.000 voor een koppel), dus is het op bij een laag deeltijds loon. Het is niet meegeteld.`,
    fr: `Les 18 à 28 ans sans enfant peuvent aussi toucher le bostadsbidrag, au plus environ 1 300 kr par mois. Il perd un tiers du revenu au-delà de 41 000 kr par an (58 000 kr en couple) : il disparaît donc dès un petit temps partiel. Il n'est pas compté.`,
  },
  'gap.benYear': {
    en: `From January 2027 bostadsbidrag follows monthly pay, and families earning kr 520,000 or more over 12 months get nothing at all. The welfare amounts are rewritten too. This page shows the 2026 rules, with your pay spread evenly over the year.`,
    nl: `Vanaf januari 2027 volgt bostadsbidrag het maandloon, en krijgen gezinnen die over 12 maanden kr 520.000 of meer verdienen helemaal niets. Ook de bijstandsbedragen worden herschreven. Deze pagina toont de regels van 2026, met je loon gelijk verdeeld over het jaar.`,
    fr: `Dès janvier 2027, le bostadsbidrag suit le salaire mensuel, et les familles qui gagnent 520 000 kr ou plus sur 12 mois ne touchent plus rien. Les montants de l'aide sociale sont aussi réécrits. Cette page montre les règles de 2026, avec votre salaire réparti également sur l'année.`,
  },
  'gap.benOut': {
    en: `What a household would get if nobody worked isn't counted as something your job takes away. Only the difference between two working situations is.`,
    nl: `Wat een gezin zou krijgen als niemand werkte, telt niet als iets wat je job afneemt. Alleen het verschil tussen twee werksituaties telt.`,
    fr: `Ce qu'un foyer toucherait si personne ne travaillait n'est pas compté comme repris par votre emploi. Seul l'écart entre deux situations de travail l'est.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `The national norm, without rent. Child benefit counts as income, so the family amount already includes it. Reasonable rent and electricity are paid on top. The rent shown is the average the social insurance agency uses for greater Stockholm, a guide and not a fixed limit.`,
    nl: `De nationale norm, zonder huur. Kinderbijslag telt als inkomen, dus die zit al in het gezinsbedrag. Een redelijke huur en elektriciteit komen erbovenop. De huur hier is het gemiddelde dat de sociale verzekering voor Groot-Stockholm gebruikt, een richtbedrag en geen vaste grens.`,
    fr: `La norme nationale, sans loyer. Les allocations familiales comptent comme revenu, donc le montant familial les comprend déjà. Un loyer raisonnable et l'électricité s'ajoutent. Le loyer indiqué est la moyenne que l'assurance sociale utilise pour le Grand Stockholm, un repère et pas une limite fixe.`,
  },
  'social.unemployment': {
    en: `80% only if you joined an unemployment fund (a-kassa) at least 12 months ago, otherwise 60% or 50%. Pay above 34,000 kr. a month doesn't count. 70% after 100 days, 65% after 200. The full 300 days need 11 months of work in the last year. Taxable.`,
    nl: `80% alleen als je minstens 12 maanden lid bent van een werkloosheidskas (a-kassa), anders 60% of 50%. Loon boven 34.000 kr. per maand telt niet mee. 70% na 100 dagen, 65% na 200. Voor de volle 300 dagen moet je 11 maanden gewerkt hebben in het laatste jaar. Belastbaar.`,
    fr: `80 % seulement si l'on est membre d'une caisse de chômage (a-kassa) depuis au moins 12 mois, sinon 60 % ou 50 %. Le salaire au-delà de 34 000 kr. par mois ne compte pas. 70 % après 100 jours, 65 % après 200. Les 300 jours complets demandent 11 mois de travail la dernière année. Imposable.`,
  },
  'social.child': {
    en: `Two children get 150 kr. extra. After 16, pupils get a study grant instead. Families with a low income can also get housing help, not counted here.`,
    nl: `Voor twee kinderen komt er 150 kr. bij. Na 16 jaar krijgen leerlingen in de plaats een studietoelage. Gezinnen met een laag inkomen kunnen ook woonhulp krijgen, hier niet meegeteld.`,
    fr: `Pour deux enfants, il y a 150 kr. de plus. Après 16 ans, les élèves reçoivent une aide aux études à la place. Les familles à bas revenus peuvent aussi recevoir une aide au logement, non comptée ici.`,
  },
  'social.leave': {
    en: `There is no separate paid maternity leave: parents share 480 days, 90 of them reserved for each. The mother can start 60 days before the birth. 390 days pay almost 78% of the wage, 90 days only 180 kr. a day. The 2 weeks at birth are for the other parent.`,
    nl: `Er is geen apart betaald moederschapsverlof: de ouders delen 480 dagen, waarvan 90 voorbehouden per ouder. De moeder kan 60 dagen voor de geboorte beginnen. 390 dagen geven bijna 78% van het loon, 90 dagen maar 180 kr. per dag. De 2 weken bij de geboorte zijn voor de andere ouder.`,
    fr: `Il n'y a pas de congé de maternité payé à part : les parents se partagent 480 jours, dont 90 réservés à chacun. La mère peut commencer 60 jours avant la naissance. 390 jours donnent près de 78 % du salaire, 90 jours seulement 180 kr. par jour. Les 2 semaines à la naissance sont pour l'autre parent.`,
  },
  'social.sick': {
    en: `The employer pays 80% for 14 days, minus one deduction of a fifth of a week's sick pay, about one day. Then the State pays almost 78%, at most 1,267 kr. a day. After 364 days it falls to about 73%, with no end date.`,
    nl: `De werkgever betaalt 14 dagen 80%, min één aftrek van een vijfde van een week ziekengeld, ongeveer één dag. Daarna betaalt de staat bijna 78%, hoogstens 1.267 kr. per dag. Na 364 dagen daalt het tot ongeveer 73%, zonder einddatum.`,
    fr: `L'employeur paie 80 % pendant 14 jours, moins une retenue d'un cinquième d'une semaine d'indemnité, environ un jour. Ensuite l'État paie près de 78 %, au plus 1 267 kr. par jour. Après 364 jours, cela tombe à environ 73 %, sans date de fin.`,
  },
  'social.pension': {
    en: `67 is the age for the guaranteed pension since 2026. The pension from your own pay can start earlier, at a lower amount. The floor is the full guarantee for a single person with 40 years in Sweden, and a housing supplement can come on top. Taxable.`,
    nl: `67 is sinds 2026 de leeftijd voor het gewaarborgde pensioen. Het pensioen uit je eigen loon kan vroeger beginnen, met een lager bedrag. De bodem is de volle garantie voor een alleenstaande met 40 jaar in Zweden, en daar kan een woontoeslag bij komen. Belastbaar.`,
    fr: `67 ans est l'âge de la pension garantie depuis 2026. La pension tirée de son propre salaire peut commencer plus tôt, pour un montant plus bas. Le plancher est la garantie complète pour une personne seule avec 40 ans en Suède, et une aide au logement peut s'ajouter. Imposable.`,
  },
  'social.health': {
    en: `Every resident is covered, paid by taxes. A visit costs up to about 460 kr., with a maximum of 1,450 kr. a year, and hospital up to 130 kr. a day.`,
    nl: `Elke inwoner is gedekt, betaald met belastingen. Een bezoek kost tot ongeveer 460 kr., met een maximum van 1.450 kr. per jaar, en het ziekenhuis tot 130 kr. per dag.`,
    fr: `Chaque habitant est couvert, par les impôts. Une visite coûte jusqu'à environ 460 kr., avec un maximum de 1 450 kr. par an, et l'hôpital jusqu'à 130 kr. par jour.`,
  },
};
