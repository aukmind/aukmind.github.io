window.TAX_STRINGS = {
  title: { en: `Mexican Buying Power`, nl: `Mexicaanse koopkracht`, fr: `Pouvoir d'achat au Mexique` },
  eyebrow: { en: `Mexico · income 2026 · employee`, nl: `Mexico · inkomen 2026 · werknemer`, fr: `Mexique · revenus 2026 · salarié` },
  'f.eyebrow': {
    en: `Mexico · income 2026 · freelancer`,
    nl: `Mexico · inkomen 2026 · zelfstandige`,
    fr: `Mexique · revenus 2026 · indépendant`,
  },
  eyebrowMinister: { en: `Mexico · income 2026 · federal official`, nl: `Mexico · inkomen 2026 · federaal ambtsdrager`, fr: `Mexique · revenus 2026 · élu fédéral` },
  lead: {
    en: `Every tax on a Mexican salary in 2026, from what your employer pays to what you can buy. IMSS social security on both sides, retirement and housing funds paid by the employer, a state payroll tax, and income tax (ISR) on a tariff raised by 13% for 2026, with the employment subsidy at low pay.`,
    nl: `Alle belastingen op een Mexicaans loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen. IMSS-bijdragen aan beide kanten, pensioen- en woonfonds betaald door de werkgever, een loonbelasting van de deelstaat, en inkomstenbelasting (ISR) volgens een tabel die voor 2026 met 13% is opgetrokken, met de werkgelegenheidssubsidie bij lage lonen.`,
    fr: `Tous les prélèvements sur un salaire mexicain en 2026, de ce que paie votre employeur à ce que vous pouvez acheter. Cotisations IMSS des deux côtés, fonds de retraite et de logement payés par l'employeur, un impôt sur les salaires de l'État fédéré, et l'impôt sur le revenu (ISR) selon un barème relevé de 13% pour 2026, avec la subvention à l'emploi pour les bas salaires.`,
  },

  // Inputs panel
  coupleHint: {
    en: `In Mexico each person is taxed on their own income. Couples never file together, and neither a partner nor children lower your tax.`,
    nl: `In Mexico wordt iedereen op het eigen inkomen belast. Koppels doen nooit samen aangifte, en een partner of kinderen verlagen je belasting niet.`,
    fr: `Au Mexique, chacun est imposé sur son propre revenu. Les couples ne déclarent jamais ensemble, et ni un partenaire ni des enfants ne réduisent votre impôt.`,
  },
  commune: { en: `State`, nl: `Deelstaat`, fr: `État` },
  searchCommune: { en: `Search a state`, nl: `Zoek een deelstaat`, fr: `Rechercher un État` },
  searchN: { en: n => `Search ${n} states`, nl: n => `Zoek in ${n} deelstaten`, fr: n => `Rechercher parmi ${n} États` },
  loadingCommunes: { en: `Loading states…`, nl: `Deelstaten laden…`, fr: `Chargement des États…` },
  noCommune: { en: q => `No state matches "${q}"`, nl: q => `Geen deelstaat gevonden voor "${q}"`, fr: q => `Aucun État ne correspond à « ${q} »` },
  communesError: {
    en: `Couldn't load the list of states (communes.js next to this page). Set the payroll tax rate by hand below.`,
    nl: `Kon de lijst met deelstaten niet laden (communes.js naast deze pagina). Stel het tarief van de loonbelasting hieronder zelf in.`,
    fr: `Impossible de charger la liste des États (communes.js à côté de cette page). Réglez le taux de l'impôt sur les salaires à la main ci-dessous.`,
  },
  setByCommune: { en: `(set by the state)`, nl: `(volgt uit de deelstaat)`, fr: `(déterminé par l'État)` },
  isnLabel: { en: `State payroll tax (ISN)`, nl: `Loonbelasting deelstaat (ISN)`, fr: `Impôt sur les salaires de l'État (ISN)` },
  isnHint: {
    en: r => `Your employer pays ${r} of all your pay to the state where you work. It does not show on your payslip.`,
    nl: r => `Je werkgever betaalt ${r} van al je loon aan de deelstaat waar je werkt. Het staat niet op je loonstrook.`,
    fr: r => `Votre employeur verse ${r} de toute votre paie à l'État où vous travaillez. Cela n'apparaît pas sur votre fiche de paie.`,
  },
  vatStandard: { en: `(Mexico's standard rate is 16%, 8% in the northern border region)`, nl: `(het Mexicaanse normale tarief is 16%, 8% in de noordelijke grensregio)`, fr: `(le taux normal mexicain est de 16%, 8% dans la région frontalière nord)` },

  // Minister mode
  ministerOn: { en: `🏛️ I AM A FEDERAL OFFICIAL`, nl: `🏛️ IK BEN FEDERAAL AMBTSDRAGER`, fr: `🏛️ JE SUIS ÉLU FÉDÉRAL` },
  'minRole.pres': { en: `President`, nl: `President`, fr: `Présidente` },
  'minRole.sen': { en: `Senator`, nl: `Senator`, fr: `Sénateur` },
  'minRole.dip': { en: `Federal deputy`, nl: `Federaal afgevaardigde`, fr: `Député fédéral` },
  ministerHint: {
    en: `Pay set in the 2026 federal budget (PEF). For the President and senators it gives the amount after tax: the gross here is the pay that would leave that amount after social security (ISSSTE) and income tax (ISR). For deputies it is the gross pay itself. Paid 12 times a year; the year-end bonus is left out.`,
    nl: `Loon vastgelegd in de federale begroting 2026 (PEF). Voor de president en senatoren geeft die het bedrag na belasting: het bruto hier is het loon dat dat bedrag overlaat na sociale zekerheid (ISSSTE) en inkomstenbelasting (ISR). Voor afgevaardigden is het het brutoloon zelf. 12 keer per jaar betaald; de eindejaarspremie is weggelaten.`,
    fr: `Paie fixée par le budget fédéral 2026 (PEF). Pour la présidente et les sénateurs, il donne le montant après impôt : le brut ici est la paie qui laisse ce montant après la sécurité sociale (ISSSTE) et l'impôt sur le revenu (ISR). Pour les députés, c'est la paie brute elle-même. Versée 12 fois par an ; la prime de fin d'année est laissée de côté.`,
  },
  minSalaryHint: {
    en: `Yearly gross: the monthly amount × 12. For the President and senators, worked back from the take-home amount in the budget.`,
    nl: `Jaarlijks bruto: het maandbedrag × 12. Voor de president en senatoren teruggerekend vanaf het nettobedrag in de begroting.`,
    fr: `Brut annuel : le montant mensuel × 12. Pour la présidente et les sénateurs, recalculé à partir du net donné par le budget.`,
  },
  'tip.ministerRules': {
    en: `Federal officials get social security from ISSSTE, the public servants' fund, not from IMSS like private employees. They pay income tax (ISR) like anyone. No state payroll tax is counted. The 2026 budget (PEF) gives the President MX$134,290 a month after tax, and senators MX$131,874. Deputies get MX$110,579 a month before tax. The Constitution (art. 127) says no public servant may earn more than the President.`,
    nl: `Federale ambtsdragers krijgen sociale zekerheid via het ISSSTE, het fonds voor ambtenaren, niet via het IMSS zoals werknemers in de privésector. Ze betalen inkomstenbelasting (ISR) zoals iedereen. Er wordt geen loonbelasting van de deelstaat meegeteld. De begroting 2026 (PEF) geeft de presidente MX$ 134.290 per maand na belasting, en senatoren MX$ 131.874. Afgevaardigden krijgen MX$ 110.579 per maand vóór belasting. Volgens de grondwet (art. 127) mag geen ambtenaar meer verdienen dan de president.`,
    fr: `Les élus fédéraux ont leur sécurité sociale à l'ISSSTE, la caisse des agents publics, pas à l'IMSS comme les salariés du privé. Ils paient l'impôt sur le revenu (ISR) comme tout le monde. Aucun impôt sur les salaires des États n'est compté. Le budget 2026 (PEF) donne à la présidente 134 290 MX$ par mois après impôt, et aux sénateurs 131 874 MX$. Les députés touchent 110 579 MX$ par mois avant impôt. Selon la Constitution (art. 127), aucun agent public ne peut gagner plus que le président.`,
  },
  'bd.minGross': {
    en: `Gross pay`,
    nl: `Brutoloon`,
    fr: `Paie brute`,
  },
  'bd.stateCost': { en: `Cost to the state`, nl: `Kost voor de staat`, fr: `Coût pour l'État` },
  'tip.minGross': {
    en: `For the President and senators, the budget gives the pay after tax: this is the gross pay that leaves the same amount once social security (ISSSTE) and income tax (ISR) are taken. For deputies it is the gross pay in the budget.`,
    nl: `Voor de president en senatoren geeft de begroting het loon na belasting: dit is het brutoloon dat hetzelfde bedrag overlaat na sociale zekerheid (ISSSTE) en inkomstenbelasting (ISR). Voor afgevaardigden is het het brutoloon uit de begroting.`,
    fr: `Pour la présidente et les sénateurs, le budget donne la paie après impôt : voici la paie brute qui laisse le même montant une fois la sécurité sociale (ISSSTE) et l'impôt (ISR) retirés. Pour les députés, c'est la paie brute du budget.`,
  },
  'tip.stateCost': { en: `Gross pay plus what the government pays to ISSSTE and to the FOVISSSTE housing fund.`, nl: `Brutoloon plus wat de overheid aan het ISSSTE en aan het woonfonds FOVISSSTE betaalt.`, fr: `Paie brute plus ce que l'État verse à l'ISSSTE et au fonds de logement FOVISSSTE.` },
  'comp.erMin': { en: `Government ISSSTE contributions`, nl: `ISSSTE-bijdragen overheid`, fr: `Cotisations ISSSTE de l'État` },
  'comp.eeMin': { en: `Your ISSSTE contributions`, nl: `Jouw ISSSTE-bijdragen`, fr: `Vos cotisations ISSSTE` },
  'tip.minEr': {
    en: cap => `About 20.1% of base pay, on pay up to ${cap} a month. It covers health care, health care for retirees, disability and life insurance, work accidents, social services, retirement, old age, and 5% for the FOVISSSTE housing fund.`,
    nl: cap => `Ongeveer 20,1% van het basisloon, op een loon tot ${cap} per maand. Het dekt gezondheidszorg, zorg voor gepensioneerden, invaliditeits- en levensverzekering, arbeidsongevallen, sociale diensten, pensioen, ouderdom, en 5% voor het woonfonds FOVISSSTE.`,
    fr: cap => `Environ 20,1% de la paie de base, sur une paie jusqu'à ${cap} par mois. Cela couvre la santé, la santé des retraités, l'assurance invalidité et vie, les accidents du travail, les services sociaux, la retraite, la vieillesse, et 5% pour le fonds de logement FOVISSSTE.`,
  },
  'tip.minEe': {
    en: cap => `10.625% of base pay, on pay up to ${cap} a month: 6.125% into your own retirement account, 2.75% health care, 0.625% health care for retirees, 0.625% disability and life insurance, 0.5% social services.`,
    nl: cap => `10,625% van het basisloon, op een loon tot ${cap} per maand: 6,125% naar je eigen pensioenrekening, 2,75% gezondheidszorg, 0,625% zorg voor gepensioneerden, 0,625% invaliditeits- en levensverzekering, 0,5% sociale diensten.`,
    fr: cap => `10,625% de la paie de base, sur une paie jusqu'à ${cap} par mois : 6,125% sur votre propre compte retraite, 2,75% santé, 0,625% santé des retraités, 0,625% assurance invalidité et vie, 0,5% services sociaux.`,
  },
  'tip.minIsn': {
    en: `Not counted for federal officials: most states don't charge their payroll tax to the federal government.`,
    nl: `Niet meegeteld voor federale ambtsdragers: de meeste deelstaten rekenen hun loonbelasting niet aan de federale overheid aan.`,
    fr: `Non compté pour les élus fédéraux : la plupart des États ne font pas payer leur impôt sur les salaires au gouvernement fédéral.`,
  },

  // Politicians on the chart
  'stat.pres': { en: `President`, nl: `President`, fr: `Présidente` },
  'stat.sen': { en: `Senator`, nl: `Senator`, fr: `Sénateur` },
  'stat.dip': { en: `Federal deputy`, nl: `Federaal afgevaardigde`, fr: `Député fédéral` },
  'pol.stat.pres': { en: `MX$134,290 a month after tax (PEF 2026)`, nl: `MX$ 134.290 per maand na belasting (PEF 2026)`, fr: `134 290 MX$ par mois après impôt (PEF 2026)` },
  'pol.stat.sen': { en: `MX$131,874 a month after tax (PEF 2026)`, nl: `MX$ 131.874 per maand na belasting (PEF 2026)`, fr: `131 874 MX$ par mois après impôt (PEF 2026)` },
  'pol.stat.dip': {
    en: `MX$110,579 a month before tax (PEF 2026)`,
    nl: `MX$ 110.579 per maand vóór belasting (PEF 2026)`,
    fr: `110 579 MX$ par mois avant impôt (PEF 2026)`,
  },
  'polNote.stat': {
    en: `Public servants' social security (ISSSTE) plus income tax. The face sits where a private-sector employee would take home the same.`,
    nl: `Sociale zekerheid voor ambtenaren (ISSSTE) plus inkomstenbelasting. Het hoofdje staat waar een werknemer in de privésector hetzelfde netto zou overhouden.`,
    fr: `Sécurité sociale des agents publics (ISSSTE) plus impôt sur le revenu. La tête est placée là où un salarié du privé toucherait le même net.`,
  },
  'polTipNote.pres': {
    en: `Claudia Sheinbaum. MX$134,290 a month after tax in 2026. No public servant may earn more.`,
    nl: `Claudia Sheinbaum. MX$ 134.290 per maand na belasting in 2026. Geen enkele ambtenaar mag meer verdienen.`,
    fr: `Claudia Sheinbaum. 134 290 MX$ par mois après impôt en 2026. Aucun agent public ne peut gagner plus.`,
  },
  'polTipNote.sen': {
    en: `A senator's normal pay after tax in 2026. Money for an office and staff comes on top and is not counted.`,
    nl: `Het gewone loon na belasting van een senator in 2026. Geld voor kantoor en medewerkers komt erbovenop en telt niet mee.`,
    fr: `La paie normale après impôt d'un sénateur en 2026. L'argent pour le bureau et le personnel s'ajoute et n'est pas compté.`,
  },
  'polTipNote.dip': {
    en: `A federal deputy's normal pay before tax in 2026. The year-end bonus and the extra money for law-making work are not counted.`,
    nl: `Het gewone loon vóór belasting van een federaal afgevaardigde in 2026. De eindejaarspremie en het extra geld voor wetgevend werk tellen niet mee.`,
    fr: `La paie normale avant impôt d'un député fédéral en 2026. La prime de fin d'année et l'argent en plus pour le travail législatif ne sont pas comptés.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Year-end bonuses are left out. Each face sits where a private-sector employee paid 12.6 months a year would take home the same. Sources: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Eindejaarspremies zijn weggelaten. Elk hoofdje staat waar een werknemer in de privésector met 12,6 maanden per jaar hetzelfde netto zou overhouden. Bronnen: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. Les primes de fin d'année sont laissées de côté. Chaque tête est placée là où un salarié du privé payé 12,6 mois par an toucherait le même net. Sources : ${links}.`,
  },
  'src.pol.pres': { en: `Wikipedia (es), citing PEF 2026 annex 23.1.2`, nl: `Wikipedia (es), naar PEF 2026 bijlage 23.1.2`, fr: `Wikipédia (es), d'après le PEF 2026 annexe 23.1.2` },
  'src.pol.sen': { en: `Wikipedia (es), citing PEF 2026 annex 23.2.3`, nl: `Wikipedia (es), naar PEF 2026 bijlage 23.2.3`, fr: `Wikipédia (es), d'après le PEF 2026 annexe 23.2.3` },
  'src.pol.dip': {
    en: `Publimetro: deputies' pay in the 2026 and 2027 budgets`,
    nl: `Publimetro: loon van afgevaardigden in de begrotingen 2026 en 2027`,
    fr: `Publimetro : paie des députés aux budgets 2026 et 2027`,
  },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },
  'zone.min': {
    en: `Minimum wage ends`,
    nl: `Einde minimumloon`,
    fr: `Fin du salaire minimum`,
  },
  'zoneTitle.min': {
    en: z => `Why does a raise lose money at ${z.from}?`,
    nl: z => `Waarom verlies je geld met opslag bij ${z.from}?`,
    fr: z => `Pourquoi une hausse fait-elle perdre de l'argent à ${z.from} ?`,
  },
  'zoneBody.min': {
    en: (z, imss, isr) => `On the minimum wage you pay no income tax (ISR), and your employer pays your share of social security (IMSS). Earn one peso more and both start at once, on your whole pay: about ${imss} a month for IMSS and ${isr} a month of income tax. That tax is already lowered by the work subsidy.`,
    nl: (z, imss, isr) => `Op het minimumloon betaal je geen inkomstenbelasting (ISR), en je werkgever betaalt jouw deel van de sociale zekerheid (IMSS). Verdien één peso meer en beide beginnen tegelijk, op je hele loon: ongeveer ${imss} per maand IMSS en ${isr} per maand inkomstenbelasting. De werksubsidie is daar al af.`,
    fr: (z, imss, isr) => `Au salaire minimum, vous ne payez pas d'impôt sur le revenu (ISR), et l'employeur paie votre part de sécurité sociale (IMSS). Un peso de plus et les deux démarrent d'un coup, sur toute votre paie : environ ${imss} par mois d'IMSS et ${isr} par mois d'impôt. L'aide à l'emploi en est déjà déduite.`,
  },
  'zone.sub': {
    en: `Work subsidy ends`,
    nl: `Werksubsidie stopt`,
    fr: `Fin de l'aide à l'emploi`,
  },
  'zoneTitle.sub': {
    en: z => `Why does a raise lose money at ${z.from}?`,
    nl: z => `Waarom verlies je geld met opslag bij ${z.from}?`,
    fr: z => `Pourquoi une hausse fait-elle perdre de l'argent à ${z.from} ?`,
  },
  'zoneBody.sub': {
    en: (z, sub) => `Up to this pay, a work subsidy takes ${sub} a month off your income tax. It does not shrink bit by bit: one peso above the limit, all of it is gone. You need a raise of more than that amount to be better off again.`,
    nl: (z, sub) => `Tot dit loon haalt een werksubsidie ${sub} per maand van je inkomstenbelasting af. Ze daalt niet stap voor stap: één peso boven de grens is ze helemaal weg. Je hebt meer opslag dan dat bedrag nodig om er weer op vooruit te gaan.`,
    fr: (z, sub) => `Jusqu'à cette paie, une aide à l'emploi retire ${sub} par mois de votre impôt. Elle ne baisse pas petit à petit : un peso au-dessus du plafond, elle disparaît en entier. Il faut une hausse supérieure à ce montant pour y gagner à nouveau.`,
  },
  'zone.cv': {
    en: `Higher pension rate`,
    nl: `Hoger pensioentarief`,
    fr: `Taux retraite plus élevé`,
  },
  'zoneTitle.cv': {
    en: z => `Why the bump at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi la bosse à ${z.from} ?`,
  },
  'zoneBody.cv': {
    en: (z, lo, hi, loss) => `Your base wage passes 4 UMA here. What your employer pays into your pension account for old age goes from ${lo} to ${hi}, on your whole base wage and not only on the part above: about ${loss} a month more at once. Your own pay does not drop. The higher rate just before this point still comes from the end of the work subsidy.`,
    nl: (z, lo, hi, loss) => `Je basisloon komt hier boven 4 UMA. Wat je werkgever voor ouderdom op je pensioenrekening stort, gaat van ${lo} naar ${hi}, op je hele basisloon en niet enkel op het deel erboven: in één keer ongeveer ${loss} per maand meer. Je eigen loon daalt niet. Het hogere tarief net voor dit punt komt nog van het einde van de werksubsidie.`,
    fr: (z, lo, hi, loss) => `Votre salaire de base dépasse ici 4 UMA. Ce que l'employeur verse pour la vieillesse sur votre compte retraite passe de ${lo} à ${hi}, sur tout le salaire de base et pas seulement sur la part au-delà : environ ${loss} par mois de plus d'un coup. Votre propre paie ne baisse pas. Le taux plus élevé juste avant ce point vient encore de la fin de l'aide à l'emploi.`,
  },
  'zone.steep': {
    en: `Tax rates climb fast`,
    nl: `Tarieven stijgen snel`,
    fr: `Les taux montent vite`,
  },
  'zoneTitle.steep': {
    en: z => `Why does the tax climb up to ${z.to}?`,
    nl: z => `Waarom stijgt de belasting tot ${z.to}?`,
    fr: z => `Pourquoi l'impôt grimpe-t-il jusqu'à ${z.to} ?`,
  },
  'zoneBody.steep': {
    en: (z, from, lo, hi) => `Three income tax (ISR) bands start one after the other between ${from} and ${z.to}. Together they lift the rate on extra income from ${lo} to ${hi}. After that, the next band is a long way off.`,
    nl: (z, from, lo, hi) => `Tussen ${from} en ${z.to} beginnen drie schijven van de inkomstenbelasting (ISR) vlak na elkaar. Samen brengen ze het tarief op extra inkomen van ${lo} naar ${hi}. Daarna ligt de volgende schijf een heel eind verder.`,
    fr: (z, from, lo, hi) => `Trois tranches de l'impôt sur le revenu (ISR) démarrent l'une après l'autre entre ${from} et ${z.to}. Ensemble, elles portent le taux sur le revenu en plus de ${lo} à ${hi}. Ensuite, la tranche suivante est bien plus loin.`,
  },
  'zone.br30': {
    en: `30% tax band`,
    nl: `Belastingschijf van 30%`,
    fr: `Tranche à 30%`,
  },
  'zoneTitle.br30': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.br30': {
    en: (z, T, lo, hi) => `Your taxable income passes ${T} a year. Each extra peso is now taxed at ${hi} instead of ${lo}. Only the part above that line pays the higher rate. Higher up, the rate still goes to 32%, 34% and 35%, in small steps.`,
    nl: (z, T, lo, hi) => `Je belastbaar inkomen komt boven ${T} per jaar. Elke extra peso wordt nu belast aan ${hi} in plaats van ${lo}. Enkel het deel boven die grens betaalt het hogere tarief. Verderop gaat het tarief nog naar 32%, 34% en 35%, in kleine stappen.`,
    fr: (z, T, lo, hi) => `Votre revenu imposable dépasse ${T} par an. Chaque peso en plus est maintenant imposé à ${hi} au lieu de ${lo}. Seule la part au-delà paie le taux plus élevé. Plus haut, le taux passe encore à 32%, 34% et 35%, par petites marches.`,
  },
  'zone.cap': {
    en: `Contribution ceiling`,
    nl: `Plafond bijdragen`,
    fr: `Plafond des cotisations`,
  },
  'zoneTitle.cap': {
    en: z => `Why does the tax on a raise drop at ${z.from}?`,
    nl: z => `Waarom daalt de belasting op opslag bij ${z.from}?`,
    fr: z => `Pourquoi le prélèvement sur une hausse baisse-t-il à ${z.from} ?`,
  },
  'zoneBody.cap': {
    en: (z, cap) => `Your base wage reaches the maximum of 25 UMA (${cap} a day). Above it, neither you nor your employer pays social security, pension or housing contributions on the extra. Only income tax and the state payroll tax still apply.`,
    nl: (z, cap) => `Je basisloon bereikt het maximum van 25 UMA (${cap} per dag). Daarboven betalen jij en je werkgever op het extra deel geen sociale zekerheid, pensioen of woonbijdrage meer. Enkel de inkomstenbelasting en de loonbelasting van de deelstaat blijven.`,
    fr: (z, cap) => `Votre salaire de base atteint le maximum de 25 UMA (${cap} par jour). Au-delà, ni vous ni l'employeur ne payez de sécurité sociale, de retraite ou de logement sur la part en plus. Il reste l'impôt sur le revenu et l'impôt sur les salaires de l'État.`,
  },
  'zone.resico': {
    en: `RESICO rate step`,
    nl: `Hoger RESICO-tarief`,
    fr: `Palier RESICO`,
  },
  'zoneTitle.resico': {
    en: z => `Why the jump at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi le saut à ${z.from} ?`,
  },
  'zoneBody.resico': {
    en: (z, lo, hi, loss) => `RESICO puts one rate on everything you invoice, not band by band. Above this turnover the rate goes from ${lo} to ${hi} on all of it: about ${loss} more tax a month at once.`,
    nl: (z, lo, hi, loss) => `RESICO legt één tarief op alles wat je factureert, niet schijf per schijf. Boven deze omzet gaat het tarief van ${lo} naar ${hi} op het hele bedrag: in één keer ongeveer ${loss} meer belasting per maand.`,
    fr: (z, lo, hi, loss) => `Le RESICO applique un seul taux à tout ce que vous facturez, pas tranche par tranche. Au-delà de ce chiffre d'affaires, le taux passe de ${lo} à ${hi} sur le tout : environ ${loss} d'impôt en plus par mois d'un coup.`,
  },
  'fl.resico': {
    en: `RESICO`,
    nl: `RESICO`,
    fr: `RESICO`,
  },
  'fl.honorarios': {
    en: `Professional fees`,
    nl: `Honoraria`,
    fr: `Honoraires`,
  },
  'flHint.resico': {
    en: `Simplified scheme: 1% to 2.5% of everything you invoice, up to MX$3.5 million a year. No compulsory social security.`,
    nl: `Vereenvoudigd stelsel: 1% tot 2,5% van alles wat je factureert, tot MX$ 3,5 miljoen per jaar. Geen verplichte sociale zekerheid.`,
    fr: `Régime simplifié : 1% à 2,5% de tout ce que vous facturez, jusqu'à 3,5 millions MX$ par an. Pas de sécurité sociale obligatoire.`,
  },
  'flHint.honorarios': {
    en: `General scheme (actividad profesional): income tax of 1.92% to 35% on your profit. No compulsory social security.`,
    nl: `Algemeen stelsel (actividad profesional): inkomstenbelasting van 1,92% tot 35% op je winst. Geen verplichte sociale zekerheid.`,
    fr: `Régime général (actividad profesional) : impôt de 1,92% à 35% sur votre bénéfice. Pas de sécurité sociale obligatoire.`,
  },
  'flTip.resico': {
    en: `The simplified trust scheme (Régimen Simplificado de Confianza). You pay one low rate each month on what clients paid you, VAT not included. You can't deduct expenses. Company clients hold back 1.25% as an advance on that tax. It is closed to shareholders of most companies and to people above MX$3.5 million a year.<br><br>Nothing goes to IMSS: no public health care, sick pay or pension builds up unless you join by choice, and that cost is not counted here.`,
    nl: `Het vereenvoudigde vertrouwensstelsel (Régimen Simplificado de Confianza). Je betaalt elke maand één laag tarief op wat klanten je betaalden, zonder btw. Kosten kun je niet aftrekken. Klanten die een bedrijf zijn, houden 1,25% in als voorschot op die belasting. Het is niet open voor aandeelhouders van de meeste bedrijven of boven MX$ 3,5 miljoen per jaar.<br><br>Er gaat niets naar het IMSS: je bouwt geen openbare zorg, ziekte-uitkering of pensioen op, tenzij je zelf aansluit, en die kost telt hier niet mee.`,
    fr: `Le régime simplifié de confiance (Régimen Simplificado de Confianza). Vous payez chaque mois un seul taux bas sur ce que vos clients vous ont versé, hors TVA. Les frais ne sont pas déductibles. Les entreprises clientes retiennent 1,25% comme avance sur cet impôt. Il est fermé aux actionnaires de la plupart des sociétés et au-delà de 3,5 millions MX$ par an.<br><br>Rien ne va à l'IMSS : ni soins publics, ni indemnités maladie, ni retraite, sauf adhésion volontaire, dont le coût n'est pas compté ici.`,
  },
  'flTip.honorarios': {
    en: `The general scheme for independent professionals. You pay the same yearly income tax table as employees, on what you invoice minus your proven expenses. There is no flat-rate deduction, so with no expenses all your turnover is taxed. Company clients hold back 10% as an advance.<br><br>Nothing goes to IMSS: no public health care, sick pay or pension builds up unless you join by choice, and that cost is not counted here.`,
    nl: `Het algemene stelsel voor zelfstandige professionals. Je betaalt volgens dezelfde jaartabel als werknemers, op wat je factureert min je bewezen kosten. Er is geen forfaitaire aftrek, dus zonder kosten wordt je hele omzet belast. Klanten die een bedrijf zijn, houden 10% in als voorschot.<br><br>Er gaat niets naar het IMSS: je bouwt geen openbare zorg, ziekte-uitkering of pensioen op, tenzij je zelf aansluit, en die kost telt hier niet mee.`,
    fr: `Le régime général des professionnels indépendants. Vous suivez le même barème annuel que les salariés, sur ce que vous facturez moins vos frais prouvés. Il n'y a pas de déduction forfaitaire : sans frais, tout votre chiffre d'affaires est imposé. Les entreprises clientes retiennent 10% comme avance.<br><br>Rien ne va à l'IMSS : ni soins publics, ni indemnités maladie, ni retraite, sauf adhésion volontaire, dont le coût n'est pas compté ici.`,
  },
  'f.rowDesc.full': {
    en: `income tax + VAT`,
    nl: `inkomstenbelasting + btw`,
    fr: `impôt sur le revenu + TVA`,
  },
  'f.rowDesc.work': {
    en: `income tax`,
    nl: `inkomstenbelasting`,
    fr: `impôt sur le revenu`,
  },
  'f.tip.taxable': {
    en: `Your turnover minus your proven expenses. The page assumes you have none. There is no flat-rate deduction for professional fees.`,
    nl: `Je omzet min je bewezen kosten. De pagina gaat ervan uit dat je er geen hebt. Voor honoraria bestaat geen forfaitaire aftrek.`,
    fr: `Votre chiffre d'affaires moins vos frais prouvés. La page suppose que vous n'en avez pas. Il n'existe pas de déduction forfaitaire pour les honoraires.`,
  },
  'f.tip.isr': {
    en: fl => fl === 'resico' ? `One rate on all your turnover: 1% up to MX$25,000 a month, 1.1% up to MX$50,000, 1.5% up to MX$83,333, 2% up to MX$208,333 and 2.5% above. No expenses, no personal deductions and no work subsidy. The monthly payment is final: no yearly return for this income.` : `The same yearly table as for employees, from 1.92% to 35%, on your profit. The work subsidy is only for employees. You pay an advance each month and settle in April.`,
    nl: fl => fl === 'resico' ? `Eén tarief op je hele omzet: 1% tot MX$ 25.000 per maand, 1,1% tot MX$ 50.000, 1,5% tot MX$ 83.333, 2% tot MX$ 208.333 en 2,5% daarboven. Geen kosten, geen persoonlijke aftrek en geen werksubsidie. De maandelijkse betaling is definitief: geen jaaraangifte voor dit inkomen.` : `Dezelfde jaartabel als voor werknemers, van 1,92% tot 35%, op je winst. De werksubsidie is er enkel voor werknemers. Je betaalt elke maand een voorschot en rekent af in april.`,
    fr: fl => fl === 'resico' ? `Un seul taux sur tout votre chiffre d'affaires : 1% jusqu'à 25 000 MX$ par mois, 1,1% jusqu'à 50 000 MX$, 1,5% jusqu'à 83 333 MX$, 2% jusqu'à 208 333 MX$ et 2,5% au-delà. Ni frais, ni déductions personnelles, ni aide à l'emploi. Le paiement mensuel est définitif : pas de déclaration annuelle pour ce revenu.` : `Le même barème annuel que les salariés, de 1,92% à 35%, sur votre bénéfice. L'aide à l'emploi est réservée aux salariés. Vous payez une avance chaque mois et réglez le solde en avril.`,
  },
  'f.tip.net': {
    en: `What you keep once income tax is paid. Health cover, sick leave and a pension are up to you: nothing is set aside here.`,
    nl: `Wat je overhoudt als de inkomstenbelasting betaald is. Zorg, ziekteverlof en pensioen regel je zelf: hier is niets opzijgezet.`,
    fr: `Ce que vous gardez une fois l'impôt payé. Santé, arrêts maladie et retraite sont à votre charge : rien n'est mis de côté ici.`,
  },

  // Tax components
  'comp.er': { en: `Employer IMSS contributions`, nl: `IMSS-bijdragen werkgever`, fr: `Cotisations patronales IMSS` },
  'comp.sar': { en: `Retirement account (AFORE)`, nl: `Pensioenrekening (AFORE)`, fr: `Compte retraite (AFORE)` },
  'comp.inf': { en: `Housing fund (INFONAVIT)`, nl: `Woonfonds (INFONAVIT)`, fr: `Fonds de logement (INFONAVIT)` },
  'comp.isn': { en: `State payroll tax (ISN)`, nl: `Loonbelasting deelstaat (ISN)`, fr: `Impôt sur les salaires (ISN)` },
  'comp.ee': { en: `Your IMSS contributions`, nl: `Jouw IMSS-bijdragen`, fr: `Vos cotisations IMSS` },
  'comp.isr': { en: `Income tax (ISR)`, nl: `Inkomstenbelasting (ISR)`, fr: `Impôt sur le revenu (ISR)` },
  'bd.taxable': { en: `Taxable income`, nl: `Belastbaar inkomen`, fr: `Revenu imposable` },
  'bd.exAg': { en: `Tax-free part of the year-end bonus`, nl: `Belastingvrij deel eindejaarspremie`, fr: `Part non imposée de la prime de fin d'année` },
  'bd.exPv': { en: `Tax-free part of the holiday bonus`, nl: `Belastingvrij deel vakantiepremie`, fr: `Part non imposée de la prime de vacances` },
  'bd.isrGross': { en: `Income tax before the subsidy`, nl: `Inkomstenbelasting vóór de subsidie`, fr: `Impôt avant l'aide` },
  'bd.sub': { en: `Work subsidy`, nl: `Werksubsidie`, fr: `Aide à l'emploi` },
  'er.fija': { en: `Flat health fee, 20.40% of the UMA per day`, nl: `Vaste gezondheidsbijdrage, 20,40% van de UMA per dag`, fr: `Cotisation santé fixe, 20,40% de l'UMA par jour` },
  'er.shifted': { en: `Your IMSS share, paid by the employer on the minimum wage`, nl: `Jouw IMSS-deel, betaald door de werkgever op het minimumloon`, fr: `Votre part IMSS, payée par l'employeur au salaire minimum` },
  'er.ret': { en: `Retirement`, nl: `Pensioen`, fr: `Retraite` },
  'er.cv': { en: `Old age and early retirement`, nl: `Ouderdom en vroegpensioen`, fr: `Vieillesse et retraite anticipée` },

  // Tooltips
  'tip.f126': {
    en: (ag, pv) => `12 monthly salaries plus the two bonuses the law requires: a year-end bonus (aguinaldo) of 15 days' pay, paid by 20 December, and a holiday bonus of 25% of the 12 days off in the first year, so 3 days' pay. Both count for social security. For income tax, the aguinaldo is tax-free up to ${ag} and the holiday bonus up to ${pv}.`,
    nl: (ag, pv) => `12 maandlonen plus de twee premies die de wet oplegt: een eindejaarspremie (aguinaldo) van 15 dagen loon, te betalen vóór 20 december, en een vakantiepremie van 25% van de 12 vrije dagen in het eerste jaar, dus 3 dagen loon. Beide tellen voor de sociale zekerheid. Voor de inkomstenbelasting is de aguinaldo belastingvrij tot ${ag} en de vakantiepremie tot ${pv}.`,
    fr: (ag, pv) => `12 salaires mensuels plus les deux primes imposées par la loi : une prime de fin d'année (aguinaldo) de 15 jours de salaire, versée avant le 20 décembre, et une prime de vacances de 25% des 12 jours de congé de la première année, soit 3 jours de salaire. Les deux comptent pour la sécurité sociale. Pour l'impôt, l'aguinaldo est exonéré jusqu'à ${ag} et la prime de vacances jusqu'à ${pv}.`,
  },
  'tip.f12': {
    en: `12 payments, as if the bonuses were spread into the monthly pay. The year-end and holiday bonuses are required by law, so this is mostly to compare with other countries.`,
    nl: `12 betalingen, alsof de premies over het maandloon gespreid zijn. De eindejaars- en vakantiepremie zijn wettelijk verplicht, dus dit dient vooral om met andere landen te vergelijken.`,
    fr: `12 versements, comme si les primes étaient réparties dans le salaire mensuel. Les primes de fin d'année et de vacances sont obligatoires : cette option sert surtout à comparer avec d'autres pays.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: `Couples never file together, and there is no tax break for a spouse or children. Each person is taxed on their own income, so your partner's pay doesn't change your tax, whether you are an employee or a freelancer.`,
    nl: `Koppels doen nooit samen aangifte, en er is geen belastingvoordeel voor een partner of kinderen. Iedereen wordt op het eigen inkomen belast, dus het loon van je partner verandert jouw belasting niet, of je nu werknemer of zelfstandige bent.`,
    fr: `Les couples ne déclarent jamais ensemble, et il n'y a pas d'avantage fiscal pour un conjoint ou des enfants. Chacun est imposé sur son propre revenu : la paie de votre partenaire ne change pas votre impôt, que vous soyez salarié ou indépendant.`,
  },
  'tip.isnRule': {
    en: `Each state sets its own payroll tax, paid by the employer on all pay, bonuses included. Most states charge 3% in 2026, from 2.5% in Aguascalientes to 4.25% in Baja California. Mexico City charges 4%. Some add extra charges or give discounts to small firms. Pick your state above, or set the rate here.`,
    nl: `Elke deelstaat bepaalt zijn eigen loonbelasting, betaald door de werkgever op al het loon, premies inbegrepen. De meeste deelstaten rekenen 3% in 2026, van 2,5% in Aguascalientes tot 4,25% in Baja California. Mexico-Stad rekent 4%. Sommige hebben extra heffingen of kortingen voor kleine bedrijven. Kies je deelstaat hierboven, of stel het tarief hier in.`,
    fr: `Chaque État fixe son impôt sur les salaires, payé par l'employeur sur toute la paie, primes comprises. La plupart des États demandent 3% en 2026, de 2,5% à Aguascalientes à 4,25% en Basse-Californie. Mexico applique 4%. Certains ajoutent des suppléments ou accordent des remises aux petites entreprises. Choisissez votre État ci-dessus, ou réglez le taux ici.`,
  },
  'tip.costShort': {
    en: `Gross salary plus the employer's social security (IMSS), retirement account, housing fund (INFONAVIT) and state payroll tax.`,
    nl: `Brutoloon plus de sociale zekerheid van de werkgever (IMSS), pensioenrekening, woonfonds (INFONAVIT) en loonbelasting van de deelstaat.`,
    fr: `Salaire brut plus la sécurité sociale patronale (IMSS), le compte retraite, le fonds de logement (INFONAVIT) et l'impôt sur les salaires de l'État.`,
  },
  'tip.er': {
    en: uma => `Your employer pays this for your health care, maternity, disability and life insurance, childcare and work injuries. Most of it is a share of your base wage (your daily pay, with the bonuses spread over the year). But one part is a flat amount, 20.40% of the UMA (${uma} a day), whatever you earn, so it weighs most on low pay. Work injury insurance is set at 0.54355%, the rate for the safest jobs.`,
    nl: uma => `Je werkgever betaalt dit voor je gezondheidszorg, moederschap, invaliditeits- en levensverzekering, kinderopvang en arbeidsongevallen. Het meeste is een deel van je basisloon (je dagloon, met de premies over het jaar gespreid). Maar één deel is een vast bedrag, 20,40% van de UMA (${uma} per dag), wat je ook verdient, dus het weegt het zwaarst op lage lonen. De verzekering arbeidsongevallen staat op 0,54355%, het tarief voor de veiligste banen.`,
    fr: uma => `L'employeur paie ceci pour votre santé, la maternité, l'assurance invalidité et vie, la garde d'enfants et les accidents du travail. L'essentiel est une part de votre salaire de base (votre salaire journalier, primes réparties sur l'année). Mais une part est un montant fixe, 20,40% de l'UMA (${uma} par jour), quel que soit votre salaire : elle pèse donc surtout sur les bas salaires. L'assurance accidents du travail est fixée à 0,54355%, le taux des emplois les plus sûrs.`,
  },
  'tip.sar': {
    en: `Your employer pays into your own AFORE retirement account: 2% for retirement plus an old-age part that a 2020 reform raises every year until 2030. In 2026 that part is 6.026% on the lowest full-time pay and 7.513% above 4 UMA. Only a base wage of exactly the minimum wage, without any bonus, pays 3.15%. It is compulsory, so it counts as a tax here, but the money is yours.`,
    nl: `Je werkgever stort op je eigen AFORE-pensioenrekening: 2% voor pensioen plus een ouderdomsdeel dat een hervorming van 2020 elk jaar optrekt tot 2030. In 2026 is dat deel 6,026% op het laagste voltijdse loon en 7,513% boven 4 UMA. Enkel een basisloon van precies het minimumloon, zonder premies, betaalt 3,15%. Het is verplicht, dus telt het hier als belasting, maar het geld is van jou.`,
    fr: `L'employeur verse sur votre propre compte retraite AFORE : 2% pour la retraite plus une part vieillesse qu'une réforme de 2020 augmente chaque année jusqu'en 2030. En 2026, cette part est de 6,026% sur la plus basse paie à temps plein et de 7,513% au-delà de 4 UMA. Seul un salaire de base égal au salaire minimum, sans aucune prime, paie 3,15%. Elle est obligatoire, donc comptée ici comme un prélèvement, mais l'argent est à vous.`,
  },
  'tip.inf': {
    en: `5% of your base wage, paid by your employer into your INFONAVIT housing account. You can use it for a home loan. If you never use it, you get it back with your pension.`,
    nl: `5% van je basisloon, door je werkgever gestort op je INFONAVIT-woonrekening. Je kunt het gebruiken voor een woonlening. Gebruik je het nooit, dan krijg je het terug met je pensioen.`,
    fr: `5% de votre salaire de base, versés par l'employeur sur votre compte logement INFONAVIT. Vous pouvez l'utiliser pour un prêt immobilier. Si vous ne l'utilisez jamais, vous le récupérez avec votre retraite.`,
  },
  'tip.isn': {
    en: `A state tax on wages, paid by your employer on everything it pays you, bonuses included, with no upper limit.`,
    nl: `Een belasting van de deelstaat op lonen, betaald door je werkgever op alles wat hij je betaalt, premies inbegrepen, zonder bovengrens.`,
    fr: `Un impôt de l'État sur les salaires, payé par l'employeur sur tout ce qu'il vous verse, primes comprises, sans plafond.`,
  },
  'tip.isnM': {
    en: `The rate is the general one of 2026. Some states add extra charges for education or security, or use lower rates for small payrolls.`,
    nl: `Dit is het algemene tarief van 2026. Sommige deelstaten rekenen extra voor onderwijs of veiligheid, of gebruiken lagere tarieven voor kleine loonlijsten.`,
    fr: `C'est le taux général de 2026. Certains États ajoutent des suppléments pour l'éducation ou la sécurité, ou ont des taux plus bas pour les petites masses salariales.`,
  },
  'tip.ee': {
    en: `Taken from your pay for social security (IMSS): 0.25% for sick pay, 0.375% for retirees' health care, 0.625% for disability and life insurance, 1.125% for old age into your AFORE, plus 0.40% on the part of your base wage above 3 UMA. It does not lower your income tax.`,
    nl: `Van je loon afgehouden voor sociale zekerheid (IMSS): 0,25% voor ziekte-uitkering, 0,375% voor zorg van gepensioneerden, 0,625% voor invaliditeits- en levensverzekering, 1,125% voor ouderdom naar je AFORE, plus 0,40% op het deel van je basisloon boven 3 UMA. Het verlaagt je inkomstenbelasting niet.`,
    fr: `Retenu sur votre paie pour la sécurité sociale (IMSS) : 0,25% pour les indemnités maladie, 0,375% pour la santé des retraités, 0,625% pour l'assurance invalidité et vie, 1,125% pour la vieillesse sur votre AFORE, plus 0,40% sur la part du salaire de base au-delà de 3 UMA. Cela ne réduit pas votre impôt.`,
  },
  'tip.capped': {
    en: cap => `Your base wage is above the maximum of 25 UMA (${cap} a day). The part above pays nothing for social security, retirement or housing.`,
    nl: cap => `Je basisloon ligt boven het maximum van 25 UMA (${cap} per dag). Het deel daarboven betaalt niets voor sociale zekerheid, pensioen of wonen.`,
    fr: cap => `Votre salaire de base dépasse le maximum de 25 UMA (${cap} par jour). La part au-delà ne paie rien pour la sécurité sociale, la retraite ou le logement.`,
  },
  'tip.taxable': {
    en: (ag, pv) => `The part of your pay that is taxed: gross pay minus the tax-free part of the bonuses. That is the year-end bonus up to 30 UMA (${ag}) and the holiday bonus up to 15 UMA (${pv}). Social security payments are not taken off.`,
    nl: (ag, pv) => `Het deel van je loon dat belast wordt: brutoloon min het belastingvrije deel van de premies. Dat is de eindejaarspremie tot 30 UMA (${ag}) en de vakantiepremie tot 15 UMA (${pv}). Bijdragen voor sociale zekerheid gaan er niet af.`,
    fr: (ag, pv) => `La part de votre paie qui est imposée : salaire brut moins la part non imposée des primes. C'est la prime de fin d'année jusqu'à 30 UMA (${ag}) et la prime de vacances jusqu'à 15 UMA (${pv}). Les cotisations sociales ne sont pas retirées.`,
  },
  'tip.isrGross': {
    en: `The 2026 tax table: each income band has a fixed amount, plus a rate on what you earn above the band's start, from 1.92% to 35%. The bands were raised by 13.2% for 2026, the first update since 2023.`,
    nl: `De belastingtabel van 2026: elke inkomensschijf heeft een vast bedrag, plus een tarief op wat je boven het begin van de schijf verdient, van 1,92% tot 35%. De schijven zijn voor 2026 met 13,2% opgetrokken, de eerste aanpassing sinds 2023.`,
    fr: `Le barème 2026 : chaque tranche de revenu a un montant fixe, plus un taux sur ce que vous gagnez au-dessus du début de la tranche, de 1,92% à 35%. Les tranches ont été relevées de 13,2% pour 2026, première mise à jour depuis 2023.`,
  },
  'tip.fee': { en: lo => `Fixed amount up to ${lo}`, nl: lo => `Vast bedrag tot ${lo}`, fr: lo => `Montant fixe jusqu'à ${lo}` },
  'tip.sub': {
    en: (amt, lim) => `If you earn ${lim} a month or less, your employer takes ${amt} a month off your income tax (15.02% of the monthly UMA). It can only cancel tax: you never get it as cash, and unused amounts are lost. Above the limit you get nothing at all.`,
    nl: (amt, lim) => `Verdien je ${lim} per maand of minder, dan haalt je werkgever ${amt} per maand van je inkomstenbelasting af (15,02% van de maandelijkse UMA). Het kan enkel belasting schrappen: je krijgt het nooit in geld, en wat niet gebruikt wordt gaat verloren. Boven de grens krijg je helemaal niets.`,
    fr: (amt, lim) => `Si vous gagnez ${lim} par mois ou moins, l'employeur retire ${amt} par mois de votre impôt (15,02% de l'UMA mensuelle). Elle ne peut qu'annuler de l'impôt : jamais versée en argent, et ce qui n'est pas utilisé est perdu. Au-delà du plafond, vous n'avez rien du tout.`,
  },
  'tip.subNone': { en: `You earn more than the limit each month: no subsidy.`, nl: `Je verdient elke maand meer dan de grens: geen subsidie.`, fr: `Vous gagnez plus que le plafond chaque mois : pas d'aide.` },
  'tip.isr': {
    en: mw => `Taken from your pay each month, and corrected by your employer at the end of the year. People who earn only the minimum wage (${mw} a month) pay no income tax.`,
    nl: mw => `Elke maand van je loon afgehouden, en op het einde van het jaar door je werkgever rechtgezet. Wie enkel het minimumloon verdient (${mw} per maand), betaalt geen inkomstenbelasting.`,
    fr: mw => `Retenu sur votre paie chaque mois, et corrigé par l'employeur en fin d'année. Les personnes au seul salaire minimum (${mw} par mois) ne paient pas d'impôt sur le revenu.`,
  },
  'tip.isrMin': { en: `You earn the minimum wage: no income tax.`, nl: `Je verdient het minimumloon: geen inkomstenbelasting.`, fr: `Vous êtes au salaire minimum : pas d'impôt sur le revenu.` },
  'tip.vatM': {
    en: `Food, medicine and books have 0% VAT, rent and some services have none, and the northern border area pays 8%. We apply the full rate to all your spending anyway, so this is the most it could be. Extra taxes on fuel, alcohol, tobacco and sugary drinks (IEPS) are not counted.`,
    nl: `Voeding, geneesmiddelen en boeken hebben 0% btw, huur en sommige diensten hebben er geen, en de noordelijke grensstreek betaalt 8%. We passen toch het volle tarief toe op al je uitgaven, dus dit is het maximum. Extra belastingen op brandstof, alcohol, tabak en suikerdranken (IEPS) tellen niet mee.`,
    fr: `L'alimentation, les médicaments et les livres ont 0% de TVA, le loyer et certains services n'en ont pas, et la zone frontalière nord paie 8%. On applique quand même le plein taux à toutes vos dépenses : c'est donc un maximum. Les taxes en plus sur les carburants, l'alcool, le tabac et les boissons sucrées (IEPS) ne sont pas comptées.`,
  },
  'tip.net': {
    en: calc => `What reaches your bank account over the year${calc}. Gross pay minus social security (IMSS), minus income tax (ISR).`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Brutoloon min sociale zekerheid (IMSS), min inkomstenbelasting (ISR).`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Salaire brut moins la sécurité sociale (IMSS), moins l'impôt sur le revenu (ISR).`,
  },

  // Rules used
  refEyebrow: { en: `Rules used · income 2026`, nl: `Gebruikte regels · inkomen 2026`, fr: `Règles utilisées · revenus 2026` },
  'ref.er': {
    en: { h: `1 · Employer`, li: [
      `Social security (IMSS): <span class="num">20.40%</span> of the UMA per day, <span class="num">1.10%</span> of the base wage above 3 UMA, then <span class="num">0.70%</span> + <span class="num">1.05%</span> + <span class="num">1.75%</span> + <span class="num">1%</span> + work accidents <span class="num">0.54355%</span> of the base wage.`,
      `Retirement <span class="num">2%</span> and old age <span class="num">6.026%</span> (up to 3 UMA) to <span class="num">7.513%</span> (above 4 UMA) into your AFORE; housing fund (INFONAVIT) <span class="num">5%</span>.`,
      `Base wage = yearly pay ÷ 365, up to 25 UMA (<span class="num">MX$2,932.75</span> a day). The UMA, a government reference amount, is <span class="num">MX$117.31</span> from February 2026.`,
    ] },
    nl: { h: `1 · Werkgever`, li: [
      `Sociale zekerheid (IMSS): <span class="num">20,40%</span> van de UMA per dag, <span class="num">1,10%</span> van het basisloon boven 3 UMA, dan <span class="num">0,70%</span> + <span class="num">1,05%</span> + <span class="num">1,75%</span> + <span class="num">1%</span> + arbeidsongevallen <span class="num">0,54355%</span> van het basisloon.`,
      `Pensioen <span class="num">2%</span> en ouderdom <span class="num">6,026%</span> (tot 3 UMA) tot <span class="num">7,513%</span> (boven 4 UMA) naar je AFORE; woonfonds (INFONAVIT) <span class="num">5%</span>.`,
      `Basisloon = jaarloon ÷ 365, tot 25 UMA (<span class="num">MX$ 2.932,75</span> per dag). De UMA, een referentiebedrag van de overheid, is <span class="num">MX$ 117,31</span> vanaf februari 2026.`,
    ] },
    fr: { h: `1 · Employeur`, li: [
      `Sécurité sociale (IMSS) : <span class="num">20,40%</span> de l'UMA par jour, <span class="num">1,10%</span> du salaire de base au-delà de 3 UMA, puis <span class="num">0,70%</span> + <span class="num">1,05%</span> + <span class="num">1,75%</span> + <span class="num">1%</span> + accidents du travail <span class="num">0,54355%</span> du salaire de base.`,
      `Retraite <span class="num">2%</span> et vieillesse de <span class="num">6,026%</span> (jusqu'à 3 UMA) à <span class="num">7,513%</span> (au-delà de 4 UMA) sur votre AFORE ; fonds de logement (INFONAVIT) <span class="num">5%</span>.`,
      `Salaire de base = paie annuelle ÷ 365, jusqu'à 25 UMA (<span class="num">2 932,75 MX$</span> par jour). L'UMA, un montant de référence de l'État, vaut <span class="num">117,31 MX$</span> depuis février 2026.`,
    ] },
  },
  'ref.ee': {
    en: { h: `2 · Employee contributions`, li: [`Social security (IMSS) <span class="num">2.375%</span> of the base wage, plus <span class="num">0.40%</span> above 3 UMA, with the same maximum. On the minimum wage the employer pays it instead (art. 36 of the Social Security Law).`] },
    nl: { h: `2 · Werknemersbijdragen`, li: [`Sociale zekerheid (IMSS) <span class="num">2,375%</span> van het basisloon, plus <span class="num">0,40%</span> boven 3 UMA, met hetzelfde maximum. Op het minimumloon betaalt de werkgever het in de plaats (art. 36 van de socialezekerheidswet).`] },
    fr: { h: `2 · Cotisations salariales`, li: [`Sécurité sociale (IMSS) <span class="num">2,375%</span> du salaire de base, plus <span class="num">0,40%</span> au-delà de 3 UMA, même maximum. Au salaire minimum, l'employeur la paie à la place (art. 36 de la loi sur la sécurité sociale).`] },
  },
  'ref.isn': {
    en: { h: `3 · State payroll tax`, li: [`Paid by the employer on all pay: Mexico City <span class="num">4%</span>, most states <span class="num">3%</span>, with a range of <span class="num">2.5%</span> to <span class="num">4.25%</span>.`] },
    nl: { h: `3 · Loonbelasting deelstaat`, li: [`Betaald door de werkgever op al het loon: Mexico-Stad <span class="num">4%</span>, de meeste deelstaten <span class="num">3%</span>, met een spreiding van <span class="num">2,5%</span> tot <span class="num">4,25%</span>.`] },
    fr: { h: `3 · Impôt sur les salaires des États`, li: [`Payé par l'employeur sur toute la paie : Mexico <span class="num">4%</span>, la plupart des États <span class="num">3%</span>, avec un écart de <span class="num">2,5%</span> à <span class="num">4,25%</span>.`] },
  },
  'ref.ir': {
    en: br => ({ h: `4 · Income tax (ISR)`, li: [`Yearly table on taxable income. Each slice has its own rate (the law writes it as a fixed amount per band, which gives the same result):${br}`] }),
    nl: br => ({ h: `4 · Inkomstenbelasting (ISR)`, li: [`Jaartabel op het belastbare inkomen. Elke schijf heeft haar eigen tarief (de wet schrijft het als een vast bedrag per schijf, met hetzelfde resultaat):${br}`] }),
    fr: br => ({ h: `4 · Impôt sur le revenu (ISR)`, li: [`Barème annuel sur le revenu imposable. Chaque tranche a son propre taux (la loi l'écrit comme un montant fixe par tranche, même résultat) :${br}`] }),
  },
  'ref.exempt': {
    en: { h: `5 · Bonuses`, li: [`Year-end bonus (aguinaldo) of at least 15 days' pay, tax-free up to 30 UMA (<span class="num">MX$3,519</span>). Holiday bonus of 25% of 12 days, tax-free up to 15 UMA (<span class="num">MX$1,760</span>). No income tax on the general minimum wage (<span class="num">MX$315.04</span> a day; <span class="num">MX$440.87</span> in the northern border area).`] },
    nl: { h: `5 · Premies`, li: [`Eindejaarspremie (aguinaldo) van minstens 15 dagen loon, belastingvrij tot 30 UMA (<span class="num">MX$ 3.519</span>). Vakantiepremie van 25% van 12 dagen, belastingvrij tot 15 UMA (<span class="num">MX$ 1.760</span>). Geen inkomstenbelasting op het algemene minimumloon (<span class="num">MX$ 315,04</span> per dag; <span class="num">MX$ 440,87</span> in de noordelijke grensstreek).`] },
    fr: { h: `5 · Primes`, li: [`Prime de fin d'année (aguinaldo) d'au moins 15 jours de salaire, non imposée jusqu'à 30 UMA (<span class="num">3 519 MX$</span>). Prime de vacances de 25% sur 12 jours, non imposée jusqu'à 15 UMA (<span class="num">1 760 MX$</span>). Pas d'impôt au salaire minimum général (<span class="num">315,04 MX$</span> par jour ; <span class="num">440,87 MX$</span> dans la zone frontalière nord).`] },
  },
  'ref.sub': {
    en: { h: `6 · Work subsidy`, li: [`<span class="num">15.02%</span> of the monthly UMA (<span class="num">MX$535.65</span>) off the monthly income tax, for monthly pay up to <span class="num">MX$11,492.66</span>. Never paid out as cash. For employees only.`] },
    nl: { h: `6 · Werksubsidie`, li: [`<span class="num">15,02%</span> van de maandelijkse UMA (<span class="num">MX$ 535,65</span>) af van de maandelijkse inkomstenbelasting, voor een maandloon tot <span class="num">MX$ 11.492,66</span>. Nooit in geld uitbetaald. Enkel voor werknemers.`] },
    fr: { h: `6 · Aide à l'emploi`, li: [`<span class="num">15,02%</span> de l'UMA mensuelle (<span class="num">535,65 MX$</span>) retirés de l'impôt mensuel, pour une paie jusqu'à <span class="num">11 492,66 MX$</span> par mois. Jamais versée en argent. Réservée aux salariés.`] },
  },
  'ref.fl': {
    en: { h: `7 · Freelancers`, li: [
      `RESICO: one rate on all turnover, by yearly amount: <span class="num">1%</span> up to MX$300,000, <span class="num">1.1%</span> up to MX$600,000, <span class="num">1.5%</span> up to MX$1,000,000, <span class="num">2%</span> up to MX$2,500,000, <span class="num">2.5%</span> up to the limit of MX$3,500,000.`,
      `Professional fees: the yearly income tax table of section 4 on turnover minus proven expenses.`,
      `Social security (IMSS) is not compulsory for freelancers. Joining by choice is possible and not counted.`,
    ] },
    nl: { h: `7 · Zelfstandigen`, li: [
      `RESICO: één tarief op de hele omzet, volgens het jaarbedrag: <span class="num">1%</span> tot MX$ 300.000, <span class="num">1,1%</span> tot MX$ 600.000, <span class="num">1,5%</span> tot MX$ 1.000.000, <span class="num">2%</span> tot MX$ 2.500.000, <span class="num">2,5%</span> tot de grens van MX$ 3.500.000.`,
      `Honoraria: de jaartabel van deel 4 op de omzet min bewezen kosten.`,
      `Sociale zekerheid (IMSS) is niet verplicht voor zelfstandigen. Vrijwillig aansluiten kan en telt hier niet mee.`,
    ] },
    fr: { h: `7 · Indépendants`, li: [
      `RESICO : un seul taux sur tout le chiffre d'affaires, selon le montant annuel : <span class="num">1%</span> jusqu'à 300 000 MX$, <span class="num">1,1%</span> jusqu'à 600 000 MX$, <span class="num">1,5%</span> jusqu'à 1 000 000 MX$, <span class="num">2%</span> jusqu'à 2 500 000 MX$, <span class="num">2,5%</span> jusqu'à la limite de 3 500 000 MX$.`,
      `Honoraires : le barème annuel de la section 4 sur le chiffre d'affaires moins les frais prouvés.`,
      `La sécurité sociale (IMSS) n'est pas obligatoire pour les indépendants. L'adhésion volontaire est possible et n'est pas comptée.`,
    ] },
  },
  'ref.vat': {
    en: { h: `8 · VAT on spending`, li: [
      `Standard rate <span class="num">16%</span>, applied to all of your net pay as if you spent all of it.`,
      `The VAT hidden in a price = price × r / (100 + r). At 16% that is 16 / 116 = <span class="num">13.79%</span> of what you pay.`,
    ] },
    nl: { h: `8 · Btw op uitgaven`, li: [
      `Normaal tarief <span class="num">16%</span>, toegepast op je hele nettoloon alsof je het helemaal uitgeeft.`,
      `De btw verstopt in een prijs = prijs × r / (100 + r). Bij 16% is dat 16 / 116 = <span class="num">13,79%</span> van wat je betaalt.`,
    ] },
    fr: { h: `8 · TVA sur les dépenses`, li: [
      `Taux normal <span class="num">16%</span>, appliqué à tout votre salaire net comme si vous le dépensiez entièrement.`,
      `La TVA cachée dans un prix = prix × r / (100 + r). À 16%, cela fait 16 / 116 = <span class="num">13,79%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `9 · Federal officials`, li: [
      `Pay after tax per month in the 2026 budget: President <span class="num">MX$134,290</span>, senators <span class="num">MX$131,874</span>. Deputies before tax: <span class="num">MX$110,579</span>.`,
      `Public servants' social security (ISSSTE): <span class="num">10.625%</span> paid by the official and about <span class="num">20.1%</span> by the government, on base pay up to 10 UMA. Income tax as on any salary.`,
    ] },
    nl: { h: `9 · Federale ambtsdragers`, li: [
      `Loon na belasting per maand in de begroting 2026: president <span class="num">MX$ 134.290</span>, senatoren <span class="num">MX$ 131.874</span>. Afgevaardigden vóór belasting: <span class="num">MX$ 110.579</span>.`,
      `Sociale zekerheid voor ambtenaren (ISSSTE): <span class="num">10,625%</span> betaald door de ambtsdrager en ongeveer <span class="num">20,1%</span> door de overheid, op het basisloon tot 10 UMA. Inkomstenbelasting zoals op elk loon.`,
    ] },
    fr: { h: `9 · Élus fédéraux`, li: [
      `Paie après impôt par mois au budget 2026 : présidente <span class="num">134 290 MX$</span>, sénateurs <span class="num">131 874 MX$</span>. Députés avant impôt : <span class="num">110 579 MX$</span>.`,
      `Sécurité sociale des agents publics (ISSSTE) : <span class="num">10,625%</span> payés par l'élu et environ <span class="num">20,1%</span> par l'État, sur la paie de base jusqu'à 10 UMA. Impôt comme sur tout salaire.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Profit sharing (PTU, 10% of company profits), savings funds and food vouchers, overtime, long-service bonuses, the higher minimum wage and 8% VAT of the northern border area, work accident rates above the safest class, and personal costs you can deduct in the yearly tax return (medical, home loan interest, school fees, extra retirement savings).`,
      `The figures assume a full year with the same pay each month and the 2026 UMA all year (it applies from February).`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Winstdeling (PTU, 10% van de bedrijfswinst), spaarfondsen en maaltijdbonnen, overuren, anciënniteitspremies, het hogere minimumloon en de 8% btw van de noordelijke grensstreek, tarieven arbeidsongevallen boven de veiligste klasse, en persoonlijke kosten die je in de jaaraangifte kunt aftrekken (medisch, hypotheekrente, schoolgeld, extra pensioensparen).`,
      `De bedragen gaan uit van een volledig jaar met elke maand hetzelfde loon en de UMA van 2026 het hele jaar (die geldt vanaf februari).`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `La participation aux bénéfices (PTU, 10% des bénéfices de l'entreprise), les fonds d'épargne et bons d'alimentation, les heures supplémentaires, les primes d'ancienneté, le salaire minimum plus élevé et la TVA à 8% de la zone frontalière nord, les taux d'accidents du travail au-delà de la classe la plus sûre, et les frais personnels déductibles dans la déclaration annuelle (médicaux, intérêts d'emprunt, frais de scolarité, épargne retraite en plus).`,
      `Les montants supposent une année complète au même salaire chaque mois et l'UMA 2026 toute l'année (elle s'applique depuis février).`,
    ] },
  },

  inheritLink: {
    en: `What an heir pays on an inheritance in Mexico →`,
    nl: `Wat een erfgenaam betaalt op een erfenis in Mexico →`,
    fr: `Ce que paie un héritier sur une succession au Mexique →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your payslip, the SAT and the IMSS decide.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je loonstrook, de SAT en het IMSS zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seuls votre fiche de paie, le SAT et l'IMSS font foi.`,
  },

  'src.isr': { en: `PwC: ISR tariff 2026`, nl: `PwC: ISR-tabel 2026`, fr: `PwC : barème ISR 2026` },
  'src.exempt': { en: `PwC: exempt employment income`, nl: `PwC: vrijgesteld arbeidsinkomen`, fr: `PwC : revenus salariaux exonérés` },
  'src.imss': {
    en: `IDC: social security rates 2026`,
    nl: `IDC: socialezekerheidstarieven 2026`,
    fr: `IDC : taux de sécurité sociale 2026`,
  },
  'src.sbc': {
    en: `Excélsior: IMSS figures for November 2026`,
    nl: `Excélsior: IMSS-cijfers van november 2026`,
    fr: `Excélsior : chiffres IMSS de novembre 2026`,
  },
  'src.resico': {
    en: `Income Tax Law: RESICO rates (art. 113-F)`,
    nl: `Wet inkomstenbelasting: RESICO-tarieven (art. 113-F)`,
    fr: `Loi de l'impôt sur le revenu : taux RESICO (art. 113-F)`,
  },
  'src.prof': {
    en: `Income Tax Law: deductible expenses (art. 103)`,
    nl: `Wet inkomstenbelasting: aftrekbare kosten (art. 103)`,
    fr: `Loi de l'impôt sur le revenu : frais déductibles (art. 103)`,
  },
  'src.flCheck': {
    en: `COFIDE: RESICO and professional fees 2026, worked examples`,
    nl: `COFIDE: RESICO en honoraria 2026, uitgewerkte voorbeelden`,
    fr: `COFIDE : RESICO et honoraires 2026, exemples chiffrés`,
  },
  'src.other': { en: `PwC: social security, payroll tax, VAT`, nl: `PwC: sociale zekerheid, loonbelasting, btw`, fr: `PwC : sécurité sociale, impôt sur les salaires, TVA` },
  'src.lss': { en: `Social Security Law (LSS)`, nl: `Socialezekerheidswet (LSS)`, fr: `Loi sur la sécurité sociale (LSS)` },
  'src.lisr': { en: `Income Tax Law (LISR)`, nl: `Wet inkomstenbelasting (LISR)`, fr: `Loi de l'impôt sur le revenu (LISR)` },
  'src.sub': { en: `Official Gazette (DOF): employment subsidy decree`, nl: `Staatsblad (DOF): decreet werkgelegenheidssubsidie`, fr: `Journal officiel (DOF) : décret de subvention à l'emploi` },
  'src.isn': {
    en: `El Contribuyente: payroll tax by state 2026`,
    nl: `El Contribuyente: loonbelasting per deelstaat 2026`,
    fr: `El Contribuyente : impôt sur les salaires par État 2026`,
  },
  'src.minWage': {
    en: `EY: minimum wages 2026`,
    nl: `EY: minimumlonen 2026`,
    fr: `EY : salaires minimums 2026`,
  },
  'src.lft': { en: `Federal Labour Law (LFT)`, nl: `Federale arbeidswet (LFT)`, fr: `Loi fédérale du travail (LFT)` },
  'src.issste': { en: `ISSSTE Law`, nl: `ISSSTE-wet`, fr: `Loi de l'ISSSTE` },
  'src.pef': { en: `Federal budget 2026 (PEF), annex 23`, nl: `Federale begroting 2026 (PEF), bijlage 23`, fr: `Budget fédéral 2026 (PEF), annexe 23` },

  // Known gaps and caveats
  'gap.check': {
    en: `The official gazette, the tax office (SAT) and Congress sites did not answer. The tax table, the work subsidy and the IMSS rates were read at PwC, IDC and other tax publishers, which agree with each other. The income tax was checked against worked examples from COFIDE; take-home pay after IMSS was not checked against a calculator.`,
    nl: `Het staatsblad, de belastingdienst (SAT) en de site van het Congres antwoordden niet. De belastingtabel, de werksubsidie en de IMSS-tarieven zijn gelezen bij PwC, IDC en andere fiscale uitgevers, die onderling overeenkomen. De inkomstenbelasting is nagerekend met voorbeelden van COFIDE; het nettoloon na IMSS is niet met een rekentool nagekeken.`,
    fr: `Le journal officiel, le fisc (SAT) et le site du Congrès n'ont pas répondu. Le barème, l'aide à l'emploi et les taux IMSS ont été lus chez PwC, IDC et d'autres éditeurs fiscaux, qui concordent. L'impôt a été vérifié avec des exemples chiffrés de COFIDE ; le net après IMSS n'a pas été vérifié avec un simulateur.`,
  },
  'gap.jan': {
    en: `The 2026 UMA (MX$117.31) is used for the whole year. In January the 2025 value still applied (MX$113.14), which changes yearly contributions by a few pesos, and by about 0.3% at the maximum.`,
    nl: `De UMA van 2026 (MX$ 117,31) geldt hier het hele jaar. In januari gold nog die van 2025 (MX$ 113,14), wat de jaarbijdragen enkele pesos verandert, en ongeveer 0,3% bij het maximum.`,
    fr: `L'UMA 2026 (117,31 MX$) est utilisée toute l'année. En janvier, celle de 2025 s'appliquait encore (113,14 MX$), ce qui change les cotisations annuelles de quelques pesos, et d'environ 0,3% au maximum.`,
  },
  'gap.fl': {
    en: `Freelancers: no expenses, the same turnover every month, and no voluntary social security (IMSS). The tax and VAT that company clients hold back are only advances and change nothing over the year. In the general scheme, personal deductions (medical, school fees, pension savings) are left out.`,
    nl: `Zelfstandigen: geen kosten, elke maand dezelfde omzet, en geen vrijwillige sociale zekerheid (IMSS). De belasting en btw die bedrijven als klant inhouden, zijn enkel voorschotten en veranderen niets over het jaar. In het algemene stelsel zijn persoonlijke aftrekken (medisch, schoolgeld, pensioensparen) weggelaten.`,
    fr: `Indépendants : pas de frais, le même chiffre d'affaires chaque mois, et pas de sécurité sociale (IMSS) volontaire. L'impôt et la TVA retenus par les entreprises clientes ne sont que des avances et ne changent rien sur l'année. Au régime général, les déductions personnelles (médical, scolarité, épargne retraite) sont laissées de côté.`,
  },
  'gap.next': {
    en: `Already decided for 2027: the minimum wage goes to MX$348.12 a day (MX$462.91 at the northern border), the RESICO limit to MX$5 million, and employer old-age contributions rise again.`,
    nl: `Al beslist voor 2027: het minimumloon gaat naar MX$ 348,12 per dag (MX$ 462,91 aan de noordgrens), de RESICO-grens naar MX$ 5 miljoen, en de ouderdomsbijdragen van de werkgever stijgen opnieuw.`,
    fr: `Déjà décidé pour 2027 : le salaire minimum passe à 348,12 MX$ par jour (462,91 MX$ à la frontière nord), la limite du RESICO à 5 millions MX$, et les cotisations vieillesse patronales augmentent encore.`,
  },
  'gap.isn': {
    en: `State payroll tax: general rates from one 2026 table. Other lists disagree for Nuevo León (3% used, 4% elsewhere), Coahuila, Tabasco, Tamaulipas and Quintana Roo. Sinaloa has a scale of 2.4% to 3%: 3% is used. Extra charges and discounts are left out.`,
    nl: `Loonbelasting van de deelstaten: algemene tarieven uit één tabel van 2026. Andere lijsten wijken af voor Nuevo León (hier 3%, elders 4%), Coahuila, Tabasco, Tamaulipas en Quintana Roo. Sinaloa heeft een schaal van 2,4% tot 3%: hier 3%. Extra heffingen en kortingen zijn weggelaten.`,
    fr: `Impôt sur les salaires des États : taux généraux tirés d'un seul tableau 2026. D'autres listes diffèrent pour le Nuevo León (3% ici, 4% ailleurs), Coahuila, Tabasco, Tamaulipas et Quintana Roo. Le Sinaloa a un barème de 2,4% à 3% : 3% ici. Suppléments et remises sont laissés de côté.`,
  },
  'gap.rt': {
    en: `Work accident insurance uses the average rate of the safest class, 0.54355%. The real rate depends on the risk of the work and the accidents in the firm: 7.59% on average in the riskiest class.`,
    nl: `De verzekering arbeidsongevallen gebruikt het gemiddelde tarief van de veiligste klasse, 0,54355%. Het echte tarief hangt af van het risico van het werk en de ongevallen in het bedrijf: gemiddeld 7,59% in de gevaarlijkste klasse.`,
    fr: `L'assurance accidents du travail utilise le taux moyen de la classe la plus sûre, 0,54355%. Le vrai taux dépend du risque du travail et des accidents dans l'entreprise : 7,59% en moyenne dans la classe la plus dangereuse.`,
  },
  'gap.issste': {
    en: `Officials' social security (10.625% paid by them, 20.145% by the government with the FOVISSSTE housing fund, on pay up to 10 UMA) could not be read again in the law. In reality it is due on a base salary that is lower than total pay.`,
    nl: `De sociale zekerheid van ambtsdragers (10,625% door henzelf, 20,145% door de overheid met het woonfonds FOVISSSTE, op het loon tot 10 UMA) kon niet opnieuw in de wet worden nagelezen. In werkelijkheid wordt ze berekend op een basisloon dat lager is dan het totale loon.`,
    fr: `La sécurité sociale des élus (10,625% à leur charge, 20,145% à celle de l'État avec le fonds de logement FOVISSSTE, sur la paie jusqu'à 10 UMA) n'a pas pu être relue dans la loi. En réalité, elle porte sur un salaire de base inférieur à la paie totale.`,
  },
  'gap.pef': {
    en: `Politicians' pay comes from press articles and Wikipedia quoting the 2026 budget: the budget itself could not be opened. The deputies' gross pay comes from the 2027 draft budget, which reports it as unchanged from 2026.`,
    nl: `Het loon van politici komt uit persartikels en Wikipedia, die de begroting 2026 aanhalen: de begroting zelf kon niet worden geopend. Het brutoloon van de afgevaardigden komt uit het begrotingsontwerp 2027, waar het gelijk blijft aan 2026.`,
    fr: `La paie des politiciens vient d'articles de presse et de Wikipédia qui citent le budget 2026 : le budget lui-même n'a pas pu être ouvert. La paie brute des députés vient du projet de budget 2027, où elle est inchangée par rapport à 2026.`,
  },
  'gap.polBonus': {
    en: `Politicians are paid 12 times a year here; their year-end bonus is left out.`,
    nl: `Politici worden hier 12 keer per jaar betaald; hun eindejaarsbonus is weggelaten.`,
    fr: `Les responsables sont payés 12 fois par an ici ; leur prime de fin d'année est laissée de côté.`,
  },
  'gap.avg': {
    en: `The average wage is the IMSS average for November 2026, MX$666.80 a day with bonuses spread in, turned into 12.6 monthly payments. It only covers jobs registered with IMSS. There is no median wage line (the pay that half of employees are above).`,
    nl: `Het gemiddelde loon is het IMSS-gemiddelde van november 2026, MX$ 666,80 per dag met de premies erin gespreid, omgerekend naar 12,6 maandlonen. Het dekt enkel jobs die bij het IMSS zijn aangegeven. Er is geen lijn voor het mediaanloon (het loon waar de helft van de werknemers boven zit).`,
    fr: `Le salaire moyen est la moyenne IMSS de novembre 2026, 666,80 MX$ par jour primes comprises, convertie en 12,6 versements. Elle ne couvre que les emplois déclarés à l'IMSS. Pas de ligne pour le salaire médian (celui au-dessus duquel se trouve la moitié des salariés).`,
  },
  'gap.notIncl': {
    en: `The northern border area, profit sharing, vouchers, yearly deductions and the rest of "What's not included" are left out.`,
    nl: `De noordelijke grensstreek, winstdeling, bonnen, jaarlijkse aftrekken en de rest van "Wat niet is meegerekend" ontbreken.`,
    fr: `La zone frontalière nord, la participation aux bénéfices, les bons, les déductions annuelles et le reste de « Ce qui n'est pas inclus » sont laissés de côté.`,
  },
  'gap.noBen': {
    en: `No separate benefit is counted, because we found none that follows pay. The work subsidy for low wages (subsidio para el empleo) is a cut in your income tax. It is already in the tax shown, and so is the jump where it ends. School grants such as Rita Cetina don't look at pay, as far as we found. For the grant for children of working mothers, the amounts in the press disagree and we found no income limit.`,
    nl: `Er wordt geen aparte steun meegeteld, omdat we er geen vonden die het loon volgt. De werksubsidie voor lage lonen (subsidio para el empleo) is een verlaging van je inkomstenbelasting. Die zit al in de getoonde belasting, net als de sprong waar ze stopt. Schoolbeurzen zoals Rita Cetina kijken niet naar het loon, voor zover we vonden. Voor de steun aan kinderen van werkende moeders spreken de bedragen in de pers elkaar tegen, en we vonden geen inkomensgrens.`,
    fr: `Aucune aide à part n'est comptée, car nous n'en avons trouvé aucune qui suive le salaire. L'aide à l'emploi pour les bas salaires (subsidio para el empleo) est une baisse de votre impôt sur le revenu. Elle est déjà dans l'impôt affiché, tout comme le saut là où elle s'arrête. Les bourses scolaires comme Rita Cetina ne regardent pas le salaire, d'après ce que nous avons trouvé. Pour l'aide aux enfants de mères qui travaillent, les montants de la presse se contredisent et nous n'avons trouvé aucun plafond de revenu.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `There is no last-resort income for adults of working age. Cash aid goes to set groups: people over 65, women from 60, people with a disability, pupils and young trainees.`,
    nl: `Er is geen laatste vangnet voor volwassenen op werkleeftijd. Geld gaat naar vaste groepen: 65-plussers, vrouwen vanaf 60, mensen met een handicap, scholieren en jongeren in opleiding.`,
    fr: `Il n'existe pas de revenu de dernier recours pour les adultes en âge de travailler. Les aides visent des groupes précis : plus de 65 ans, femmes dès 60 ans, personnes handicapées, élèves et jeunes en formation.`,
  },
  'social.unemployment': {
    en: `There is no national unemployment insurance. Mexico City runs its own aid of 3,566 pesos a month for at most 3 months, open only during short sign-up rounds.`,
    nl: `Er is geen nationale werkloosheidsverzekering. Mexico-Stad heeft een eigen hulp van 3.566 peso per maand voor hoogstens 3 maanden, alleen tijdens korte inschrijfrondes.`,
    fr: `Il n'y a pas d'assurance chômage nationale. La ville de Mexico a sa propre aide de 3 566 pesos par mois pendant 3 mois au plus, ouverte seulement lors de courtes périodes d'inscription.`,
  },
  'social.child': {
    en: `There is no child benefit. State-school pupils can get a grant instead: a primary pupil gets 2,500 pesos once a year for school supplies, which is not counted here.`,
    nl: `Er is geen kinderbijslag. Leerlingen van openbare scholen kunnen wel een beurs krijgen: in de lagere school 2.500 peso per jaar voor schoolspullen, hier niet meegeteld.`,
    fr: `Il n'y a pas d'allocation familiale. Les élèves des écoles publiques peuvent recevoir une bourse : 2 500 pesos une fois par an en primaire pour les fournitures, non comptés ici.`,
  },
  'social.leave': {
    en: `Only for employees registered with social security (IMSS); undeclared workers, a large group in Mexico, get nothing. The father has 5 working days, paid by the employer.`,
    nl: `Alleen voor werknemers die bij de sociale zekerheid (IMSS) zijn aangegeven; wie niet is aangegeven, een grote groep in Mexico, krijgt niets. De vader heeft 5 werkdagen, betaald door de werkgever.`,
    fr: `Seulement pour les salariés déclarés à la sécurité sociale (IMSS) ; les travailleurs non déclarés, nombreux au Mexique, ne reçoivent rien. Le père a 5 jours ouvrables, payés par l'employeur.`,
  },
  'social.sick': {
    en: `Social security pays 60% of insured pay from the fourth day; the employer owes nothing by law. The 52 weeks can be extended to 78.`,
    nl: `De sociale zekerheid betaalt 60% van het verzekerde loon vanaf de vierde dag; de werkgever hoeft wettelijk niets te betalen. De 52 weken kunnen tot 78 verlengd worden.`,
    fr: `La sécurité sociale verse 60 % du salaire assuré dès le quatrième jour ; la loi n'impose rien à l'employeur. Les 52 semaines peuvent être portées à 78.`,
  },
  'social.pension': {
    en: `Everyone over 65 gets the floor, 6,400 pesos every two months, on top of any other pension; women get 1,550 a month from 60. The minimum pension shown is for people first insured before July 1997; the minimum for later workers depends on age, wage and weeks paid in. The floor normally rises in January; the 2027 amount was not published yet.`,
    nl: `Iedereen boven 65 krijgt de bodem, 6.400 peso per twee maanden, bovenop elk ander pensioen; vrouwen krijgen vanaf 60 1.550 per maand. Het getoonde minimumpensioen geldt voor wie voor juli 1997 verzekerd was; voor latere werknemers hangt het af van leeftijd, loon en gewerkte weken. De bodem stijgt gewoonlijk in januari; het bedrag voor 2027 was nog niet bekend.`,
    fr: `Toute personne de plus de 65 ans reçoit le plancher, 6 400 pesos tous les deux mois, en plus de toute autre pension ; les femmes ont 1 550 par mois dès 60 ans. La pension minimale indiquée vaut pour les assurés d'avant juillet 1997 ; pour les autres, elle dépend de l'âge, du salaire et des semaines cotisées. Le plancher augmente d'habitude en janvier ; le montant de 2027 n'était pas encore publié.`,
  },
  'social.health': {
    en: `Registered employees and their families use the hospitals of social security (IMSS) at no charge; others can use free public services, though many people pay private doctors themselves.`,
    nl: `Aangegeven werknemers en hun gezin gaan gratis naar de ziekenhuizen van de sociale zekerheid (IMSS); anderen kunnen naar gratis openbare diensten, al betalen veel mensen zelf een privédokter.`,
    fr: `Les salariés déclarés et leur famille sont soignés sans frais dans les hôpitaux de la sécurité sociale (IMSS) ; les autres ont accès à des services publics gratuits, mais beaucoup paient eux-mêmes un médecin privé.`,
  },
};
