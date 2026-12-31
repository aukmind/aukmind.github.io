window.TAX_STRINGS = {
  title: { en: `Hungarian Buying Power`, nl: `Hongaarse koopkracht`, fr: `Pouvoir d'achat en Hongrie` },
  eyebrow: { en: `Hungary · income 2026 · employee`, nl: `Hongarije · inkomen 2026 · werknemer`, fr: `Hongrie · revenus 2026 · salarié` },
  'f.eyebrow': { en: `Hungary · income 2026 · freelancer`, nl: `Hongarije · inkomen 2026 · zelfstandige`, fr: `Hongrie · revenus 2026 · indépendant` },
  eyebrowMinister: { en: `Hungary · income 2026 · minister`, nl: `Hongarije · inkomen 2026 · minister`, fr: `Hongrie · revenus 2026 · ministre` },
  lead: {
    en: `Every tax on a Hungarian salary in 2026, from what your employer pays to what you can buy. One rate for everyone, no tax-free amount, and a family tax discount that can wipe out an employee's taxes.`,
    nl: `Alle belastingen op een Hongaars loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen. Eén tarief voor iedereen, geen belastingvrij bedrag, en een gezinskorting die de belastingen van een werknemer kan wegvegen.`,
    fr: `Tous les prélèvements sur un salaire hongrois en 2026, de ce que paie votre employeur à ce que vous pouvez acheter. Un seul taux pour tous, pas de montant non imposé, et une réduction familiale qui peut effacer les impôts d'un salarié.`,
  },
  'f.lead': {
    en: `Every tax on a full-time freelancer's turnover in Hungary in 2026, from what your clients pay to what you can buy. 45% counts as expenses, but you pay minimum contributions even in a bad month.`,
    nl: `Alle belastingen op de omzet van een voltijdse zelfstandige in Hongarije in 2026, van wat je klanten betalen tot wat jij ermee kunt kopen. 45% telt als kosten, maar je betaalt minimumbijdragen, ook in een slechte maand.`,
    fr: `Tous les prélèvements sur le chiffre d'affaires d'un indépendant à plein temps en Hongrie en 2026, de ce que paient vos clients à ce que vous pouvez acheter. 45% compte comme frais, mais vous payez des cotisations minimales même un mauvais mois.`,
  },

  // Inputs panel
  coupleHint: {
    en: `Living together, married or not. Each of you is taxed on your own pay, but you can split the family tax discount and the newlywed discount between you however you like.`,
    nl: `Samenwonend, getrouwd of niet. Ieder betaalt belasting op het eigen loon, maar jullie mogen de gezinskorting en de korting voor jonggehuwden naar keuze verdelen.`,
    fr: `En couple, mariés ou non. Chacun est imposé sur son propre salaire, mais vous pouvez partager la réduction familiale et la réduction jeunes mariés comme vous voulez.`,
  },
  region: { en: `Personal exemption`, nl: `Persoonlijke vrijstelling`, fr: `Exonération personnelle` },
  'region.none': { en: `None`, nl: `Geen`, fr: `Aucune` },
  'region.u25': { en: `Under 25`, nl: `Jonger dan 25`, fr: `Moins de 25 ans` },
  'region.mother': { en: `Exempt mother`, nl: `Vrijgestelde moeder`, fr: `Mère exonérée` },
  employerSize: { en: `Newlywed discount`, nl: `Korting voor jonggehuwden`, fr: `Réduction jeunes mariés` },
  'size.no': { en: `No`, nl: `Nee`, fr: `Non` },
  'size.wed': { en: `Married under 2 years`, nl: `Minder dan 2 jaar getrouwd`, fr: `Mariés depuis moins de 2 ans` },
  vatStandard: { en: `(Hungary's standard rate is 27%)`, nl: `(het Hongaarse normale tarief is 27%)`, fr: `(le taux normal hongrois est de 27%)` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.ss': { en: `State secretary`, nl: `Staatssecretaris`, fr: `Secrétaire d'État` },
  'minRole.min': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.minMp': { en: `Minister and MP`, nl: `Minister en parlementslid`, fr: `Ministre et député` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `Pay since the 2026 cuts. Taxed like any salary: 15% income tax (SZJA), 18.5% social security (TB), and 13% paid by the employer (SZOCHO).`,
    nl: `Loon sinds de besparingen van 2026. Belast zoals elk loon: 15% inkomstenbelasting (SZJA), 18,5% sociale zekerheid (TB), en 13% betaald door de werkgever (SZOCHO).`,
    fr: `Rémunération depuis les baisses de 2026. Imposée comme tout salaire : 15% d'impôt sur le revenu (SZJA), 18,5% de sécurité sociale (TB), et 13% payés par l'employeur (SZOCHO).`,
  },
  minSalaryHint: {
    en: `Pay for the year: the current monthly pay × 12. By default, the amount set by law.`,
    nl: `Loon voor het jaar: het huidige maandloon × 12. Standaard het bedrag uit de wet.`,
    fr: `Rémunération de l'année : le montant mensuel actuel × 12. Par défaut, le montant fixé par la loi.`,
  },
  'tip.ministerRules': {
    en: `Since July 2026, an MP's base pay is 1.8 times last year's average wage: Ft 1,309,493 a month, down from Ft 2,182,488. From 1 October 2026, a Prime Minister who is also an MP gets 1.91 times that on top, Ft 3,810,625 in total. Viktor Orbán got about 8.1 million Ft. The Prime Minister decides what ministers earn: 3.5 million Ft for ministers who aren't MPs, 2 million Ft plus the MP pay for those who are, and 3 million Ft for state secretaries. All of it is taxed like a normal salary.`,
    nl: `Sinds juli 2026 is het basisloon van een parlementslid 1,8 keer het gemiddelde loon van vorig jaar: Ft 1.309.493 per maand, eerst Ft 2.182.488. Vanaf 1 oktober 2026 krijgt een premier die ook parlementslid is daar 1,91 keer bovenop, samen Ft 3.810.625. Viktor Orbán kreeg ongeveer Ft 8,1 miljoen. De premier beslist wat ministers verdienen: Ft 3,5 miljoen voor ministers die geen parlementslid zijn, Ft 2 miljoen plus het parlementsloon voor wie het wel is, en Ft 3 miljoen voor staatssecretarissen. Alles wordt belast als een gewoon loon.`,
    fr: `Depuis juillet 2026, l'indemnité de base d'un député vaut 1,8 fois le salaire moyen de l'année précédente : 1 309 493 Ft par mois, contre 2 182 488 Ft avant. Depuis le 1er octobre 2026, un Premier ministre qui est aussi député touche 1,91 fois ce montant en plus, soit 3 810 625 Ft au total. Viktor Orbán touchait environ 8,1 millions Ft. Le Premier ministre décide de la paie des ministres : 3,5 millions Ft pour ceux qui ne sont pas députés, 2 millions Ft plus l'indemnité de député pour ceux qui le sont, et 3 millions Ft pour les secrétaires d'État. Tout est imposé comme un salaire normal.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.min': { en: `Minister (no seat)`, nl: `Minister (geen zetel)`, fr: `Ministre (sans siège)` },
  'stat.minMp': { en: `Minister and MP`, nl: `Minister en parlementslid`, fr: `Ministre et député` },
  'stat.ss': { en: `State secretary`, nl: `Staatssecretaris`, fr: `Secrétaire d'État` },
  'stat.mp': { en: `MP`, nl: `Parlementslid`, fr: `Député` },
  'stat.cap': { en: `State company CEO (cap)`, nl: `CEO staatsbedrijf (plafond)`, fr: `PDG d'entreprise publique (plafond)` },
  'pol.stat.pm': { en: `MP pay + 1.91 × MP pay, from October 2026`, nl: `Parlementsloon + 1,91 × parlementsloon, vanaf oktober 2026`, fr: `Indemnité de député + 1,91 × cette indemnité, depuis octobre 2026` },
  'pol.stat.min': { en: `Set by the Prime Minister`, nl: `Bepaald door de premier`, fr: `Fixé par le Premier ministre` },
  'pol.stat.minMp': { en: `Minister's pay + MP pay`, nl: `Ministersloon + parlementsloon`, fr: `Salaire de ministre + indemnité de député` },
  'pol.stat.ss': { en: `Set by the Prime Minister`, nl: `Bepaald door de premier`, fr: `Fixé par le Premier ministre` },
  'pol.stat.mp': { en: `1.8 × last year's average wage, without the budgets for expenses`, nl: `1,8 × het gemiddelde loon van vorig jaar, zonder de budgetten voor onkosten`, fr: `1,8 × le salaire moyen de l'année précédente, sans les budgets de frais` },
  'pol.stat.cap': { en: `The most a boss of a big state company may get as base pay, + up to 20% bonus`, nl: `Het meeste dat een topman van een groot staatsbedrijf als basisloon mag krijgen, + tot 20% bonus`, fr: `Le maximum qu'un dirigeant d'une grande entreprise publique peut toucher en salaire de base, + jusqu'à 20% de prime` },
  'polTitle.gov': { en: `Other public offices, gross pay`, nl: `Andere openbare ambten, brutoloon`, fr: `Autres fonctions publiques, rémunération brute` },
  'polTitle.corp': { en: `State companies, gross pay`, nl: `Staatsbedrijven, brutoloon`, fr: `Entreprises publiques, rémunération brute` },
  'pol.mnb': { en: `Governor, Magyar Nemzeti Bank`, nl: `Gouverneur, Magyar Nemzeti Bank`, fr: `Gouverneur de la Magyar Nemzeti Bank` },
  'pol.pmOld': { en: `Prime Minister until May 2026`, nl: `Premier tot mei 2026`, fr: `Premier ministre jusqu'en mai 2026` },
  'polNote.stat': {
    en: `Taxed like any salary. The head sits at their gross pay.`,
    nl: `Belast zoals elk loon. Het hoofdje staat op hun brutoloon.`,
    fr: `Imposé comme tout salaire. La tête est placée à leur salaire brut.`,
  },
  'polTipNote.pm': {
    en: `Péter Magyar, who is an MP: Ft 1,309,493 as MP + Ft 2,501,132 as Prime Minister, a month. A Prime Minister who isn't an MP would get 2.91 times the MP pay: the same total.`,
    nl: `Péter Magyar, die parlementslid is: Ft 1.309.493 als parlementslid + Ft 2.501.132 als premier, per maand. Een premier die geen parlementslid is, zou 2,91 keer het parlementsloon krijgen: hetzelfde totaal.`,
    fr: `Péter Magyar, qui est député : 1 309 493 Ft comme député + 2 501 132 Ft comme Premier ministre, par mois. Un Premier ministre qui n'est pas député toucherait 2,91 fois l'indemnité de député : le même total.`,
  },
  'polTipNote.min': {
    en: `3.5 million Ft a month for ministers who aren't in Parliament, the same for all of them. They also get an official car, a flat and health care.`,
    nl: `Ft 3,5 miljoen per maand voor ministers die niet in het parlement zitten, voor allemaal gelijk. Ze krijgen ook een dienstwagen, een woning en zorg.`,
    fr: `3,5 millions Ft par mois pour les ministres qui ne siègent pas au Parlement, le même pour tous. Ils ont aussi une voiture, un logement et des soins de fonction.`,
  },
  'polTipNote.minMp': {
    en: `2 million Ft a month as minister + Ft 1,309,493 as MP. Under Orbán, ministers who were MPs got up to 5.95 million Ft.`,
    nl: `Ft 2 miljoen per maand als minister + Ft 1.309.493 als parlementslid. Onder Orbán kregen ministers die parlementslid waren tot Ft 5,95 miljoen.`,
    fr: `2 millions Ft par mois comme ministre + 1 309 493 Ft comme député. Sous Orbán, les ministres députés touchaient jusqu'à 5,95 millions Ft.`,
  },
  'polTipNote.ss': {
    en: `3 million Ft a month. If they are also MPs: 1.7 million Ft + the MP pay, about the same.`,
    nl: `Ft 3 miljoen per maand. Als ze ook parlementslid zijn: Ft 1,7 miljoen + het parlementsloon, ongeveer hetzelfde.`,
    fr: `3 millions Ft par mois. S'ils sont aussi députés : 1,7 million Ft + l'indemnité de député, à peu près pareil.`,
  },
  'polTipNote.mp': {
    en: `Ft 1,309,493 a month since July 2026. Roles in committees and party groups pay more. Budgets for housing, an office and staff come on top and aren't counted.`,
    nl: `Ft 1.309.493 per maand sinds juli 2026. Functies in commissies en fracties betalen meer. Budgetten voor huisvesting, een kantoor en personeel komen erbovenop en tellen niet mee.`,
    fr: `1 309 493 Ft par mois depuis juillet 2026. Les rôles en commission et dans les groupes paient plus. Les budgets pour le logement, un bureau et du personnel s'ajoutent et ne sont pas comptés.`,
  },
  'polTipNote.mnb': {
    en: `Mihály Varga, central bank governor since March 2025: 6.85 million Ft a month, as reported when he was appointed.`,
    nl: `Mihály Varga, gouverneur van de centrale bank sinds maart 2025: Ft 6,85 miljoen per maand, volgens berichten bij zijn benoeming.`,
    fr: `Mihály Varga, gouverneur de la banque centrale depuis mars 2025 : 6,85 millions Ft par mois, selon la presse lors de sa nomination.`,
  },
  'polTipNote.pmOld': {
    en: `Under the old rules: 5.89 million Ft as Prime Minister + 2.18 million Ft as MP, about 8.1 million Ft a month in early 2026.`,
    nl: `Volgens de oude regels: Ft 5,89 miljoen als premier + Ft 2,18 miljoen als parlementslid, ongeveer Ft 8,1 miljoen per maand begin 2026.`,
    fr: `Selon les anciennes règles : 5,89 millions Ft comme Premier ministre + 2,18 millions Ft comme député, environ 8,1 millions Ft par mois début 2026.`,
  },
  'polTipNote.cap': {
    en: `Since August 2026, bosses of big state companies can get at most 4.94 times last year's average wage as base pay (about 3.59 million Ft a month), plus a bonus of up to 20% of that. The government can allow more, case by case.`,
    nl: `Sinds augustus 2026 mogen topmensen van grote staatsbedrijven hoogstens 4,94 keer het gemiddelde loon van vorig jaar als basisloon krijgen (ongeveer Ft 3,59 miljoen per maand), plus een bonus tot 20% daarvan. De regering kan per geval meer toestaan.`,
    fr: `Depuis août 2026, les dirigeants des grandes entreprises publiques peuvent toucher au plus 4,94 fois le salaire moyen de l'année précédente en salaire de base (environ 3,59 millions Ft par mois), plus une prime de 20% au maximum. Le gouvernement peut autoriser plus, au cas par cas.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Pay is per year, shown on the chart as the year's pay ÷ 12. Hungarian politicians are taxed like employees, so everyone sits at their own gross pay. Sources: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Het loon is per jaar, op de grafiek als jaarloon ÷ 12. Hongaarse politici worden belast als werknemers, dus iedereen staat op het eigen brutoloon. Bronnen: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. La rémunération est annuelle, placée sur le graphique en montant de l'année ÷ 12. Les politiques hongrois sont imposés comme des salariés : chacun est placé à son propre brut. Sources : ${links}.`,
  },
  'src.childHelp': { en: `Child protection act (family help)`, nl: `Wet op de kinderbescherming (gezinssteun)`, fr: `Loi sur la protection de l'enfance (aides aux familles)` },
  'src.pol.pm': { en: `Index: Act XLIX of 2026`, nl: `Index: wet XLIX van 2026`, fr: `Index : loi XLIX de 2026` },
  'src.pol.min': { en: `Telex: government pay, September 2026`, nl: `Telex: regeringslonen, september 2026`, fr: `Telex : salaires du gouvernement, septembre 2026` },
  'src.pol.minMp': { en: `Telex: government pay, September 2026`, nl: `Telex: regeringslonen, september 2026`, fr: `Telex : salaires du gouvernement, septembre 2026` },
  'src.pol.ss': { en: `Telex: government pay, September 2026`, nl: `Telex: regeringslonen, september 2026`, fr: `Telex : salaires du gouvernement, septembre 2026` },
  'src.pol.mp': { en: `VG: MPs' pay cut, June 2026`, nl: `VG: verlaging parlementsloon, juni 2026`, fr: `VG : baisse de l'indemnité des députés, juin 2026` },
  'src.pol.mnb': { en: `Mfor: the governor's pay`, nl: `Mfor: loon van de gouverneur`, fr: `Mfor : salaire du gouverneur` },
  'src.pol.pmOld': { en: `Pénzcentrum: Orbán's pay in 2026`, nl: `Pénzcentrum: loon van Orbán in 2026`, fr: `Pénzcentrum : salaire d'Orbán en 2026` },
  'src.pol.cap': { en: `Telex: state company pay caps`, nl: `Telex: loonplafonds staatsbedrijven`, fr: `Telex : plafonds de salaire des entreprises publiques` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },
  // Zones
  'zone.famEnd': { en: `Family discount used up`, nl: `Gezinskorting opgebruikt`, fr: `Réduction familiale épuisée` },
  'zoneTitle.famEnd': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.famEnd': {
    en: (z, fam, fl) => `Your children give the household a family tax discount worth ${fam} a month. It comes off the income tax (SZJA) first, then off social security (TB). ${fl ? `Until ${z.from}, each extra forint of turnover lets you use more of it. ` : `Until ${z.from}, it cancels both, and only the employer's 13% is left. `}Above that, the discount is fully used and each extra forint is taxed at the normal rates.`,
    nl: (z, fam, fl) => `Je kinderen geven het gezin een gezinskorting van ${fam} per maand. Die gaat eerst van de inkomstenbelasting (SZJA) af, daarna van de sociale zekerheid (TB). ${fl ? `Tot ${z.from} kan je met elke extra forint omzet meer van die korting gebruiken. ` : `Tot ${z.from} vallen beide weg, en blijft alleen de 13% van de werkgever. `}Daarboven is de korting helemaal gebruikt en wordt elke extra forint aan de gewone tarieven belast.`,
    fr: (z, fam, fl) => `Vos enfants donnent au foyer une réduction familiale de ${fam} par mois. Elle s'impute d'abord sur l'impôt sur le revenu (SZJA), puis sur la sécurité sociale (TB). ${fl ? `Jusqu'à ${z.from}, chaque forint de chiffre d'affaires en plus permet d'en utiliser davantage. ` : `Jusqu'à ${z.from}, elle annule les deux : il ne reste que les 13% de l'employeur. `}Au-delà, la réduction est entièrement utilisée et chaque forint en plus est taxé aux taux normaux.`,
  },
  'zone.u25': { en: `Under-25 limit`, nl: `Grens onder 25`, fr: `Limite moins de 25 ans` },
  'zoneTitle.u25': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.u25': {
    en: (z, cap, fl) => `Under 25, you pay no income tax (SZJA) on up to ${cap} a month${fl ? ' of taxed income, which you reach at this turnover' : ', the average wage of July 2025'}. Above that, the 15% income tax starts on each extra forint.`,
    nl: (z, cap, fl) => `Ben je jonger dan 25, dan betaal je geen inkomstenbelasting (SZJA) tot ${cap} per maand${fl ? ' belast inkomen, en dat bereik je bij deze omzet' : ', het gemiddelde loon van juli 2025'}. Daarboven begint de inkomstenbelasting van 15% op elke extra forint.`,
    fr: (z, cap, fl) => `Avant 25 ans, vous ne payez pas d'impôt sur le revenu (SZJA) jusqu'à ${cap} par mois${fl ? ' de revenu imposé, atteints à ce chiffre d\'affaires' : ', le salaire moyen de juillet 2025'}. Au-delà, l'impôt de 15% commence sur chaque forint en plus.`,
  },
  'zone.irStart': { en: `Income tax starts`, nl: `Inkomstenbelasting begint`, fr: `Début de l'impôt` },
  'zoneTitle.irStart': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.irStart': {
    en: (z, free) => `Under the flat-rate scheme, 55% of your turnover counts as income, and the first ${free} of that income each year is free of income tax (SZJA). Once it is used up, the 15% tax starts. Your social contributions don't move yet: you already pay the minimum.`,
    nl: (z, free) => `In het forfaitaire stelsel telt 55% van je omzet als inkomen, en de eerste ${free} van dat inkomen per jaar is vrij van inkomstenbelasting (SZJA). Is dat bedrag op, dan begint de belasting van 15%. Je sociale bijdragen bewegen nog niet: je betaalt al het minimum.`,
    fr: (z, free) => `Au régime forfaitaire, 55% de votre chiffre d'affaires compte comme revenu, et les premiers ${free} de ce revenu par an sont sans impôt (SZJA). Une fois ce montant utilisé, l'impôt de 15% commence. Vos cotisations sociales ne bougent pas encore : vous payez déjà le minimum.`,
  },
  'zone.famTb': { en: `Discount grows slower`, nl: `Korting groeit trager`, fr: `Réduction ralentie` },
  'zoneTitle.famTb': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.famTb': {
    en: (z, min) => `Your family discount is larger than your income tax, so the rest comes off social security (TB). It can only cancel the TB on income you really have. From ${z.from}, your income reaches ${min} a month, the minimum the TB is counted on: all of that TB is already cancelled, so earning more no longer frees extra discount there.`,
    nl: (z, min) => `Je gezinskorting is groter dan je inkomstenbelasting, dus de rest gaat van de sociale zekerheid (TB) af. Ze kan alleen de TB wegnemen op inkomen dat je echt hebt. Vanaf ${z.from} bereikt je inkomen ${min} per maand, het minimum waarop de TB wordt berekend: al die TB is dan al weg, dus meer verdienen maakt daar geen extra korting meer vrij.`,
    fr: (z, min) => `Votre réduction familiale dépasse votre impôt, donc le reste est retiré de la sécurité sociale (TB). Elle ne peut annuler que la TB sur un revenu réel. À partir de ${z.from}, votre revenu atteint ${min} par mois, le minimum sur lequel la TB est calculée : toute cette TB est déjà annulée, et gagner plus n'y libère plus de réduction.`,
  },
  'zone.contrib': { en: `Contributions start rising`, nl: `Bijdragen beginnen te stijgen`, fr: `Les cotisations augmentent` },
  'zoneTitle.contrib': { en: z => `Why does extra turnover cost more from ${z.from}?`, nl: z => `Waarom kost extra omzet meer vanaf ${z.from}?`, fr: z => `Pourquoi facturer plus coûte-t-il plus à partir de ${z.from} ?` },
  'zoneBody.contrib': {
    en: (z, min, amt) => `Social security (TB) and SZOCHO are never counted on less than ${min} a month, so you pay at least ${amt} a month, even in a bad month. From ${z.from}, your taxed income passes that minimum, and both start to grow with your turnover. Just above, the local business tax jumps too, which makes the peak look higher.`,
    nl: (z, min, amt) => `Sociale zekerheid (TB) en SZOCHO worden nooit op minder dan ${min} per maand berekend, dus je betaalt minstens ${amt} per maand, ook in een slechte maand. Vanaf ${z.from} komt je belaste inkomen boven dat minimum, en groeien beide mee met je omzet. Net daarboven springt ook de lokale bedrijfsbelasting, waardoor de piek hoger lijkt.`,
    fr: (z, min, amt) => `La sécurité sociale (TB) et la SZOCHO ne sont jamais calculées sur moins de ${min} par mois : vous payez donc au moins ${amt} par mois, même un mauvais mois. À partir de ${z.from}, votre revenu imposé dépasse ce minimum, et les deux augmentent avec votre chiffre d'affaires. Juste au-dessus, la taxe locale saute aussi, ce qui fait paraître le pic plus haut.`,
  },
  'zone.hipa1': { en: `Local business tax jumps`, nl: `Lokale bedrijfsbelasting springt`, fr: `Saut de la taxe locale` },
  'zoneTitle.hipa1': { en: z => `Why the peak at ${z.from}?`, nl: z => `Waarom de piek bij ${z.from}?`, fr: z => `Pourquoi le pic à ${z.from} ?` },
  'zoneBody.hipa1': {
    en: (z, top, a, b) => `The local business tax (HIPA) of a small business is a fixed amount per turnover band. When your turnover passes ${top} a year, it goes from ${a} to ${b} a year at once. Above that point it stays the same until the next band.`,
    nl: (z, top, a, b) => `De lokale bedrijfsbelasting (HIPA) van een kleine zaak is een vast bedrag per omzetschijf. Komt je omzet boven ${top} per jaar, dan gaat ze in één keer van ${a} naar ${b} per jaar. Daarna blijft ze gelijk tot de volgende schijf.`,
    fr: (z, top, a, b) => `La taxe locale sur les entreprises (HIPA) d'une petite activité est un montant fixe par tranche de chiffre d'affaires. Quand vous dépassez ${top} par an, elle passe d'un coup de ${a} à ${b} par an. Ensuite, elle ne bouge plus jusqu'à la tranche suivante.`,
  },
  'zone.hipa2': { en: `Local business tax jumps`, nl: `Lokale bedrijfsbelasting springt`, fr: `Saut de la taxe locale` },
  'zoneTitle.hipa2': { en: z => `Why the peak at ${z.from}?`, nl: z => `Waarom de piek bij ${z.from}?`, fr: z => `Pourquoi le pic à ${z.from} ?` },
  'zoneBody.hipa2': {
    en: (z, top, a, b) => `The local business tax (HIPA) of a small business is a fixed amount per turnover band. When your turnover passes ${top} a year, it goes from ${a} to ${b} a year at once. Above that point it stays the same until the next band.`,
    nl: (z, top, a, b) => `De lokale bedrijfsbelasting (HIPA) van een kleine zaak is een vast bedrag per omzetschijf. Komt je omzet boven ${top} per jaar, dan gaat ze in één keer van ${a} naar ${b} per jaar. Daarna blijft ze gelijk tot de volgende schijf.`,
    fr: (z, top, a, b) => `La taxe locale sur les entreprises (HIPA) d'une petite activité est un montant fixe par tranche de chiffre d'affaires. Quand vous dépassez ${top} par an, elle passe d'un coup de ${a} à ${b} par an. Ensuite, elle ne bouge plus jusqu'à la tranche suivante.`,
  },
  'zone.hipa3': { en: `Local business tax jumps`, nl: `Lokale bedrijfsbelasting springt`, fr: `Saut de la taxe locale` },
  'zoneTitle.hipa3': { en: z => `Why the peak at ${z.from}?`, nl: z => `Waarom de piek bij ${z.from}?`, fr: z => `Pourquoi le pic à ${z.from} ?` },
  'zoneBody.hipa3': {
    en: (z, top, a, b) => `Above ${top} a year, the fixed amounts for small businesses stop. The local business tax (HIPA) is then counted on your whole turnover, so it goes from ${a} to ${b} a year at once, and then grows with each extra forint.`,
    nl: (z, top, a, b) => `Boven ${top} per jaar gelden de vaste bedragen voor kleine zaken niet meer. De lokale bedrijfsbelasting (HIPA) wordt dan op je hele omzet berekend, dus ze gaat in één keer van ${a} naar ${b} per jaar, en groeit daarna met elke extra forint.`,
    fr: (z, top, a, b) => `Au-delà de ${top} par an, les montants fixes des petites entreprises s'arrêtent. La taxe locale (HIPA) porte alors sur tout votre chiffre d'affaires : elle passe d'un coup de ${a} à ${b} par an, puis augmente avec chaque forint en plus.`,
  },

  // Freelance
  'fl.atalany': { en: `Flat-rate sole trader (átalányadó)`, nl: `Forfaitaire eenmanszaak (átalányadó)`, fr: `Indépendant au forfait (átalányadó)` },
  'flHint.atalany': { en: `Full-time sole trader, 45% of turnover counted as expenses. Up to Ft 38,736,000 a year.`, nl: `Voltijdse eenmanszaak, 45% van de omzet telt als kosten. Tot Ft 38.736.000 per jaar.`, fr: `Entrepreneur individuel à plein temps, 45% du chiffre d'affaires compté en frais. Jusqu'à 38 736 000 Ft par an.` },
  'flTip.atalany': {
    en: `The usual choice for a full-time freelancer (egyéni vállalkozó) who invoices companies. No receipts needed: 45% of your turnover counts as expenses and 55% as income. In 2026, the simpler KATA scheme is only for invoices to private people, so it isn't shown.`,
    nl: `De gewone keuze voor een voltijdse zelfstandige (egyéni vállalkozó) die aan bedrijven factureert. Geen bewijsstukken nodig: 45% van je omzet telt als kosten en 55% als inkomen. In 2026 is het eenvoudigere KATA-stelsel alleen voor facturen aan particulieren, dus het staat hier niet.`,
    fr: `Le choix habituel d'un indépendant à plein temps (egyéni vállalkozó) qui facture des entreprises. Pas de justificatifs : 45% du chiffre d'affaires compte comme frais et 55% comme revenu. En 2026, le régime plus simple KATA est réservé aux factures à des particuliers : il n'est donc pas montré.`,
  },
  'comp.sz': { en: `SZOCHO you pay yourself`, nl: `SZOCHO die je zelf betaalt`, fr: `SZOCHO que vous payez vous-même` },
  'comp.hipa': { en: `Local business tax (HIPA)`, nl: `Lokale bedrijfsbelasting (HIPA)`, fr: `Taxe locale sur les entreprises (HIPA)` },
  'bd.flIncome': { en: `Flat-rate income (55% of turnover)`, nl: `Forfaitair inkomen (55% van de omzet)`, fr: `Revenu forfaitaire (55% du chiffre d'affaires)` },
  'bd.flFree': { en: `Tax-free part of that income`, nl: `Belastingvrij deel van dat inkomen`, fr: `Part de ce revenu sans impôt` },
  'tip.flBase': { en: `Counted on`, nl: `Berekend op`, fr: `Calculée sur` },
  'tip.flIncome': {
    en: `45% of your turnover is counted as expenses without any receipts. The other 55% is your income.`,
    nl: `45% van je omzet telt als kosten, zonder bewijsstukken. De andere 55% is je inkomen.`,
    fr: `45% de votre chiffre d'affaires compte comme frais, sans justificatifs. Les 55% restants sont votre revenu.`,
  },
  'tip.flFree': {
    en: v => `The first ${v} of that income in a year is free of income tax: half of the yearly minimum wage.`,
    nl: v => `De eerste ${v} van dat inkomen per jaar is vrij van inkomstenbelasting: de helft van het minimumloon van een jaar.`,
    fr: v => `Les premiers ${v} de ce revenu dans l'année sont sans impôt : la moitié du salaire minimum annuel.`,
  },
  'tip.sz': {
    en: min => `13% of your taxed income, but never on less than ${min} a month. For someone on a payroll, the company pays this. You pay it yourself.`,
    nl: min => `13% van je belaste inkomen, maar nooit op minder dan ${min} per maand. Voor wie in loondienst werkt, betaalt het bedrijf dit. Jij betaalt het zelf.`,
    fr: min => `13% de votre revenu imposé, mais jamais sur moins de ${min} par mois. Pour un salarié, c'est l'entreprise qui paie. Vous la payez vous-même.`,
  },
  'tip.flTb': {
    en: min => `18.5% of your taxed income (10% pension, 7% health, 1.5% for job seekers), but never on less than ${min} a month.`,
    nl: min => `18,5% van je belaste inkomen (10% pensioen, 7% gezondheid, 1,5% voor werkzoekenden), maar nooit op minder dan ${min} per maand.`,
    fr: min => `18,5% de votre revenu imposé (10% retraite, 7% santé, 1,5% pour les demandeurs d'emploi), mais jamais sur moins de ${min} par mois.`,
  },
  'tip.hipa': {
    en: `Your town takes up to 2% (2% in Budapest). A small business pays it on a fixed base: 2.5 million Ft up to 12 million Ft of turnover, 6 million up to 18 million, 8.5 million up to 25 million. Above that, on the whole turnover.`,
    nl: `Je gemeente neemt tot 2% (2% in Boedapest). Een kleine zaak betaalt op een vaste basis: Ft 2,5 miljoen tot Ft 12 miljoen omzet, Ft 6 miljoen tot Ft 18 miljoen, Ft 8,5 miljoen tot Ft 25 miljoen. Daarboven op de hele omzet.`,
    fr: `Votre commune prend jusqu'à 2% (2% à Budapest). Une petite activité la paie sur une base fixe : 2,5 millions Ft jusqu'à 12 millions Ft de chiffre d'affaires, 6 millions jusqu'à 18 millions, 8,5 millions jusqu'à 25 millions. Au-delà, sur tout le chiffre d'affaires.`,
  },
  'tip.flTaxable': {
    en: `Your flat-rate income (55% of turnover) − the tax-free part − your personal exemption, if you have one.`,
    nl: `Je forfaitaire inkomen (55% van de omzet) − het belastingvrije deel − je persoonlijke vrijstelling, als je die hebt.`,
    fr: `Votre revenu forfaitaire (55% du chiffre d'affaires) − la part sans impôt − votre exonération personnelle, si vous en avez une.`,
  },
  'tip.flIr': {
    en: `One rate of 15% on taxed income, for everyone.`,
    nl: `Eén tarief van 15% op het belaste inkomen, voor iedereen.`,
    fr: `Un seul taux de 15% sur le revenu imposé, pour tous.`,
  },
  'tip.flReg': {
    en: cap => `These exemptions also work for a flat-rate sole trader. Under 25: no income tax (SZJA) on taxed income up to ${cap} a month. Mothers under 30, mothers of two under 40, and mothers of three or more: none at all. Social security (TB), SZOCHO and local business tax are still due.`,
    nl: cap => `Deze vrijstellingen gelden ook voor een forfaitaire eenmanszaak. Jonger dan 25: geen inkomstenbelasting (SZJA) op belast inkomen tot ${cap} per maand. Moeders jonger dan 30, moeders van twee jonger dan 40 en moeders van drie of meer: helemaal geen. Sociale zekerheid (TB), SZOCHO en de lokale bedrijfsbelasting blijven verschuldigd.`,
    fr: cap => `Ces exonérations valent aussi pour un indépendant au forfait. Moins de 25 ans : pas d'impôt sur le revenu (SZJA) sur le revenu imposé jusqu'à ${cap} par mois. Mères de moins de 30 ans, mères de deux enfants de moins de 40 ans et mères de trois enfants ou plus : pas d'impôt du tout. La sécurité sociale (TB), la SZOCHO et la taxe locale restent dues.`,
  },
  'tip.flNet': {
    en: `Turnover − local business tax − SZOCHO − social security (TB) − income tax (SZJA) + the family tax discount you use, over the year.`,
    nl: `Omzet − lokale bedrijfsbelasting − SZOCHO − sociale zekerheid (TB) − inkomstenbelasting (SZJA) + de gezinskorting die je gebruikt, over het jaar.`,
    fr: `Chiffre d'affaires − taxe locale − SZOCHO − sécurité sociale (TB) − impôt sur le revenu (SZJA) + la réduction familiale utilisée, sur l'année.`,
  },
  'tip.size': {
    en: v => `When it is a first marriage for at least one of you, the couple pays ${v} less income tax (SZJA) a month for the first 24 months. You can split it, so if your partner already uses it, your own work adds nothing. It does nothing for a single person.`,
    nl: v => `Is het voor minstens een van jullie het eerste huwelijk, dan betaalt het koppel ${v} minder inkomstenbelasting (SZJA) per maand, de eerste 24 maanden. Jullie mogen ze verdelen, dus als je partner ze al gebruikt, voegt jouw werk niets toe. Voor een alleenstaande verandert er niets.`,
    fr: v => `Si c'est un premier mariage pour au moins l'un de vous, le couple paie ${v} d'impôt sur le revenu (SZJA) en moins par mois pendant les 24 premiers mois. Vous pouvez la partager : si votre conjoint l'utilise déjà, votre travail n'ajoute rien. Elle ne change rien pour une personne seule.`,
  },
  'tip.wedUsed': { en: `Newlywed discount`, nl: `Korting voor jonggehuwden`, fr: `Réduction jeunes mariés` },

  // Tax components
  'comp.er': { en: `Social contribution tax (SZOCHO)`, nl: `Sociale bijdrage (SZOCHO)`, fr: `Contribution sociale (SZOCHO)` },
  'comp.ee': { en: `Social security contribution (TB)`, nl: `Socialezekerheidsbijdrage (TB)`, fr: `Cotisation de sécurité sociale (TB)` },
  'comp.ir': { en: `Personal income tax (SZJA)`, nl: `Personenbelasting (SZJA)`, fr: `Impôt sur le revenu (SZJA)` },
  'comp.fam': { en: `Family allowance`, nl: `Gezinskorting`, fr: `Réduction familiale` },
  famReceived: { en: `+ Family tax discount used`, nl: `+ Gebruikte gezinskorting`, fr: `+ Réduction familiale utilisée` },
  famLost: { en: `Family tax discount your pay costs the household`, nl: `Gezinskorting die je loon het gezin kost`, fr: `Réduction familiale que votre salaire fait perdre au foyer` },
  'bd.exempt': { en: `No income tax (SZJA) on this part`, nl: `Geen inkomstenbelasting (SZJA) op dit deel`, fr: `Pas d'impôt (SZJA) sur cette part` },
  'bd.taxableHu': { en: `Taxed for income tax (SZJA)`, nl: `Belast voor inkomstenbelasting (SZJA)`, fr: `Imposé à l'impôt sur le revenu (SZJA)` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries, the usual case in Hungary. Bonuses are taxed like any pay.`,
    nl: `12 maandlonen, het gewone geval in Hongarije. Bonussen worden belast zoals elk loon.`,
    fr: `12 salaires mensuels, le cas habituel en Hongrie. Les primes sont imposées comme tout salaire.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: `In Hungary each person is taxed alone. Only the family tax discount (and the newlywed discount) is shared: the couple can split it, so what one partner can't use, the other can. Here, your share is the discount the household uses minus what it would use if you earned nothing. We assume your partner has no personal exemption.`,
    nl: `In Hongarije wordt ieder apart belast. Alleen de gezinskorting (en de korting voor jonggehuwden) wordt gedeeld: het koppel mag ze verdelen, dus wat de ene partner niet kan gebruiken, kan de andere gebruiken. Hier is jouw deel de korting die het gezin gebruikt min wat het zou gebruiken als jij niets verdiende. We nemen aan dat je partner geen persoonlijke vrijstelling heeft.`,
    fr: `En Hongrie, chacun est imposé seul. Seule la réduction familiale (et la réduction jeunes mariés) est partagée : le couple peut la répartir, donc ce qu'un partenaire ne peut pas utiliser, l'autre le peut. Ici, votre part est la réduction utilisée par le foyer moins celle qu'il utiliserait si vous ne gagniez rien. On suppose que votre conjoint n'a pas d'exonération personnelle.`,
  },
  'tip.reg': {
    en: cap => `Some people pay no income tax (SZJA) on their pay. Under 25: on pay up to ${cap} a month, the July 2025 average wage. Some mothers pay none on all their pay: mothers under 30, mothers of two children who are under 40, and mothers of three or more. Social security (TB), the employer's 13% and VAT are still due.`,
    nl: cap => `Sommige mensen betalen geen inkomstenbelasting (SZJA) op hun loon. Jonger dan 25: op loon tot ${cap} per maand, het gemiddelde loon van juli 2025. Sommige moeders betalen er helemaal geen op hun hele loon: moeders jonger dan 30, moeders van twee kinderen die jonger zijn dan 40, en moeders van drie of meer. Sociale zekerheid (TB), de 13% van de werkgever en btw blijven verschuldigd.`,
    fr: cap => `Certaines personnes ne paient pas d'impôt sur le revenu (SZJA) sur leur salaire. Moins de 25 ans : sur le salaire jusqu'à ${cap} par mois, le salaire moyen de juillet 2025. Certaines mères n'en paient pas du tout, sur tout leur salaire : les mères de moins de 30 ans, les mères de deux enfants qui ont moins de 40 ans, et les mères de trois enfants ou plus. La sécurité sociale (TB), les 13% de l'employeur et la TVA restent dus.`,
  },
  'tip.costShort': { en: `Gross salary + 13% the employer pays on top (SZOCHO).`, nl: `Brutoloon + 13% die de werkgever erbovenop betaalt (SZOCHO).`, fr: `Salaire brut + 13% que l'employeur paie en plus (SZOCHO).` },
  'tip.er': {
    en: `Your employer pays this on top of your gross salary: 13% of all of it, with no upper limit. It pays for social security and health care.`,
    nl: `Je werkgever betaalt dit bovenop je brutoloon: 13% op alles, zonder bovengrens. Het betaalt sociale zekerheid en gezondheidszorg.`,
    fr: `Votre employeur la paie en plus de votre salaire brut : 13% de la totalité, sans plafond. Elle finance la sécurité sociale et la santé.`,
  },
  'tip.ee': {
    en: `Taken from your pay: 18.5% of all of it (10% pension, 7% health, 1.5% for job seekers), with no upper limit.`,
    nl: `Afgehouden van je loon: 18,5% op alles (10% pensioen, 7% gezondheid, 1,5% voor werkzoekenden), zonder bovengrens.`,
    fr: `Retenue sur votre paie : 18,5% de la totalité (10% retraite, 7% santé, 1,5% pour les demandeurs d'emploi), sans plafond.`,
  },
  'tip.taxable': {
    en: calc => `Gross pay − the part with no income tax, if you have a personal exemption${calc}. Social security (TB) isn't taken off first, and there is no tax-free amount.`,
    nl: calc => `Brutoloon − het deel zonder inkomstenbelasting, als je een persoonlijke vrijstelling hebt${calc}. Sociale zekerheid (TB) gaat er niet eerst af, en er is geen belastingvrij bedrag.`,
    fr: calc => `Salaire brut − la part sans impôt, si vous avez une exonération personnelle${calc}. La sécurité sociale (TB) n'est pas retirée avant, et il n'y a pas de montant non imposé.`,
  },
  'tip.ir': {
    en: `One rate of 15% on taxed pay, for everyone.`,
    nl: `Eén tarief van 15% op het belaste loon, voor iedereen.`,
    fr: `Un seul taux de 15% sur le salaire imposé, pour tous.`,
  },
  'tip.fam': {
    en: `Parents who get child benefit (családi pótlék) pay tax on a smaller part of their pay. Each month this is worth Ft 20,000 for one child, Ft 40,000 per child for two, and Ft 66,000 per child for three or more. If the income tax (SZJA) is too small to use it all, the rest comes off the 18.5% social security (TB).`,
    nl: `Ouders die kinderbijslag (családi pótlék) krijgen, betalen belasting op een kleiner deel van hun loon. Elke maand is dat Ft 20.000 waard voor één kind, Ft 40.000 per kind voor twee, en Ft 66.000 per kind voor drie of meer. Is de inkomstenbelasting (SZJA) te klein om alles te gebruiken, dan gaat de rest van de sociale zekerheid van 18,5% (TB) af.`,
    fr: `Les parents qui touchent les allocations familiales (családi pótlék) paient l'impôt sur une plus petite part de leur salaire. Chaque mois, cela vaut 20 000 Ft pour un enfant, 40 000 Ft par enfant pour deux, et 66 000 Ft par enfant pour trois ou plus. Si l'impôt sur le revenu (SZJA) est trop faible pour tout utiliser, le reste est retiré de la sécurité sociale de 18,5% (TB).`,
  },
  'tip.famBase': { en: n => `Part of your pay not taxed, for ${n} child${n > 1 ? 'ren' : ''}, per year`, nl: n => `Deel van je loon dat niet belast wordt, voor ${n} kind${n > 1 ? 'eren' : ''}, per jaar`, fr: n => `Part du salaire non imposée, pour ${n} enfant${n > 1 ? 's' : ''}, par an` },
  'tip.famValue': { en: `Worth at 15%`, nl: `Waard aan 15%`, fr: `Valeur à 15%` },
  'tip.famUsed': { en: `Used by the household`, nl: `Gebruikt door het gezin`, fr: `Utilisée par le foyer` },
  'tip.famWithout': { en: `Used if you earned nothing`, nl: `Gebruikt als jij niets verdiende`, fr: `Utilisée sans vos revenus` },
  'tip.famYours': { en: `Your share`, nl: `Jouw deel`, fr: `Votre part` },
  'tip.famM': {
    en: `Doubled in two steps (July 2025, January 2026). The child benefit itself (családi pótlék) is paid whatever you earn, so it doesn't change your tax rate and isn't counted.`,
    nl: `Verdubbeld in twee stappen (juli 2025, januari 2026). De kinderbijslag zelf (családi pótlék) wordt betaald wat je ook verdient, dus hij verandert je belastingtarief niet en telt niet mee.`,
    fr: `Doublée en deux étapes (juillet 2025, janvier 2026). Les allocations familiales elles-mêmes (családi pótlék) sont versées quel que soit le salaire : elles ne changent pas votre taux et ne sont pas comptées.`,
  },
  'tip.vatM': {
    en: `Some food, medicines, books and district heating are taxed at 5% or 18%, and rent has no VAT. So the real amount is lower than this.`,
    nl: `Sommige voeding, geneesmiddelen, boeken en stadsverwarming hebben 5% of 18% btw, en op huur zit geen btw. Het echte bedrag ligt dus lager.`,
    fr: `Certains aliments, médicaments, livres et le chauffage urbain sont à 5% ou 18%, et les loyers n'ont pas de TVA. Le montant réel est donc plus bas.`,
  },
  'tip.net': {
    en: calc => `What lands in your bank account over the year${calc}. Gross − social security (TB) − income tax (SZJA) + the family tax discount you use.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Bruto − sociale zekerheid (TB) − inkomstenbelasting (SZJA) + de gezinskorting die je gebruikt.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Brut − sécurité sociale (TB) − impôt sur le revenu (SZJA) + la réduction familiale utilisée.`,
  },

  // Rules used
  refEyebrow: { en: `Rules used · income 2026`, nl: `Gebruikte regels · inkomen 2026`, fr: `Règles utilisées · revenus 2026` },
  'ref.er': {
    en: { h: `1 · Employer`, li: [`Social contribution tax (SZOCHO) <span class="num">13%</span> of gross pay, no upper limit.`] },
    nl: { h: `1 · Werkgever`, li: [`Sociale bijdrage (SZOCHO) <span class="num">13%</span> van het brutoloon, zonder bovengrens.`] },
    fr: { h: `1 · Employeur`, li: [`Contribution sociale (SZOCHO) <span class="num">13%</span> du salaire brut, sans plafond.`] },
  },
  'ref.ee': {
    en: { h: `2 · Employee social security`, li: [`TB <span class="num">18.5%</span> of gross pay, no upper limit: pension 10%, health 7%, job seekers 1.5%.`] },
    nl: { h: `2 · Sociale zekerheid werknemer`, li: [`TB <span class="num">18,5%</span> van het brutoloon, zonder bovengrens: pensioen 10%, gezondheid 7%, werkzoekenden 1,5%.`] },
    fr: { h: `2 · Sécurité sociale du salarié`, li: [`TB <span class="num">18,5%</span> du salaire brut, sans plafond : retraite 10%, santé 7%, demandeurs d'emploi 1,5%.`] },
  },
  'ref.ir': {
    en: { h: `3 · Income tax`, li: [`SZJA <span class="num">15%</span> on all your pay. No tax-free amount, one rate for everyone.`] },
    nl: { h: `3 · Inkomstenbelasting`, li: [`SZJA <span class="num">15%</span> op je hele loon. Geen belastingvrij bedrag, één tarief voor iedereen.`] },
    fr: { h: `3 · Impôt sur le revenu`, li: [`SZJA <span class="num">15%</span> sur tout votre salaire. Pas de montant non imposé, un seul taux pour tous.`] },
  },
  'ref.exempt': {
    en: { h: `4 · People who pay no income tax (SZJA)`, li: [
      `Under 25: on pay up to <span class="num">Ft 715,765</span> a month.`,
      `Mothers under 30, mothers of two under 40, mothers of three or more: on all their pay. Social security (TB) is still due.`,
    ] },
    nl: { h: `4 · Wie geen inkomstenbelasting (SZJA) betaalt`, li: [
      `Jonger dan 25: op loon tot <span class="num">Ft 715.765</span> per maand.`,
      `Moeders jonger dan 30, moeders van twee jonger dan 40, moeders van drie of meer: op hun hele loon. Sociale zekerheid (TB) blijft verschuldigd.`,
    ] },
    fr: { h: `4 · Qui ne paie pas d'impôt sur le revenu (SZJA)`, li: [
      `Moins de 25 ans : sur le salaire jusqu'à <span class="num">715 765 Ft</span> par mois.`,
      `Mères de moins de 30 ans, mères de deux enfants de moins de 40 ans, mères de trois enfants ou plus : sur tout leur salaire. La sécurité sociale (TB) reste due.`,
    ] },
  },
  'ref.fam': {
    en: { h: `5 · Family tax discount`, li: [
      `Part of your pay not taxed, per child and per month: <span class="num">Ft 133,340</span> with one child, <span class="num">Ft 266,660</span> each with two, <span class="num">Ft 440,000</span> each with three or more.`,
      `It comes off the income tax first, then off social security. Partners can split it however they like.`,
    ] },
    nl: { h: `5 · Gezinskorting`, li: [
      `Deel van je loon dat niet belast wordt, per kind en per maand: <span class="num">Ft 133.340</span> met één kind, <span class="num">Ft 266.660</span> elk met twee, <span class="num">Ft 440.000</span> elk met drie of meer.`,
      `Ze gaat eerst van de inkomstenbelasting af, daarna van de sociale zekerheid. Partners mogen ze naar keuze verdelen.`,
    ] },
    fr: { h: `5 · Réduction familiale`, li: [
      `Part du salaire non imposée, par enfant et par mois : <span class="num">133 340 Ft</span> avec un enfant, <span class="num">266 660 Ft</span> chacun avec deux, <span class="num">440 000 Ft</span> chacun avec trois ou plus.`,
      `Elle s'impute d'abord sur l'impôt sur le revenu, puis sur la sécurité sociale. Les partenaires peuvent la partager comme ils veulent.`,
    ] },
  },
  'ref.freelance': {
    en: { h: `6 · Flat-rate sole trader`, li: [
      `<span class="num">55%</span> of turnover counts as income; the first <span class="num">Ft 1,936,800</span> a year is free of income tax. Turnover limit <span class="num">Ft 38,736,000</span>.`,
      `SZJA 15%, TB 18.5% and SZOCHO 13% on the rest. TB and SZOCHO are counted on at least <span class="num">Ft 373,200</span> a month.`,
      `Local business tax up to 2%: Ft 50,000, Ft 120,000 or Ft 170,000 a year up to 25 million Ft of turnover.`,
    ] },
    nl: { h: `6 · Forfaitaire eenmanszaak`, li: [
      `<span class="num">55%</span> van de omzet telt als inkomen; de eerste <span class="num">Ft 1.936.800</span> per jaar is vrij van inkomstenbelasting. Omzetgrens <span class="num">Ft 38.736.000</span>.`,
      `SZJA 15%, TB 18,5% en SZOCHO 13% op de rest. TB en SZOCHO worden op minstens <span class="num">Ft 373.200</span> per maand berekend.`,
      `Lokale bedrijfsbelasting tot 2%: Ft 50.000, Ft 120.000 of Ft 170.000 per jaar tot Ft 25 miljoen omzet.`,
    ] },
    fr: { h: `6 · Indépendant au forfait`, li: [
      `<span class="num">55%</span> du chiffre d'affaires compte comme revenu ; les premiers <span class="num">1 936 800 Ft</span> par an sont sans impôt. Limite de chiffre d'affaires <span class="num">38 736 000 Ft</span>.`,
      `SZJA 15%, TB 18,5% et SZOCHO 13% sur le reste. TB et SZOCHO sont calculées sur au moins <span class="num">373 200 Ft</span> par mois.`,
      `Taxe locale jusqu'à 2% : 50 000 Ft, 120 000 Ft ou 170 000 Ft par an jusqu'à 25 millions Ft de chiffre d'affaires.`,
    ] },
  },
  'ref.vat': {
    en: { h: `7 · VAT on spending`, li: [
      `Standard rate <span class="num">27%</span>, the highest in the EU, applied to all your net pay as if you spent all of it.`,
      `The VAT hidden in a price = price × r / (100 + r). At 27% that's 27 / 127 = <span class="num">21.26%</span> of what you pay.`,
    ] },
    nl: { h: `7 · Btw op uitgaven`, li: [
      `Normaal tarief <span class="num">27%</span>, het hoogste van de EU, toegepast op je hele nettoloon alsof je alles uitgeeft.`,
      `De btw in een prijs = prijs × r / (100 + r). Bij 27% is dat 27 / 127 = <span class="num">21,26%</span> van wat je betaalt.`,
    ] },
    fr: { h: `7 · TVA sur les dépenses`, li: [
      `Taux normal <span class="num">27%</span>, le plus élevé de l'UE, appliqué à tout votre salaire net comme si vous le dépensiez entièrement.`,
      `La TVA cachée dans un prix = prix × r / (100 + r). À 27%, cela fait 27 / 127 = <span class="num">21,26%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `8 · Government and Parliament`, li: [
      `MP base pay <span class="num">Ft 1,309,493</span> a month since July 2026. Prime Minister <span class="num">Ft 3,810,625</span> from October 2026. Ministers 3.5 million Ft, or 2 million Ft + MP pay; state secretaries about 3 million Ft.`,
      `All taxed like any salary.`,
    ] },
    nl: { h: `8 · Regering en parlement`, li: [
      `Basisloon parlementslid <span class="num">Ft 1.309.493</span> per maand sinds juli 2026. Premier <span class="num">Ft 3.810.625</span> vanaf oktober 2026. Ministers Ft 3,5 miljoen, of Ft 2 miljoen + parlementsloon; staatssecretarissen ongeveer Ft 3 miljoen.`,
      `Allemaal belast zoals elk loon.`,
    ] },
    fr: { h: `8 · Gouvernement et Parlement`, li: [
      `Indemnité de base d'un député <span class="num">1 309 493 Ft</span> par mois depuis juillet 2026. Premier ministre <span class="num">3 810 625 Ft</span> depuis octobre 2026. Ministres 3,5 millions Ft, ou 2 millions Ft + l'indemnité de député ; secrétaires d'État environ 3 millions Ft.`,
      `Tous imposés comme tout salaire.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Child benefit (családi pótlék, paid whatever you earn), the tax discount for people with a disability, lower employer charges for some new hires, and the bigger family discount for a child with a long-term illness. Free school and kindergarten meals and other help for families with low pay.`,
      `The changes voted for 2027. Amounts are the tax for the year, assuming the same pay every month.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Kinderbijslag (családi pótlék, betaald wat je ook verdient), de belastingkorting voor mensen met een handicap, lagere werkgeverslasten voor sommige nieuwe aanwervingen, en de grotere gezinskorting voor een langdurig ziek kind. Gratis maaltijden op school en in de kleuterschool en andere steun voor gezinnen met een laag loon.`,
      `De wijzigingen die voor 2027 zijn goedgekeurd. De bedragen zijn de belasting voor het jaar, met elke maand hetzelfde loon.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Les allocations familiales (családi pótlék, versées quel que soit le salaire), la réduction d'impôt des personnes handicapées, les charges patronales réduites pour certaines embauches, et la réduction familiale plus grande pour un enfant atteint d'une maladie de longue durée. La cantine gratuite et les autres aides aux familles à bas salaire.`,
      `Les changements votés pour 2027. Les montants sont l'impôt de l'année, avec le même salaire chaque mois.`,
    ] },
  },

  inheritLink: {
    en: `What an heir pays on an inheritance, by relationship →`,
    nl: `Wat een erfgenaam betaalt op een erfenis, volgens verwantschap →`,
    fr: `Ce que paie un héritier sur une succession, selon le lien →`,
  },
  disclaimer: {
    en: `This is only an estimate to help you get an idea. Your payslip and the tax office (NAV) have the final word.`,
    nl: `Dit is alleen een schatting om je een idee te geven. Je loonstrook en de belastingdienst (NAV) zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation pour vous donner une idée. Seuls votre fiche de paie et le fisc (NAV) font foi.`,
  },

  'src.szja': { en: `NAV: personal income tax`, nl: `NAV: personenbelasting`, fr: `NAV : impôt sur le revenu` },
  'src.tb': { en: `Adózóna: contributions 2026`, nl: `Adózóna: bijdragen 2026`, fr: `Adózóna : cotisations 2026` },
  'src.szocho': { en: `Novitax: SZOCHO 2026`, nl: `Novitax: SZOCHO 2026`, fr: `Novitax : SZOCHO 2026` },
  'src.fam': { en: `BDO: family allowances 2026`, nl: `BDO: gezinskortingen 2026`, fr: `BDO : réductions familiales 2026` },
  'src.famJar': { en: `NAV: family allowance next to the exemption`, nl: `NAV: gezinskorting naast de vrijstelling`, fr: `NAV : réduction familiale avec l'exonération` },
  'src.u25': { en: `NAV: under-25 exemption`, nl: `NAV: vrijstelling onder 25`, fr: `NAV : exonération des moins de 25 ans` },
  'src.mothers': { en: `NAV: mothers of two under 40`, nl: `NAV: moeders van twee onder 40`, fr: `NAV : mères de deux enfants de moins de 40 ans` },
  'src.mothers30': { en: `Adózóna: mothers under 30, no ceiling`, nl: `Adózóna: moeders onder 30, zonder plafond`, fr: `Adózóna : mères de moins de 30 ans, sans plafond` },
  'src.minWage': { en: `Decree 426/2025: minimum wages 2026`, nl: `Besluit 426/2025: minimumlonen 2026`, fr: `Décret 426/2025 : salaires minimums 2026` },
  'src.ksh': { en: `KSH: earnings, October 2026`, nl: `KSH: lonen, oktober 2026`, fr: `KSH : salaires, octobre 2026` },
  'src.vat': { en: `NAV: VAT`, nl: `NAV: btw`, fr: `NAV : TVA` },
  'src.govPay': { en: `Telex: government pay`, nl: `Telex: regeringslonen`, fr: `Telex : salaires du gouvernement` },
  'src.pmPay': { en: `Index: the Prime Minister's pay`, nl: `Index: loon van de premier`, fr: `Index : salaire du Premier ministre` },
  'src.mpPay': { en: `VG: MPs' pay`, nl: `VG: parlementsloon`, fr: `VG : indemnité des députés` },
  'src.law27': { en: `Act LXXVII of 2026: changes for 2027`, nl: `Wet LXXVII van 2026: wijzigingen voor 2027`, fr: `Loi LXXVII de 2026 : changements pour 2027` },
  'src.wed': { en: `NAV: first-marriage discount`, nl: `NAV: korting eerste huwelijk`, fr: `NAV : réduction premier mariage` },
  'src.atalany': { en: `NAV: flat-rate scheme 2026`, nl: `NAV: forfaitair stelsel 2026`, fr: `NAV : régime forfaitaire 2026` },
  'src.atalanyBook': { en: `NAV: flat-rate booklet no. 100 (2026)`, nl: `NAV: brochure 100 over het forfait (2026)`, fr: `NAV : brochure n° 100 sur le forfait (2026)` },
  'src.hipa': { en: `Act C of 1990 on local taxes, § 39/A`, nl: `Wet C van 1990 op lokale belastingen, § 39/A`, fr: `Loi C de 1990 sur les taxes locales, § 39/A` },

  // Known gaps
  'gap.next27': {
    en: `Voted for 2027, not used here (Acts LXXVI and LXXVII of 2026): a tax credit of up to 6% of the minimum wage, the exemption for mothers limited to 1 million Ft a month, and KATA open again to invoices to companies. The minimum wage goes to Ft 347,000, as agreed in November 2026.`,
    nl: `Goedgekeurd voor 2027, hier niet gebruikt (wetten LXXVI en LXXVII van 2026): een belastingkorting tot 6% van het minimumloon, de vrijstelling voor moeders beperkt tot Ft 1 miljoen per maand, en KATA weer open voor facturen aan bedrijven. Het minimumloon gaat naar Ft 347.000, zoals afgesproken in november 2026.`,
    fr: `Voté pour 2027, non utilisé ici (lois LXXVI et LXXVII de 2026) : un crédit d'impôt allant jusqu'à 6% du salaire minimum, l'exonération des mères limitée à 1 million Ft par mois, et la KATA rouverte aux factures à des entreprises. Le salaire minimum passe à 347 000 Ft, selon l'accord de novembre 2026.`,
  },
  'gap.famSplit': {
    en: `The family tax discount assumes you get child benefit for every child you enter, and that the couple splits the discount so as to use as much of it as possible.`,
    nl: `De gezinskorting gaat ervan uit dat je kinderbijslag krijgt voor elk kind dat je invult, en dat het koppel de korting zo verdeelt dat er zoveel mogelijk van gebruikt wordt.`,
    fr: `La réduction familiale suppose que vous touchez les allocations familiales pour chaque enfant indiqué, et que le couple la partage de façon à en utiliser le plus possible.`,
  },
  'gap.partner': {
    en: `We assume your partner has no personal exemption (under 25 or a mother who pays no income tax). In reality that could leave them less room to use the family discount.`,
    nl: `We nemen aan dat je partner geen persoonlijke vrijstelling heeft (jonger dan 25 of een moeder die geen inkomstenbelasting betaalt). In werkelijkheid kan dat minder ruimte laten om de gezinskorting te gebruiken.`,
    fr: `On suppose que votre conjoint n'a pas d'exonération personnelle (moins de 25 ans ou mère qui ne paie pas d'impôt). En réalité, cela pourrait lui laisser moins de place pour la réduction familiale.`,
  },
  'gap.wed': {
    en: `Newlywed discount: we assume you qualify for all 12 months, and that your partner uses it first if they earn enough. If you are both under 25, it only starts when one of you turns 25.`,
    nl: `Korting voor jonggehuwden: we nemen aan dat je er alle 12 maanden recht op hebt, en dat je partner ze eerst gebruikt als die genoeg verdient. Zijn jullie allebei jonger dan 25, dan begint ze pas als een van jullie 25 wordt.`,
    fr: `Réduction jeunes mariés : on suppose que vous y avez droit les 12 mois, et que votre conjoint l'utilise d'abord s'il gagne assez. Si vous avez tous les deux moins de 25 ans, elle ne commence qu'aux 25 ans de l'un de vous.`,
  },
  'gap.flMin': {
    en: `Freelancer: minimum contributions are counted on Ft 373,200 a month, the minimum wage for jobs that need at least a secondary school diploma. If your main activity needs none, it is Ft 322,800, about Ft 15,900 a month less to pay.`,
    nl: `Zelfstandige: de minimumbijdragen worden berekend op Ft 373.200 per maand, het minimumloon voor werk dat minstens een diploma secundair onderwijs vraagt. Vraagt je hoofdactiviteit dat niet, dan is het Ft 322.800, ongeveer Ft 15.900 per maand minder te betalen.`,
    fr: `Indépendant : les cotisations minimales sont calculées sur 373 200 Ft par mois, le salaire minimum des métiers qui demandent au moins un diplôme du secondaire. Si votre activité principale n'en demande pas, c'est 322 800 Ft, soit environ 15 900 Ft de moins à payer par mois.`,
  },
  'gap.flExpenses': {
    en: `Freelancer: 45% flat-rate expenses, the general case. Some trades get 80%, and shops 90%. We assume a full year, full time, with the same turnover every month.`,
    nl: `Zelfstandige: 45% forfaitaire kosten, het algemene geval. Sommige ambachten krijgen 80%, en winkels 90%. We gaan uit van een vol jaar, voltijds, met elke maand dezelfde omzet.`,
    fr: `Indépendant : 45% de frais forfaitaires, le cas général. Certains métiers ont 80%, et les commerces de détail 90%. On suppose une année complète, à plein temps, avec le même chiffre d'affaires chaque mois.`,
  },
  'gap.hipa': {
    en: `Local business tax: counted at 2%, the legal maximum, with the fixed amounts for small businesses, which you have to ask for. Some towns charge less or nothing.`,
    nl: `Lokale bedrijfsbelasting: berekend aan 2%, het wettelijke maximum, met de vaste bedragen voor kleine zaken, die je moet aanvragen. Sommige gemeenten vragen minder of niets.`,
    fr: `Taxe locale sur les entreprises : calculée à 2%, le maximum légal, avec les montants fixes des petites entreprises, à demander soi-même. Certaines communes prennent moins, ou rien.`,
  },
  'gap.flChamber': {
    en: `The yearly chamber of commerce fee of Ft 5,000 that a sole trader pays isn't counted.`,
    nl: `De jaarlijkse bijdrage van Ft 5.000 aan de kamer van koophandel, die een eenmanszaak betaalt, telt niet mee.`,
    fr: `La cotisation annuelle de 5 000 Ft à la chambre de commerce, due par un entrepreneur individuel, n'est pas comptée.`,
  },
  'gap.rounding': {
    en: `Amounts are worked out for the whole year, without the monthly rounding a payslip uses, so your payslip can differ by a few forints.`,
    nl: `De bedragen worden voor het hele jaar berekend, zonder de maandelijkse afronding van een loonstrook, dus je loonstrook kan enkele forint afwijken.`,
    fr: `Les montants sont calculés sur toute l'année, sans les arrondis mensuels de la fiche de paie : votre fiche peut donc différer de quelques forints.`,
  },
  'gap.median': {
    en: `Median (Ft 620,300) and average (Ft 745,900) wages are for full-time workers in October 2026, from the statistics office (KSH). They are one month's figures, not a yearly average.`,
    nl: `Het mediaanloon (Ft 620.300) en het gemiddelde loon (Ft 745.900) gelden voor voltijders in oktober 2026, volgens het statistiekbureau (KSH). Het zijn cijfers van één maand, geen jaargemiddelde.`,
    fr: `Le salaire médian (620 300 Ft) et le salaire moyen (745 900 Ft) sont ceux des temps pleins en octobre 2026, selon l'office statistique (KSH). Ce sont les chiffres d'un mois, pas une moyenne annuelle.`,
  },
  'gap.noSimulator': {
    en: `No net pay was checked against an official calculator. The freelance contributions follow the rules in the tax office's (NAV) booklet (no. 100, January 2026).`,
    nl: `Geen enkel nettoloon werd nagekeken met een officiële rekenmodule. De bijdragen van de zelfstandige volgen de regels in de brochure van de belastingdienst (NAV) (nr. 100, januari 2026).`,
    fr: `Aucun salaire net n'a été vérifié avec un simulateur officiel. Les cotisations de l'indépendant suivent les règles de la brochure du fisc (NAV) (n° 100, janvier 2026).`,
  },
  'gap.polTax': {
    en: `We assume politicians pay income tax, social security and the employer's 13% like employees. That is the general rule for MPs' pay; we didn't check it office by office.`,
    nl: `We nemen aan dat politici inkomstenbelasting, sociale zekerheid en de 13% van de werkgever betalen zoals werknemers. Dat is de algemene regel voor het parlementsloon; we controleerden het niet per functie.`,
    fr: `On suppose que les politiques paient l'impôt sur le revenu, la sécurité sociale et les 13% de l'employeur comme des salariés. C'est la règle générale pour l'indemnité des députés ; nous ne l'avons pas vérifiée fonction par fonction.`,
  },
  'gap.lowHelp': {
    en: `No benefit for low incomes is counted, because none changes much with full-time pay. Families under Ft 64,125 net per person a month (Ft 69,825 for a single parent, child benefit included) can get free school meals and two payments a year (rendszeres gyermekvédelmi kedvezmény). With one or two children, a full-time minimum wage is already above that. Free crèche and kindergarten meals stop at Ft 279,061 net per person, about Ft 1.5 million gross for a couple with one pay and two children. We estimate them at Ft 10,000 to 25,000 a month per child. Families with 3 children always get them. Housing help is up to each town, and minimum income help stops once you have a job.`,
    nl: `Er is geen steun voor lage inkomens meegerekend, want geen enkele verandert veel bij een voltijds loon. Gezinnen onder Ft 64.125 netto per persoon per maand (Ft 69.825 voor een alleenstaande ouder, kinderbijslag inbegrepen) kunnen gratis schoolmaaltijden en twee betalingen per jaar krijgen (rendszeres gyermekvédelmi kedvezmény). Met één of twee kinderen ligt een voltijds minimumloon daar al boven. Gratis maaltijden in crèche en kleuterschool stoppen bij Ft 279.061 netto per persoon, zo'n Ft 1,5 miljoen bruto voor een koppel met één loon en twee kinderen. We schatten ze op Ft 10.000 tot 25.000 per maand per kind. Gezinnen met 3 kinderen krijgen ze altijd. Woonsteun hangt van de gemeente af, en bijstand stopt zodra je een job hebt.`,
    fr: `Aucune aide aux bas revenus n'est comptée, car aucune ne change beaucoup avec un salaire à temps plein. Les familles sous 64 125 Ft nets par personne et par mois (69 825 Ft pour un parent isolé, allocations familiales comprises) peuvent avoir la cantine gratuite et deux versements par an (rendszeres gyermekvédelmi kedvezmény). Avec un ou deux enfants, un salaire minimum à temps plein dépasse déjà cette limite. Les repas gratuits en crèche et maternelle s'arrêtent à 279 061 Ft nets par personne, environ 1,5 million Ft bruts pour un couple avec un salaire et deux enfants. Nous les estimons entre 10 000 et 25 000 Ft par mois et par enfant. Les familles de 3 enfants les ont toujours. L'aide au logement dépend de chaque commune, et le revenu minimum s'arrête dès que vous avez un emploi.`,
  },
  'gap.fullYear': {
    en: `Politicians' pay for the year is today's monthly pay × 12. But the MP cut only started in July 2026, and the new Prime Minister pay in October 2026, so the real 2026 totals are different.`,
    nl: `Het jaarloon van politici is het huidige maandloon × 12. Maar de verlaging voor parlementsleden begon pas in juli 2026, en het nieuwe loon van de premier in oktober 2026, dus de echte totalen voor 2026 zijn anders.`,
    fr: `La paie annuelle des politiques est le montant mensuel actuel × 12. Mais la baisse des députés n'a commencé qu'en juillet 2026, et la nouvelle paie du Premier ministre en octobre 2026 : les vrais totaux 2026 sont donc différents.`,
  },
  'gap.minPay': {
    en: `What ministers and state secretaries earn (3.5, 2 + MP pay, 3 million Ft) comes from one news report (Telex, September 2026). The Prime Minister sets it and can change it.`,
    nl: `Wat ministers en staatssecretarissen verdienen (Ft 3,5 miljoen, Ft 2 miljoen + parlementsloon, Ft 3 miljoen) komt uit één nieuwsbericht (Telex, september 2026). De premier bepaalt het en kan het wijzigen.`,
    fr: `Ce que gagnent les ministres et secrétaires d'État (3,5, 2 + l'indemnité de député, 3 millions Ft) vient d'un seul article (Telex, septembre 2026). Le Premier ministre la fixe et peut la changer.`,
  },
  'gap.mnb': {
    en: `Central bank governor: Ft 6,854,000 a month, as reported when he was appointed in March 2025. His 2026 pay, after cuts by the bank's supervisory board, isn't confirmed.`,
    nl: `Gouverneur van de centrale bank: Ft 6.854.000 per maand, volgens berichten bij zijn benoeming in maart 2025. Zijn loon in 2026, na verlagingen door de raad van toezicht van de bank, is niet bevestigd.`,
    fr: `Gouverneur de la banque centrale : 6 854 000 Ft par mois, selon la presse à sa nomination en mars 2025. Sa paie 2026, après les baisses décidées par le conseil de surveillance de la banque, n'est pas confirmée.`,
  },
  'gap.pmOld': {
    en: `Viktor Orbán's pay (about 8.1 million Ft a month) is from early 2026, under the old rules. It's shown only to compare.`,
    nl: `Het loon van Viktor Orbán (ongeveer Ft 8,1 miljoen per maand) is van begin 2026, volgens de oude regels. Het staat er alleen ter vergelijking.`,
    fr: `La paie de Viktor Orbán (environ 8,1 millions Ft par mois) date de début 2026, selon les anciennes règles. Elle n'est montrée que pour comparer.`,
  },
  'gap.stateCap': {
    en: `State companies show the legal maximum for base pay (about 3.59 million Ft a month, + up to 20% bonus), not what any named boss is paid. The government can allow more.`,
    nl: `Staatsbedrijven tonen het wettelijke maximum voor het basisloon (ongeveer Ft 3,59 miljoen per maand, + tot 20% bonus), niet wat een bepaalde topman krijgt. De regering kan meer toestaan.`,
    fr: `Les entreprises publiques montrent le maximum légal du salaire de base (environ 3,59 millions Ft par mois, + jusqu'à 20% de prime), pas ce que touche un dirigeant précis. Le gouvernement peut autoriser plus.`,
  },
  'gap.notIncl': {
    en: `The discounts and benefits listed under "What's not included" are left out.`,
    nl: `De kortingen en uitkeringen onder "Wat niet is meegerekend" zijn weggelaten.`,
    fr: `Les réductions et aides listées sous « Ce qui n'est pas inclus » sont laissées de côté.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `A fixed amount for one person per family, whatever its size. You first have to use up unemployment benefit or work with the job centre for a time. Rent help exists only if the town offers it.`,
    nl: `Een vast bedrag voor één persoon per gezin, hoe groot het ook is. Je moet eerst je werkloosheidsuitkering opgebruiken of een tijd met het arbeidsbureau samenwerken. Huurhulp is er alleen als de gemeente ze aanbiedt.`,
    fr: `Un montant fixe pour une seule personne par famille, quelle que soit sa taille. Il faut d'abord épuiser le chômage ou coopérer un temps avec le service de l'emploi. L'aide au loyer n'existe que si la commune la propose.`,
  },
  'social.unemployment': {
    en: `One of the shortest in Europe: one day of benefit per 10 days worked, at most 90 days. It is capped at the minimum wage, so the median wage already hits the cap.`,
    nl: `Een van de kortste in Europa: één dag uitkering per 10 gewerkte dagen, hoogstens 90 dagen. Het maximum is het minimumloon, dus het mediaanloon zit al aan dat plafond.`,
    fr: `L'une des plus courtes d'Europe : un jour d'allocation par 10 jours travaillés, 90 jours au plus. Elle est plafonnée au salaire minimum, donc le salaire médian atteint déjà le plafond.`,
  },
  'social.child': {
    en: `Paid until school ends, at most until 20. The amounts doubled in January 2027, after almost twenty years without a rise. Most family support comes as a tax cut, not counted here.`,
    nl: `Betaald tot het einde van de school, hoogstens tot 20 jaar. De bedragen zijn in januari 2027 verdubbeld, na bijna twintig jaar zonder verhoging. De meeste gezinssteun is een belastingverlaging, die hier niet meetelt.`,
    fr: `Versée jusqu'à la fin de l'école, au plus tard à 20 ans. Les montants ont doublé en janvier 2027, après presque vingt ans sans hausse. L'essentiel de l'aide passe par une baisse d'impôt, non comptée ici.`,
  },
  'social.leave': {
    en: `Shared weeks are the child care fee (GYED) until age 2, capped at 485,800 a month; none are reserved. After that, one parent can get 28,500 a month until age 3. The father gets full pay for 5 working days and 40% for the next 5.`,
    nl: `De gedeelde weken zijn de kinderopvanguitkering (GYED) tot 2 jaar, hoogstens 485.800 per maand; niets is voorbehouden. Daarna kan één ouder 28.500 per maand krijgen tot 3 jaar. De vader krijgt 5 werkdagen vol loon en 40% voor de volgende 5.`,
    fr: `Les semaines partagées sont l'allocation de garde (GYED) jusqu'à 2 ans, plafonnée à 485 800 par mois ; aucune n'est réservée. Ensuite, un parent peut toucher 28 500 par mois jusqu'à 3 ans. Le père reçoit son plein salaire 5 jours ouvrables et 40 % les 5 suivants.`,
  },
  'social.sick': {
    en: `The employer pays 70% for 15 working days a year. After that sickness benefit is 60%, or 50% in hospital or with less than 2 years of insurance, for at most a year and at most 23,133 a day.`,
    nl: `De werkgever betaalt 70% gedurende 15 werkdagen per jaar. Daarna is de ziekte-uitkering 60%, of 50% in het ziekenhuis of met minder dan 2 jaar verzekering, hoogstens een jaar en 23.133 per dag.`,
    fr: `L'employeur paie 70 % pendant 15 jours ouvrables par an. Ensuite l'indemnité est de 60 %, ou 50 % à l'hôpital ou avec moins de 2 ans d'assurance, pendant un an au plus et 23 133 par jour au plus.`,
  },
  'social.pension': {
    en: `The minimum pension needs 20 years of insurance; it rose from 28,500 to 120,000 in January 2027. The floor is the old-age allowance for someone alone without a pension; it is 118,000 from age 75. Women can retire at any age after 40 years of work.`,
    nl: `Het minimumpensioen vraagt 20 verzekeringsjaren; het steeg in januari 2027 van 28.500 naar 120.000. De ondergrens is de ouderdomsuitkering voor een alleenstaande zonder pensioen; ze is 118.000 vanaf 75 jaar. Vrouwen kunnen na 40 jaar werk op elke leeftijd met pensioen.`,
    fr: `La pension minimale demande 20 ans d'assurance ; elle est passée de 28 500 à 120 000 en janvier 2027. Le plancher est l'allocation de vieillesse d'une personne seule sans pension ; elle est de 118 000 dès 75 ans. Les femmes peuvent partir à tout âge après 40 ans de travail.`,
  },
  'social.health': {
    en: `Workers and pensioners are insured; doctor and hospital are free, and patients pay 0 to 75% of covered medicines and the full price of simple painkillers.`,
    nl: `Werkenden en gepensioneerden zijn verzekerd; arts en ziekenhuis zijn gratis, en patiënten betalen 0 tot 75% van vergoede geneesmiddelen en de volle prijs van gewone pijnstillers.`,
    fr: `Les travailleurs et retraités sont assurés ; médecin et hôpital sont gratuits, et les patients paient de 0 à 75 % des médicaments remboursés et le prix plein des antidouleurs simples.`,
  },
};
