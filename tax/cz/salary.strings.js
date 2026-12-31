window.TAX_STRINGS = {
  'benName.home': { en: 'Superdávka, housing', nl: 'Superdávka, wonen', fr: 'Superdávka, logement' },
  'benName.live': { en: 'Superdávka, living costs', nl: 'Superdávka, levensonderhoud', fr: 'Superdávka, vie courante' },
  'benName.kid': { en: 'Superdávka, children', nl: 'Superdávka, kinderen', fr: 'Superdávka, enfants' },
  'benName.job': { en: 'Superdávka, work', nl: 'Superdávka, werk', fr: 'Superdávka, travail' },
  title: { en: `Czech Buying Power`, nl: `Tsjechische koopkracht`, fr: `Pouvoir d'achat en Tchéquie` },
  eyebrow: { en: `Czechia · income year 2026 · employee`, nl: `Tsjechië · inkomstenjaar 2026 · werknemer`, fr: `Tchéquie · revenus 2026 · salarié` },
  'f.eyebrow': { en: `Czechia · income year 2026 · freelancer`, nl: `Tsjechië · inkomstenjaar 2026 · zelfstandige`, fr: `Tchéquie · revenus 2026 · indépendant` },
  eyebrowMinister: { en: `Czechia · income year 2026 · minister`, nl: `Tsjechië · inkomstenjaar 2026 · minister`, fr: `Tchéquie · revenus 2026 · ministre` },
  lead: {
    en: `Every tax on a Czech salary in 2026, from what your employer pays to what you can buy: social and health insurance, income tax with its credits, the child tax bonus, the benefit for low incomes and VAT.`,
    nl: `Alle belastingen op een Tsjechisch loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen: sociale en ziekteverzekering, inkomstenbelasting met haar kortingen, de kinderbonus, de steun voor lage inkomens en btw.`,
    fr: `Tous les prélèvements sur un salaire tchèque en 2026, de ce que paie votre employeur à ce que vous pouvez acheter : assurances sociale et maladie, impôt sur le revenu et ses réductions, bonus pour enfants, aide aux bas revenus et TVA.`,
  },
  'f.lead': {
    en: `Every tax on a Czech freelancer's turnover in 2026, from what your clients pay to what you can buy: social and health insurance, income tax with its discounts, the child tax bonus and VAT.`,
    nl: `Alle belastingen op de omzet van een Tsjechische zelfstandige in 2026, van wat je klanten betalen tot wat jij ermee kunt kopen: sociale en ziekteverzekering, inkomstenbelasting met haar kortingen, de kinderbonus en btw.`,
    fr: `Tous les prélèvements sur le chiffre d'affaires d'un indépendant tchèque en 2026, de ce que paient vos clients à ce que vous pouvez acheter : assurances sociale et maladie, impôt sur le revenu et ses réductions, bonus pour enfants et TVA.`,
  },

  // Inputs panel
  'coupleHint': {
    en: `Married. Each of you is taxed on your own pay, but you choose which parent claims each child's tax discount. If your child is under 3 and one of you earns almost nothing, the other gets an extra tax discount. The benefit for low incomes looks at both your pays together.`,
    nl: `Getrouwd. Ieder betaalt belasting op het eigen loon, maar jullie kiezen welke ouder de belastingkorting voor elk kind krijgt. Is jullie kind jonger dan 3 en verdient een van jullie bijna niets, dan krijgt de ander een extra belastingkorting. De steun voor lage inkomens kijkt naar jullie twee lonen samen.`,
    fr: `Mariés. Chacun est imposé sur ses propres revenus, mais vous choisissez quel parent reçoit la réduction d'impôt pour chaque enfant. Si votre enfant a moins de 3 ans et que l'un de vous ne gagne presque rien, l'autre a une réduction d'impôt en plus. L'aide aux bas revenus regarde vos deux salaires ensemble.`,
  },
  under3: { en: `of which under 3`, nl: `waarvan jonger dan 3`, fr: `dont moins de 3 ans` },
  fewerUnder3: { en: `fewer under 3`, nl: `een kind jonger dan 3 minder`, fr: `un enfant de moins de 3 ans en moins` },
  moreUnder3: { en: `more under 3`, nl: `een kind jonger dan 3 meer`, fr: `un enfant de moins de 3 ans en plus` },
  region: { en: `Region`, nl: `Regio`, fr: `Région` },
  vatStandard: { en: `(Czech standard rate is 21%)`, nl: `(het Tsjechische normale tarief is 21%)`, fr: `(le taux normal tchèque est de 21%)` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.mp': { en: `MP`, nl: `Parlementslid`, fr: `Député` },
  'minRole.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `Pay set by law, taxed like any employee's pay, with social and health insurance. On top comes a tax-free allowance for expenses.`,
    nl: `Loon vastgelegd in de wet, belast zoals elk werknemersloon, met sociale en ziekteverzekering. Daarbovenop komt een belastingvrije onkostenvergoeding.`,
    fr: `Salaire fixé par la loi, imposé comme celui de tout salarié, avec les assurances sociale et maladie. S'y ajoute une indemnité de frais non imposée.`,
  },
  minSalaryHint: {
    en: `Pay for the year set by law, from 1 January 2026. Someone with several offices is only paid for the highest one.`,
    nl: `Loon voor het jaar volgens de wet, vanaf 1 januari 2026. Wie meerdere functies heeft, wordt alleen voor de hoogste betaald.`,
    fr: `Salaire de l'année fixé par la loi, depuis le 1er janvier 2026. Quelqu'un qui a plusieurs fonctions n'est payé que pour la plus haute.`,
  },
  'tip.ministerRules': {
    en: `Czech politicians are paid a base of Kč 106,433, times a number set for each office, rounded up. Yearly raises can't be more than 5%. From January 2026: Prime Minister Kč 308,700 a month, minister Kč 219,300, MP or senator Kč 115,000. It counts as pay from a job: 15% or 23% income tax, social and health insurance, and the same tax discounts as anyone. On top come fixed tax-free amounts for expenses: Kč 39,400 a month for the Prime Minister, Kč 32,000 for a minister, Kč 17,100 for an MP, plus up to Kč 63,900 for MPs' travel (not counted here). A plan to freeze these salaries until 2030 wasn't passed in time, so they rise by about 5% in January 2027.`,
    nl: `Tsjechische politici krijgen een basis van Kč 106.433, maal een getal dat per functie vastligt, naar boven afgerond. Jaarlijkse verhogingen mogen niet meer dan 5% zijn. Vanaf januari 2026: premier Kč 308.700 per maand, minister Kč 219.300, parlementslid of senator Kč 115.000. Het telt als loon uit een job: 15% of 23% inkomstenbelasting, sociale en ziekteverzekering, en dezelfde belastingkortingen als iedereen. Daarbovenop komen vaste belastingvrije bedragen voor onkosten: Kč 39.400 per maand voor de premier, Kč 32.000 voor een minister, Kč 17.100 voor een parlementslid, plus tot Kč 63.900 voor reizen van parlementsleden (hier niet meegeteld). Een plan om deze lonen tot 2030 te bevriezen werd niet op tijd goedgekeurd, dus ze stijgen in januari 2027 met ongeveer 5%.`,
    fr: `Les politiques tchèques touchent une base de 106 433 Kč, multipliée par un nombre fixé pour chaque fonction, arrondie au-dessus. Les hausses annuelles ne peuvent pas dépasser 5%. Depuis janvier 2026 : Premier ministre 308 700 Kč par mois, ministre 219 300 Kč, député ou sénateur 115 000 Kč. C'est un salaire comme un autre : impôt à 15% ou 23%, assurances sociale et maladie, mêmes réductions d'impôt que tout le monde. S'y ajoutent des montants fixes non imposés pour les frais : 39 400 Kč par mois pour le Premier ministre, 32 000 Kč pour un ministre, 17 100 Kč pour un député, plus jusqu'à 63 900 Kč de frais de déplacement des députés (non comptés ici). Un projet de gel de ces salaires jusqu'en 2030 n'a pas été adopté à temps : ils augmentent d'environ 5% en janvier 2027.`,
  },
  'bd.minGross': { en: `Statutory salary`, nl: `Wettelijk loon`, fr: `Salaire légal` },
  'bd.stateCost': { en: `Total paid by the State`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'bd.allow': { en: `+ tax-free expense allowance, not in net pay`, nl: `+ belastingvrije onkostenvergoeding, niet in het nettoloon`, fr: `+ indemnité de frais exonérée, hors salaire net` },
  'tip.minGross': {
    en: a => `The pay for the office set by law, 12 months a year. The tax-free allowance for expenses (${a} a year) is not part of it.`,
    nl: a => `Het loon voor de functie volgens de wet, 12 maanden per jaar. De belastingvrije onkostenvergoeding (${a} per jaar) hoort er niet bij.`,
    fr: a => `Le salaire de la fonction fixé par la loi, 12 mois par an. L'indemnité de frais non imposée (${a} par an) n'en fait pas partie.`,
  },
  'tip.stateCost': {
    en: `Salary + the social and health insurance the State pays on top, as an employer. The tax rates on work and in total are measured against this amount.`,
    nl: `Loon + de sociale en ziekteverzekering die de staat er als werkgever bovenop betaalt. De belasting op arbeid en de totale belasting worden aan dit bedrag afgemeten.`,
    fr: `Salaire + les assurances sociale et maladie que l'État paie en plus, comme employeur. Les taux de prélèvement sur le travail et au total sont calculés sur ce montant.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.mp': { en: `MP or senator`, nl: `Parlementslid of senator`, fr: `Député ou sénateur` },
  'pol.stat.pm': { en: `Pay set by law for 2026, the same for the heads of both houses of parliament`, nl: `Loon volgens de wet voor 2026, hetzelfde voor de voorzitters van beide kamers`, fr: `Salaire fixé par la loi pour 2026, le même pour les présidents des deux chambres` },
  'pol.stat.minister': { en: `Pay set by law for 2026, the same for the deputy heads of both houses`, nl: `Loon volgens de wet voor 2026, hetzelfde voor de ondervoorzitters van beide kamers`, fr: `Salaire fixé par la loi pour 2026, le même pour les vice-présidents des deux chambres` },
  'pol.stat.mp': { en: `Pay set by law for 2026, without extra roles in committees`, nl: `Loon volgens de wet voor 2026, zonder extra functies in commissies`, fr: `Salaire fixé par la loi pour 2026, sans les fonctions en commission` },
  'polTitle.gov': { en: `Other public offices, gross pay`, nl: `Andere openbare ambten, brutoloon`, fr: `Autres fonctions publiques, rémunération brute` },
  'polTitle.corp': { en: `Heads of state-controlled companies, 2025 pay`, nl: `Topmensen van staatsbedrijven, loon 2025`, fr: `Dirigeants d'entreprises contrôlées par l'État, rémunération 2025` },
  'pol.president': { en: `President of the Republic`, nl: `President van de republiek`, fr: `Président de la République` },
  'pol.cnb': { en: `Governor, Czech National Bank`, nl: `Gouverneur, Tsjechische Nationale Bank`, fr: `Gouverneur de la Banque nationale tchèque` },
  'pol.cez': { en: `CEO, ČEZ (70% state-owned)`, nl: `CEO, ČEZ (70% in staatshanden)`, fr: `Directeur général de ČEZ (détenu à 70% par l'État)` },
  polAllow: { en: `Tax-free expense allowance`, nl: `Belastingvrije onkostenvergoeding`, fr: `Indemnité de frais exonérée` },
  'polNote.pm': {
    en: `Taxed like pay from a job, with social and health insurance, and only the basic tax discount everyone gets. The tax-free allowance is added to their net. The head marks the employee salary that leaves the same net pay, for your household. The dot is their real gross pay.`,
    nl: `Belast zoals loon uit een job, met sociale en ziekteverzekering, en alleen de basiskorting die iedereen krijgt. De belastingvrije vergoeding komt bij hun netto. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, voor jouw gezin. Het bolletje is hun echte brutoloon.`,
    fr: `Imposé comme un salaire, avec assurances sociale et maladie, et seulement la réduction de base que tout le monde reçoit. L'indemnité non imposée s'ajoute à leur net. La tête marque le salaire d'un salarié qui donne le même net, pour votre foyer. Le point est leur vrai salaire brut.`,
  },
  'polNote.minister': {
    en: `Taxed like pay from a job, with social and health insurance, and only the basic tax discount everyone gets. The tax-free allowance is added to their net. The head marks the employee salary that leaves the same net pay, for your household. The dot is their real gross pay.`,
    nl: `Belast zoals loon uit een job, met sociale en ziekteverzekering, en alleen de basiskorting die iedereen krijgt. De belastingvrije vergoeding komt bij hun netto. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, voor jouw gezin. Het bolletje is hun echte brutoloon.`,
    fr: `Imposé comme un salaire, avec assurances sociale et maladie, et seulement la réduction de base que tout le monde reçoit. L'indemnité non imposée s'ajoute à leur net. La tête marque le salaire d'un salarié qui donne le même net, pour votre foyer. Le point est leur vrai salaire brut.`,
  },
  'polNote.mp': {
    en: `Taxed like pay from a job, with social and health insurance. The fixed Kč 17,100 allowance is added to their net. Travel money and the budgets for an office and assistants are not. The head marks the employee salary that leaves the same net pay.`,
    nl: `Belast zoals loon uit een job, met sociale en ziekteverzekering. De vaste vergoeding van Kč 17.100 komt bij hun netto. Reisgeld en de budgetten voor kantoor en medewerkers niet. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert.`,
    fr: `Imposé comme un salaire, avec assurances sociale et maladie. L'indemnité fixe de 17 100 Kč s'ajoute à leur net. Pas les frais de déplacement ni les budgets de bureau et d'assistants. La tête marque le salaire d'un salarié qui donne le même net.`,
  },
  'polTipNote.president': {
    en: `Kč 383,200 a month from January 2026, plus a tax-free allowance of Kč 250,200 a month (not counted).`,
    nl: `Kč 383.200 per maand vanaf januari 2026, plus een belastingvrije vergoeding van Kč 250.200 per maand (niet meegeteld).`,
    fr: `383 200 Kč par mois depuis janvier 2026, plus une indemnité non imposée de 250 200 Kč par mois (non comptée).`,
  },
  'polTipNote.cnb': {
    en: `Kč 782,463 a month before tax, bonuses included, from Hlídač státu. After tax that fits the 6.85 million Kč the central bank reported as net pay for 2025.`,
    nl: `Kč 782.463 per maand vóór belasting, bonussen inbegrepen, volgens Hlídač státu. Na belasting klopt dat met de Kč 6,85 miljoen die de centrale bank als nettoloon voor 2025 meldde.`,
    fr: `782 463 Kč par mois avant impôt, primes comprises, d'après Hlídač státu. Après impôt, cela correspond aux 6,85 millions Kč nets déclarés par la banque centrale pour 2025.`,
  },
  'polTipNote.cez': {
    en: `Over 53 million Kč in total for 2025, bonuses included, from ČEZ's report on what its board members earn.`,
    nl: `Meer dan Kč 53 miljoen in totaal voor 2025, bonussen inbegrepen, uit het verslag van ČEZ over wat zijn bestuurders verdienen.`,
    fr: `Plus de 53 millions Kč au total pour 2025, primes comprises, d'après le rapport de ČEZ sur ce que gagnent ses dirigeants.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Pay is per year, shown on the chart as the year's pay ÷ 12. The Prime Minister, ministers and MPs sit where an employee would take home the same net pay, allowance included. The others sit at their gross pay. Source: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Het loon is per jaar, op de grafiek als jaarloon ÷ 12. De premier, ministers en parlementsleden staan waar een werknemer hetzelfde netto zou overhouden, vergoeding inbegrepen. De anderen staan op hun brutoloon. Bron: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. La rémunération est annuelle, placée sur le graphique en montant de l'année ÷ 12. Le Premier ministre, les ministres et les députés sont placés là où un salarié toucherait le même net, indemnité comprise. Les autres sont à leur brut. Source : ${links}.`,
  },
  'src.pol.pm': { en: `e15: politicians' pay 2026`, nl: `e15: lonen van politici 2026`, fr: `e15 : salaires des politiques 2026` },
  'src.pol.minister': { en: `e15: politicians' pay 2026`, nl: `e15: lonen van politici 2026`, fr: `e15 : salaires des politiques 2026` },
  'src.pol.mp': { en: `e15: politicians' pay 2026`, nl: `e15: lonen van politici 2026`, fr: `e15 : salaires des politiques 2026` },
  'src.pol.president': { en: `e15: politicians' pay 2026`, nl: `e15: lonen van politici 2026`, fr: `e15 : salaires des politiques 2026` },
  'src.pol.cnb': { en: `Seznam Zprávy: ČNB pay 2025`, nl: `Seznam Zprávy: lonen ČNB 2025`, fr: `Seznam Zprávy : rémunérations ČNB 2025` },
  'src.pol.cez': { en: `Seznam Zprávy: ČEZ board pay 2025`, nl: `Seznam Zprávy: bestuurslonen ČEZ 2025`, fr: `Seznam Zprávy : rémunérations du directoire ČEZ 2025` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Chart zones
  'zone.healthMin': { en: `Minimum health insurance`, nl: `Minimale ziekteverzekering`, fr: `Assurance maladie minimum` },
  'zoneTitle.healthMin': { en: z => `Why does a raise cost more from ${z.from}?`, nl: z => `Waarom kost opslag meer vanaf ${z.from}?`, fr: z => `Pourquoi une hausse coûte-t-elle plus à partir de ${z.from} ?` },
  'zoneBody.healthMin': {
    en: (z, min, rate) => `Health insurance is always due on at least the minimum wage of ${min} a month. If you earn less, for example part-time, you pay ${rate} yourself on what is missing. So below ${min}, a raise adds no health insurance: it only replaces that top-up. Above it, each extra crown pays health insurance again, half as much for you as for your employer.`,
    nl: (z, min, rate) => `Ziekteverzekering is altijd verschuldigd op minstens het minimumloon van ${min} per maand. Verdien je minder, bijvoorbeeld deeltijds, dan betaal je zelf ${rate} op wat ontbreekt. Onder ${min} komt er bij opslag dus geen ziekteverzekering bij: ze vervangt alleen die bijbetaling. Daarboven betaalt elke extra kroon weer ziekteverzekering, half zoveel voor jou als voor je werkgever.`,
    fr: (z, min, rate) => `L'assurance maladie est toujours due sur au moins le salaire minimum de ${min} par mois. Si vous gagnez moins, par exemple à temps partiel, vous payez vous-même ${rate} sur ce qui manque. Sous ${min}, une hausse n'ajoute donc pas d'assurance maladie : elle remplace ce complément. Au-delà, chaque couronne en plus paie de nouveau l'assurance maladie, deux fois moins pour vous que pour votre employeur.`,
  },
  'zone.live': { en: `Living costs help shrinks`, nl: `Steun levensonderhoud krimpt`, fr: `L'aide de base baisse` },
  'zoneTitle.live': { en: z => `Why do you keep so little up to ${z.to}?`, nl: z => `Waarom hou je zo weinig over tot ${z.to}?`, fr: z => `Pourquoi garde-t-on si peu jusqu'à ${z.to} ?` },
  'zoneBody.live': {
    en: (z, live, home, job) => `Below ${z.to}${z.per}, the superdávka helps pay for food and other basics. Each extra crown you take home lowers that part by ${live} of a crown, and the housing part by ${home}. The work part gives ${job} back, so you lose about 60 hellers of each crown, on top of insurance and tax.`,
    nl: (z, live, home, job) => `Onder ${z.to}${z.per} helpt de superdávka met eten en andere basiskosten. Elke extra netto kroon verlaagt dat deel met ${live} van een kroon, en het deel voor wonen met ${home}. Het deel voor werk geeft ${job} terug, dus je verliest zo'n 60 heller per kroon, bovenop verzekeringen en belasting.`,
    fr: (z, live, home, job) => `Sous ${z.to}${z.per}, la superdávka aide à payer la nourriture et les autres besoins de base. Chaque couronne nette en plus réduit cette part de ${live} d'une couronne, et la part logement de ${home}. La part travail en rend ${job} : vous perdez donc environ 60 haléřs par couronne, en plus des assurances et de l'impôt.`,
  },
  'zone.kidUp': { en: `Child part doubles`, nl: `Deel voor kinderen verdubbelt`, fr: `La part enfants double` },
  'zoneTitle.kidUp': { en: z => `Why does earning more suddenly help at ${z.from}?`, nl: z => `Waarom levert meer verdienen plots iets op bij ${z.from}?`, fr: z => `Pourquoi gagner plus aide-t-il soudain à ${z.from} ?` },
  'zoneBody.kidUp': {
    en: (z, low, full, sum) => `Once your household no longer needs help with basic living costs, the superdávka's child part goes from ${low} to ${full} a month per child. That is ${sum} more at once. For a short stretch after that, the work part also grows faster than the housing part shrinks.`,
    nl: (z, low, full, sum) => `Zodra je gezin geen hulp voor levensonderhoud meer nodig heeft, gaat het kinderdeel van de superdávka van ${low} naar ${full} per maand per kind. Dat is ${sum} in één keer erbij. Kort daarna groeit het deel voor werk ook sneller dan het deel voor wonen krimpt.`,
    fr: (z, low, full, sum) => `Quand votre foyer n'a plus besoin d'aide pour la vie quotidienne, la part enfants de la superdávka passe de ${low} à ${full} par mois et par enfant. Cela fait ${sum} de plus d'un coup. Juste après, la part travail monte aussi plus vite que la part logement ne baisse.`,
  },
  'zone.grow': { en: `Work part grows`, nl: `Deel voor werk groeit`, fr: `La part travail monte` },
  'zoneTitle.grow': { en: z => `Why is a raise worth more from ${z.from}?`, nl: z => `Waarom is meer omzet hier meer waard vanaf ${z.from}?`, fr: z => `Pourquoi gagner plus rapporte-t-il davantage dès ${z.from} ?` },
  'zoneBody.grow': {
    en: (z, floor, job) => `The office counts a full-time freelancer as taking home at least ${floor} a month, even if it is less. So the housing and child parts of the superdávka don't shrink here. The work part looks at what you really earn, and adds ${job} of each extra crown.`,
    nl: (z, floor, job) => `Het arbeidsbureau rekent voor een voltijdse zelfstandige met minstens ${floor} netto per maand, ook als het minder is. De delen voor wonen en kinderen van de superdávka krimpen hier dus niet. Het deel voor werk kijkt naar wat je echt verdient, en legt er ${job} van elke extra kroon bij.`,
    fr: (z, floor, job) => `Le bureau du travail compte pour un indépendant à plein temps au moins ${floor} nets par mois, même s'il gagne moins. Les parts logement et enfants de la superdávka ne baissent donc pas ici. La part travail regarde ce que vous gagnez vraiment, et ajoute ${job} de chaque couronne en plus.`,
  },
  'zone.fade': { en: `Superdávka runs out`, nl: `De superdávka loopt af`, fr: `La superdávka s'épuise` },
  'zoneTitle.fade': { en: z => `Why does a raise bring so little up to ${z.to}?`, nl: z => `Waarom levert opslag zo weinig op tot ${z.to}?`, fr: z => `Pourquoi une hausse rapporte-t-elle si peu jusqu'à ${z.to} ?` },
  'zoneBody.fade': {
    en: (z, on, two, own, home, more, gone) => `Your household gets the superdávka here, and it shrinks as you take home more. ${on.home ? `The housing part loses ${home} of each extra crown, then ${more}.` : ''}${on.job ? ` The work part shrinks${on.home ? ' at the same time' : ''}.` : ''}${on.kid ? ` The child part shrinks once you take home more than three times the living minimum.` : ''} You pay insurance and income tax on that same crown, and nobody caps the total. At the worst point, a raise loses ${z.peak}.${two ? " Your partner's pay counts too, so the zone starts at a lower pay for you." : ''}${gone.length ? ` ${gone.map(([p, at], i) => `${i ? 'the' : 'The'} ${{ job: 'work', kid: 'child', home: 'housing' }[p]} part is gone at about ${at}`).join(', ')}.` : ''}${own || !on.home ? '' : ' Higher rents make the zone longer.'} Past ${z.to}${z.per} the benefit is gone, and you keep a normal share of each raise again.`,
    nl: (z, on, two, own, home, more, gone) => `Je gezin krijgt hier de superdávka, en die krimpt als je netto meer overhoudt. ${on.home ? `Het deel voor wonen verliest ${home} van elke extra kroon, daarna ${more}.` : ''}${on.job ? ` Het deel voor werk krimpt${on.home ? ' tegelijk' : ''}.` : ''}${on.kid ? ` Het deel voor kinderen krimpt zodra jullie netto meer dan drie keer het bestaansminimum overhouden.` : ''} Op diezelfde kroon betaal je ook verzekeringen en inkomstenbelasting, en niemand begrenst het totaal. Op het ergste punt gaat ${z.peak} van een opslag verloren.${two ? ' Het loon van je partner telt mee, dus de zone begint voor jou bij een lager loon.' : ''}${gone.length ? ` ${gone.map(([p, at], i) => `${i ? 'het' : 'Het'} deel voor ${{ job: 'werk', kid: 'kinderen', home: 'wonen' }[p]} is weg rond ${at}`).join(', ')}.` : ''}${own || !on.home ? '' : ' Hogere huren maken de zone langer.'} Voorbij ${z.to}${z.per} is de steun weg, en hou je weer een normaal deel van elke opslag.`,
    fr: (z, on, two, own, home, more, gone) => `Votre foyer touche ici la superdávka, qui baisse quand votre net augmente. ${on.home ? `La part logement perd ${home} de chaque couronne en plus, puis ${more}.` : ''}${on.job ? ` La part travail baisse${on.home ? ' en même temps' : ''}.` : ''}${on.kid ? ` La part enfants baisse dès que votre net dépasse trois fois le minimum vital.` : ''} Sur cette même couronne, vous payez aussi les assurances et l'impôt, et rien ne plafonne le total. Au pire endroit, une hausse perd ${z.peak}.${two ? ' Le salaire de votre partenaire compte aussi, la zone commence donc plus bas pour vous.' : ''}${gone.length ? ` ${gone.map(([p, at], i) => `${i ? 'la' : 'La'} part ${{ job: 'travail', kid: 'enfants', home: 'logement' }[p]} disparaît vers ${at}`).join(', ')}.` : ''}${own || !on.home ? '' : ' Des loyers plus élevés allongent la zone.'} Après ${z.to}${z.per}, l'aide a disparu, et vous gardez de nouveau une part normale de chaque hausse.`,
  },
  'zone.jobLost': { en: `Work part lost`, nl: `Deel voor werk weg`, fr: `Part travail perdue` },
  'zoneTitle.jobLost': { en: z => `What is lost at ${z.from}?`, nl: z => `Wat valt weg bij ${z.from}?`, fr: z => `Que perd-on à ${z.from} ?` },
  'zoneBody.jobLost': {
    en: (z, lost) => `The work part of the superdávka is only paid next to another part. At this point your household loses the last crown of the housing part, and the whole work part goes with it: ${lost} a month at once.`,
    nl: (z, lost) => `Het deel voor werk van de superdávka wordt alleen betaald naast een ander deel. Op dit punt verliest je gezin de laatste kroon van het deel voor wonen, en daarmee verdwijnt ook het hele deel voor werk: ${lost} per maand in één keer.`,
    fr: (z, lost) => `La part travail de la superdávka n'est versée qu'avec une autre part. Ici, votre foyer perd la dernière couronne de la part logement, et toute la part travail part avec : ${lost} par mois d'un coup.`,
  },
  'zone.taxStart': { en: `Income tax starts`, nl: `Inkomstenbelasting begint`, fr: `Début de l'impôt` },
  'zoneTitle.taxStart': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.taxStart': {
    en: (z, credit, spouse, fl, rate) => `${spouse ? 'The basic tax discount and the one for your spouse take' : 'The basic tax discount takes'} ${credit} a year off your income tax. Up to this point that wipes it out. From here on, each extra crown ${fl ? 'of taxable profit ' : ''}pays ${rate}.`,
    nl: (z, credit, spouse, fl, rate) => `${spouse ? 'De basiskorting en die voor je partner halen samen' : 'De basiskorting haalt'} ${credit} per jaar van je inkomstenbelasting af. Tot dit punt blijft er niets over. Vanaf hier betaalt elke extra kroon ${fl ? 'belastbare winst ' : ''}${rate}.`,
    fr: (z, credit, spouse, fl, rate) => `${spouse ? 'La réduction de base et celle pour votre conjoint enlèvent' : 'La réduction de base enlève'} ${credit} par an à votre impôt. Jusqu'ici, il n'en reste rien. À partir d'ici, chaque couronne ${fl ? 'de bénéfice imposable ' : ''}en plus paie ${rate}.`,
  },
  'zone.bonus': { en: `Child bonus unlocked`, nl: `Kinderbonus vrijgespeeld`, fr: `Bonus enfants débloqué` },
  'zoneTitle.bonus': { en: z => `Why the drop just before ${z.to}?`, nl: z => `Waarom de daling net voor ${z.to}?`, fr: z => `Pourquoi la chute juste avant ${z.to} ?` },
  'zoneBody.bonus': {
    en: (z, kids, min, fl) => `The children's tax discount (${kids} a year) can be paid out in cash, but only if you ${fl ? 'invoice' : 'earn'} at least ${min} over the year, six minimum wages. The raise that takes you past that line brings in the whole bonus at once, so it leaves you far more than the raise itself.`,
    nl: (z, kids, min, fl) => `De belastingkorting voor kinderen (${kids} per jaar) kan uitbetaald worden, maar alleen als je over het jaar minstens ${min} ${fl ? 'factureert' : 'verdient'}, zes minimumlonen. De stap die je over die grens brengt, levert de hele bonus in één keer op: je houdt er veel meer aan over dan de stap zelf.`,
    fr: (z, kids, min, fl) => `La réduction pour enfants (${kids} par an) peut être versée en argent, mais seulement si vous ${fl ? 'facturez' : 'gagnez'} au moins ${min} sur l'année, soit six salaires minimums. La hausse qui vous fait passer cette limite apporte tout le bonus d'un coup : il vous reste bien plus que la hausse elle-même.`,
  },
  'zone.spouseLost': { en: `Spouse discount lost`, nl: `Partnerkorting weg`, fr: `Réduction conjoint perdue` },
  'zoneTitle.spouseLost': { en: z => `What is lost at ${z.from}?`, nl: z => `Wat valt weg bij ${z.from}?`, fr: z => `Que perd-on à ${z.from} ?` },
  'zoneBody.spouseLost': {
    en: (z, lost, lim) => `With a child under 3, your spouse gets a tax discount as long as you make at most ${lim} a year. One crown more and it is gone: the household pays ${lost} more tax a year.`,
    nl: (z, lost, lim) => `Met een kind onder 3 krijgt je partner een belastingkorting zolang jij hoogstens ${lim} per jaar binnenhaalt. Eén kroon meer en ze is weg: het gezin betaalt ${lost} meer belasting per jaar.`,
    fr: (z, lost, lim) => `Avec un enfant de moins de 3 ans, votre conjoint a une réduction d'impôt tant que vous touchez au plus ${lim} par an. Une couronne de plus et elle disparaît : le foyer paie ${lost} d'impôt en plus par an.`,
  },
  'zone.top': { en: `23% rate`, nl: `Tarief 23%`, fr: `Taux de 23%` },
  'zoneTitle.top': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.top': {
    en: (z, top, low, high, fl) => `Once your ${fl ? 'taxable profit' : 'gross pay'} passes ${top} a year (36 average monthly wages), income tax on each extra crown goes from ${low} to ${high}. What you earn below that stays at ${low}.`,
    nl: (z, top, low, high, fl) => `Zodra ${fl ? 'je belastbare winst' : 'je brutoloon'} boven ${top} per jaar komt (36 gemiddelde maandlonen), gaat de inkomstenbelasting op elke extra kroon van ${low} naar ${high}. Wat eronder ligt, blijft aan ${low}.`,
    fr: (z, top, low, high, fl) => `Quand votre ${fl ? 'bénéfice imposable' : 'salaire brut'} dépasse ${top} par an (36 salaires mensuels moyens), l'impôt sur chaque couronne en plus passe de ${low} à ${high}. Ce que vous gagnez en dessous reste à ${low}.`,
  },
  'zone.cap': { en: `Social insurance stops`, nl: `Sociale verzekering stopt`, fr: `Fin de l'assurance sociale` },
  'zoneTitle.cap': { en: z => `Why does the tax on a raise fall at ${z.from}?`, nl: z => `Waarom daalt de belasting op opslag bij ${z.from}?`, fr: z => `Pourquoi le taux sur une hausse baisse-t-il à ${z.from} ?` },
  'zoneBody.cap': {
    en: (z, cap, fl) => `Social insurance is only due on ${cap} a year (48 average monthly wages). ${fl ? 'Your base for it reaches that limit here.' : 'Past that, neither you nor your employer pays it.'} Only health insurance and income tax are left on each extra crown.`,
    nl: (z, cap, fl) => `Sociale verzekering is maar verschuldigd op ${cap} per jaar (48 gemiddelde maandlonen). ${fl ? 'Je berekeningsbasis bereikt die grens hier.' : 'Daarboven betalen jij en je werkgever ze niet meer.'} Op elke extra kroon blijven alleen ziekteverzekering en inkomstenbelasting over.`,
    fr: (z, cap, fl) => `L'assurance sociale n'est due que sur ${cap} par an (48 salaires mensuels moyens). ${fl ? 'Votre base de calcul atteint cette limite ici.' : 'Au-delà, ni vous ni votre employeur ne la payez.'} Il ne reste que l'assurance maladie et l'impôt sur chaque couronne en plus.`,
  },
  'zone.flMin': { en: `Minimum insurance paid`, nl: `Minimumbijdragen betaald`, fr: `Cotisations minimales payées` },
  'zoneTitle.flMin': { en: z => `Why does everything go to insurance up to ${z.from}?`, nl: z => `Waarom gaat alles tot ${z.from} naar verzekeringen?`, fr: z => `Pourquoi tout part en cotisations jusqu'à ${z.from} ?` },
  'zoneBody.flMin': {
    en: (z, min) => `If freelancing is your main work, you owe at least ${min} a month in social and health insurance, even with no client. Your first invoices only pay for that. After this point you keep what you add, until income tax starts.`,
    nl: (z, min) => `Is zelfstandig werk je hoofdactiviteit, dan ben je minstens ${min} per maand aan sociale en ziekteverzekering verschuldigd, zelfs zonder klanten. Je eerste facturen dienen alleen daarvoor. Voorbij dit punt hou je wat erbij komt, tot de inkomstenbelasting begint.`,
    fr: (z, min) => `Si c'est votre activité principale, vous devez au moins ${min} par mois d'assurances sociale et maladie, même sans client. Vos premières factures ne servent qu'à cela. Après ce point, vous gardez ce qui s'ajoute, jusqu'au début de l'impôt.`,
  },
  'zone.flatFee': { en: `Flat payment covered`, nl: `Vast bedrag betaald`, fr: `Forfait couvert` },
  'zoneTitle.flatFee': { en: z => `Why does the rate drop to nothing at ${z.from}?`, nl: z => `Waarom valt het tarief weg bij ${z.from}?`, fr: z => `Pourquoi le taux tombe-t-il à zéro à ${z.from} ?` },
  'zoneBody.flatFee': {
    en: (z, fee) => `The flat-rate tax is one payment of ${fee} a month, whatever you invoice. Your first invoices pay for it. Everything after that is yours, up to the yearly turnover limit of the scheme.`,
    nl: (z, fee) => `De forfaitaire belasting is één betaling van ${fee} per maand, wat je ook factureert. Je eerste facturen betalen die. Alles daarna is voor jou, tot de jaarlijkse omzetgrens van het stelsel.`,
    fr: (z, fee) => `L'impôt forfaitaire est un paiement unique de ${fee} par mois, quoi que vous facturiez. Vos premières factures le paient. Tout le reste est à vous, jusqu'à la limite annuelle de chiffre d'affaires du régime.`,
  },
  'zone.socMin': { en: `Above minimum social`, nl: `Boven sociaal minimum`, fr: `Au-delà du minimum social` },
  'zoneTitle.socMin': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.socMin': {
    en: (z, min, rate, share) => `Below this point you pay the minimum social insurance of ${min} a month, whatever you invoice. From here on, the real calculation gives more: ${rate} of ${share} of your taxable profit. So each extra crown now costs social insurance too.`,
    nl: (z, min, rate, share) => `Onder dit punt betaal je de minimale sociale verzekering van ${min} per maand, wat je ook factureert. Vanaf hier geeft de echte berekening meer: ${rate} van ${share} van je belastbare winst. Elke extra kroon kost nu dus ook sociale verzekering.`,
    fr: (z, min, rate, share) => `Avant ce point, vous payez l'assurance sociale minimale de ${min} par mois, quoi que vous facturiez. À partir d'ici, le vrai calcul donne plus : ${rate} de ${share} de votre bénéfice imposable. Chaque couronne en plus coûte donc aussi de l'assurance sociale.`,
  },
  'zone.hlthMin': { en: `Above minimum health`, nl: `Boven minimum ziekte`, fr: `Au-delà du minimum maladie` },
  'zoneTitle.hlthMin': { en: z => `Why a small step at ${z.from}?`, nl: z => `Waarom een kleine sprong bij ${z.from}?`, fr: z => `Pourquoi une petite marche à ${z.from} ?` },
  'zoneBody.hlthMin': {
    en: (z, min, rate, share) => `Same story for health insurance: ${min} a month is the minimum. From here on, ${rate} of ${share} of your taxable profit is more than that, so it grows with your turnover.`,
    nl: (z, min, rate, share) => `Hetzelfde verhaal voor de ziekteverzekering: ${min} per maand is het minimum. Vanaf hier is ${rate} van ${share} van je belastbare winst meer dan dat, dus ze groeit mee met je omzet.`,
    fr: (z, min, rate, share) => `Même chose pour l'assurance maladie : ${min} par mois est le minimum. À partir d'ici, ${rate} de ${share} de votre bénéfice imposable dépasse ce montant, donc elle augmente avec votre chiffre d'affaires.`,
  },
  'zone.expCap': { en: `Flat expenses run out`, nl: `Forfaitaire kosten op`, fr: `Frais forfaitaires au maximum` },
  'zoneTitle.expCap': { en: z => `Why the big step at ${z.from}?`, nl: z => `Waarom de grote sprong bij ${z.from}?`, fr: z => `Pourquoi la grande marche à ${z.from} ?` },
  'zoneBody.expCap': {
    en: (z, max, share) => `Flat-rate expenses are ${share} of your turnover, but never more than ${max} a year. Up to here, only part of each invoice is taxed. Past this point the whole invoice counts as profit for income tax and insurance.`,
    nl: (z, max, share) => `Forfaitaire kosten zijn ${share} van je omzet, maar nooit meer dan ${max} per jaar. Tot hier wordt maar een deel van elke factuur belast. Voorbij dit punt telt de hele factuur als winst voor inkomstenbelasting en verzekeringen.`,
    fr: (z, max, share) => `Les frais forfaitaires sont de ${share} du chiffre d'affaires, mais jamais plus de ${max} par an. Jusqu'ici, seule une partie de chaque facture est imposée. Au-delà, toute la facture compte comme bénéfice pour l'impôt et les assurances.`,
  },

  // Freelance
  'fl.vydaje': { en: `60% flat expenses`, nl: `60% forfaitaire kosten`, fr: `60% de frais forfaitaires` },
  'fl.pausal': { en: `Flat-rate tax`, nl: `Forfaitaire belasting`, fr: `Impôt forfaitaire` },
  'flHint.vydaje': {
    en: `Sole trader (OSVČ) as your main work. 60% of turnover counts as expenses, without receipts (výdajový paušál).`,
    nl: `Zelfstandige (OSVČ) in hoofdberoep. 60% van de omzet telt als kosten, zonder bewijsstukken (výdajový paušál).`,
    fr: `Indépendant (OSVČ) à titre principal. 60% du chiffre d'affaires compte comme frais, sans justificatifs (výdajový paušál).`,
  },
  'flTip.vydaje': {
    en: `For most trades that need a trade licence, consulting and IT included. You pay income tax, social and health insurance on the 40% that is left, with minimum amounts for both insurances. You keep your tax discounts. The 60% stops growing at Kč 1,200,000 of expenses, so at a turnover of 2 million Kč.`,
    nl: `Voor de meeste beroepen met een handelsvergunning, ook advies en IT. Je betaalt inkomstenbelasting, sociale en ziekteverzekering op de 40% die overblijft, met een minimum voor beide verzekeringen. Je houdt je belastingkortingen. De 60% groeit niet meer vanaf Kč 1.200.000 kosten, dus bij een omzet van Kč 2 miljoen.`,
    fr: `Pour la plupart des métiers soumis à licence, conseil et informatique compris. Vous payez l'impôt et les assurances sociale et maladie sur les 40% restants, avec un minimum pour les deux assurances. Vous gardez vos réductions d'impôt. Les 60% n'augmentent plus au-delà de 1 200 000 Kč de frais, donc à 2 millions Kč de chiffre d'affaires.`,
  },
  'flHint.pausal': {
    en: `First band of the paušální daň: Kč 9,162 a month for tax and insurance together, up to 1.5 million Kč a year.`,
    nl: `Eerste schijf van de paušální daň: Kč 9.162 per maand voor belasting en verzekeringen samen, tot Kč 1,5 miljoen per jaar.`,
    fr: `Première tranche de la paušální daň : 9 162 Kč par mois pour l'impôt et les assurances, jusqu'à 1,5 million Kč par an.`,
  },
  'flTip.pausal': {
    en: `One payment replaces income tax, social and health insurance, and there is no tax return. You lose every tax discount, also for children, but your spouse can still claim them. You can't be registered for VAT or have a normal job next to it. The limit is 1.5 million Kč if at least 75% of your turnover allows 60% or 80% flat expenses, otherwise 1 million. The payment was Kč 9,984 until June 2026, then cut back to January.`,
    nl: `Eén betaling vervangt inkomstenbelasting, sociale en ziekteverzekering, en je doet geen aangifte. Je verliest alle belastingkortingen, ook voor kinderen, maar je partner kan die nog krijgen. Je mag niet btw-plichtig zijn en er geen gewone job naast hebben. De grens is Kč 1,5 miljoen als minstens 75% van je omzet recht geeft op 60% of 80% forfaitaire kosten, anders 1 miljoen. De betaling was Kč 9.984 tot juni 2026 en is daarna verlaagd, met terugwerking tot januari.`,
    fr: `Un seul paiement remplace l'impôt et les assurances sociale et maladie, sans déclaration. Vous perdez toutes les réductions d'impôt, enfants compris, mais votre conjoint peut encore les demander. Il ne faut ni être assujetti à la TVA, ni avoir un emploi salarié à côté. La limite est de 1,5 million Kč si au moins 75% du chiffre d'affaires donne droit à 60% ou 80% de frais forfaitaires, sinon 1 million. Le paiement était de 9 984 Kč jusqu'en juin 2026, puis il a été baissé avec effet depuis janvier.`,
  },
  'comp.sf': { en: `Social insurance`, nl: `Sociale verzekering`, fr: `Assurance sociale` },
  'comp.sh': { en: `Health insurance`, nl: `Ziekteverzekering`, fr: `Assurance maladie` },
  'bd.exp': { en: `Flat-rate expenses`, nl: `Forfaitaire kosten`, fr: `Frais forfaitaires` },
  'bd.flTaxable': { en: `Taxable profit`, nl: `Belastbare winst`, fr: `Bénéfice imposable` },
  'bd.eeTop': { en: `Health insurance top-up`, nl: `Bijbetaling ziekteverzekering`, fr: `Complément d'assurance maladie` },
  'tip.eeTop': {
    en: (min, rate) => `Health insurance is due on at least the minimum wage of ${min} a month. If you earn less, you pay ${rate} on what is missing, your employer's share included. It doesn't apply to people the State insures, such as students, pensioners and parents on parental allowance.`,
    nl: (min, rate) => `Ziekteverzekering is verschuldigd op minstens het minimumloon van ${min} per maand. Verdien je minder, dan betaal je ${rate} op wat ontbreekt, ook het deel van je werkgever. Het geldt niet voor wie door de staat verzekerd is, zoals studenten, gepensioneerden en ouders met een ouderschapsuitkering.`,
    fr: (min, rate) => `L'assurance maladie est due sur au moins le salaire minimum de ${min} par mois. Si vous gagnez moins, vous payez ${rate} sur ce qui manque, part de l'employeur comprise. Cela ne vaut pas pour les personnes assurées par l'État : étudiants, retraités, parents touchant l'allocation parentale.`,
  },
  'tip.exp': {
    en: (share, max, at) => `${share} of your turnover counts as expenses. You don't need receipts and it doesn't matter what you really spent. The most you can take off is ${max} a year, reached at a turnover of ${at}.`,
    nl: (share, max, at) => `${share} van je omzet telt als kosten. Je hebt geen bewijsstukken nodig en wat je echt uitgaf, maakt niet uit. Je mag hoogstens ${max} per jaar aftrekken, bereikt bij een omzet van ${at}.`,
    fr: (share, max, at) => `${share} de votre chiffre d'affaires compte comme frais. Pas besoin de justificatifs, et vos vraies dépenses n'entrent pas en compte. Le maximum est de ${max} par an, atteint à ${at} de chiffre d'affaires.`,
  },
  'tip.flTaxable': { en: `What is left after the flat-rate expenses. Income tax and both insurances start from here. The insurance you pay isn't taken off.`, nl: `Wat overblijft na de forfaitaire kosten. Inkomstenbelasting en beide verzekeringen vertrekken hiervan. De verzekeringen die je betaalt, gaan er niet af.`, fr: `Ce qui reste après les frais forfaitaires. L'impôt et les deux assurances partent de là. Les assurances que vous payez ne sont pas déduites.` },
  'tip.sf': {
    en: (rate, share, min, cap) => `${rate} (28% pension, 1.2% job-seeker programs) of ${share} of your taxable profit. At least ${min} a month, and only on a base up to ${cap} a year. Sick pay insurance is optional and isn't counted.`,
    nl: (rate, share, min, cap) => `${rate} (28% pensioen, 1,2% hulp voor werkzoekenden) van ${share} van je belastbare winst. Minstens ${min} per maand, en alleen op een basis tot ${cap} per jaar. De verzekering voor ziekte-uitkeringen is vrijwillig en telt niet mee.`,
    fr: (rate, share, min, cap) => `${rate} (28% retraite, 1,2% aide aux demandeurs d'emploi) de ${share} de votre bénéfice imposable. Au moins ${min} par mois, et seulement sur une base allant jusqu'à ${cap} par an. L'assurance pour indemnités maladie est facultative et n'est pas comptée.`,
  },
  'tip.sh': {
    en: (rate, share, min) => `${rate} of ${share} of your taxable profit, with a minimum of ${min} a month and no upper limit.`,
    nl: (rate, share, min) => `${rate} van ${share} van je belastbare winst, met een minimum van ${min} per maand en zonder bovengrens.`,
    fr: (rate, share, min) => `${rate} de ${share} de votre bénéfice imposable, avec un minimum de ${min} par mois et sans plafond.`,
  },
  'tip.sfPausal': {
    en: a => `Part of the flat payment: ${a} a month, the minimum social insurance plus 15%.`,
    nl: a => `Deel van de vaste betaling: ${a} per maand, de minimale sociale verzekering plus 15%.`,
    fr: a => `Une partie du forfait : ${a} par mois, soit l'assurance sociale minimale plus 15%.`,
  },
  'tip.shPausal': {
    en: a => `Part of the flat payment: ${a} a month, the minimum health insurance.`,
    nl: a => `Deel van de vaste betaling: ${a} per maand, de minimale ziekteverzekering.`,
    fr: a => `Une partie du forfait : ${a} par mois, soit l'assurance maladie minimale.`,
  },
  'tip.irPausal': {
    en: a => `Income tax is a fixed ${a} a month in the first band. No tax discount applies to it.`,
    nl: a => `De inkomstenbelasting is een vast bedrag van ${a} per maand in de eerste schijf. Er geldt geen enkele belastingkorting op.`,
    fr: a => `L'impôt est un montant fixe de ${a} par mois dans la première tranche. Aucune réduction d'impôt ne s'y applique.`,
  },
  'tip.flIrM': {
    en: top => `15% of your taxable profit up to ${top} a year, 23% above. Shown before the children's tax discount, which has its own line.`,
    nl: top => `15% van je belastbare winst tot ${top} per jaar, 23% daarboven. Getoond vóór de belastingkorting voor kinderen, die een eigen regel heeft.`,
    fr: top => `15% de votre bénéfice imposable jusqu'à ${top} par an, 23% au-delà. Montré avant la réduction pour enfants, qui a sa propre ligne.`,
  },
  'tip.irFlat': { en: `Fixed tax`, nl: `Vaste belasting`, fr: `Impôt fixe` },
  'tip.minBase': { en: `Minimum base for the year`, nl: `Minimumbasis voor het jaar`, fr: `Base minimale de l'année` },
  'tip.insBase': { en: `Your base for the year`, nl: `Jouw basis voor het jaar`, fr: `Votre base de l'année` },
  'tip.flNet': {
    en: calc => `What you keep over the year${calc}: turnover − insurance − income tax, plus any tax discount or bonus for children and the benefit for low incomes.`,
    nl: calc => `Wat je over het jaar overhoudt${calc}: omzet − verzekeringen − inkomstenbelasting, plus een eventuele korting of bonus voor kinderen en de steun voor lage inkomens.`,
    fr: calc => `Ce que vous gardez sur l'année${calc} : chiffre d'affaires − assurances − impôt, plus l'éventuelle réduction ou le bonus pour enfants et l'aide aux bas revenus.`,
  },

  // Tax components
  'comp.ben': { en: `Benefit for low incomes (superdávka)`, nl: `Steun voor lage inkomens (superdávka)`, fr: `Aide aux bas revenus (superdávka)` },
  benReceived: { en: `+ Superdávka, paid to the household`, nl: `+ Superdávka, betaald aan het gezin`, fr: `+ Superdávka, versée au foyer` },
  benLost: { en: `Superdávka your pay costs the household`, nl: `Superdávka die je loon het gezin kost`, fr: `Superdávka que votre salaire fait perdre au foyer` },
  'rent.own': { en: `You own it`, nl: `Eigen woning`, fr: `Propriétaire` },
  'rent.top': { en: `Prague`, nl: `Praag`, fr: `Prague` },
  'ben.home': { en: `Housing part`, nl: `Deel voor wonen`, fr: `Part logement` },
  'ben.live': { en: `Living costs part`, nl: `Deel voor levensonderhoud`, fr: `Part vie quotidienne` },
  'ben.kid': { en: `Child part`, nl: `Deel voor kinderen`, fr: `Part enfants` },
  'ben.job': { en: `Work part`, nl: `Deel voor werk`, fr: `Part travail` },
  'tip.ben': {
    en: `The superdávka (state social assistance benefit) replaced four older benefits in October 2025. It has four parts: for housing, for living costs, for children, and an extra for people who work. Each part shrinks when the household takes home more, and stops at a different point.`,
    nl: `De superdávka (staatssteun voor lage inkomens) verving in oktober 2025 vier oudere uitkeringen. Ze heeft vier delen: voor wonen, voor levensonderhoud, voor kinderen, en een extra voor wie werkt. Elk deel krimpt als het gezin netto meer overhoudt, en stopt op een ander punt.`,
    fr: `La superdávka (aide sociale de l'État) a remplacé quatre anciennes aides en octobre 2025. Elle a quatre parts : pour le logement, pour la vie quotidienne, pour les enfants, et un supplément pour ceux qui travaillent. Chaque part baisse quand le foyer touche plus en net, et s'arrête à un point différent.`,
  },
  'tip.benM': {
    en: `You have to apply. Not for homes with a lot of savings (over 200,000 crowns alone, 350,000 for four people), a second home for more than 3 years, or more cars than adults. A partner without a job has to be registered at the labour office.`,
    nl: `Je moet ze aanvragen. Niet voor gezinnen met veel spaargeld (meer dan 200.000 kroon alleen, 350.000 met vier), langer dan 3 jaar een tweede woning, of meer auto's dan volwassenen. Een partner zonder werk moet ingeschreven zijn bij het arbeidsbureau.`,
    fr: `Il faut la demander. Pas pour les foyers avec beaucoup d'épargne (plus de 200 000 couronnes seul, 350 000 à quatre), une deuxième maison depuis plus de 3 ans, ou plus de voitures que d'adultes. Un partenaire sans emploi doit être inscrit au bureau du travail.`,
  },
  'tip.benMin': { en: `Living minimum of the household, per month`, nl: `Bestaansminimum van het gezin, per maand`, fr: `Minimum vital du foyer, par mois` },
  'tip.benIncome': { en: `Income that counts`, nl: `Inkomen dat meetelt`, fr: `Revenu pris en compte` },
  'tip.benSupport': { en: `Of which child support`, nl: `Waarvan alimentatie`, fr: `Dont pension alimentaire` },
  'tip.benWithout': { en: `If you earned nothing, per month`, nl: `Als jij niets verdiende, per maand`, fr: `Sans vos revenus, par mois` },
  'tip.benMonth': { en: `Superdávka per month`, nl: `Superdávka per maand`, fr: `Superdávka par mois` },
  'tip.benYear': { en: `Your share, per year`, nl: `Jouw deel, per jaar`, fr: `Votre part, par an` },
  'tip.paToggle': {
    en: `The superdávka isn't a tax, but it works like one in reverse: it shrinks when you earn more. For a family, that can swallow most of a raise well above the median wage. Turn it off if you don't get it, for example because you never applied or because of your savings.`,
    nl: `De superdávka is geen belasting, maar werkt als een omgekeerde: ze krimpt als je meer verdient. Voor een gezin kan dat het grootste deel van een opslag opslokken, tot ver boven het mediaanloon. Zet het uit als je ze niet krijgt, bijvoorbeeld omdat je ze nooit aanvroeg of door je spaargeld.`,
    fr: `La superdávka n'est pas un impôt, mais elle agit comme un impôt à l'envers : elle baisse quand vous gagnez plus. Pour une famille, cela peut avaler l'essentiel d'une hausse, bien au-delà du salaire médian. Désactivez-la si vous ne la touchez pas, par exemple faute de l'avoir demandée ou à cause de votre épargne.`,
  },
  'tip.rent': {
    en: (cost, own, lone) => `Only used for the superdávka. ${own ? 'Owners get a fixed amount for upkeep instead of rent, here the one for the Olomouc district.' : 'The law sets the highest rent it counts for each district. Low is Most, average is Olomouc, Prague has its own.'} With the fixed amount for energy, that makes ${cost} a month for your household.${own ? '' : ' We assume your rent is at least that high.'}${lone ? ' A single parent with children under 15 gets the higher limits.' : ''}`,
    nl: (cost, own, lone) => `Alleen gebruikt voor de superdávka. ${own ? 'Eigenaars krijgen een vast bedrag voor onderhoud in plaats van huur, hier dat van het district Olomouc.' : 'De wet bepaalt per district tot welke huur ze meetelt. Laag is Most, gemiddeld is Olomouc, Praag heeft een eigen bedrag.'} Met het vaste bedrag voor energie is dat ${cost} per maand voor jouw gezin.${own ? '' : ' We gaan ervan uit dat je huur minstens zo hoog is.'}${lone ? ' Een alleenstaande ouder met kinderen onder 15 krijgt de hogere grenzen.' : ''}`,
    fr: (cost, own, lone) => `Utilisé seulement pour la superdávka. ${own ? 'Les propriétaires ont un montant fixe pour l\'entretien au lieu du loyer, ici celui du district d\'Olomouc.' : 'La loi fixe pour chaque district le loyer maximum pris en compte. Bas correspond à Most, moyens à Olomouc, Prague a le sien.'} Avec le forfait énergie, cela fait ${cost} par mois pour votre foyer.${own ? '' : ' Nous supposons que votre loyer est au moins aussi élevé.'}${lone ? ' Un parent isolé avec des enfants de moins de 15 ans a des plafonds plus élevés.' : ''}`,
  },
  'comp.er': { en: `Employer insurance`, nl: `Werkgeversbijdragen`, fr: `Cotisations patronales` },
  'comp.ee': { en: `Employee insurance`, nl: `Werknemersbijdragen`, fr: `Cotisations salariales` },
  'comp.ir': { en: `Income tax`, nl: `Inkomstenbelasting`, fr: `Impôt sur le revenu` },
  'comp.kids': { en: `Child tax credit`, nl: `Belastingkorting voor kinderen`, fr: `Réduction pour enfants` },
  kidsReceived: { en: `+ Child tax credit and bonus`, nl: `+ Kinderkorting en -bonus`, fr: `+ Réduction et bonus pour enfants` },
  kidsLost: { en: `Child credit your pay costs the household`, nl: `Kinderkorting die je loon het gezin kost`, fr: `Réduction pour enfants que votre salaire fait perdre au foyer` },
  'bd.erSoc': { en: `Employer social insurance`, nl: `Sociale bijdrage werkgever`, fr: `Assurance sociale patronale` },
  'bd.erHlth': { en: `Employer health insurance`, nl: `Ziekteverzekering werkgever`, fr: `Assurance maladie patronale` },
  'bd.eeSoc': { en: `Social insurance`, nl: `Sociale verzekering`, fr: `Assurance sociale` },
  'bd.eeHlth': { en: `Health insurance`, nl: `Ziekteverzekering`, fr: `Assurance maladie` },
  'bd.payer': { en: `Basic tax discount used`, nl: `Gebruikte basiskorting`, fr: `Réduction de base utilisée` },
  'bd.spouse': { en: `Spouse tax discount used`, nl: `Gebruikte partnerkorting`, fr: `Réduction pour conjoint utilisée` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries. Some firms pay a 13th month, but they don't have to. It is taxed like any pay.`,
    nl: `12 maandlonen. Sommige bedrijven betalen een dertiende maand, maar dat hoeft niet. Ze wordt belast zoals elk loon.`,
    fr: `12 salaires mensuels. Certaines entreprises versent un 13e mois, mais ce n'est pas obligatoire. Il est imposé comme tout salaire.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: (a, lim) => `In Czechia each person is taxed alone. Married parents choose who claims each child, so the discount goes where it is worth most. If you have a child under 3 at home and one of you earns at most ${lim} a year (before tax and before expenses), the other gets ${a} off their tax. Without children, being a couple changes nothing for the tax, only for the benefit for low incomes. Here, your tax is the household's tax minus what it would pay if you earned nothing.`,
    nl: (a, lim) => `In Tsjechië wordt ieder apart belast. Getrouwde ouders kiezen wie elk kind aangeeft, zodat de korting gaat waar ze het meest oplevert. Hebben jullie thuis een kind onder 3 en verdient een van jullie hoogstens ${lim} per jaar (vóór belasting en kosten), dan krijgt de ander ${a} belastingkorting. Zonder kinderen maakt een koppel voor de belasting geen verschil, alleen voor de steun voor lage inkomens. Hier is jouw belasting die van het gezin min wat het zou betalen als jij niets verdiende.`,
    fr: (a, lim) => `En Tchéquie, chacun est imposé seul. Les parents mariés choisissent qui déclare chaque enfant, pour que la réduction aille là où elle rapporte le plus. Si vous avez un enfant de moins de 3 ans à la maison et que l'un de vous gagne au plus ${lim} par an (avant impôt et frais), l'autre a ${a} d'impôt en moins. Sans enfant, être en couple ne change rien à l'impôt, seulement à l'aide aux bas revenus. Ici, votre impôt est celui du foyer moins ce qu'il paierait si vous ne gagniez rien.`,
  },
  'tip.costShort': { en: `Gross salary + what the employer pays on top for social (24.8%) and health (9%) insurance.`, nl: `Brutoloon + wat de werkgever er bovenop betaalt voor sociale (24,8%) en ziekteverzekering (9%).`, fr: `Salaire brut + ce que l'employeur paie en plus pour les assurances sociale (24,8%) et maladie (9%).` },
  'tip.er': {
    en: cap => `Your employer pays these on top of your gross salary: 24.8% social insurance (pension 21.5%, sick pay 2.1%, job-seeker programs 1.2%) on pay up to ${cap} a year, and 9% health insurance on all of it.`,
    nl: cap => `Je werkgever betaalt deze bovenop je brutoloon: 24,8% sociale verzekering (pensioen 21,5%, ziekte-uitkering 2,1%, hulp voor werkzoekenden 1,2%) op het loon tot ${cap} per jaar, en 9% ziekteverzekering op het hele loon.`,
    fr: cap => `Votre employeur les paie en plus de votre salaire brut : 24,8% d'assurance sociale (retraite 21,5%, indemnités maladie 2,1%, aide aux demandeurs d'emploi 1,2%) sur le salaire jusqu'à ${cap} par an, et 9% d'assurance maladie sur tout le salaire.`,
  },
  'tip.erSoc': {
    en: cap => `24.8% of gross pay, up to ${cap} a year (48 average monthly wages): pension 21.5%, sick pay 2.1%, job-seeker programs 1.2%.`,
    nl: cap => `24,8% van het brutoloon, tot ${cap} per jaar (48 gemiddelde maandlonen): pensioen 21,5%, ziekte-uitkering 2,1%, hulp voor werkzoekenden 1,2%.`,
    fr: cap => `24,8% du salaire brut, jusqu'à ${cap} par an (48 salaires mensuels moyens) : retraite 21,5%, indemnités maladie 2,1%, aide aux demandeurs d'emploi 1,2%.`,
  },
  'tip.erHlth': {
    en: `9% of gross pay, on all of it. With your own 4.5%, that makes the 13.5% that pays for public health insurance.`,
    nl: `9% van het brutoloon, op het hele bedrag. Met jouw eigen 4,5% is dat de 13,5% die de openbare ziekteverzekering betaalt.`,
    fr: `9% du salaire brut, sur tout le montant. Avec vos propres 4,5%, cela fait les 13,5% qui paient l'assurance maladie publique.`,
  },
  'tip.ee': {
    en: cap => `Taken from your pay: 7.1% social insurance (pension 6.5%, sick pay 0.6%) on pay up to ${cap} a year, and 4.5% health insurance on all of it, with a minimum for low pay. You still pay income tax on this money.`,
    nl: cap => `Afgehouden van je loon: 7,1% sociale verzekering (pensioen 6,5%, ziekte-uitkering 0,6%) op het loon tot ${cap} per jaar, en 4,5% ziekteverzekering op het hele loon, met een minimum bij een laag loon. Op dit geld betaal je toch inkomstenbelasting.`,
    fr: cap => `Retenu sur votre paie : 7,1% d'assurance sociale (retraite 6,5%, indemnités maladie 0,6%) sur le salaire jusqu'à ${cap} par an, et 4,5% d'assurance maladie sur tout le salaire, avec un minimum pour les bas salaires. Cet argent reste soumis à l'impôt sur le revenu.`,
  },
  'tip.eeSoc': {
    en: cap => `7.1% of gross pay, up to ${cap} a year: 6.5% for your pension, 0.6% for sick pay.`,
    nl: cap => `7,1% van het brutoloon, tot ${cap} per jaar: 6,5% voor je pensioen, 0,6% voor ziekte-uitkeringen.`,
    fr: cap => `7,1% du salaire brut, jusqu'à ${cap} par an : 6,5% pour votre retraite, 0,6% pour les indemnités maladie.`,
  },
  'tip.eeHlth': {
    en: `4.5% of gross pay, on all of it.`,
    nl: `4,5% van het brutoloon, op het hele bedrag.`,
    fr: `4,5% du salaire brut, sur tout le montant.`,
  },
  'tip.taxable': {
    en: `Since 2021, income tax is simply worked out on your gross pay. The insurance you pay isn't taken off first.`,
    nl: `Sinds 2021 wordt de inkomstenbelasting gewoon op je brutoloon berekend. De verzekeringen die je betaalt, gaan er niet eerst af.`,
    fr: `Depuis 2021, l'impôt est simplement calculé sur votre salaire brut. Les assurances que vous payez ne sont pas retirées avant.`,
  },
  'tip.payer': {
    en: a => `Everyone gets ${a} a year off their tax. It can bring your tax down to zero, but you don't get paid anything beyond that.`,
    nl: a => `Iedereen krijgt ${a} per jaar korting op de belasting. Ze kan je belasting tot nul brengen, maar wat erboven ligt, wordt niet uitbetaald.`,
    fr: a => `Tout le monde a ${a} par an de réduction d'impôt. Elle peut ramener votre impôt à zéro, mais rien n'est versé au-delà.`,
  },
  'tip.spouse': {
    en: (a, lim) => `${a} a year off your tax if you live with your spouse and a child under 3, and your spouse earns at most ${lim} a year. It can bring your tax to zero, but nothing is paid out beyond that.`,
    nl: (a, lim) => `${a} per jaar korting op je belasting als je samenwoont met je partner en een kind onder 3, en je partner hoogstens ${lim} per jaar verdient. Ze kan je belasting tot nul brengen, maar er wordt niets extra uitbetaald.`,
    fr: (a, lim) => `${a} par an d'impôt en moins si vous vivez avec votre conjoint et un enfant de moins de 3 ans, et que votre conjoint gagne au plus ${lim} par an. Elle peut ramener votre impôt à zéro, mais rien n'est versé au-delà.`,
  },
  'tip.irShort': {
    en: top => `15% of gross pay, 23% on the part above ${top} a year. Then the basic tax discount comes off (and the spouse discount if you qualify).`,
    nl: top => `15% van het brutoloon, 23% op het deel boven ${top} per jaar. Daarna gaat de basiskorting eraf (en de partnerkorting als je er recht op hebt).`,
    fr: top => `15% du salaire brut, 23% sur la part au-delà de ${top} par an. Puis la réduction de base est retirée (et celle pour conjoint si vous y avez droit).`,
  },
  'tip.irM': {
    en: top => `15% up to ${top}, 23% above. Shown before the children's tax discount, which has its own line.`,
    nl: top => `15% tot ${top}, 23% daarboven. Getoond vóór de belastingkorting voor kinderen, die een eigen regel heeft.`,
    fr: top => `15% jusqu'à ${top}, 23% au-delà. Montré avant la réduction pour enfants, qui a sa propre ligne.`,
  },
  'tip.irPre': { en: `Tax after discounts`, nl: `Belasting na kortingen`, fr: `Impôt après réductions` },
  'tip.irYou': { en: `You`, nl: `Jij`, fr: `Vous` },
  'tip.irPartner': { en: `Your spouse`, nl: `Je partner`, fr: `Votre conjoint` },
  'tip.irHousehold': { en: `Household tax`, nl: `Belasting van het gezin`, fr: `Impôt du foyer` },
  'tip.irWithout': { en: `Household tax if you earned nothing`, nl: `Belasting als jij niets verdiende`, fr: `Impôt du foyer sans vos revenus` },
  'tip.irYours': { en: `Your share`, nl: `Jouw deel`, fr: `Votre part` },
  'tip.kids': {
    en: (a, b, c, min) => `A tax discount per child, per year: ${a} for the first, ${b} for the second and ${c} for each one after that. Whatever your tax can't absorb is paid to you as a bonus, with no upper limit, if you earned at least ${min} over the year (six minimum wages). Only one parent claims each child.`,
    nl: (a, b, c, min) => `Een belastingkorting per kind, per jaar: ${a} voor het eerste, ${b} voor het tweede en ${c} voor elk kind daarna. Wat je belasting niet kan opvangen, krijg je uitbetaald als bonus, zonder bovengrens, als je over het jaar minstens ${min} verdiende (zes minimumlonen). Maar één ouder geeft elk kind aan.`,
    fr: (a, b, c, min) => `Une réduction d'impôt par enfant et par an : ${a} pour le premier, ${b} pour le deuxième et ${c} pour chacun des suivants. Ce que votre impôt ne peut pas absorber vous est versé en bonus, sans plafond, si vous avez gagné au moins ${min} sur l'année (six salaires minimums). Un seul parent déclare chaque enfant.`,
  },
  'tip.kidsAll': { en: n => `Credit for ${n} child${n > 1 ? 'ren' : ''}, per year`, nl: n => `Korting voor ${n} kind${n > 1 ? 'eren' : ''}, per jaar`, fr: n => `Réduction pour ${n} enfant${n > 1 ? 's' : ''}, par an` },
  'tip.kidsMine': { en: `Of which you claim`, nl: `Waarvan jij aangeeft`, fr: `Dont vous déclarez` },
  'tip.kidsUsedMe': { en: `Used by you (discount + bonus)`, nl: `Door jou gebruikt (korting + bonus)`, fr: `Utilisé par vous (réduction + bonus)` },
  'tip.kidsUsedThem': { en: `Used by your spouse`, nl: `Door je partner gebruikt`, fr: `Utilisé par votre conjoint` },
  'tip.kidsWithout': { en: `Used if you earned nothing`, nl: `Gebruikt als jij niets verdiende`, fr: `Utilisé sans vos revenus` },
  'tip.kidsLostNote': {
    en: min => `Part of your discount is lost: if you earn under ${min} a year, there is no bonus, only a discount up to the tax you owe.`,
    nl: min => `Een deel van je korting gaat verloren: verdien je minder dan ${min} per jaar, dan is er geen bonus, alleen een korting tot de belasting die je verschuldigd bent.`,
    fr: min => `Une partie de votre réduction est perdue : si vous gagnez moins de ${min} par an, il n'y a pas de bonus, seulement une réduction jusqu'à l'impôt dû.`,
  },
  'tip.vatM': {
    en: `Food, books, medicines, hotels and many services are taxed at 12%, and some things have no VAT. So the real amount is lower than this.`,
    nl: `Voeding, boeken, geneesmiddelen, hotels en veel diensten hebben 12% btw, en op sommige zaken zit geen btw. Het echte bedrag ligt dus lager.`,
    fr: `L'alimentation, les livres, les médicaments, l'hôtellerie et beaucoup de services sont à 12%, et certaines choses n'ont pas de TVA. Le montant réel est donc plus bas.`,
  },
  'tip.net': {
    en: calc => `What lands in your bank account over the year${calc}. Gross − insurance − income tax + the children's tax discount and bonus + the benefit for low incomes.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Bruto − verzekeringen − inkomstenbelasting + de belastingkorting en bonus voor kinderen + de steun voor lage inkomens.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Brut − assurances − impôt + la réduction et le bonus pour enfants + l'aide aux bas revenus.`,
  },

  // Rules used
  refEyebrow: {
    en: `Rules used · income year 2026`,
    nl: `Gebruikte regels · inkomstenjaar 2026`,
    fr: `Règles utilisées · revenus 2026`,
  },
  'ref.er': {
    en: { h: `1 · Employer`, li: [
      `Social insurance <span class="num">24.8%</span> on pay up to <span class="num">Kč 2,350,416</span> a year (48 × the average monthly wage of Kč 48,967). Health insurance <span class="num">9%</span> on all pay.`,
    ] },
    nl: { h: `1 · Werkgever`, li: [
      `Sociale verzekering <span class="num">24,8%</span> op het loon tot <span class="num">Kč 2.350.416</span> per jaar (48 × het gemiddelde maandloon van Kč 48.967). Ziekteverzekering <span class="num">9%</span> op het hele loon.`,
    ] },
    fr: { h: `1 · Employeur`, li: [
      `Assurance sociale <span class="num">24,8%</span> sur le salaire jusqu'à <span class="num">2 350 416 Kč</span> par an (48 × le salaire mensuel moyen de 48 967 Kč). Assurance maladie <span class="num">9%</span> sur tout le salaire.`,
    ] },
  },
  'ref.ee': {
    en: { h: `2 · Employee`, li: [
      `Social insurance <span class="num">7.1%</span> (pension 6.5%, sick pay 0.6%) up to the same limit. Health insurance <span class="num">4.5%</span> on all pay. Below the minimum wage of <span class="num">Kč 22,400</span> a month, you also pay 13.5% on what is missing.`,
    ] },
    nl: { h: `2 · Werknemer`, li: [
      `Sociale verzekering <span class="num">7,1%</span> (pensioen 6,5%, ziekte-uitkering 0,6%) tot dezelfde grens. Ziekteverzekering <span class="num">4,5%</span> op het hele loon. Onder het minimumloon van <span class="num">Kč 22.400</span> per maand betaal je ook 13,5% op wat ontbreekt.`,
    ] },
    fr: { h: `2 · Salarié`, li: [
      `Assurance sociale <span class="num">7,1%</span> (retraite 6,5%, indemnités maladie 0,6%) jusqu'à la même limite. Assurance maladie <span class="num">4,5%</span> sur tout le salaire. Sous le salaire minimum de <span class="num">22 400 Kč</span> par mois, vous payez aussi 13,5% sur ce qui manque.`,
    ] },
  },
  'ref.ir': {
    en: br => ({ h: `3 · Income tax`, li: [
      `Rates on gross pay (the 23% rate starts at 36 × the average monthly wage):${br}`,
      `Basic tax discount for everyone <span class="num">Kč 30,840</span> a year. Spouse discount <span class="num">Kč 24,840</span> if the spouse earns at most Kč 68,000 and a child under 3 lives with you. Neither is paid out once your tax reaches zero.`,
      `No change to rates or discounts for 2026. The discounts for students and for nursery costs come back in 2027 (law 180/2026).`,
    ] }),
    nl: br => ({ h: `3 · Inkomstenbelasting`, li: [
      `Tarieven op het brutoloon (het tarief van 23% begint bij 36 × het gemiddelde maandloon):${br}`,
      `Basiskorting voor iedereen <span class="num">Kč 30.840</span> per jaar. Partnerkorting <span class="num">Kč 24.840</span> als de partner hoogstens Kč 68.000 verdient en er een kind onder 3 bij jullie woont. Geen van beide wordt uitbetaald als je belasting al nul is.`,
      `Geen wijziging aan tarieven of kortingen voor 2026. De kortingen voor studenten en voor kinderopvang komen in 2027 terug (wet 180/2026).`,
    ] }),
    fr: br => ({ h: `3 · Impôt sur le revenu`, li: [
      `Taux sur le salaire brut (le taux de 23% commence à 36 × le salaire mensuel moyen) :${br}`,
      `Réduction de base pour tous <span class="num">30 840 Kč</span> par an. Réduction pour conjoint <span class="num">24 840 Kč</span> si le conjoint gagne au plus 68 000 Kč et qu'un enfant de moins de 3 ans vit avec vous. Aucune n'est versée une fois l'impôt à zéro.`,
      `Aucun changement de taux ni de réduction pour 2026. Les réductions pour étudiants et pour frais de crèche reviennent en 2027 (loi 180/2026).`,
    ] }),
  },
  'ref.kids': {
    en: { h: `4 · Children`, li: [
      `Tax discount of <span class="num">Kč 15,204</span> for the first child, <span class="num">Kč 22,320</span> for the second, <span class="num">Kč 27,840</span> for each one after that, per year (twice as much for a child with a ZTP/P disability card).`,
      `Paid out as a bonus once your tax reaches zero, with no upper limit, if the parent earned at least <span class="num">Kč 134,400</span> from work over the year.`,
    ] },
    nl: { h: `4 · Kinderen`, li: [
      `Belastingkorting van <span class="num">Kč 15.204</span> voor het eerste kind, <span class="num">Kč 22.320</span> voor het tweede, <span class="num">Kč 27.840</span> voor elk kind daarna, per jaar (dubbel voor een kind met een ZTP/P-kaart voor een handicap).`,
      `Uitbetaald als bonus zodra je belasting nul is, zonder bovengrens, als de ouder over het jaar minstens <span class="num">Kč 134.400</span> met werken verdiende.`,
    ] },
    fr: { h: `4 · Enfants`, li: [
      `Réduction d'impôt de <span class="num">15 204 Kč</span> pour le premier enfant, <span class="num">22 320 Kč</span> pour le deuxième, <span class="num">27 840 Kč</span> pour chacun des suivants, par an (le double pour un enfant titulaire de la carte de handicap ZTP/P).`,
      `Versée en bonus une fois l'impôt à zéro, sans plafond, si le parent a gagné au moins <span class="num">134 400 Kč</span> en travaillant sur l'année.`,
    ] },
  },
  'ref.ben': {
    en: { h: `5 · Benefit for low incomes (superdávka)`, li: [
      `Rules of October to December 2026. Y is the household's take-home pay, M its living minimum: <span class="num">Kč 5,500</span> alone, otherwise <span class="num">Kč 5,000</span> for the first adult, <span class="num">Kč 3,750</span> for the second, <span class="num">Kč 3,050</span> per child aged 6 to 14 (<span class="num">Kč 2,480</span> under 6).`,
      `Housing: rent up to the district's limit + a fixed amount for energy − <span class="num">30%</span> of Y − <span class="num">10%</span> of what Y has above 2 × M.`,
      `Living costs: M − <span class="num">70%</span> of Y, up to Y = <span class="num">1.43</span> × M.`,
      `Children: <span class="num">Kč 500</span> each up to 1.43 × M (<span class="num">Kč 1,000</span> for a single parent), then <span class="num">Kč 1,000</span> up to 3 × M, falling to zero at 4 × M.`,
      `Work: <span class="num">40%</span> of pay up to Y = 1.6 × M. Above that, the pay counted stops growing, and <span class="num">30%</span> of what Y has above 1.6 × M comes off. Only paid next to another part.`,
      `Freelancers count for at least <span class="num">Kč 38,000</span> a month (<span class="num">Kč 47,500</span> with the flat-rate tax), whatever they earn.`,
    ] },
    nl: { h: `5 · Steun voor lage inkomens (superdávka)`, li: [
      `Regels van oktober tot december 2026. Y is het nettoloon van het gezin, M het bestaansminimum: <span class="num">Kč 5.500</span> alleen, anders <span class="num">Kč 5.000</span> voor de eerste volwassene, <span class="num">Kč 3.750</span> voor de tweede, <span class="num">Kč 3.050</span> per kind van 6 tot 14 jaar (<span class="num">Kč 2.480</span> onder 6).`,
      `Wonen: huur tot de grens van het district + een vast bedrag voor energie − <span class="num">30%</span> van Y − <span class="num">10%</span> van wat Y boven 2 × M ligt.`,
      `Levensonderhoud: M − <span class="num">70%</span> van Y, tot Y = <span class="num">1,43</span> × M.`,
      `Kinderen: <span class="num">Kč 500</span> per kind tot 1,43 × M (<span class="num">Kč 1.000</span> voor een alleenstaande ouder), dan <span class="num">Kč 1.000</span> tot 3 × M, dalend naar nul bij 4 × M.`,
      `Werk: <span class="num">40%</span> van het loon tot Y = 1,6 × M. Daarboven groeit het getelde loon niet meer, en gaat er <span class="num">30%</span> af van wat Y boven 1,6 × M ligt. Alleen betaald naast een ander deel.`,
      `Zelfstandigen tellen voor minstens <span class="num">Kč 38.000</span> per maand (<span class="num">Kč 47.500</span> met de forfaitaire belasting), wat ze ook verdienen.`,
    ] },
    fr: { h: `5 · Aide aux bas revenus (superdávka)`, li: [
      `Règles d'octobre à décembre 2026. Y est le net du foyer, M son minimum vital : <span class="num">5 500 Kč</span> seul, sinon <span class="num">5 000 Kč</span> pour le premier adulte, <span class="num">3 750 Kč</span> pour le deuxième, <span class="num">3 050 Kč</span> par enfant de 6 à 14 ans (<span class="num">2 480 Kč</span> avant 6 ans).`,
      `Logement : loyer jusqu'au plafond du district + un forfait énergie − <span class="num">30%</span> de Y − <span class="num">10%</span> de ce que Y dépasse 2 × M.`,
      `Vie quotidienne : M − <span class="num">70%</span> de Y, jusqu'à Y = <span class="num">1,43</span> × M.`,
      `Enfants : <span class="num">500 Kč</span> chacun jusqu'à 1,43 × M (<span class="num">1 000 Kč</span> pour un parent isolé), puis <span class="num">1 000 Kč</span> jusqu'à 3 × M, en baisse jusqu'à zéro à 4 × M.`,
      `Travail : <span class="num">40%</span> du salaire jusqu'à Y = 1,6 × M. Au-delà, le salaire compté n'augmente plus, et <span class="num">30%</span> de ce que Y dépasse 1,6 × M est retiré. Versée seulement avec une autre part.`,
      `Un indépendant compte pour au moins <span class="num">38 000 Kč</span> par mois (<span class="num">47 500 Kč</span> avec l'impôt forfaitaire), quoi qu'il gagne.`,
    ] },
  },
  'ref.vat': {
    en: { h: `6 · VAT on spending`, li: [
      `Standard rate <span class="num">21%</span>, applied to all your net pay as if you spent all of it. Lower rate 12%. Use the slider to try other rates.`,
      `The VAT hidden in a price = price × r / (100 + r). At 21% that's 21 / 121 = <span class="num">17.36%</span> of what you pay.`,
    ] },
    nl: { h: `6 · Btw op uitgaven`, li: [
      `Normaal tarief <span class="num">21%</span>, toegepast op je hele nettoloon alsof je alles uitgeeft. Lager tarief 12%. Gebruik de schuifregelaar om andere tarieven te proberen.`,
      `De btw in een prijs = prijs × r / (100 + r). Bij 21% is dat 21 / 121 = <span class="num">17,36%</span> van wat je betaalt.`,
    ] },
    fr: { h: `6 · TVA sur les dépenses`, li: [
      `Taux normal <span class="num">21%</span>, appliqué à tout votre salaire net comme si vous le dépensiez entièrement. Taux réduit 12%. Utilisez le curseur pour essayer d'autres taux.`,
      `La TVA cachée dans un prix = prix × r / (100 + r). À 21%, cela fait 21 / 121 = <span class="num">17,36%</span> de ce que vous payez.`,
    ] },
  },
  'ref.fl': {
    en: { h: `7 · Freelancers`, li: [
      `60% flat expenses: they stop at <span class="num">Kč 1,200,000</span> a year. Income tax as above on the rest, with the same discounts.`,
      `Social insurance <span class="num">29.2%</span> of 55% of the taxable profit, at least <span class="num">Kč 5,005</span> a month (35% of the average wage, for all of 2026). Health insurance <span class="num">13.5%</span> of 50%, at least <span class="num">Kč 3,306</span>.`,
      `Flat-rate tax, first band: <span class="num">Kč 9,162</span> a month (tax 100, social 5,756, health 3,306), up to 1.5 million Kč a year.`,
    ] },
    nl: { h: `7 · Zelfstandigen`, li: [
      `60% forfaitaire kosten: ze stoppen bij <span class="num">Kč 1.200.000</span> per jaar. Op de rest inkomstenbelasting zoals hierboven, met dezelfde kortingen.`,
      `Sociale verzekering <span class="num">29,2%</span> van 55% van de belastbare winst, minstens <span class="num">Kč 5.005</span> per maand (35% van het gemiddelde loon, voor heel 2026). Ziekteverzekering <span class="num">13,5%</span> van 50%, minstens <span class="num">Kč 3.306</span>.`,
      `Forfaitaire belasting, eerste schijf: <span class="num">Kč 9.162</span> per maand (belasting 100, sociaal 5.756, ziekte 3.306), tot Kč 1,5 miljoen per jaar.`,
    ] },
    fr: { h: `7 · Indépendants`, li: [
      `60% de frais forfaitaires : ils s'arrêtent à <span class="num">1 200 000 Kč</span> par an. Sur le reste, impôt comme ci-dessus, avec les mêmes réductions.`,
      `Assurance sociale <span class="num">29,2%</span> de 55% du bénéfice imposable, au moins <span class="num">5 005 Kč</span> par mois (35% du salaire moyen, pour toute l'année 2026). Assurance maladie <span class="num">13,5%</span> de 50%, au moins <span class="num">3 306 Kč</span>.`,
      `Impôt forfaitaire, première tranche : <span class="num">9 162 Kč</span> par mois (impôt 100, social 5 756, maladie 3 306), jusqu'à 1,5 million Kč par an.`,
    ] },
  },
  'ref.minister': {
    en: { h: `8 · Government and Parliament`, li: [
      `Pay per month from January 2026: Prime Minister <span class="num">Kč 308,700</span>, minister <span class="num">Kč 219,300</span>, MP or senator <span class="num">Kč 115,000</span>. Only the highest office is paid.`,
      `Taxed like pay from a job, with social and health insurance. Fixed tax-free allowances: Kč 39,400, Kč 32,000 and Kč 17,100 a month.`,
    ] },
    nl: { h: `8 · Regering en parlement`, li: [
      `Loon per maand vanaf januari 2026: premier <span class="num">Kč 308.700</span>, minister <span class="num">Kč 219.300</span>, parlementslid of senator <span class="num">Kč 115.000</span>. Alleen de hoogste functie wordt betaald.`,
      `Belast zoals loon uit een job, met sociale en ziekteverzekering. Vaste belastingvrije vergoedingen: Kč 39.400, Kč 32.000 en Kč 17.100 per maand.`,
    ] },
    fr: { h: `8 · Gouvernement et Parlement`, li: [
      `Paie mensuelle depuis janvier 2026 : Premier ministre <span class="num">308 700 Kč</span>, ministre <span class="num">219 300 Kč</span>, député ou sénateur <span class="num">115 000 Kč</span>. Seule la fonction la plus haute est payée.`,
      `Imposés comme un salaire, avec assurances sociale et maladie. Indemnités fixes non imposées : 39 400 Kč, 32 000 Kč et 17 100 Kč par mois.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Parental allowance. Lower insurance for part-timers and working pensioners. Small side-job contracts (DPP, DPČ). Pension savings and other deductions.`,
      `Amounts are the final tax for the year after the yearly tax settlement, assuming the same pay every month.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Ouderschapsuitkering. Lagere verzekeringsbijdragen voor deeltijders en werkende gepensioneerden. Kleine bijbaancontracten (DPP, DPČ). Pensioensparen en andere aftrekken.`,
      `De bedragen zijn de definitieve belasting voor het jaar na de jaarlijkse afrekening, met elke maand hetzelfde loon.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `L'allocation parentale. Les cotisations réduites des temps partiels et des retraités qui travaillent. Les petits contrats d'appoint (DPP, DPČ). L'épargne retraite et les autres déductions.`,
      `Les montants sont l'impôt définitif de l'année après la régularisation annuelle, avec le même salaire chaque mois.`,
    ] },
  },

  inheritLink: {
    en: `What heirs pay when they inherit, or receive a gift →`,
    nl: `Wat erfgenamen betalen bij een erfenis of schenking →`,
    fr: `Ce que paient les héritiers, ou les bénéficiaires d'un don →`,
  },
  disclaimer: {
    en: `This is only an estimate to help you get an idea. Your payslip and the tax office (Finanční správa) have the final word.`,
    nl: `Dit is alleen een schatting om je een idee te geven. Je loonstrook en de belastingdienst (Finanční správa) zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation pour vous donner une idée. Seuls votre fiche de paie et l'administration fiscale (Finanční správa) font foi.`,
  },

  'src.limits': { en: `Forvis Mazars: payroll limits 2026`, nl: `Forvis Mazars: loongrenzen 2026`, fr: `Forvis Mazars : plafonds de paie 2026` },
  'src.cssz': { en: `ČSSZ: key figures 2026`, nl: `ČSSZ: kerncijfers 2026`, fr: `ČSSZ : chiffres clés 2026` },
  'src.credits': { en: `Pohoda: tax credits 2026`, nl: `Pohoda: belastingkortingen 2026`, fr: `Pohoda : réductions d'impôt 2026` },
  'src.minWage': { en: `MPSV: minimum wage`, nl: `MPSV: minimumloon`, fr: `MPSV : salaire minimum` },
  'src.wages': { en: `ČSÚ: average wages Q3 2026`, nl: `ČSÚ: gemiddelde lonen K3 2026`, fr: `ČSÚ : salaires moyens T3 2026` },
  'src.median': { en: `ČSÚ: wages Q4 2025 (median)`, nl: `ČSÚ: lonen K4 2025 (mediaan)`, fr: `ČSÚ : salaires T4 2025 (médiane)` },
  'src.vat': { en: `Financial Administration: VAT`, nl: `Belastingdienst: btw`, fr: `Administration fiscale : TVA` },
  'src.polPay': { en: `e15: politicians' pay 2026`, nl: `e15: lonen van politici 2026`, fr: `e15 : salaires des politiques 2026` },
  'src.taxLaw': { en: `Income Tax Act`, nl: `Wet op de inkomstenbelasting`, fr: `Loi sur l'impôt sur le revenu` },
  'src.socLaw': { en: `Social Insurance Contributions Act`, nl: `Wet op de socialeverzekeringsbijdragen`, fr: `Loi sur les cotisations sociales` },
  'src.hlthLaw': { en: `Health Insurance Contributions Act`, nl: `Wet op de ziekteverzekeringsbijdragen`, fr: `Loi sur les cotisations d'assurance maladie` },
  'src.flSoc': { en: `ČSSZ: lower minimum for freelancers 2026`, nl: `ČSSZ: lager minimum voor zelfstandigen 2026`, fr: `ČSSZ : minimum réduit des indépendants 2026` },
  'src.pausal': { en: `e15: flat-rate tax bands`, nl: `e15: schijven forfaitaire belasting`, fr: `e15 : tranches de l'impôt forfaitaire` },
  'src.sdLaw': { en: `Law on the superdávka (151/2025)`, nl: `Wet op de superdávka (151/2025)`, fr: `Loi sur la superdávka (151/2025)` },
  'src.sdGuide': { en: `Ombudsman: superdávka guide, October 2026`, nl: `Ombudsman: gids superdávka, oktober 2026`, fr: `Médiateur : guide de la superdávka, octobre 2026` },
  'src.sdRent': { en: `Rent limits per district, October 2026`, nl: `Huurgrenzen per district, oktober 2026`, fr: `Plafonds de loyer par district, octobre 2026` },
  'src.sdMin': { en: `Living Minimum Act`, nl: `Wet op het bestaansminimum`, fr: `Loi sur le minimum vital` },
  'src.flCalc': { en: `e15: freelance calculator`, nl: `e15: rekentool zelfstandigen`, fr: `e15 : simulateur indépendants` },

  // Known gaps
  'gap.next': {
    en: `From 2027: minimum wage Kč 24,900, higher minimum insurance for freelancers (flat-rate tax Kč 9,662 a month), and tax discounts for students and nursery costs. Not in these figures.`,
    nl: `Vanaf 2027: minimumloon Kč 24.900, hogere minimumbijdragen voor zelfstandigen (forfaitaire belasting Kč 9.662 per maand) en belastingkortingen voor studenten en kinderopvang. Niet in deze cijfers.`,
    fr: `Dès 2027 : salaire minimum de 24 900 Kč, cotisations minimales plus élevées pour les indépendants (forfait de 9 662 Kč par mois), et réductions d'impôt pour étudiants et frais de crèche. Pas dans ces chiffres.`,
  },
  'gap.healthMin': {
    en: `The health insurance top-up below the minimum wage is applied to everyone. Students, pensioners, parents on parental allowance and people with a second job don't owe it.`,
    nl: `De bijbetaling voor de ziekteverzekering onder het minimumloon geldt hier voor iedereen. Studenten, gepensioneerden, ouders met een ouderschapsuitkering en mensen met een tweede job zijn ze niet verschuldigd.`,
    fr: `Le complément d'assurance maladie sous le salaire minimum est appliqué à tout le monde. Les étudiants, les retraités, les parents touchant l'allocation parentale et ceux qui ont un second emploi ne le doivent pas.`,
  },
  'gap.flScope': {
    en: `Freelancers: main activity, the whole year, 60% flat expenses. Trades with 80%, liberal professions with 40%, real expenses, a business next to a job, the lower minimum for starters and optional sick pay insurance aren't calculated.`,
    nl: `Zelfstandigen: hoofdberoep, het hele jaar, 60% forfaitaire kosten. Ambachten met 80%, vrije beroepen met 40%, echte kosten, een bijberoep, het lagere minimum voor starters en de vrijwillige verzekering voor ziekte-uitkeringen worden niet berekend.`,
    fr: `Indépendants : activité principale, toute l'année, 60% de frais forfaitaires. Les artisans à 80%, les professions libérales à 40%, les frais réels, l'activité à côté d'un emploi, le minimum réduit des débutants et l'assurance facultative pour indemnités maladie ne sont pas calculés.`,
  },
  'gap.flBand': {
    en: `Flat-rate tax: only the first band is calculated. Above 1.5 million Kč and up to 2 million, the second band costs Kč 16,745 a month. The turnover limit really looks at the year before.`,
    nl: `Forfaitaire belasting: alleen de eerste schijf wordt berekend. Boven Kč 1,5 miljoen en tot 2 miljoen kost de tweede schijf Kč 16.745 per maand. De omzetgrens kijkt eigenlijk naar het jaar ervoor.`,
    fr: `Impôt forfaitaire : seule la première tranche est calculée. Au-delà de 1,5 million Kč et jusqu'à 2 millions, la deuxième tranche coûte 16 745 Kč par mois. La limite porte en réalité sur le chiffre d'affaires de l'année précédente.`,
  },
  'gap.flLow': {
    en: `With a very small turnover, the page stops contributions at what you invoice. In reality you would still owe the full minimum.`,
    nl: `Bij een heel kleine omzet stopt de pagina de bijdragen bij wat je factureert. In werkelijkheid ben je dan nog altijd het volledige minimum verschuldigd.`,
    fr: `Avec un très petit chiffre d'affaires, la page arrête les cotisations à ce que vous facturez. En réalité, vous devriez toujours le minimum entier.`,
  },
  'gap.median': {
    en: `The median wage (Kč 45,523 a month: half of workers earn more, half less) is from the last quarter of 2025, when year-end bonuses push it up. The statistics office (ČSÚ) has published none since. The average (Kč 50,463) is an early figure for Q3 2026.`,
    nl: `Het mediaanloon (Kč 45.523 per maand: de helft van de werknemers verdient meer, de helft minder) is van het laatste kwartaal van 2025, wanneer eindejaarspremies het optrekken. Het statistiekbureau (ČSÚ) publiceerde er sindsdien geen meer. Het gemiddelde (Kč 50.463) is een voorlopig cijfer voor K3 2026.`,
    fr: `Le salaire médian (45 523 Kč par mois : la moitié des salariés gagne plus, l'autre moitié moins) date du dernier trimestre 2025, gonflé par les primes de fin d'année. L'office statistique (ČSÚ) n'en a plus publié depuis. Le salaire moyen (50 463 Kč) est un chiffre provisoire du T3 2026.`,
  },
  'gap.benSimple': {
    en: `Superdávka: we assume you applied, your savings are under the limit, your children are 6 to 14 (or under 3 if you say so), and a partner without pay is registered at the labour office. Below 1.43 times the living minimum, we also assume you follow the labour office's support plan. Amounts aren't rounded.`,
    nl: `Superdávka: we gaan ervan uit dat je ze aanvroeg, dat je spaargeld onder de grens blijft, dat je kinderen 6 tot 14 jaar zijn (of onder 3 als je dat aangeeft) en dat een partner zonder loon ingeschreven is bij het arbeidsbureau. Onder 1,43 keer het bestaansminimum volg je ook het steunplan van dat bureau. De bedragen zijn niet afgerond.`,
    fr: `Superdávka : nous supposons que vous l'avez demandée, que votre épargne est sous le plafond, que vos enfants ont de 6 à 14 ans (ou moins de 3 ans si vous l'indiquez) et qu'un partenaire sans salaire est inscrit au bureau du travail. Sous 1,43 fois le minimum vital, vous suivez aussi le plan d'accompagnement de ce bureau. Les montants ne sont pas arrondis.`,
  },
  'gap.benHome': {
    en: `Superdávka: three districts stand for the whole country (Most, Olomouc, Prague), and owners get the Olomouc amount. If your rent is below your district's limit, only your real rent counts and you get less. Energy is always taken at the fixed amount.`,
    nl: `Superdávka: drie districten staan voor het hele land (Most, Olomouc, Praag), en eigenaars krijgen het bedrag van Olomouc. Ligt je huur onder de grens van je district, dan telt alleen je echte huur en krijg je minder. Energie telt altijd voor het vaste bedrag.`,
    fr: `Superdávka : trois districts représentent tout le pays (Most, Olomouc, Prague), et les propriétaires ont le montant d'Olomouc. Si votre loyer est sous le plafond de votre district, seul le vrai loyer compte et vous recevez moins. L'énergie est toujours prise au forfait.`,
  },
  'gap.benLone': {
    en: `Superdávka for a single parent: the office counts child support of <span class="num">Kč 2,500</span> a month for the first child and <span class="num">Kč 1,000</span> for each other one, even when the other parent pays nothing. We do too, without adding it to your net pay. A court can set another amount. Parental allowance also counts as income, but isn't on this page.`,
    nl: `Superdávka voor een alleenstaande ouder: het bureau telt alimentatie mee van <span class="num">Kč 2.500</span> per maand voor het eerste kind en <span class="num">Kč 1.000</span> voor elk volgend kind, ook als de andere ouder niets betaalt. Wij doen dat ook, zonder het bij je nettoloon te tellen. Een rechter kan een ander bedrag bepalen. De ouderschapsuitkering telt ook als inkomen, maar staat niet op deze pagina.`,
    fr: `Superdávka d'un parent isolé : le bureau compte une pension alimentaire de <span class="num">2 500 Kč</span> par mois pour le premier enfant et <span class="num">1 000 Kč</span> pour chacun des autres, même si l'autre parent ne paie rien. Nous aussi, sans l'ajouter à votre net. Un juge peut fixer un autre montant. L'allocation parentale compte aussi comme revenu, mais n'est pas sur cette page.`,
  },
  'gap.benBonus': {
    en: `Superdávka: the monthly tax bonus for children isn't counted as income. The law lists what counts and doesn't name the bonus, but we found no official statement. If the office counts it, families with low pay get less, and a raise never costs more than it brings.`,
    nl: `Superdávka: de maandelijkse belastingbonus voor kinderen telt niet als inkomen. De wet somt op wat meetelt en noemt de bonus niet, maar we vonden geen officiële bevestiging. Telt het bureau hem wel mee, dan krijgen gezinnen met een laag loon minder, en kost opslag nooit meer dan ze opbrengt.`,
    fr: `Superdávka : le bonus fiscal mensuel pour enfants n'est pas compté comme revenu. La loi liste ce qui compte et ne cite pas ce bonus, mais nous n'avons trouvé aucune confirmation officielle. Si le bureau le compte, les familles à bas salaire reçoivent moins, et une hausse ne coûte jamais plus qu'elle ne rapporte.`,
  },
  'gap.benRules': {
    en: `Superdávka: the rules and rent limits are those of October to December 2026, applied to the whole year. Before that, the living minimum for adults was different and rents went by town size. The limits change again in January 2027. The office looks at the last 3 months, so a raise bites a little later.`,
    nl: `Superdávka: de regels en huurgrenzen zijn die van oktober tot december 2026, toegepast op het hele jaar. Daarvoor lag het bestaansminimum voor volwassenen anders en hing de huur af van de grootte van de gemeente. De grenzen veranderen opnieuw in januari 2027. Het bureau kijkt naar de laatste 3 maanden, dus opslag bijt iets later.`,
    fr: `Superdávka : les règles et plafonds de loyer sont ceux d'octobre à décembre 2026, appliqués à toute l'année. Avant, le minimum vital des adultes était différent et le loyer dépendait de la taille de la commune. Les plafonds changent encore en janvier 2027. Le bureau regarde les 3 derniers mois : une hausse se fait sentir un peu plus tard.`,
  },
  'gap.benSelf': {
    en: `Superdávka for a freelancer: the office uses the tax return of an earlier year. We use this year's income. Someone in their first year counts for half the average wage (<span class="num">Kč 23,750</span>) instead of at least <span class="num">Kč 38,000</span>.`,
    nl: `Superdávka voor een zelfstandige: het bureau gebruikt de belastingaangifte van een eerder jaar. Wij gebruiken het inkomen van dit jaar. Wie net begint, telt voor de helft van het gemiddelde loon (<span class="num">Kč 23.750</span>) in plaats van minstens <span class="num">Kč 38.000</span>.`,
    fr: `Superdávka d'un indépendant : le bureau utilise la déclaration d'une année passée. Nous utilisons le revenu de cette année. La première année, on compte pour la moitié du salaire moyen (<span class="num">23 750 Kč</span>) au lieu d'au moins <span class="num">38 000 Kč</span>.`,
  },
  'gap.benOut': {
    en: `The superdávka a household would get if nobody worked isn't counted as something your job takes away. Only the difference between two working situations is.`,
    nl: `De superdávka die een gezin zou krijgen als niemand werkte, telt niet als iets wat je job afneemt. Alleen het verschil tussen twee werksituaties telt.`,
    fr: `La superdávka qu'un foyer toucherait si personne ne travaillait n'est pas comptée comme reprise par votre emploi. Seul l'écart entre deux situations de travail l'est.`,
  },
  'gap.cnb': {
    en: `Central bank governor: the Kč 782,463 a month before tax comes from Hlídač státu, not from the bank, which only publishes the net amount (6.85 million Kč for 2025).`,
    nl: `Gouverneur van de centrale bank: de Kč 782.463 per maand vóór belasting komt van Hlídač státu, niet van de bank zelf, die alleen het nettobedrag bekendmaakt (Kč 6,85 miljoen voor 2025).`,
    fr: `Gouverneur de la banque centrale : les 782 463 Kč par mois avant impôt viennent de Hlídač státu, pas de la banque, qui ne publie que le net (6,85 millions Kč pour 2025).`,
  },
  'gap.cez': {
    en: `The ČEZ boss's pay is the press figure of "over 53 million Kč" for 2025, bonuses included, shown as exactly 53 million.`,
    nl: `Het loon van de topman van ČEZ is het persbericht van "meer dan Kč 53 miljoen" voor 2025, bonussen inbegrepen, getoond als precies 53 miljoen.`,
    fr: `La paie du patron de ČEZ est le chiffre de presse « plus de 53 millions Kč » pour 2025, primes comprises, affiché comme 53 millions tout rond.`,
  },
  'gap.polIns': {
    en: `We assume politicians pay social and health insurance like employees, and that the State pays its part like an employer. No official source confirms it.`,
    nl: `We nemen aan dat politici sociale en ziekteverzekering betalen zoals werknemers, en dat de staat zijn deel betaalt zoals een werkgever. Geen officiële bron bevestigt het.`,
    fr: `On suppose que les politiques paient les assurances sociale et maladie comme des salariés, et que l'État paie sa part comme un employeur. Aucune source officielle ne le confirme.`,
  },
  'gap.spouseIncome': {
    en: `For the Kč 68,000 limit of the spouse discount, we count gross pay, or turnover before expenses for a freelancer. That's how tax advisers read it. The law only says "own income".`,
    nl: `Voor de grens van Kč 68.000 van de partnerkorting tellen we het brutoloon, of de omzet vóór kosten voor een zelfstandige. Zo lezen belastingadviseurs het. De wet zegt alleen "eigen inkomen".`,
    fr: `Pour la limite de 68 000 Kč de la réduction pour conjoint, on compte le salaire brut, ou le chiffre d'affaires avant frais pour un indépendant. C'est la lecture des conseillers fiscaux. La loi dit seulement « revenu propre ».`,
  },
  'gap.married': {
    en: `A couple is taken as married. Unmarried partners get no spouse discount.`,
    nl: `Een koppel wordt als getrouwd beschouwd. Ongehuwde partners krijgen geen partnerkorting.`,
    fr: `Un couple est considéré comme marié. Des partenaires non mariés n'ont pas la réduction pour conjoint.`,
  },
  'gap.kidsSplit': {
    en: `With a partner, the page picks the split of the children between you that gives the household the lowest tax. Real parents choose it themselves, once a year.`,
    nl: `Met een partner kiest de pagina de verdeling van de kinderen tussen jullie die het gezin de laagste belasting geeft. Echte ouders kiezen die zelf, één keer per jaar.`,
    fr: `En couple, la page choisit la répartition des enfants entre vous qui donne au foyer l'impôt le plus bas. Les vrais parents la choisissent eux-mêmes, une fois par an.`,
  },
  'gap.ztpp': {
    en: `The double discount for a child with a ZTP/P disability card isn't calculated.`,
    nl: `De dubbele korting voor een kind met een ZTP/P-kaart voor een handicap wordt niet berekend.`,
    fr: `La réduction doublée pour un enfant titulaire de la carte de handicap ZTP/P n'est pas calculée.`,
  },
  'gap.notIncl': {
    en: `Benefits, contract types and deductions that are left out are listed under "What's not included".`,
    nl: `Uitkeringen, contractvormen en aftrekken die niet meetellen, staan onder "Wat niet is meegerekend".`,
    fr: `Les aides, types de contrat et déductions laissés de côté sont listés sous « Ce qui n'est pas inclus ».`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `Only for people who work, look for work or cannot work, and who follow their support plan. Rent help is another part of the same benefit: at most 13,809 of rent for one person in Prague, plus energy costs. Children add a bonus of 500 each.`,
    nl: `Alleen voor wie werkt, werk zoekt of niet kan werken, en het begeleidingsplan volgt. Huurhulp is een ander deel van dezelfde uitkering: hoogstens 13.809 huur voor één persoon in Praag, plus energiekosten. Per kind komt er 500 bij.`,
    fr: `Seulement pour qui travaille, cherche un emploi ou ne peut pas travailler, et suit son plan d'aide. L'aide au loyer est une autre partie de la même prestation : au plus 13 809 de loyer pour une personne à Prague, plus l'énergie. Chaque enfant ajoute 500.`,
  },
  'social.unemployment': {
    en: `80% of net pay for 2 months, 50% for 2 more, then 40%. It lasts longer from age 52. Leaving the job yourself without a good reason cuts it to 45%. A cut of the first rate to 65% passed the lower house in December 2026 and is not law yet.`,
    nl: `80% van het nettoloon gedurende 2 maanden, 50% de volgende 2, daarna 40%. Vanaf 52 jaar duurt het langer. Wie zonder goede reden zelf ontslag neemt, krijgt 45%. Een verlaging van het eerste percentage naar 65% is in december 2026 door het lagerhuis goedgekeurd en is nog geen wet.`,
    fr: `80 % du salaire net pendant 2 mois, 50 % les 2 suivants, puis 40 %. La durée est plus longue dès 52 ans. Une démission sans bonne raison ramène le taux à 45 %. Une baisse du premier taux à 65 % a été votée par la chambre basse en décembre 2026, mais n'est pas encore une loi.`,
  },
  'social.child': {
    en: `Up to 1,000 per child, less once income passes 3 times the living minimum and nothing above 4 times. Both parents must work or be registered as looking for work. It replaced the old child allowance; up to 26 for students, otherwise until compulsory school ends.`,
    nl: `Tot 1.000 per kind, minder zodra het inkomen boven 3 keer het bestaansminimum komt en niets boven 4 keer. Beide ouders moeten werken of als werkzoekende ingeschreven zijn. Dit verving de oude kinderbijslag; tot 26 jaar voor studenten, anders tot het einde van de leerplicht.`,
    fr: `Jusqu'à 1 000 par enfant, moins dès que le revenu dépasse 3 fois le minimum vital et rien au-delà de 4 fois. Les deux parents doivent travailler ou être inscrits comme demandeurs d'emploi. Cela remplace l'ancienne allocation ; jusqu'à 26 ans pour les étudiants, sinon jusqu'à la fin de l'école obligatoire.`,
  },
  'social.leave': {
    en: `Parental allowance is a fixed total of 400,000 per child born from January 2027, spread as the parents like until age 3. Shown here over the full period; taken faster it pays much more per month. No part is reserved for one parent.`,
    nl: `De ouderschapsuitkering is een vast totaal van 400.000 per kind geboren vanaf januari 2027, naar keuze gespreid tot 3 jaar. Hier over de hele periode; wie ze sneller opneemt, krijgt per maand veel meer. Geen deel is voorbehouden aan één ouder.`,
    fr: `L'allocation parentale est un total fixe de 400 000 par enfant né dès janvier 2027, étalé au choix jusqu'à 3 ans. Ici sur toute la période ; prise plus vite, elle paie bien plus par mois. Aucune part n'est réservée à un parent.`,
  },
  'social.sick': {
    en: `60% of a reduced base: only 90% of a normal wage counts, and less of a high one. The rate rises to 66% after 30 days and 72% after 60.`,
    nl: `60% van een verlaagde basis: slechts 90% van een gewoon loon telt mee, en minder van een hoog loon. Het tarief stijgt naar 66% na 30 dagen en 72% na 60.`,
    fr: `60 % d'une base réduite : seuls 90 % d'un salaire normal comptent, et moins pour un salaire élevé. Le taux passe à 66 % après 30 jours et 72 % après 60.`,
  },
  'social.pension': {
    en: `This age is for people born in the second half of 1962; it is 64 years and 8 months for those born in 1963. Women who raised 2 children can retire at 63 years and 8 months, with more children earlier. The lowest pension needs 35 years of insurance. Without a pension, the superdávka pays 5,500 plus housing costs.`,
    nl: `Deze leeftijd geldt voor wie in de tweede helft van 1962 geboren is; voor wie in 1963 geboren is, is het 64 jaar en 8 maanden. Vrouwen die 2 kinderen opvoedden mogen met 63 jaar en 8 maanden, met meer kinderen vroeger. Voor het laagste pensioen zijn 35 verzekeringsjaren nodig. Zonder pensioen betaalt de superdávka 5.500 plus woonkosten.`,
    fr: `Cet âge vaut pour les personnes nées au second semestre 1962 ; il est de 64 ans et 8 mois pour celles nées en 1963. Les femmes ayant élevé 2 enfants partent à 63 ans et 8 mois, plus tôt avec plus d'enfants. La pension la plus basse demande 35 ans d'assurance. Sans pension, la superdávka verse 5 500 plus le logement.`,
  },
  'social.health': {
    en: `Every resident is insured; doctor and hospital are free, an emergency visit costs 90, and co-payments on covered medicines stop at 5,000 a year.`,
    nl: `Elke inwoner is verzekerd; arts en ziekenhuis zijn gratis, een spoedbezoek kost 90, en de eigen bijdrage voor vergoede geneesmiddelen stopt bij 5.000 per jaar.`,
    fr: `Tout résident est assuré ; médecin et hôpital sont gratuits, une visite aux urgences coûte 90, et la part payée sur les médicaments remboursés s'arrête à 5 000 par an.`,
  },
};
