window.TAX_STRINGS = {
  title: { en: `Polish Buying Power`, nl: `Poolse koopkracht`, fr: `Pouvoir d'achat en Pologne` },
  eyebrow: { en: `Poland · 2026 income · employment contract`, nl: `Polen · inkomen 2026 · arbeidsovereenkomst`, fr: `Pologne · revenus 2026 · contrat de travail` },
  eyebrowMinister: { en: `Poland · 2026 income · minister`, nl: `Polen · inkomen 2026 · minister`, fr: `Pologne · revenus 2026 · ministre` },
  'f.eyebrow': { en: `Poland · 2026 income · freelancer (B2B)`, nl: `Polen · inkomen 2026 · zelfstandige (B2B)`, fr: `Pologne · revenus 2026 · indépendant (B2B)` },
  lead: {
    en: `Every tax on Polish pay in 2026, from what your employer or client pays to what you can buy. For an employment contract (umowa o pracę), or for working for yourself (B2B).`,
    nl: `Alle belastingen op een Pools inkomen in 2026, van wat je werkgever of klant betaalt tot wat jij ermee kunt kopen. Voor een arbeidsovereenkomst (umowa o pracę) of als zelfstandige (B2B).`,
    fr: `Tous les prélèvements sur un revenu polonais en 2026, de ce que paie votre employeur ou votre client à ce que vous pouvez acheter. Pour un contrat de travail (umowa o pracę) ou à votre compte (B2B).`,
  },

  // Inputs panel
  coupleHint: {
    en: `Married, filing one tax return together. The tax is worked out on half of what the couple earns, then doubled. It isn't allowed when one of you is a freelancer on the lump-sum or flat tax.`,
    nl: `Getrouwd, met één gezamenlijke belastingaangifte. De belasting wordt berekend op de helft van wat het koppel verdient, en dan verdubbeld. Dat mag niet als een van jullie zelfstandige is met de forfaitaire belasting of de vlaktaks.`,
    fr: `Mariés, avec une seule déclaration commune. L'impôt est calculé sur la moitié de ce que gagne le couple, puis doublé. Ce n'est pas permis si l'un de vous est indépendant au forfait ou à l'impôt fixe.`,
  },
  partsHint: {
    en: a => `The 800+ child payment gives ${a} a month whatever you earn. It doesn't change your tax rate, so it isn't counted.`,
    nl: a => `De kinderbijslag 800+ geeft ${a} per maand, wat je ook verdient. Hij verandert je belastingtarief niet en telt dus niet mee.`,
    fr: a => `L'allocation 800+ verse ${a} par mois quel que soit votre salaire. Elle ne change pas votre taux, elle n'est donc pas comptée.`,
  },
  'rent.none': { en: `No housing allowance`, nl: `Geen woontoeslag`, fr: `Sans aide au logement` },
  rentLevel: { en: `Housing allowance, cost where you live`, nl: `Woontoeslag, kosten waar je woont`, fr: `Aide au logement, coût là où vous habitez` },
  cadre: { en: `Under 26 (youth relief)`, nl: `Jonger dan 26 (jongerenvrijstelling)`, fr: `Moins de 26 ans (exonération jeunes)` },
  vatStandard: { en: `(Polish standard rate is 23%)`, nl: `(het Poolse normale tarief is 23%)`, fr: `(le taux normal polonais est de 23%)` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.sec': { en: `Deputy minister`, nl: `Viceminister`, fr: `Vice-ministre` },
  'minRole.min': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.vpm': { en: `Deputy PM`, nl: `Vicepremier`, fr: `Vice-Premier ministre` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `A base salary + an allowance for the post, both set as multiples of a 2026 base amount. They pay social security (ZUS), the health contribution and income tax (PIT) like any employee.`,
    nl: `Een basisloon + een toeslag voor de functie, allebei vastgelegd als veelvoud van een basisbedrag voor 2026. Ze betalen sociale zekerheid (ZUS), de gezondheidsbijdrage en inkomstenbelasting (PIT) zoals elke werknemer.`,
    fr: `Un salaire de base + une indemnité de fonction, tous deux fixés en multiples d'un montant de base 2026. Ils paient la sécurité sociale (ZUS), la cotisation santé et l'impôt sur le revenu (PIT) comme tout salarié.`,
  },
  minSalaryHint: {
    en: `Pay for the year, set by law, without the bonus for years of service (up to 20%).`,
    nl: `Loon voor het jaar, vastgelegd in de wet, zonder de toeslag voor dienstjaren (tot 20%).`,
    fr: `Rémunération de l'année, fixée par la loi, sans la prime d'ancienneté (jusqu'à 20%).`,
  },
  'tip.ministerRules': {
    en: kb => `The 2026 budget law sets a base amount of ${kb}. A decree of the President multiplies it: Prime Minister 8.68 + 2.8, Deputy Prime Minister 7.98 + 2.24, minister 7.84 + 2.10, deputy minister 7.04 + 1.92 (base salary + allowance for the post). Ministers are appointed employees, so they pay social security (ZUS), the 9% health contribution and income tax (PIT) like anyone else. A bonus for years of service, up to 20%, comes on top and isn't counted. Ministers who are also MPs get no MP salary, but keep the parliamentary allowance.`,
    nl: kb => `De begrotingswet 2026 legt een basisbedrag van ${kb} vast. Een besluit van de president vermenigvuldigt het: premier 8,68 + 2,8, vicepremier 7,98 + 2,24, minister 7,84 + 2,10, viceminister 7,04 + 1,92 (basisloon + toeslag voor de functie). Ministers zijn benoemde werknemers, dus ze betalen sociale zekerheid (ZUS), de gezondheidsbijdrage van 9% en inkomstenbelasting (PIT) zoals iedereen. Een toeslag voor dienstjaren, tot 20%, komt erbovenop en telt niet mee. Ministers die ook parlementslid zijn, krijgen geen loon als parlementslid, maar houden de parlementaire vergoeding.`,
    fr: kb => `La loi de finances 2026 fixe un montant de base de ${kb}. Un décret du Président le multiplie : Premier ministre 8,68 + 2,8, vice-Premier ministre 7,98 + 2,24, ministre 7,84 + 2,10, vice-ministre 7,04 + 1,92 (salaire de base + indemnité de fonction). Les ministres sont des salariés nommés : ils paient la sécurité sociale (ZUS), la cotisation santé de 9% et l'impôt sur le revenu (PIT) comme tout le monde. Une prime d'ancienneté, jusqu'à 20%, s'ajoute et n'est pas comptée. Les ministres qui sont aussi députés ne touchent pas le salaire de député, mais gardent l'indemnité parlementaire.`,
  },
  'bd.minGross': { en: `Ministerial pay`, nl: `Ministersloon`, fr: `Rémunération ministérielle` },
  'bd.stateCost': { en: `Total paid by the State`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: kb => `Base salary + allowance for the post, as multiples of the 2026 base amount of ${kb}.`,
    nl: kb => `Basisloon + toeslag voor de functie, als veelvoud van het basisbedrag 2026 van ${kb}.`,
    fr: kb => `Salaire de base + indemnité de fonction, en multiples du montant de base 2026 de ${kb}.`,
  },
  'tip.minMonth': { en: `Per month`, nl: `Per maand`, fr: `Par mois` },
  'tip.stateCost': {
    en: `Pay + what the State pays on top for social security (ZUS) and the Labour Fund. State bodies don't pay into the fund that covers wages when a firm goes bankrupt. The tax rates on work and in total are measured against this amount.`,
    nl: `Loon + wat de staat erbovenop betaalt voor sociale zekerheid (ZUS) en het Arbeidsfonds. Overheidsinstellingen betalen niet in het fonds dat lonen dekt als een bedrijf failliet gaat. De belasting op arbeid en de totale belasting worden aan dit bedrag afgemeten.`,
    fr: `Rémunération + ce que l'État paie en plus pour la sécurité sociale (ZUS) et le Fonds du travail. Les organismes publics ne cotisent pas au fonds qui paie les salaires en cas de faillite. Les taux de prélèvement sur le travail et au total sont calculés sur ce montant.`,
  },
  'tip.minFund': {
    en: `The State pays 2.45% to the Labour Fund on ministers' pay, but nothing to the bankruptcy wage fund. MPs aren't employees, so neither applies to them.`,
    nl: `De staat betaalt 2,45% aan het Arbeidsfonds op het ministersloon, maar niets aan het loonfonds bij faillissement. Parlementsleden zijn geen werknemers, dus geen van beide geldt voor hen.`,
    fr: `L'État paie 2,45% au Fonds du travail sur la paie des ministres, mais rien au fonds des salaires en cas de faillite. Les députés ne sont pas salariés : ni l'un ni l'autre ne s'applique à eux.`,
  },
  'tip.minZr': { en: `Not counted in minister mode.`, nl: `Niet meegeteld in ministermodus.`, fr: `Non compté en mode ministre.` },
  polAllow: { en: `Parliamentary allowance, after tax`, nl: `Parlementaire vergoeding, na belasting`, fr: `Indemnité parlementaire, après impôt` },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.vpm': { en: `Deputy Prime Minister`, nl: `Vicepremier`, fr: `Vice-Premier ministre` },
  'stat.min': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.sec': { en: `Deputy minister`, nl: `Viceminister`, fr: `Vice-ministre` },
  'stat.mp': { en: `MP (Sejm)`, nl: `Parlementslid (Sejm)`, fr: `Député (Sejm)` },
  'pol.stat.pm': { en: `Base salary + allowance for the post (11.48 × base amount)`, nl: `Basisloon + toeslag voor de functie (11,48 × basisbedrag)`, fr: `Salaire de base + indemnité de fonction (11,48 × montant de base)` },
  'pol.stat.vpm': { en: `Base salary + allowance for the post (10.22 × base amount)`, nl: `Basisloon + toeslag voor de functie (10,22 × basisbedrag)`, fr: `Salaire de base + indemnité de fonction (10,22 × montant de base)` },
  'pol.stat.min': { en: `Base salary + allowance for the post (9.94 × base amount)`, nl: `Basisloon + toeslag voor de functie (9,94 × basisbedrag)`, fr: `Salaire de base + indemnité de fonction (9,94 × montant de base)` },
  'pol.stat.sec': { en: `Base salary + allowance for the post (8.96 × base amount)`, nl: `Basisloon + toeslag voor de functie (8,96 × basisbedrag)`, fr: `Salaire de base + indemnité de fonction (8,96 × montant de base)` },
  'pol.stat.mp': { en: `MP salary (80% of a deputy minister's pay), plus a parliamentary allowance worth 25% of it`, nl: `Loon als parlementslid (80% van het loon van een viceminister), plus een parlementaire vergoeding van 25% daarvan`, fr: `Salaire de député (80% de celui d'un vice-ministre), plus une indemnité parlementaire égale à 25% de ce salaire` },
  'polTitle.gov': { en: `Other public offices, gross pay`, nl: `Andere openbare ambten, brutoloon`, fr: `Autres fonctions publiques, rémunération brute` },
  'polTitle.corp': { en: `Heads of state-controlled companies, gross pay`, nl: `Topmensen van staatsbedrijven, brutoloon`, fr: `Dirigeants d'entreprises contrôlées par l'État, rémunération brute` },
  'pol.nbp': { en: `President, National Bank of Poland`, nl: `President, Nationale Bank van Polen`, fr: `Président de la Banque nationale de Pologne` },
  'pol.orlen': { en: `CEO, Orlen`, nl: `CEO, Orlen`, fr: `Président du directoire d'Orlen` },
  'polNote.minister': {
    en: `Base salary + allowance for the post, taxed like any salary: social security (ZUS), 9% health contribution, income tax (PIT). The bonus for years of service and the official home aren't counted. The head marks the employee salary that leaves the same net pay, for your household. The dot is their real gross pay.`,
    nl: `Basisloon + toeslag voor de functie, belast zoals elk loon: sociale zekerheid (ZUS), gezondheidsbijdrage van 9%, inkomstenbelasting (PIT). De toeslag voor dienstjaren en de ambtswoning tellen niet mee. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, voor jouw gezin. Het bolletje is hun echte brutoloon.`,
    fr: `Salaire de base + indemnité de fonction, imposés comme tout salaire : sécurité sociale (ZUS), cotisation santé de 9%, impôt sur le revenu (PIT). La prime d'ancienneté et le logement de fonction ne sont pas comptés. La tête marque le salaire d'un salarié qui donne le même net, pour votre foyer. Le point est leur vrai salaire brut.`,
  },
  'polNote.mp': {
    en: `MP salary with social security (ZUS), health contribution and income tax (PIT), plus the parliamentary allowance. That allowance is tax-free up to zł 3,000 a month, and the rest is taxed. Fixed sums for an office and housing aren't counted. The head marks the employee salary that leaves the same net pay.`,
    nl: `Loon als parlementslid met sociale zekerheid (ZUS), gezondheidsbijdrage en inkomstenbelasting (PIT), plus de parlementaire vergoeding. Die vergoeding is belastingvrij tot zł 3.000 per maand, de rest wordt belast. Vaste bedragen voor een kantoor en huisvesting tellen niet mee. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert.`,
    fr: `Salaire de député avec sécurité sociale (ZUS), cotisation santé et impôt sur le revenu (PIT), plus l'indemnité parlementaire. Celle-ci est exonérée jusqu'à 3 000 zł par mois, le reste est imposé. Les sommes fixes pour un bureau et un logement ne sont pas comptées. La tête marque le salaire d'un salarié qui donne le même net.`,
  },
  'polTipNote.nbp': {
    en: `zł 1,591,068 paid in 2025, bonuses included, according to the press. The monthly bonus went up from 130% to 150% of base pay in October 2026.`,
    nl: `zł 1.591.068 uitbetaald in 2025, premies inbegrepen, volgens de pers. De maandpremie steeg in oktober 2026 van 130% naar 150% van het basisloon.`,
    fr: `1 591 068 zł versés en 2025, primes comprises, d'après la presse. La prime mensuelle est passée de 130% à 150% du salaire de base en octobre 2026.`,
  },
  'polTipNote.orlen': {
    en: `Fixed pay of zł 1,498,000 agreed for 2025. A bonus of up to 100% of that can come on top, and isn't counted.`,
    nl: `Vast loon van zł 1.498.000 afgesproken voor 2025. Een bonus tot 100% daarvan kan erbij komen, en telt niet mee.`,
    fr: `Rémunération fixe de 1 498 000 zł convenue pour 2025. Un bonus jusqu'à 100% de ce montant peut s'ajouter, et n'est pas compté.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Pay is per year, shown on the chart as the year's pay ÷ 12. Ministers and MPs sit where an employee would take home the same net pay. The others sit at their gross pay. Pay rules: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Het loon is per jaar, op de grafiek als jaarloon ÷ 12. Ministers en parlementsleden staan waar een werknemer hetzelfde netto zou overhouden. De anderen staan op hun brutoloon. Loonregels: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. La rémunération est annuelle, placée sur le graphique en montant de l'année ÷ 12. Les ministres et les députés sont placés là où un salarié toucherait le même net. Les autres sont à leur brut. Règles de rémunération : ${links}.`,
  },
  'src.pol.pm': { en: `Presidential regulation on state officials' pay`, nl: `Presidentieel besluit over de lonen van staatsambten`, fr: `Règlement présidentiel sur la rémunération des hauts responsables` },
  'src.pol.vpm': { en: `Presidential regulation on state officials' pay`, nl: `Presidentieel besluit over de lonen van staatsambten`, fr: `Règlement présidentiel sur la rémunération des hauts responsables` },
  'src.pol.min': { en: `Presidential regulation on state officials' pay`, nl: `Presidentieel besluit over de lonen van staatsambten`, fr: `Règlement présidentiel sur la rémunération des hauts responsables` },
  'src.pol.sec': { en: `Presidential regulation on state officials' pay`, nl: `Presidentieel besluit over de lonen van staatsambten`, fr: `Règlement présidentiel sur la rémunération des hauts responsables` },
  'src.pol.mp': { en: `RMF24: MPs' pay in 2026`, nl: `RMF24: loon parlementsleden 2026`, fr: `RMF24 : salaire des députés en 2026` },
  'src.pol.nbp': { en: `Money.pl: NBP president's pay`, nl: `Money.pl: loon van de NBP-president`, fr: `Money.pl : rémunération du président de la NBP` },
  'src.pol.orlen': { en: `Money.pl: Orlen board pay`, nl: `Money.pl: loon van het Orlen-bestuur`, fr: `Money.pl : rémunération du directoire d'Orlen` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Freelance (sole trader, B2B)
  'fl.ryczalt': {
    en: `Lump sum 12%`,
    nl: `Forfait 12%`,
    fr: `Forfait 12%`,
  },
  'fl.liniowy': {
    en: `Flat tax 19%`,
    nl: `Vlaktaks 19%`,
    fr: `Impôt fixe 19%`,
  },
  'fl.skala': {
    en: `Tax scale`,
    nl: `Belastingschijven`,
    fr: `Barème`,
  },
  'flHint.ryczalt': {
    en: `Lump sum on turnover (ryczałt), at the 12% rate for IT services. Full ZUS.`,
    nl: `Forfait op de omzet (ryczałt), aan het tarief van 12% voor IT-diensten. Volledige ZUS.`,
    fr: `Forfait sur le chiffre d'affaires (ryczałt), au taux de 12% des services informatiques. ZUS complet.`,
  },
  'flHint.liniowy': {
    en: `19% on your profit (podatek liniowy), whatever you earn. Full ZUS.`,
    nl: `19% op je winst (podatek liniowy), wat je ook verdient. Volledige ZUS.`,
    fr: `19% sur votre bénéfice (podatek liniowy), quel que soit le montant. ZUS complet.`,
  },
  'flHint.skala': {
    en: `The same 12% and 32% rates as an employee (skala podatkowa). Full ZUS.`,
    nl: `Dezelfde tarieven van 12% en 32% als een werknemer (skala podatkowa). Volledige ZUS.`,
    fr: `Les mêmes taux de 12% et 32% qu'un salarié (skala podatkowa). ZUS complet.`,
  },
  'flTip.ryczalt': {
    en: `You pay 12% of your turnover, after your social contributions and half of your health contribution. No costs can be taken off, so it suits people with few costs. The rate depends on the work: 12% for most software work, 8.5% for many other services, 14% for engineers and architects, 15% for management consulting. No tax-free amount, no child credit, no joint return.`,
    nl: `Je betaalt 12% van je omzet, na je sociale bijdragen en de helft van je gezondheidsbijdrage. Kosten mag je niet aftrekken, dus het past bij wie weinig kosten heeft. Het tarief hangt af van het werk: 12% voor het meeste softwarewerk, 8,5% voor veel andere diensten, 14% voor ingenieurs en architecten, 15% voor managementadvies. Geen belastingvrij bedrag, geen kinderkorting, geen gezamenlijke aangifte.`,
    fr: `Vous payez 12% de votre chiffre d'affaires, après vos cotisations sociales et la moitié de la cotisation santé. Aucun frais n'est déductible : ce régime convient à ceux qui en ont peu. Le taux dépend de l'activité : 12% pour la plupart des métiers du logiciel, 8,5% pour beaucoup d'autres services, 14% pour les ingénieurs et architectes, 15% pour le conseil en gestion. Pas de montant non imposé, pas de crédit enfants, pas de déclaration commune.`,
  },
  'flTip.liniowy': {
    en: `You pay 19% of your profit, with no higher rate above it. The health contribution is 4.9% instead of 9%, and part of it is deductible. No tax-free amount, no child credit, no joint return.`,
    nl: `Je betaalt 19% van je winst, zonder hoger tarief daarboven. De gezondheidsbijdrage is 4,9% in plaats van 9%, en een deel is aftrekbaar. Geen belastingvrij bedrag, geen kinderkorting, geen gezamenlijke aangifte.`,
    fr: `Vous payez 19% de votre bénéfice, sans taux plus élevé au-delà. La cotisation santé est de 4,9% au lieu de 9%, et une partie est déductible. Pas de montant non imposé, pas de crédit enfants, pas de déclaration commune.`,
  },
  'flTip.skala': {
    en: `Your profit is taxed like a salary: nothing on the first zł 30,000, then 12%, then 32% above zł 120,000. The health contribution is 9% of your profit and isn't deductible. You keep the child credit and the joint return.`,
    nl: `Je winst wordt belast zoals een loon: niets op de eerste zł 30.000, dan 12%, dan 32% boven zł 120.000. De gezondheidsbijdrage is 9% van je winst en is niet aftrekbaar. Je houdt de kinderkorting en de gezamenlijke aangifte.`,
    fr: `Votre bénéfice est imposé comme un salaire : rien sur les 30 000 premiers zł, puis 12%, puis 32% au-delà de 120 000 zł. La cotisation santé est de 9% du bénéfice et n'est pas déductible. Vous gardez le crédit enfants et la déclaration commune.`,
  },
  'comp.sf': {
    en: `Social contributions (ZUS)`,
    nl: `Sociale bijdragen (ZUS)`,
    fr: `Cotisations sociales (ZUS)`,
  },
  'tip.sf': {
    en: b => `A fixed amount, whatever you invoice. It is worked out on ${b} a month, 60% of the average wage expected for 2026. Voluntary sickness cover and the Labour Fund are included.`,
    nl: b => `Een vast bedrag, wat je ook factureert. Het wordt berekend op ${b} per maand, 60% van het verwachte gemiddelde loon voor 2026. De vrijwillige ziekteverzekering en het Arbeidsfonds zijn inbegrepen.`,
    fr: b => `Un montant fixe, quel que soit votre chiffre d'affaires. Il est calculé sur ${b} par mois, 60% du salaire moyen prévu pour 2026. L'assurance maladie facultative et le Fonds du travail sont compris.`,
  },
  'tip.nfzLump': {
    en: (a, b) => `A fixed amount that depends on your turnover for the year, after social contributions: one amount up to ${a}, a second up to ${b}, a third above. Half of it comes off your taxed turnover.`,
    nl: (a, b) => `Een vast bedrag dat afhangt van je jaaromzet na sociale bijdragen: één bedrag tot ${a}, een tweede tot ${b}, een derde daarboven. De helft gaat van je belaste omzet af.`,
    fr: (a, b) => `Un montant fixe qui dépend de votre chiffre d'affaires annuel après cotisations sociales : un montant jusqu'à ${a}, un deuxième jusqu'à ${b}, un troisième au-delà. La moitié est déduite du chiffre d'affaires imposé.`,
  },
  'tip.nfzInc': {
    en: (r, min, ded) => `${r} of your profit, and at least ${min} a month. ${ded ? `You can take up to ${ded} a year of it off your taxed profit.` : `It can't be taken off your tax.`}`,
    nl: (r, min, ded) => `${r} van je winst, en minstens ${min} per maand. ${ded ? `Tot ${ded} per jaar mag van je belaste winst af.` : `Ze mag niet van je belasting af.`}`,
    fr: (r, min, ded) => `${r} de votre bénéfice, et au moins ${min} par mois. ${ded ? `Vous pouvez en déduire jusqu'à ${ded} par an de votre bénéfice imposé.` : `Elle ne peut pas être déduite de l'impôt.`}`,
  },
  'bd.taxableLump': {
    en: `Taxed turnover`,
    nl: `Belaste omzet`,
    fr: `Chiffre d'affaires imposé`,
  },
  'bd.taxableSelf': {
    en: `Taxed profit`,
    nl: `Belaste winst`,
    fr: `Bénéfice imposé`,
  },
  'tip.taxableSelf': {
    en: k => k === 'ryczalt' ? `Turnover − social contributions − half of the health contribution. The Labour Fund can't be taken off.` : k === 'liniowy' ? `Turnover − social contributions and Labour Fund − the deductible part of the health contribution.` : `Turnover − social contributions and Labour Fund. The health contribution can't be taken off.`,
    nl: k => k === 'ryczalt' ? `Omzet − sociale bijdragen − de helft van de gezondheidsbijdrage. Het Arbeidsfonds mag er niet af.` : k === 'liniowy' ? `Omzet − sociale bijdragen en Arbeidsfonds − het aftrekbare deel van de gezondheidsbijdrage.` : `Omzet − sociale bijdragen en Arbeidsfonds. De gezondheidsbijdrage mag er niet af.`,
    fr: k => k === 'ryczalt' ? `Chiffre d'affaires − cotisations sociales − la moitié de la cotisation santé. Le Fonds du travail n'est pas déductible.` : k === 'liniowy' ? `Chiffre d'affaires − cotisations sociales et Fonds du travail − la part déductible de la cotisation santé.` : `Chiffre d'affaires − cotisations sociales et Fonds du travail. La cotisation santé n'est pas déductible.`,
  },
  'tip.netSelf': {
    en: `What is left once your ZUS, health contribution and tax are paid, benefits included.`,
    nl: `Wat overblijft als je ZUS, gezondheidsbijdrage en belasting betaald zijn, steun inbegrepen.`,
    fr: `Ce qui reste une fois payés le ZUS, la cotisation santé et l'impôt, aides comprises.`,
  },
  'bd.apart': {
    en: `of which joint return lost`,
    nl: `waarvan verlies gezamenlijke aangifte`,
    fr: `dont perte de la déclaration commune`,
  },
  'tip.apart': {
    en: `With the lump sum or the flat tax, a couple can't file together. Your partner is taxed alone, and pays more than if you had no income and filed together.`,
    nl: `Met het forfait of de vlaktaks kan een koppel niet samen aangifte doen. Je partner wordt alleen belast, en betaalt meer dan wanneer jij geen inkomen had en jullie samen aangifte deden.`,
    fr: `Au forfait ou à l'impôt fixe, un couple ne peut pas déclarer ensemble. Votre conjoint est imposé seul et paie plus que si vous n'aviez aucun revenu et déclariez à deux.`,
  },
  'bd.sol': {
    en: `Solidarity levy`,
    nl: `Solidariteitsheffing`,
    fr: `Contribution de solidarité`,
  },
  'bd.solIn': {
    en: `of which solidarity levy`,
    nl: `waarvan solidariteitsheffing`,
    fr: `dont contribution de solidarité`,
  },
  'tip.sol': {
    en: (lim, r) => `${r} on the part of your taxable income above ${lim} a year. Each person has their own limit, even on a joint return.`,
    nl: (lim, r) => `${r} op het deel van je belastbaar inkomen boven ${lim} per jaar. Iedereen heeft een eigen grens, ook bij een gezamenlijke aangifte.`,
    fr: (lim, r) => `${r} sur la part de votre revenu imposable au-delà de ${lim} par an. Chacun a sa propre limite, même en déclaration commune.`,
  },
  'tip.big': {
    en: lim => `With 4 children or more, each parent pays no income tax on the first ${lim} of work income a year. Social security and the health contribution are still due.`,
    nl: lim => `Met 4 kinderen of meer betaalt elke ouder geen inkomstenbelasting op de eerste ${lim} arbeidsinkomen per jaar. Sociale zekerheid en gezondheidsbijdrage blijven verschuldigd.`,
    fr: lim => `Avec 4 enfants ou plus, chaque parent ne paie pas d'impôt sur les premiers ${lim} de revenus du travail par an. La sécurité sociale et la cotisation santé restent dues.`,
  },

  // Zones on the chart
  'zone.allowance': {
    en: `Family allowance fades`,
    nl: `Gezinsbijslag verdwijnt`,
    fr: `Allocation qui fond`,
  },
  'zoneTitle.allowance': {
    en: z => `Why is a raise taxed so much up to ${z.to}?`,
    nl: z => `Waarom gaat er zoveel van opslag af tot ${z.to}?`,
    fr: z => `Pourquoi une hausse est-elle si taxée jusqu'à ${z.to} ?`,
  },
  'zoneBody.allowance': {
    en: (z, crit, full, min, mw, fl) => `From ${z.from}, your household has more than ${crit} net per person a month. Each extra zloty of net income then takes one zloty off the family allowance (${full} a month at most). It is gone at ${z.to}, once less than ${min} would be left.${fl ? '' : ` The full-time minimum wage is ${mw}.`}`,
    nl: (z, crit, full, min, mw, fl) => `Vanaf ${z.from} heeft je gezin meer dan ${crit} netto per persoon per maand. Elke extra zloty netto kost dan één zloty gezinsbijslag (hoogstens ${full} per maand). Bij ${z.to} is ze weg, zodra er minder dan ${min} zou overblijven.${fl ? '' : ` Het voltijdse minimumloon is ${mw}.`}`,
    fr: (z, crit, full, min, mw, fl) => `À partir de ${z.from}, votre foyer dépasse ${crit} nets par personne et par mois. Chaque zloty net en plus retire alors un zloty d'allocation familiale (${full} par mois au maximum). Elle disparaît à ${z.to}, quand il en resterait moins de ${min}.${fl ? '' : ` Le salaire minimum à temps plein est de ${mw}.`}`,
  },
  'zone.housing': { en: `Housing allowance fades`, nl: `Woontoeslag loopt af`, fr: `L'aide au logement baisse` },
  'zoneTitle.housing': { en: z => `Why do you keep less of a raise up to ${z.to}?`, nl: z => `Waarom hou je minder over van opslag tot ${z.to}?`, fr: z => `Pourquoi garde-t-on moins d'une hausse jusqu'à ${z.to} ?` },
  'zoneBody.housing': {
    en: (z, own, max, min, fast, n) => `The housing allowance pays what your housing costs above ${own} of the household's net income, up to ${max} a month here. So each raise lowers it by ${own} of what you take home. ${fast ? `From about ${fast}, your household passes the income limit${n > 1 ? ' per person' : ''} and the allowance also drops by ${n > 1 ? 'the amount per person above it' : 'one zloty for each zloty above it'}. ` : ''}Amounts under ${min} aren't paid, so the last part goes at once.`,
    nl: (z, own, max, min, fast, n) => `De woontoeslag betaalt wat wonen je meer kost dan ${own} van het netto-inkomen van het gezin, hier tot ${max} per maand. Elke opslag verlaagt hem dus met ${own} van wat je netto overhoudt. ${fast ? `Vanaf ongeveer ${fast} zit je gezin boven de inkomensgrens${n > 1 ? ' per persoon' : ''} en daalt de toeslag ook met ${n > 1 ? 'het bedrag per persoon erboven' : 'één zloty per zloty erboven'}. ` : ''}Bedragen onder ${min} worden niet betaald, dus het laatste stuk valt in één keer weg.`,
    fr: (z, own, max, min, fast, n) => `L'aide au logement paie ce que votre logement coûte au-delà de ${own} du revenu net du foyer, jusqu'à ${max} par mois ici. Chaque hausse la réduit donc de ${own} de ce que vous touchez en plus. ${fast ? `Vers ${fast}, votre foyer dépasse la limite de revenu${n > 1 ? ' par personne' : ''} et l'aide baisse aussi ${n > 1 ? 'du dépassement par personne' : "d'un zloty par zloty de dépassement"}. ` : ''}Les montants sous ${min} ne sont pas versés : la fin disparaît d'un coup.`,
  },
  'zone.oneChild': {
    en: `Child credit lost`,
    nl: `Kinderkorting weg`,
    fr: `Crédit enfant perdu`,
  },
  'zoneTitle.oneChild': {
    en: z => `What do you lose at ${z.from}?`,
    nl: z => `Wat verlies je bij ${z.from}?`,
    fr: z => `Que perdez-vous à ${z.from} ?`,
  },
  'zoneBody.oneChild': {
    en: (z, c, lim) => `With one child, the tax credit of ${c} a year only exists while the parents' taxable income stays under ${lim} a year. One zloty over, and all of it goes at once. With two children or more there is no limit.`,
    nl: (z, c, lim) => `Met één kind bestaat de belastingkorting van ${c} per jaar alleen zolang het belastbaar inkomen van de ouders onder ${lim} per jaar blijft. Eén zloty erboven en ze valt in één keer weg. Vanaf twee kinderen is er geen grens.`,
    fr: (z, c, lim) => `Avec un enfant, le crédit d'impôt de ${c} par an n'existe que si le revenu imposable des parents reste sous ${lim} par an. Un zloty de plus, et il disparaît d'un coup. À partir de deux enfants, il n'y a pas de limite.`,
  },
  'zone.fixed': {
    en: `Fixed contributions first`,
    nl: `Eerst vaste bijdragen`,
    fr: `Cotisations fixes d'abord`,
  },
  'zoneTitle.fixed': {
    en: z => `Why does nothing stay below ${z.to}?`,
    nl: z => `Waarom blijft er niets over onder ${z.to}?`,
    fr: z => `Pourquoi ne reste-t-il rien sous ${z.to} ?`,
  },
  'zoneBody.fixed': {
    en: (z, soc, h) => `Every month you owe ${soc} of social contributions and at least ${h} for health, even without a client. Your first turnover only pays for that. In reality you would owe the difference: the page stops at zero.`,
    nl: (z, soc, h) => `Elke maand ben je ${soc} sociale bijdragen verschuldigd en minstens ${h} voor gezondheid, ook zonder klant. Je eerste omzet betaalt alleen dat. In werkelijkheid moet je het verschil bijleggen: de pagina stopt bij nul.`,
    fr: (z, soc, h) => `Chaque mois, vous devez ${soc} de cotisations sociales et au moins ${h} pour la santé, même sans client. Votre premier chiffre d'affaires ne sert qu'à cela. En réalité, vous devriez la différence : la page s'arrête à zéro.`,
  },
  'zone.health2': {
    en: `Second health band`,
    nl: `Tweede gezondheidsschijf`,
    fr: `2e palier santé`,
  },
  'zoneTitle.health2': {
    en: z => `Why the spike at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi le pic à ${z.from} ?`,
  },
  'zoneBody.health2': {
    en: (z, lim, a, b, y) => `The health contribution is a fixed amount per turnover band. Once your turnover after social contributions passes ${lim} a year, it goes from ${a} to ${b} a month, for the whole year. That is ${y} more a year for one zloty of turnover. Half of it comes off your taxed turnover.`,
    nl: (z, lim, a, b, y) => `De gezondheidsbijdrage is een vast bedrag per omzetschijf. Zodra je omzet na sociale bijdragen boven ${lim} per jaar komt, gaat ze van ${a} naar ${b} per maand, voor het hele jaar. Dat is ${y} meer per jaar voor één zloty omzet. De helft gaat van je belaste omzet af.`,
    fr: (z, lim, a, b, y) => `La cotisation santé est un montant fixe par tranche de chiffre d'affaires. Dès que votre chiffre d'affaires après cotisations sociales dépasse ${lim} par an, elle passe de ${a} à ${b} par mois, pour toute l'année. Cela fait ${y} de plus par an pour un zloty de chiffre d'affaires. La moitié est déduite du chiffre d'affaires imposé.`,
  },
  'zone.health3': {
    en: `Third health band`,
    nl: `Derde gezondheidsschijf`,
    fr: `3e palier santé`,
  },
  'zoneTitle.health3': {
    en: z => `Why the spike at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi le pic à ${z.from} ?`,
  },
  'zoneBody.health3': {
    en: (z, lim, a, b, y) => `The health contribution is a fixed amount per turnover band. Once your turnover after social contributions passes ${lim} a year, it goes from ${a} to ${b} a month, for the whole year. That is ${y} more a year for one zloty of turnover. Half of it comes off your taxed turnover.`,
    nl: (z, lim, a, b, y) => `De gezondheidsbijdrage is een vast bedrag per omzetschijf. Zodra je omzet na sociale bijdragen boven ${lim} per jaar komt, gaat ze van ${a} naar ${b} per maand, voor het hele jaar. Dat is ${y} meer per jaar voor één zloty omzet. De helft gaat van je belaste omzet af.`,
    fr: (z, lim, a, b, y) => `La cotisation santé est un montant fixe par tranche de chiffre d'affaires. Dès que votre chiffre d'affaires après cotisations sociales dépasse ${lim} par an, elle passe de ${a} à ${b} par mois, pour toute l'année. Cela fait ${y} de plus par an pour un zloty de chiffre d'affaires. La moitié est déduite du chiffre d'affaires imposé.`,
  },
  'zone.ownStart': {
    en: `Income tax starts`,
    nl: `Inkomstenbelasting begint`,
    fr: `Début de l'impôt`,
  },
  'zoneTitle.ownStart': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.ownStart': {
    en: (z, r, lim) => `With 4 children or more, your first ${lim} of turnover a year is free of income tax. Above it, the ${r} rate applies.`,
    nl: (z, r, lim) => `Met 4 kinderen of meer is je eerste ${lim} omzet per jaar vrij van inkomstenbelasting. Daarboven geldt het tarief van ${r}.`,
    fr: (z, r, lim) => `Avec 4 enfants ou plus, vos premiers ${lim} de chiffre d'affaires par an sont exonérés d'impôt. Au-delà, le taux de ${r} s'applique.`,
  },
  'zone.healthUp': {
    en: `Health above the minimum`,
    nl: `Gezondheid boven minimum`,
    fr: `Santé au-delà du minimum`,
  },
  'zoneTitle.healthUp': {
    en: z => `Why does more go from ${z.from}?`,
    nl: z => `Waarom gaat er meer af vanaf ${z.from}?`,
    fr: z => `Pourquoi en part-il plus à partir de ${z.from} ?`,
  },
  'zoneBody.healthUp': {
    en: (z, min, r, k) => `Up to here you pay the minimum health contribution of ${min} a month, so earning more doesn't raise it. Past this point it is ${r} of your profit${k === 'liniowy' ? ', part of which comes off your taxed profit' : ''}.`,
    nl: (z, min, r, k) => `Tot hier betaal je de minimale gezondheidsbijdrage van ${min} per maand, dus meer verdienen verhoogt ze niet. Voorbij dit punt is ze ${r} van je winst${k === 'liniowy' ? ', waarvan een deel van je belaste winst af mag' : ''}.`,
    fr: (z, min, r, k) => `Jusqu'ici, vous payez la cotisation santé minimale de ${min} par mois : gagner plus ne l'augmente pas. Au-delà, elle vaut ${r} de votre bénéfice${k === 'liniowy' ? ', dont une partie est déductible du bénéfice imposé' : ''}.`,
  },
  'zone.taxStart': {
    en: `Income tax starts`,
    nl: `Inkomstenbelasting begint`,
    fr: `Début de l'impôt`,
  },
  'zoneTitle.taxStart': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.taxStart': {
    en: (z, one, two, way, r, relief, lim) => `${way === 'joint' ? `A couple filing together pays no income tax on its first ${two} of taxable income a year (${one} each).` : way === 'parent' ? `A single parent pays no income tax on the first ${two} of taxable income a year, twice the normal ${one}.` : `The first ${one} of taxable income a year is free of income tax.`}${relief === 'big' ? ` With 4 children or more, the first ${lim} of each parent's work income is exempt on top.` : relief ? ` Under 26, the first ${lim} of pay is exempt on top.` : ''} Past that, the ${r} rate starts.`,
    nl: (z, one, two, way, r, relief, lim) => `${way === 'joint' ? `Een koppel met gezamenlijke aangifte betaalt geen inkomstenbelasting op de eerste ${two} belastbaar inkomen per jaar (${one} elk).` : way === 'parent' ? `Een alleenstaande ouder betaalt geen inkomstenbelasting op de eerste ${two} belastbaar inkomen per jaar, het dubbele van de gewone ${one}.` : `De eerste ${one} belastbaar inkomen per jaar is vrij van inkomstenbelasting.`}${relief === 'big' ? ` Met 4 kinderen of meer is ook de eerste ${lim} arbeidsinkomen van elke ouder vrijgesteld.` : relief ? ` Onder 26 is ook de eerste ${lim} loon vrijgesteld.` : ''} Daarboven begint het tarief van ${r}.`,
    fr: (z, one, two, way, r, relief, lim) => `${way === 'joint' ? `Un couple en déclaration commune ne paie pas d'impôt sur ses premiers ${two} de revenu imposable par an (${one} chacun).` : way === 'parent' ? `Un parent isolé ne paie pas d'impôt sur les premiers ${two} de revenu imposable par an, le double des ${one} habituels.` : `Les premiers ${one} de revenu imposable par an ne sont pas imposés.`}${relief === 'big' ? ` Avec 4 enfants ou plus, les premiers ${lim} de revenus du travail de chaque parent sont exonérés en plus.` : relief ? ` Avant 26 ans, les premiers ${lim} de salaire sont exonérés en plus.` : ''} Au-delà, le taux de ${r} commence.`,
  },
  'zone.startBoth': {
    en: `Tax and health start`,
    nl: `Belasting en gezondheid`,
    fr: `Impôt et santé démarrent`,
  },
  'zoneTitle.startBoth': {
    en: z => `Why the step near ${z.from}?`,
    nl: z => `Waarom de sprong rond ${z.from}?`,
    fr: z => `Pourquoi la marche vers ${z.from} ?`,
  },
  'zoneBody.startBoth': {
    en: (z, one, two, way, r, relief, lim, min) => `Two things start almost together. Your profit is now high enough to pay more than the minimum health contribution of ${min} a month. ${way === 'joint' ? `A couple filing together pays no income tax on its first ${two} of taxable income a year (${one} each).` : way === 'parent' ? `A single parent pays no income tax on the first ${two} of taxable income a year, twice the normal ${one}.` : `The first ${one} of taxable income a year is free of income tax.`}${relief === 'big' ? ` With 4 children or more, the first ${lim} of each parent's work income is exempt on top.` : relief ? ` Under 26, the first ${lim} of pay is exempt on top.` : ''} Past that, the ${r} rate starts.`,
    nl: (z, one, two, way, r, relief, lim, min) => `Twee dingen beginnen bijna samen. Je winst is nu hoog genoeg om meer dan de minimale gezondheidsbijdrage van ${min} per maand te betalen. ${way === 'joint' ? `Een koppel met gezamenlijke aangifte betaalt geen inkomstenbelasting op de eerste ${two} belastbaar inkomen per jaar (${one} elk).` : way === 'parent' ? `Een alleenstaande ouder betaalt geen inkomstenbelasting op de eerste ${two} belastbaar inkomen per jaar, het dubbele van de gewone ${one}.` : `De eerste ${one} belastbaar inkomen per jaar is vrij van inkomstenbelasting.`}${relief === 'big' ? ` Met 4 kinderen of meer is ook de eerste ${lim} arbeidsinkomen van elke ouder vrijgesteld.` : relief ? ` Onder 26 is ook de eerste ${lim} loon vrijgesteld.` : ''} Daarboven begint het tarief van ${r}.`,
    fr: (z, one, two, way, r, relief, lim, min) => `Deux choses commencent presque ensemble. Votre bénéfice est assez élevé pour payer plus que la cotisation santé minimale de ${min} par mois. ${way === 'joint' ? `Un couple en déclaration commune ne paie pas d'impôt sur ses premiers ${two} de revenu imposable par an (${one} chacun).` : way === 'parent' ? `Un parent isolé ne paie pas d'impôt sur les premiers ${two} de revenu imposable par an, le double des ${one} habituels.` : `Les premiers ${one} de revenu imposable par an ne sont pas imposés.`}${relief === 'big' ? ` Avec 4 enfants ou plus, les premiers ${lim} de revenus du travail de chaque parent sont exonérés en plus.` : relief ? ` Avant 26 ans, les premiers ${lim} de salaire sont exonérés en plus.` : ''} Au-delà, le taux de ${r} commence.`,
  },
  'zone.bracket': {
    en: `32% rate starts`,
    nl: `Tarief van 32% begint`,
    fr: `Début du taux à 32%`,
  },
  'zoneTitle.bracket': {
    en: z => `Why the jump at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi le saut à ${z.from} ?`,
  },
  'zoneBody.bracket': {
    en: (z, one, two, way, lo, hi) => `Income tax goes from ${lo} to ${hi} on each extra zloty. ${way === 'alone' ? `That happens once your taxable income passes ${one} a year.` : way === 'joint' ? `On a joint return, that happens once the couple's taxable income passes ${two} a year.` : `For a single parent, that happens once taxable income passes ${two} a year, twice the normal limit.`}`,
    nl: (z, one, two, way, lo, hi) => `De inkomstenbelasting gaat van ${lo} naar ${hi} op elke extra zloty. ${way === 'alone' ? `Dat gebeurt zodra je belastbaar inkomen boven ${one} per jaar komt.` : way === 'joint' ? `Bij een gezamenlijke aangifte gebeurt dat zodra het belastbaar inkomen van het koppel boven ${two} per jaar komt.` : `Bij een alleenstaande ouder gebeurt dat zodra het belastbaar inkomen boven ${two} per jaar komt, het dubbele van de gewone grens.`}`,
    fr: (z, one, two, way, lo, hi) => `L'impôt sur chaque zloty en plus passe de ${lo} à ${hi}. ${way === 'alone' ? `Cela arrive dès que votre revenu imposable dépasse ${one} par an.` : way === 'joint' ? `En déclaration commune, cela arrive dès que le revenu imposable du couple dépasse ${two} par an.` : `Pour un parent isolé, cela arrive dès que le revenu imposable dépasse ${two} par an, le double de la limite habituelle.`}`,
  },
  'zone.ceiling': {
    en: `ZUS ceiling`,
    nl: `ZUS-plafond`,
    fr: `Plafond ZUS`,
  },
  'zoneTitle.ceiling': {
    en: z => `Why does the tax drop at ${z.from}?`,
    nl: z => `Waarom zakt de belasting bij ${z.from}?`,
    fr: z => `Pourquoi la taxation baisse-t-elle à ${z.from} ?`,
  },
  'zoneBody.ceiling': {
    en: (z, cap, ee, er) => `Pension and disability contributions stop once your pay for the year reaches ${cap}. Above that, you no longer pay ${ee} and your employer no longer pays ${er}. Part of the gain goes back in income tax, because less is deducted. Sickness, health and the Labour Fund have no ceiling.`,
    nl: (z, cap, ee, er) => `De bijdragen voor pensioen en arbeidsongeschiktheid stoppen zodra je jaarloon ${cap} bereikt. Daarboven betaal jij geen ${ee} meer en je werkgever geen ${er}. Een deel van de winst gaat terug naar de inkomstenbelasting, omdat er minder wordt afgetrokken. Ziekte, gezondheid en het Arbeidsfonds hebben geen plafond.`,
    fr: (z, cap, ee, er) => `Les cotisations retraite et invalidité s'arrêtent quand votre salaire de l'année atteint ${cap}. Au-delà, vous ne payez plus ${ee} et votre employeur ne paie plus ${er}. Une partie du gain repart en impôt, car il y a moins à déduire. La maladie, la santé et le Fonds du travail n'ont pas de plafond.`,
  },
  'zone.solidarity': {
    en: `Solidarity levy`,
    nl: `Solidariteitsheffing`,
    fr: `Solidarité`,
  },
  'zoneTitle.solidarity': {
    en: z => `What is added from ${z.from}?`,
    nl: z => `Wat komt erbij vanaf ${z.from}?`,
    fr: z => `Qu'est-ce qui s'ajoute à partir de ${z.from} ?`,
  },
  'zoneBody.solidarity': {
    en: (z, lim, r) => `A solidarity levy of ${r} is due on taxable income above ${lim} a year. It pays for support for people with disabilities. Each person has their own limit, even on a joint return.`,
    nl: (z, lim, r) => `Op belastbaar inkomen boven ${lim} per jaar komt een solidariteitsheffing van ${r}. Ze betaalt steun voor mensen met een handicap. Iedereen heeft een eigen grens, ook bij een gezamenlijke aangifte.`,
    fr: (z, lim, r) => `Une contribution de solidarité de ${r} est due sur le revenu imposable au-delà de ${lim} par an. Elle finance l'aide aux personnes handicapées. Chacun a sa propre limite, même en déclaration commune.`,
  },

  // Tax components
  'comp.er': { en: `Employer ZUS`, nl: `Werkgevers-ZUS`, fr: `ZUS employeur` },
  'comp.fund': { en: `Labour Fund and wage guarantee fund`, nl: `Arbeidsfonds en loongarantiefonds`, fr: `Fonds du travail et fonds de garantie` },
  'comp.ee': { en: `Employee ZUS`, nl: `Werknemers-ZUS`, fr: `ZUS salariale` },
  'comp.nfz': { en: `Health contribution (NFZ)`, nl: `Gezondheidsbijdrage (NFZ)`, fr: `Cotisation santé (NFZ)` },
  'comp.ir': { en: `Income tax (PIT)`, nl: `Inkomstenbelasting (PIT)`, fr: `Impôt sur le revenu (PIT)` },
  'comp.zr': { en: `Family allowance`, nl: `Gezinsbijslag`, fr: `Allocation familiale` },
  'comp.child': { en: `Child tax credit`, nl: `Belastingkorting voor kinderen`, fr: `Crédit d'impôt pour enfants` },
  irRefund: { en: `+ Child credit refund, paid by the tax office`, nl: `+ Terugbetaalde kinderkorting, van de belastingdienst`, fr: `+ Crédit enfants remboursé par le fisc` },
  'comp.dm': { en: `Housing allowance`, nl: `Woontoeslag`, fr: `Aide au logement` },
  zrReceived: { en: `+ Family allowance, paid to the household`, nl: `+ Gezinsbijslag, betaald aan het gezin`, fr: `+ Allocation familiale, versée au foyer` },
  dmReceived: { en: `+ Housing allowance, paid to the household`, nl: `+ Woontoeslag, betaald aan het gezin`, fr: `+ Aide au logement, versée au foyer` },
  dmLost: { en: `Housing allowance your pay costs the household`, nl: `Woontoeslag die je loon het gezin kost`, fr: `Aide au logement que votre salaire fait perdre au foyer` },
  zrLost: { en: `Family allowance your pay costs the household`, nl: `Gezinsbijslag die je loon het gezin kost`, fr: `Allocation familiale que votre salaire fait perdre au foyer` },
  'bd.kup': { en: `Work expense deduction`, nl: `Aftrek beroepskosten`, fr: `Frais professionnels forfaitaires` },
  'bd.exempt': { en: `PIT-free under 26`, nl: `PIT-vrij onder 26`, fr: `Exonéré de PIT avant 26 ans` },
  'bd.taxablePl': { en: `Taxable income (gross − ZUS − expenses)`, nl: `Belastbaar inkomen (bruto − ZUS − kosten)`, fr: `Revenu imposable (brut − ZUS − frais)` },
  'bd.childIn': { en: `of which child tax credit`, nl: `waarvan belastingkorting voor kinderen`, fr: `dont crédit d'impôt pour enfants` },
  'bd.irRefund': { en: `Child credit refund`, nl: `Terugbetaalde kinderkorting`, fr: `Crédit enfants remboursé` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries, the usual case in Poland. A 13th month's pay only exists in the public sector, and it is taxed like any pay.`,
    nl: `12 maandlonen, het gewone geval in Polen. Een dertiende maand bestaat alleen in de publieke sector, en wordt belast zoals elk loon.`,
    fr: `12 salaires mensuels, le cas habituel en Pologne. Un 13e mois n'existe que dans le secteur public, et il est imposé comme tout salaire.`,
  },
  'tip.youth': {
    en: lim => `Until you turn 26, pay up to ${lim} a year has no income tax (PIT). You still pay social security (ZUS) and the health contribution. The flat amount for work costs only applies to the part that is taxed.`,
    nl: lim => `Tot je 26 wordt, betaal je geen inkomstenbelasting (PIT) op loon tot ${lim} per jaar. Sociale zekerheid (ZUS) en de gezondheidsbijdrage betaal je wel. Het vaste bedrag voor werkkosten geldt alleen voor het deel dat belast wordt.`,
    fr: lim => `Jusqu'à vos 26 ans, le salaire jusqu'à ${lim} par an n'a pas d'impôt sur le revenu (PIT). Vous payez toujours la sécurité sociale (ZUS) et la cotisation santé. Le forfait pour frais de travail ne vaut que pour la part imposée.`,
  },
  'tip.jointH': { en: `Couples and parents`, nl: `Koppels en ouders`, fr: `Couples et parents` },
  'tip.joint': {
    en: `A married couple can file one return. The tax is worked out on half of what they earn together, then doubled. That helps when one earns much more than the other: with one income, the tax-free amount and the 12% band both count twice. A single parent can do the same with their child. A freelancer on the lump-sum or flat tax can't, and their partner then files alone. Here, your tax is the household's tax minus what it would pay if you earned nothing.`,
    nl: `Een getrouwd koppel kan één aangifte doen. De belasting wordt berekend op de helft van wat ze samen verdienen, en dan verdubbeld. Dat helpt als de ene veel meer verdient dan de andere: met één inkomen tellen het belastingvrije bedrag en de schijf van 12% allebei dubbel. Een alleenstaande ouder kan hetzelfde doen met het kind. Een zelfstandige met de forfaitaire belasting of de vlaktaks kan dat niet, en de partner doet dan alleen aangifte. Hier is jouw belasting die van het gezin min wat het zou betalen als jij niets verdiende.`,
    fr: `Un couple marié peut faire une seule déclaration. L'impôt est calculé sur la moitié de ce qu'ils gagnent ensemble, puis doublé. Cela aide quand l'un gagne beaucoup plus que l'autre : avec un seul revenu, le montant non imposé et la tranche à 12% comptent deux fois. Un parent isolé peut faire de même avec son enfant. Un indépendant au forfait ou à l'impôt fixe ne peut pas, et son conjoint déclare alors seul. Ici, votre impôt est celui du foyer moins ce qu'il paierait si vous ne gagniez rien.`,
  },
  'tip.paToggle': {
    en: `The family allowance for parents with low pay, and the housing allowance if you choose a cost level. They aren't taxes, but they work like one in reverse: they shrink when you earn more. Turn it off if you don't get them. Both have to be requested.`,
    nl: `De gezinsbijslag voor ouders met een laag loon, en de woontoeslag als je een kostenniveau kiest. Het zijn geen belastingen, maar ze werken als een omgekeerde: ze krimpen als je meer verdient. Zet het uit als je ze niet krijgt. Je moet ze allebei aanvragen.`,
    fr: `L'allocation familiale pour les parents à bas salaire, et l'aide au logement si vous choisissez un niveau de coût. Ce ne sont pas des impôts, mais elles agissent comme un impôt à l'envers : elles baissent quand vous gagnez plus. Désactivez-les si vous ne les touchez pas. Il faut demander les deux.`,
  },
  'tip.housingNone': {
    en: `Fewer than 2 in 100 homes get the housing allowance (dodatek mieszkaniowy), so it isn't counted. Pick a cost level to see what it does.`,
    nl: `Minder dan 2 op de 100 gezinnen krijgen de woontoeslag (dodatek mieszkaniowy), dus hij telt niet mee. Kies een kostenniveau om te zien wat hij doet.`,
    fr: `Moins de 2 foyers sur 100 touchent l'aide au logement (dodatek mieszkaniowy), elle n'est donc pas comptée. Choisissez un niveau de coût pour voir son effet.`,
  },
  'tip.housing': {
    en: (cost, m2, size) => `Only used for the housing allowance. We count ${m2} per m² a month for rent, heating, water and waste, on the ${size} m² the law allows for your household: ${cost} a month. For a private rental, only what a council flat would cost counts. The price per m² is our own estimate.`,
    nl: (cost, m2, size) => `Alleen gebruikt voor de woontoeslag. We rekenen ${m2} per m² per maand voor huur, verwarming, water en afval, op de ${size} m² die de wet voor jouw gezin toelaat: ${cost} per maand. Bij private huur telt alleen wat een gemeentewoning zou kosten. De prijs per m² is onze eigen schatting.`,
    fr: (cost, m2, size) => `Utilisé seulement pour l'aide au logement. Nous comptons ${m2} par m² et par mois pour loyer, chauffage, eau et déchets, sur les ${size} m² que la loi admet pour votre foyer : ${cost} par mois. Pour une location privée, seul compte le prix d'un logement communal. Le prix au m² est notre propre estimation.`,
  },
  'tip.dm': {
    en: (own, max, one, more) => `The housing allowance (dodatek mieszkaniowy) pays the part of your housing costs above ${own} of the household's net income, and at most ${max} of those costs. Above ${one} net a month alone, or ${more} per person in a bigger household, it shrinks faster. You apply every 6 months, and your home can't be much bigger than the norm.`,
    nl: (own, max, one, more) => `De woontoeslag (dodatek mieszkaniowy) betaalt het deel van je woonkosten boven ${own} van het netto-inkomen van het gezin, en hoogstens ${max} van die kosten. Boven ${one} netto per maand alleen, of ${more} per persoon in een groter gezin, krimpt hij sneller. Je vraagt hem elke 6 maanden aan, en je woning mag niet veel groter zijn dan de norm.`,
    fr: (own, max, one, more) => `L'aide au logement (dodatek mieszkaniowy) paie la part de vos frais de logement au-delà de ${own} du revenu net du foyer, et au plus ${max} de ces frais. Au-dessus de ${one} nets par mois seul, ou ${more} par personne dans un foyer plus grand, elle baisse plus vite. On la demande tous les 6 mois, et le logement ne peut pas être beaucoup plus grand que la norme.`,
  },
  'tip.costShort': { en: `Gross salary + what the employer pays on top for social security (ZUS) and two funds.`, nl: `Brutoloon + wat de werkgever er bovenop betaalt voor sociale zekerheid (ZUS) en twee fondsen.`, fr: `Salaire brut + ce que l'employeur paie en plus pour la sécurité sociale (ZUS) et deux fonds.` },
  'tip.er': {
    en: cap => `Your employer pays these on top of your gross salary: pension 9.76% and disability 6.5%, on pay up to ${cap} a year, and work-accident insurance 1.67% (the rate for firms with up to 9 insured people; bigger firms get their own rate).`,
    nl: cap => `Je werkgever betaalt deze bovenop je brutoloon: pensioen 9,76% en arbeidsongeschiktheid 6,5%, op het loon tot ${cap} per jaar, en ongevallenverzekering 1,67% (het tarief voor bedrijven met hoogstens 9 verzekerden; grotere bedrijven krijgen een eigen tarief).`,
    fr: cap => `Votre employeur les paie en plus de votre salaire brut : retraite 9,76% et invalidité 6,5%, sur le salaire jusqu'à ${cap} par an, et assurance accidents du travail 1,67% (le taux des entreprises de 9 assurés au plus ; les plus grandes ont leur propre taux).`,
  },
  'tip.fund': {
    en: `Your employer also pays these, on all your pay: the Labour Fund, 2.45% (of which 1.45% goes to the Solidarity Fund), and 0.10% to a fund that pays wages if a firm goes bankrupt. They give you no rights of your own, so they work like a tax on wages.`,
    nl: `Je werkgever betaalt ook deze, op je hele loon: het Arbeidsfonds, 2,45% (waarvan 1,45% naar het Solidariteitsfonds gaat), en 0,10% aan een fonds dat lonen betaalt als een bedrijf failliet gaat. Ze geven jou zelf geen rechten, dus ze werken als een belasting op lonen.`,
    fr: `Votre employeur paie aussi ceux-ci, sur tout votre salaire : le Fonds du travail, 2,45% (dont 1,45% vont au Fonds de solidarité), et 0,10% à un fonds qui paie les salaires en cas de faillite. Ils ne vous ouvrent aucun droit, ils agissent donc comme une taxe sur les salaires.`,
  },
  'tip.ee': {
    en: cap => `Taken from your pay: pension 9.76% and disability 1.5%, on pay up to ${cap} a year, and sickness 2.45% on all of it. 13.71% in total. You pay no income tax on this money.`,
    nl: cap => `Afgehouden van je loon: pensioen 9,76% en arbeidsongeschiktheid 1,5%, op het loon tot ${cap} per jaar, en ziekte 2,45% op het hele loon. Samen 13,71%. Op dit geld betaal je geen inkomstenbelasting.`,
    fr: cap => `Retenu sur votre paie : retraite 9,76% et invalidité 1,5%, sur le salaire jusqu'à ${cap} par an, et maladie 2,45% sur tout le salaire. 13,71% au total. Cet argent n'est pas imposé.`,
  },
  'tip.em': { en: `Pension`, nl: `Pensioen`, fr: `Retraite` },
  'tip.rent': { en: `Disability`, nl: `Arbeidsongeschiktheid`, fr: `Invalidité` },
  'tip.wyp': { en: `Accident`, nl: `Ongevallen`, fr: `Accidents du travail` },
  'tip.chor': { en: `Sickness`, nl: `Ziekte`, fr: `Maladie` },
  'tip.fp': { en: `Labour Fund`, nl: `Arbeidsfonds`, fr: `Fonds du travail` },
  'tip.fgsp': { en: `Wage guarantee fund`, nl: `Loongarantiefonds`, fr: `Fonds de garantie des salaires` },
  'tip.nfz': {
    en: `9% of gross pay minus your social security (ZUS), on all of it. It pays for public health care. Since 2022, employees can no longer take it off their tax.`,
    nl: `9% van het brutoloon min je sociale zekerheid (ZUS), op het hele bedrag. Het betaalt de openbare gezondheidszorg. Sinds 2022 mogen werknemers het niet meer van hun belasting aftrekken.`,
    fr: `9% du salaire brut moins votre sécurité sociale (ZUS), sur tout le montant. Elle paie la santé publique. Depuis 2022, les salariés ne peuvent plus la déduire de leur impôt.`,
  },
  'tip.kup': {
    en: `A flat zł 250 a month (zł 3,000 a year) for the cost of getting to work, or zł 300 if you live in another town. You pay no tax on it.`,
    nl: `Een vast bedrag van zł 250 per maand (zł 3.000 per jaar) voor de kosten om naar je werk te gaan, of zł 300 als je in een andere stad woont. Daarop betaal je geen belasting.`,
    fr: `Un forfait de 250 zł par mois (3 000 zł par an) pour vos frais de trajet, ou 300 zł si vous habitez une autre ville. Il n'est pas imposé.`,
  },
  'tip.taxable': {
    en: calc => `Gross pay − your social security (ZUS) − the flat amount for work costs${calc}. The health contribution can't be taken off.`,
    nl: calc => `Brutoloon − je sociale zekerheid (ZUS) − het vaste bedrag voor werkkosten${calc}. De gezondheidsbijdrage mag er niet af.`,
    fr: calc => `Salaire brut − votre sécurité sociale (ZUS) − le forfait pour frais de travail${calc}. La cotisation santé ne peut pas être déduite.`,
  },
  'tip.irShort': {
    en: `12% on taxed income up to zł 120,000, 32% above, minus zł 3,600 (so the first zł 30,000 is tax-free). Then the tax credit for children comes off. Above zł 1,000,000 a year, a solidarity levy of 4% is added.`,
    nl: `12% op belast inkomen tot zł 120.000, 32% daarboven, min zł 3.600 (dus de eerste zł 30.000 is belastingvrij). Daarna gaat de belastingkorting voor kinderen eraf. Boven zł 1.000.000 per jaar komt er een solidariteitsheffing van 4% bij.`,
    fr: `12% sur le revenu imposé jusqu'à 120 000 zł, 32% au-delà, moins 3 600 zł (les 30 000 premiers zł ne sont donc pas imposés). Puis le crédit d'impôt pour enfants est retiré. Au-delà de 1 000 000 zł par an, une contribution de solidarité de 4% s'ajoute.`,
  },
  'tip.irM': {
    en: m => ({ joint: `Married couple filing together: the tax on half of what they earn together, doubled.`, parent: `Single parent filing with their child: the tax on half of your income, doubled.`, ryczalt: `Lump-sum tax on your turnover, on a return of your own. A partner files alone.`, liniowy: `Flat tax on your profit, on a return of your own. A partner files alone.` })[m] || `Each person at the 2026 rates.`,
    nl: m => ({ joint: `Getrouwd koppel met gezamenlijke aangifte: de belasting op de helft van wat ze samen verdienen, verdubbeld.`, parent: `Alleenstaande ouder met aangifte samen met het kind: de belasting op de helft van je inkomen, verdubbeld.`, ryczalt: `Forfaitaire belasting op je omzet, in een eigen aangifte. Een partner doet alleen aangifte.`, liniowy: `Vlaktaks op je winst, in een eigen aangifte. Een partner doet alleen aangifte.` })[m] || `Elke persoon tegen de tarieven van 2026.`,
    fr: m => ({ joint: `Couple marié en déclaration commune : l'impôt sur la moitié de ce qu'ils gagnent ensemble, doublé.`, parent: `Parent isolé déclarant avec son enfant : l'impôt sur la moitié de vos revenus, doublé.`, ryczalt: `Impôt forfaitaire sur votre chiffre d'affaires, dans une déclaration à part. Le conjoint déclare seul.`, liniowy: `Impôt fixe sur votre bénéfice, dans une déclaration à part. Le conjoint déclare seul.` })[m] || `Chacun au barème 2026.`,
  },
  'tip.irIncome': { en: `Taxable income`, nl: `Belastbaar inkomen`, fr: `Revenu imposable` },
  'tip.irPartner': { en: `Partner's taxable income`, nl: `Belastbaar inkomen van je partner`, fr: `Revenu imposable du conjoint` },
  'tip.irReduction': { en: `Amount taken off the tax`, nl: `Bedrag dat van de belasting afgaat`, fr: `Montant retiré de l'impôt` },
  'tip.irBase': { en: `PIT before credits`, nl: `PIT vóór kortingen`, fr: `PIT avant crédits` },
  'tip.irHousehold': { en: `Household PIT`, nl: `PIT van het gezin`, fr: `PIT du foyer` },
  'tip.irWithout': { en: `Household PIT if you earned nothing`, nl: `PIT als jij niets verdiende`, fr: `PIT du foyer sans vos revenus` },
  'tip.irYours': { en: `Your share`, nl: `Jouw deel`, fr: `Votre part` },
  'tip.child': {
    en: lim => `A discount on your tax: zł 1,112.04 a year for each of the first two children, zł 2,000.04 for the third, zł 2,700 for each one after that. With only one child, you get it only if the household earns less than ${lim}. If your tax is too small to use it all, the rest is paid to you, up to what you paid in social security and health contributions.`,
    nl: lim => `Een korting op je belasting: zł 1.112,04 per jaar voor elk van de eerste twee kinderen, zł 2.000,04 voor het derde, zł 2.700 voor elk kind daarna. Met maar één kind krijg je ze alleen als het gezin minder dan ${lim} verdient. Is je belasting te klein om alles te gebruiken, dan krijg je de rest uitbetaald, tot wat je aan sociale zekerheid en gezondheidsbijdrage betaalde.`,
    fr: lim => `Une réduction de votre impôt : 1 112,04 zł par an pour chacun des deux premiers enfants, 2 000,04 zł pour le troisième, 2 700 zł pour chaque enfant suivant. Avec un seul enfant, seulement si le foyer gagne moins de ${lim}. Si votre impôt est trop faible pour tout utiliser, le reste vous est versé, dans la limite de ce que vous avez payé en sécurité sociale et en cotisation santé.`,
  },
  'tip.childFull': { en: n => `Credit for ${n} child${n > 1 ? 'ren' : ''}`, nl: n => `Korting voor ${n} kind${n > 1 ? 'eren' : ''}`, fr: n => `Crédit pour ${n} enfant${n > 1 ? 's' : ''}` },
  'tip.childUsed': { en: `Taken off the tax or paid to you`, nl: `Van de belasting afgetrokken of aan jou uitbetaald`, fr: `Retiré de l'impôt ou versé` },
  'tip.zr': {
    en: (crit, amt, big, school, min) => `Family allowance: about ${amt} a month per child, ${big} more for the third child and each one after, and ${school} a year per child for school. It is for households with less than ${crit} net per person per month, after zł 250 a month of work costs per employee. Above that limit, you lose one zloty of it for each zloty over, and it stops once it would be under ${min}.`,
    nl: (crit, amt, big, school, min) => `Gezinsbijslag: ongeveer ${amt} per maand per kind, ${big} extra voor het derde kind en elk volgend, en ${school} per jaar per kind voor school. Ze is voor gezinnen met minder dan ${crit} netto per persoon per maand, na zł 250 per maand aan werkkosten per werknemer. Boven die grens verlies je één zloty ervan per zloty erboven, en ze stopt zodra ze onder ${min} zou zakken.`,
    fr: (crit, amt, big, school, min) => `Allocation familiale : environ ${amt} par mois et par enfant, ${big} de plus pour le troisième et chacun des suivants, et ${school} par an et par enfant pour l'école. Elle va aux foyers de moins de ${crit} nets par personne et par mois, après 250 zł par mois de frais de travail par salarié. Au-delà, vous en perdez un zloty par zloty de dépassement, et elle s'arrête dès qu'elle passerait sous ${min}.`,
  },
  'tip.zrFull': { en: n => `Full allowance for ${n} child${n > 1 ? 'ren' : ''}, per month`, nl: n => `Volledige bijslag voor ${n} kind${n > 1 ? 'eren' : ''}, per maand`, fr: n => `Allocation pleine pour ${n} enfant${n > 1 ? 's' : ''}, par mois` },
  'tip.zrWith': { en: `With your pay, per month`, nl: `Met jouw loon, per maand`, fr: `Avec votre salaire, par mois` },
  'tip.zrWithout': { en: `If you earned nothing, per month`, nl: `Als jij niets verdiende, per maand`, fr: `Sans vos revenus, par mois` },
  'tip.zrYear': { en: `Your share, per year`, nl: `Jouw deel, per jaar`, fr: `Votre part, par an` },
  'tip.dmCost': { en: `Housing costs that count, per month`, nl: `Woonkosten die meetellen, per maand`, fr: `Frais de logement pris en compte, par mois` },
  'tip.vatM': {
    en: `Basic food and books are taxed at 5%, many other foods, restaurants and housing at 8%, and rent has no VAT. So the real amount is lower than this.`,
    nl: `Basisvoeding en boeken hebben 5% btw, veel andere voeding, restaurants en woningen 8%, en op huur zit geen btw. Het echte bedrag ligt dus lager.`,
    fr: `L'alimentation de base et les livres sont à 5%, beaucoup d'autres aliments, la restauration et le logement à 8%, et les loyers n'ont pas de TVA. Le montant réel est donc plus bas.`,
  },
  'tip.net': {
    en: calc => `What lands in your bank account over the year${calc}. Gross − your social security (ZUS) − health contribution − income tax (after the child credit), plus any family or housing allowance, or minus what your pay makes the household lose of it.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Bruto − je sociale zekerheid (ZUS) − gezondheidsbijdrage − inkomstenbelasting (na de kinderkorting), plus eventuele gezinsbijslag of woontoeslag, of min wat je loon het gezin daarvan kost.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Brut − votre sécurité sociale (ZUS) − cotisation santé − impôt sur le revenu (après le crédit enfants), plus l'éventuelle allocation familiale ou aide au logement, ou moins ce que votre salaire en fait perdre au foyer.`,
  },

  // Rules used
  refEyebrow: {
    en: `Rules used · 2026 income (income tax law as of April 2026, budget law 2026)`,
    nl: `Gebruikte regels · inkomen 2026 (inkomstenbelastingwet stand april 2026, begrotingswet 2026)`,
    fr: `Règles utilisées · revenus 2026 (loi sur l'impôt sur le revenu d'avril 2026, loi de finances 2026)`,
  },
  'ref.er': {
    en: { h: `1 · Employer`, li: [
      `Pension <span class="num">9.76%</span> and disability <span class="num">6.5%</span> on pay up to <span class="num">zł 282,600</span> a year (30 × the expected average wage), work accidents <span class="num">1.67%</span>.`,
      `Labour Fund <span class="num">2.45%</span>, bankruptcy wage fund <span class="num">0.10%</span>, on all pay. About 20.5% in total.`,
    ] },
    nl: { h: `1 · Werkgever`, li: [
      `Pensioen <span class="num">9,76%</span> en arbeidsongeschiktheid <span class="num">6,5%</span> op het loon tot <span class="num">zł 282.600</span> per jaar (30 × het verwachte gemiddelde loon), arbeidsongevallen <span class="num">1,67%</span>.`,
      `Arbeidsfonds <span class="num">2,45%</span>, loonfonds bij faillissement <span class="num">0,10%</span>, op het hele loon. Samen ongeveer 20,5%.`,
    ] },
    fr: { h: `1 · Employeur`, li: [
      `Retraite <span class="num">9,76%</span> et invalidité <span class="num">6,5%</span> sur le salaire jusqu'à <span class="num">282 600 zł</span> par an (30 × le salaire moyen prévu), accidents du travail <span class="num">1,67%</span>.`,
      `Fonds du travail <span class="num">2,45%</span>, fonds des salaires en cas de faillite <span class="num">0,10%</span>, sur tout le salaire. Environ 20,5% au total.`,
    ] },
  },
  'ref.ee': {
    en: { h: `2 · Employee social security (ZUS)`, li: [
      `Pension <span class="num">9.76%</span> and disability <span class="num">1.5%</span> on pay up to zł 282,600 a year, sickness <span class="num">2.45%</span> on all pay: <span class="num">13.71%</span>.`,
    ] },
    nl: { h: `2 · Sociale zekerheid werknemer (ZUS)`, li: [
      `Pensioen <span class="num">9,76%</span> en arbeidsongeschiktheid <span class="num">1,5%</span> op het loon tot zł 282.600 per jaar, ziekte <span class="num">2,45%</span> op het hele loon: <span class="num">13,71%</span>.`,
    ] },
    fr: { h: `2 · Sécurité sociale du salarié (ZUS)`, li: [
      `Retraite <span class="num">9,76%</span> et invalidité <span class="num">1,5%</span> sur le salaire jusqu'à 282 600 zł par an, maladie <span class="num">2,45%</span> sur tout le salaire : <span class="num">13,71%</span>.`,
    ] },
  },
  'ref.nfz': {
    en: { h: `3 · Health contribution`, li: [`<span class="num">9%</span> of gross pay minus social security (ZUS), on all of it. It can't be taken off your tax.`] },
    nl: { h: `3 · Gezondheidsbijdrage`, li: [`<span class="num">9%</span> van het brutoloon min sociale zekerheid (ZUS), op het hele bedrag. Ze mag niet van je belasting af.`] },
    fr: { h: `3 · Cotisation santé`, li: [`<span class="num">9%</span> du brut moins la sécurité sociale (ZUS), sur tout le montant. Elle ne peut pas être déduite de l'impôt.`] },
  },
  'ref.ir': {
    en: br => ({ h: `4 · Income tax (PIT)`, li: [
      `Rates on taxed income (gross − social security − zł 3,000 flat for work costs), with the zł 3,600 discount already included:${br}`,
      `Married couples filing together, and single parents: the tax on half the income, doubled.`,
      `Under 26, or with 4 children or more: pay up to <span class="num">zł 85,528</span> a year has no income tax.`,
      `Solidarity levy: <span class="num">4%</span> on taxable income above <span class="num">zł 1,000,000</span> a year, per person.`,
    ] }),
    nl: br => ({ h: `4 · Inkomstenbelasting (PIT)`, li: [
      `Tarieven op belast inkomen (bruto − sociale zekerheid − zł 3.000 vast voor werkkosten), met de korting van zł 3.600 er al in verwerkt:${br}`,
      `Getrouwde koppels met gezamenlijke aangifte, en alleenstaande ouders: de belasting op de helft van het inkomen, verdubbeld.`,
      `Onder 26, of met 4 kinderen of meer: op loon tot <span class="num">zł 85.528</span> per jaar betaal je geen inkomstenbelasting.`,
      `Solidariteitsheffing: <span class="num">4%</span> op belastbaar inkomen boven <span class="num">zł 1.000.000</span> per jaar, per persoon.`,
    ] }),
    fr: br => ({ h: `4 · Impôt sur le revenu (PIT)`, li: [
      `Taux sur le revenu imposé (brut − sécurité sociale − 3 000 zł fixes de frais de travail), avec la réduction de 3 600 zł déjà incluse :${br}`,
      `Couples mariés en déclaration commune, et parents isolés : l'impôt sur la moitié des revenus, doublé.`,
      `Moins de 26 ans, ou 4 enfants ou plus : pas d'impôt sur le revenu jusqu'à <span class="num">85 528 zł</span> de salaire par an.`,
      `Contribution de solidarité : <span class="num">4%</span> du revenu imposable au-delà de <span class="num">1 000 000 zł</span> par an, par personne.`,
    ] }),
  },
  'ref.child': {
    en: { h: `5 · Tax credit for children`, li: [
      `<span class="num">zł 1,112.04</span> a year for the 1st and 2nd child, <span class="num">zł 2,000.04</span> for the 3rd, <span class="num">zł 2,700</span> for each one after that.`,
      `With one child: only if the household earns less than zł 112,000. What your tax can't absorb is paid to you, up to the contributions you paid.`,
    ] },
    nl: { h: `5 · Belastingkorting voor kinderen`, li: [
      `<span class="num">zł 1.112,04</span> per jaar voor het 1ste en 2de kind, <span class="num">zł 2.000,04</span> voor het 3de, <span class="num">zł 2.700</span> voor elk kind daarna.`,
      `Met één kind: alleen als het gezin minder dan zł 112.000 verdient. Wat je belasting niet kan opvangen, krijg je uitbetaald, tot de bijdragen die je betaalde.`,
    ] },
    fr: { h: `5 · Crédit d'impôt pour enfants`, li: [
      `<span class="num">1 112,04 zł</span> par an pour le 1er et le 2e enfant, <span class="num">2 000,04 zł</span> pour le 3e, <span class="num">2 700 zł</span> pour chaque enfant suivant.`,
      `Avec un enfant : seulement si le foyer gagne moins de 112 000 zł. Ce que votre impôt ne peut pas absorber vous est versé, dans la limite des cotisations payées.`,
    ] },
  },
  'ref.zr': {
    en: { h: `6 · Benefits for low incomes`, li: [
      `Family allowance <span class="num">zł 95</span> to <span class="num">zł 135</span> a month per child, for households under <span class="num">zł 674</span> net per person. Above that, you lose one zloty of it per zloty over. Counted here at zł 124 (age 5 to 18), + <span class="num">zł 95</span> from the 3rd child on, + <span class="num">zł 100</span> a year per child for school.`,
      `Housing allowance: housing costs on the norm area minus <span class="num">15%</span> of net income (alone), <span class="num">12%</span> (2 to 4 people) or <span class="num">10%</span> (5 or more), at most <span class="num">70%</span> of the costs. Income per person above <span class="num">zł 3,561.42</span> (alone) or <span class="num">zł 2,671.07</span> comes off too.`,
      `800+: <span class="num">zł 800</span> a month per child under 18, for everyone. Since it doesn't depend on pay, it isn't counted in the rates.`,
    ] },
    nl: { h: `6 · Steun voor lage inkomens`, li: [
      `Gezinsbijslag <span class="num">zł 95</span> tot <span class="num">zł 135</span> per maand per kind, voor gezinnen onder <span class="num">zł 674</span> netto per persoon. Daarboven verlies je één zloty ervan per zloty erboven. Hier geteld aan zł 124 (5 tot 18 jaar), + <span class="num">zł 95</span> vanaf het 3e kind, + <span class="num">zł 100</span> per jaar per kind voor school.`,
      `Woontoeslag: woonkosten op de normoppervlakte min <span class="num">15%</span> van het netto-inkomen (alleen), <span class="num">12%</span> (2 tot 4 personen) of <span class="num">10%</span> (5 of meer), hoogstens <span class="num">70%</span> van de kosten. Inkomen per persoon boven <span class="num">zł 3.561,42</span> (alleen) of <span class="num">zł 2.671,07</span> gaat er ook af.`,
      `800+: <span class="num">zł 800</span> per maand per kind onder 18, voor iedereen. Omdat het niet van het loon afhangt, telt het niet mee in de tarieven.`,
    ] },
    fr: { h: `6 · Aides aux bas revenus`, li: [
      `Allocation familiale de <span class="num">95 zł</span> à <span class="num">135 zł</span> par mois et par enfant, pour les foyers sous <span class="num">674 zł</span> nets par personne. Au-delà, vous en perdez un zloty par zloty de dépassement. Comptée ici à 124 zł (5 à 18 ans), + <span class="num">95 zł</span> dès le 3e enfant, + <span class="num">100 zł</span> par an et par enfant pour l'école.`,
      `Aide au logement : frais de logement sur la surface normale moins <span class="num">15%</span> du revenu net (seul), <span class="num">12%</span> (2 à 4 personnes) ou <span class="num">10%</span> (5 ou plus), au plus <span class="num">70%</span> des frais. Le revenu par personne au-delà de <span class="num">3 561,42 zł</span> (seul) ou <span class="num">2 671,07 zł</span> est aussi retiré.`,
      `800+ : <span class="num">800 zł</span> par mois et par enfant de moins de 18 ans, pour tous. Comme elle ne dépend pas du salaire, elle n'est pas comptée dans les taux.`,
    ] },
  },
  'ref.vat': {
    en: { h: `7 · VAT on spending`, li: [
      `Standard rate <span class="num">23%</span>, applied to all your net pay as if you spent all of it. Use the slider to try other rates.`,
      `The VAT hidden in a price = price × r / (100 + r). At 23% that's 23 / 123 = <span class="num">18.70%</span> of what you pay.`,
    ] },
    nl: { h: `7 · Btw op uitgaven`, li: [
      `Normaal tarief <span class="num">23%</span>, toegepast op je hele nettoloon alsof je alles uitgeeft. Gebruik de schuifregelaar om andere tarieven te proberen.`,
      `De btw in een prijs = prijs × r / (100 + r). Bij 23% is dat 23 / 123 = <span class="num">18,70%</span> van wat je betaalt.`,
    ] },
    fr: { h: `7 · TVA sur les dépenses`, li: [
      `Taux normal <span class="num">23%</span>, appliqué à tout votre salaire net comme si vous le dépensiez entièrement. Utilisez le curseur pour essayer d'autres taux.`,
      `La TVA cachée dans un prix = prix × r / (100 + r). À 23%, cela fait 23 / 123 = <span class="num">18,70%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `8 · Government and Parliament`, li: [
      `Base amount 2026 <span class="num">zł 1,935.26</span>. Pay per month: Prime Minister <span class="num">zł 22,216.78</span>, Deputy PM <span class="num">zł 19,778.36</span>, minister <span class="num">zł 19,236.48</span>, deputy minister <span class="num">zł 17,339.93</span>.`,
      `MP salary <span class="num">zł 13,871.94</span> (80% of a deputy minister) + parliamentary allowance <span class="num">zł 4,334.98</span> (25%), tax-free up to zł 3,000 a month.`,
    ] },
    nl: { h: `8 · Regering en parlement`, li: [
      `Basisbedrag 2026 <span class="num">zł 1.935,26</span>. Loon per maand: premier <span class="num">zł 22.216,78</span>, vicepremier <span class="num">zł 19.778,36</span>, minister <span class="num">zł 19.236,48</span>, viceminister <span class="num">zł 17.339,93</span>.`,
      `Loon parlementslid <span class="num">zł 13.871,94</span> (80% van een viceminister) + parlementaire vergoeding <span class="num">zł 4.334,98</span> (25%), belastingvrij tot zł 3.000 per maand.`,
    ] },
    fr: { h: `8 · Gouvernement et Parlement`, li: [
      `Montant de base 2026 <span class="num">1 935,26 zł</span>. Paie mensuelle : Premier ministre <span class="num">22 216,78 zł</span>, vice-Premier ministre <span class="num">19 778,36 zł</span>, ministre <span class="num">19 236,48 zł</span>, vice-ministre <span class="num">17 339,93 zł</span>.`,
      `Salaire de député <span class="num">13 871,94 zł</span> (80% d'un vice-ministre) + indemnité parlementaire <span class="num">4 334,98 zł</span> (25%), exonérée jusqu'à 3 000 zł par mois.`,
    ] },
  },
  'ref.freelance': {
    en: { h: `9 · Freelancer (sole trader)`, li: [
      `Full ZUS: <span class="num">zł 1,926.76</span> a month, sickness cover (<span class="num">zł 138.47</span>, voluntary) and Labour Fund (<span class="num">zł 138.47</span>) included.`,
      `Lump sum: <span class="num">12%</span> of turnover for IT services, up to zł 8,517,200 a year. Health <span class="num">zł 498.35</span>, <span class="num">zł 830.58</span> or <span class="num">zł 1,495.04</span> a month (turnover up to zł 60,000, up to zł 300,000, above).`,
      `Flat tax: <span class="num">19%</span> of profit. Health <span class="num">4.9%</span>, deductible up to <span class="num">zł 14,100</span> a year.`,
      `Tax scale: <span class="num">12%</span> and <span class="num">32%</span>, as in 4. Health <span class="num">9%</span>, not deductible. Minimum health on profit: <span class="num">zł 432.54</span> a month.`,
    ] },
    nl: { h: `9 · Zelfstandige (eenmanszaak)`, li: [
      `Volledige ZUS: <span class="num">zł 1.926,76</span> per maand, met ziekteverzekering (<span class="num">zł 138,47</span>, vrijwillig) en Arbeidsfonds (<span class="num">zł 138,47</span>) inbegrepen.`,
      `Forfait: <span class="num">12%</span> van de omzet voor IT-diensten, tot zł 8.517.200 per jaar. Gezondheid <span class="num">zł 498,35</span>, <span class="num">zł 830,58</span> of <span class="num">zł 1.495,04</span> per maand (omzet tot zł 60.000, tot zł 300.000, daarboven).`,
      `Vlaktaks: <span class="num">19%</span> van de winst. Gezondheid <span class="num">4,9%</span>, aftrekbaar tot <span class="num">zł 14.100</span> per jaar.`,
      `Belastingschijven: <span class="num">12%</span> en <span class="num">32%</span>, zoals in 4. Gezondheid <span class="num">9%</span>, niet aftrekbaar. Minimum voor gezondheid op winst: <span class="num">zł 432,54</span> per maand.`,
    ] },
    fr: { h: `9 · Indépendant (entreprise individuelle)`, li: [
      `ZUS complet : <span class="num">1 926,76 zł</span> par mois, assurance maladie (<span class="num">138,47 zł</span>, facultative) et Fonds du travail (<span class="num">138,47 zł</span>) compris.`,
      `Forfait : <span class="num">12%</span> du chiffre d'affaires pour les services informatiques, jusqu'à 8 517 200 zł par an. Santé <span class="num">498,35 zł</span>, <span class="num">830,58 zł</span> ou <span class="num">1 495,04 zł</span> par mois (chiffre d'affaires jusqu'à 60 000 zł, jusqu'à 300 000 zł, au-delà).`,
      `Impôt fixe : <span class="num">19%</span> du bénéfice. Santé <span class="num">4,9%</span>, déductible jusqu'à <span class="num">14 100 zł</span> par an.`,
      `Barème : <span class="num">12%</span> et <span class="num">32%</span>, comme au point 4. Santé <span class="num">9%</span>, non déductible. Minimum santé sur le bénéfice : <span class="num">432,54 zł</span> par mois.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Civil-law contracts (zlecenie, dzieło), and the reduced ZUS for new or small businesses.`,
      `The PPK workplace pension savings (2% from you, 1.5% from the employer, you can opt out), the higher zł 300 work-cost amount, other tax breaks (moving back to Poland, working pensioners), perks like a company car, social assistance, free school meals and the 2026 heating voucher.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Burgerrechtelijke contracten (zlecenie, dzieło), en de verlaagde ZUS voor nieuwe of kleine zaken.`,
      `Het PPK-pensioensparen via het werk (2% van jou, 1,5% van de werkgever, je kunt uitstappen), het hogere vaste bedrag van zł 300 voor werkkosten, andere belastingvoordelen (terugkeer naar Polen, werkende gepensioneerden), voordelen zoals een auto van de zaak, sociale bijstand, gratis schoolmaaltijden en de verwarmingsbon van 2026.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Les contrats de droit civil (zlecenie, dzieło), et le ZUS réduit des entreprises nouvelles ou petites.`,
      `L'épargne retraite d'entreprise PPK (2% de votre part, 1,5% de l'employeur, vous pouvez en sortir), le forfait majoré de 300 zł pour frais de travail, les autres avantages fiscaux (retour en Pologne, retraités qui travaillent), les avantages comme une voiture de société, l'aide sociale, les repas scolaires gratuits et le bon chauffage 2026.`,
    ] },
  },

  inheritLink: {
    en: `What heirs pay on an inheritance, by relationship →`,
    nl: `Wat erfgenamen betalen op een erfenis, volgens verwantschap →`,
    fr: `Ce que paient les héritiers sur une succession, selon le lien →`,
  },
  disclaimer: {
    en: `This is only an estimate to help you get an idea. Your payslip and your income tax return have the final word.`,
    nl: `Dit is alleen een schatting om je een idee te geven. Je loonstrook en je belastingaangifte zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation pour vous donner une idée. Seuls votre fiche de paie et votre déclaration de revenus font foi.`,
  },

  'src.act': { en: `PIT act, consolidated text 2026`, nl: `PIT-wet, gecoördineerde tekst 2026`, fr: `Loi PIT, texte consolidé 2026` },
  'src.pit': { en: `podatki.gov.pl: PIT`, nl: `podatki.gov.pl: PIT`, fr: `podatki.gov.pl : PIT` },
  'src.zus': { en: `ZUS: contribution rates`, nl: `ZUS: bijdragevoeten`, fr: `ZUS : taux de cotisation` },
  'src.cap': { en: `Ministry notice: 2026 contribution ceiling`, nl: `Ministeriële bekendmaking: bijdrageplafond 2026`, fr: `Avis ministériel : plafond des cotisations 2026` },
  'src.zr': {
    en: `Family benefits act, consolidated text`,
    nl: `Wet op de gezinsbijslagen, gecoördineerde tekst`,
    fr: `Loi sur les prestations familiales, texte consolidé`,
  },
  'src.zrAmounts': { en: `Infor: family allowance amounts 2026`, nl: `Infor: bedragen gezinsbijslag 2026`, fr: `Infor : montants de l'allocation familiale 2026` },
  'src.dm': { en: `Housing allowance act`, nl: `Wet op de woontoeslag`, fr: `Loi sur l'aide au logement` },
  'src.dmLimits': { en: `Infor: housing allowance limits 2026`, nl: `Infor: grenzen woontoeslag 2026`, fr: `Infor : plafonds de l'aide au logement 2026` },
  'src.b800': { en: `gov.pl: 800+`, nl: `gov.pl: 800+`, fr: `gov.pl : 800+` },
  'src.minWage': { en: `gov.pl: minimum wage 2026`, nl: `gov.pl: minimumloon 2026`, fr: `gov.pl : salaire minimum 2026` },
  'src.gus': {
    en: `GUS: average wage, 3rd quarter 2026`,
    nl: `GUS: gemiddeld loon, 3de kwartaal 2026`,
    fr: `GUS : salaire moyen, 3e trimestre 2026`,
  },
  'src.median': {
    en: `GUS: median wage, June 2026`,
    nl: `GUS: mediaanloon, juni 2026`,
    fr: `GUS : salaire médian, juin 2026`,
  },
  'src.vat': { en: `podatki.gov.pl: VAT`, nl: `podatki.gov.pl: btw`, fr: `podatki.gov.pl : TVA` },
  'src.lump': { en: `Lump-sum tax act (ryczałt)`, nl: `Wet op de forfaitaire belasting (ryczałt)`, fr: `Loi sur l'impôt forfaitaire (ryczałt)` },
  'src.healthCap': { en: `Finance Minister: health deduction limit 2026`, nl: `Minister van Financiën: aftrekgrens gezondheidsbijdrage 2026`, fr: `Ministre des Finances : plafond de déduction santé 2026` },
  'src.reg': { en: `the presidential regulation on state officials' pay`, nl: `het presidentieel besluit over de lonen van staatsambten`, fr: `le règlement présidentiel sur la rémunération des hauts responsables` },
  'src.budget': { en: `Budget act 2026 (base amount)`, nl: `Begrotingswet 2026 (basisbedrag)`, fr: `Loi de finances 2026 (montant de base)` },
  'src.mpPay': { en: `RMF24: MPs' pay 2026`, nl: `RMF24: loon parlementsleden 2026`, fr: `RMF24 : salaire des députés 2026` },

  // Known gaps
  'gap.zr': {
    en: `Family allowance: zł 124 a month per child, the amount for ages 5 to 18 (zł 95 below, zł 135 above). The real check uses last year's income; here this year's pay is used. The zł 100 for school is paid once a year and spread here over 12 months. Not counted: zł 193 more per child for a single parent when the other parent is dead or unknown, or a court refused child support, and the extras for childcare leave, a birth and travel to school.`,
    nl: `Gezinsbijslag: zł 124 per maand per kind, het bedrag voor 5 tot 18 jaar (zł 95 eronder, zł 135 erboven). De echte toets kijkt naar het inkomen van vorig jaar; hier wordt het inkomen van dit jaar gebruikt. De zł 100 voor school komt één keer per jaar en is hier over 12 maanden gespreid. Niet meegeteld: zł 193 extra per kind voor een alleenstaande ouder als de andere ouder overleden of onbekend is of een rechter alimentatie weigerde, en de extra's voor ouderschapsverlof, een geboorte en schoolvervoer.`,
    fr: `Allocation familiale : 124 zł par mois et par enfant, le montant de 5 à 18 ans (95 zł avant, 135 zł après). Le vrai calcul regarde les revenus de l'année précédente ; ici, ceux de l'année sont utilisés. Les 100 zł pour l'école sont versés une fois par an et répartis ici sur 12 mois. Non comptés : 193 zł de plus par enfant pour un parent isolé quand l'autre parent est mort ou inconnu, ou qu'un juge a refusé la pension, et les suppléments pour congé parental, naissance et trajets scolaires.`,
  },
  'gap.dm': {
    en: `Housing allowance: off unless you pick a cost level. No official figure exists for typical costs, so zł 14, zł 18 and zł 24 per m² are our own estimates. We assume a home of the normal size. Your town can change the income limits, and pay up to 50% or 90% of the costs instead of 70%.`,
    nl: `Woontoeslag: uit tenzij je een kostenniveau kiest. Er bestaat geen officieel cijfer voor gewone kosten, dus zł 14, zł 18 en zł 24 per m² zijn onze eigen schattingen. We gaan uit van een woning van normale grootte. Je gemeente kan de inkomensgrenzen wijzigen, en tot 50% of 90% van de kosten betalen in plaats van 70%.`,
    fr: `Aide au logement : désactivée sauf si vous choisissez un niveau de coût. Il n'existe pas de chiffre officiel des coûts habituels : 14, 18 et 24 zł par m² sont nos propres estimations. Nous supposons un logement de taille normale. Votre commune peut changer les plafonds de revenu, et payer jusqu'à 50% ou 90% des frais au lieu de 70%.`,
  },
  'gap.benOut': {
    en: `What a household would get in benefits if nobody worked isn't counted as something your job takes away. Only the difference between two working situations is.`,
    nl: `De steun die een gezin zou krijgen als niemand werkte, telt niet als iets wat je job afneemt. Alleen het verschil tussen twee werksituaties telt.`,
    fr: `Les aides qu'un foyer toucherait si personne ne travaillait ne sont pas comptées comme reprises par votre emploi. Seul l'écart entre deux situations de travail l'est.`,
  },
  'gap.smallAid': {
    en: `Other help that stops as pay rises isn't counted. Free school meals end at about zł 1,646 net per person, decided by the town (that limit is only confirmed for older people). Social assistance (zasiłek okresowy) is only for homes under zł 1,010 net alone or zł 823 per person, below a full-time wage for most. The child support fund (up to zł 1,000 per child when the other parent doesn't pay) stops zloty for zloty above zł 1,665 per person. The 2026 heating voucher only covered expensive heating networks.`,
    nl: `Andere steun die stopt als je meer verdient, telt niet mee. Gratis schoolmaaltijden stoppen rond zł 1.646 netto per persoon, de gemeente beslist (die grens is alleen bevestigd voor ouderen). Sociale bijstand (zasiłek okresowy) is er alleen onder zł 1.010 netto alleen of zł 823 per persoon, voor de meesten minder dan een voltijds loon. Het alimentatiefonds (tot zł 1.000 per kind als de andere ouder niet betaalt) stopt zloty per zloty boven zł 1.665 per persoon. De verwarmingsbon van 2026 gold alleen voor dure warmtenetten.`,
    fr: `D'autres aides qui s'arrêtent quand le salaire monte ne sont pas comptées. La cantine gratuite s'arrête vers 1 646 zł nets par personne, sur décision de la commune (limite confirmée seulement pour les personnes âgées). L'aide sociale (zasiłek okresowy) ne concerne que les foyers sous 1 010 zł nets seul ou 823 zł par personne, moins qu'un temps plein pour la plupart. Le fonds de pensions alimentaires (jusqu'à 1 000 zł par enfant quand l'autre parent ne paie pas) baisse zloty par zloty au-delà de 1 665 zł par personne. Le bon chauffage 2026 ne visait que les réseaux de chaleur chers.`,
  },
  'gap.accident': {
    en: `Work-accident insurance at 1.67% is the rate for employers with up to 9 insured people. Bigger employers get their own rate, from 0.67% to 3.33%.`,
    nl: `De ongevallenverzekering van 1,67% is het tarief voor werkgevers met hoogstens 9 verzekerden. Grotere werkgevers krijgen een eigen tarief, van 0,67% tot 3,33%.`,
    fr: `L'assurance accidents du travail à 1,67% est le taux des employeurs de 9 assurés au plus. Les plus grands employeurs ont leur propre taux, de 0,67% à 3,33%.`,
  },
  'gap.labourFund': {
    en: `The Labour Fund (2.45%) is counted on all pay. It isn't really due on pay below the minimum wage or for older workers, but that isn't applied here.`,
    nl: `Het Arbeidsfonds (2,45%) wordt op elk loon geteld. In werkelijkheid is het niet verschuldigd op loon onder het minimumloon of voor oudere werknemers, maar dat wordt hier niet toegepast.`,
    fr: `Le Fonds du travail (2,45%) est compté sur tout salaire. Il n'est en réalité pas dû sous le salaire minimum ni pour les travailleurs âgés, mais ce n'est pas appliqué ici.`,
  },
  'gap.married': {
    en: `A couple is taken as married, so they can always file together. Unmarried partners are each taxed alone.`,
    nl: `Een koppel wordt als getrouwd beschouwd, dus ze kunnen altijd samen aangifte doen. Ongehuwde partners worden elk apart belast.`,
    fr: `Un couple est considéré comme marié, il peut donc toujours déclarer ensemble. Des partenaires non mariés sont imposés chacun seul.`,
  },
  'gap.annual': {
    en: `Tax is worked out for the whole year, as in the yearly tax return. The amount taken from each monthly payslip is a bit different, and the difference is settled in the spring.`,
    nl: `De belasting wordt voor het hele jaar berekend, zoals in de jaarlijkse aangifte. Het bedrag dat elke maand van je loon gaat, is wat anders, en het verschil wordt in het voorjaar verrekend.`,
    fr: `L'impôt est calculé sur toute l'année, comme dans la déclaration annuelle. Le montant retenu chaque mois sur la fiche de paie est un peu différent, et l'écart est régularisé au printemps.`,
  },
  'gap.freelance': {
    en: `Freelancers: full ZUS with voluntary sickness cover, no start-up relief and no real costs. The minimum health contribution is counted at zł 432.54 for all 12 months, though January 2026 was still at zł 314.96. The lump sum and the flat tax aren't allowed if you do the same work for your employer of this year.`,
    nl: `Zelfstandigen: volledige ZUS met vrijwillige ziekteverzekering, zonder startersvoordeel en zonder echte kosten. De minimale gezondheidsbijdrage telt aan zł 432,54 voor alle 12 maanden, al was januari 2026 nog zł 314,96. Het forfait en de vlaktaks mogen niet als je hetzelfde werk doet voor je werkgever van dit jaar.`,
    fr: `Indépendants : ZUS complet avec assurance maladie facultative, sans aide au démarrage et sans frais réels. La cotisation santé minimale est comptée à 432,54 zł sur 12 mois, alors que janvier 2026 était encore à 314,96 zł. Le forfait et l'impôt fixe sont interdits si vous faites le même travail pour votre employeur de l'année.`,
  },
  'gap.lumpRate': {
    en: `The lump sum is worked out at 12%, the rate for most software work. Other jobs have another rate (8.5%, 14%, 15%), which isn't calculated.`,
    nl: `Het forfait is berekend aan 12%, het tarief voor het meeste softwarewerk. Andere beroepen hebben een ander tarief (8,5%, 14%, 15%), dat niet wordt berekend.`,
    fr: `Le forfait est calculé à 12%, le taux de la plupart des métiers du logiciel. D'autres activités ont un autre taux (8,5%, 14%, 15%), non calculé.`,
  },
  'gap.lumpAllowance': {
    en: `With the lump sum, the family allowance really looks at an income table published by the ministry. Here your real net income is used. We also assume that a freelancer on the lump sum or flat tax gets no child credit without a partner's salary.`,
    nl: `Bij het forfait kijkt de gezinsbijslag in werkelijkheid naar een inkomenstabel van het ministerie. Hier wordt je echte netto-inkomen gebruikt. We nemen ook aan dat een zelfstandige met forfait of vlaktaks geen kinderkorting krijgt zonder het loon van een partner.`,
    fr: `Au forfait, l'allocation familiale se base en réalité sur un tableau de revenus publié par le ministère. Ici, votre vrai revenu net est utilisé. On suppose aussi qu'un indépendant au forfait ou à l'impôt fixe n'a pas de crédit enfants sans le salaire d'un conjoint.`,
  },
  'gap.check': {
    en: `No net was checked against an official Polish calculator. The minimum wage net (zł 3,606) and the freelance nets match commercial calculators.`,
    nl: `Geen enkel netto werd nagekeken met een officiële Poolse rekenmodule. Het netto van het minimumloon (zł 3.606) en de netto's van zelfstandigen kloppen met commerciële rekenmodules.`,
    fr: `Aucun net n'a été vérifié avec un simulateur officiel polonais. Le net du salaire minimum (3 606 zł) et ceux des indépendants concordent avec des simulateurs privés.`,
  },
  'gap.y2027': {
    en: `From 2027: minimum wage zł 4,950, ZUS ceiling zł 300,990, health deduction limit zł 15,100 for the flat tax. The planned new tax scale was vetoed, so the 12% and 32% rates stay.`,
    nl: `Vanaf 2027: minimumloon zł 4.950, ZUS-plafond zł 300.990, aftrekgrens gezondheidsbijdrage zł 15.100 voor de vlaktaks. De geplande nieuwe belastingschalen kregen een veto, dus de tarieven van 12% en 32% blijven.`,
    fr: `À partir de 2027 : salaire minimum 4 950 zł, plafond ZUS 300 990 zł, plafond de déduction santé 15 100 zł pour l'impôt fixe. Le nouveau barème prévu a fait l'objet d'un veto : les taux de 12% et 32% restent.`,
  },
  'gap.wages': {
    en: `The reference wages aren't from the same period: the median (zł 7,574.76) is for June 2026, the average (zł 9,317.01) for the third quarter of 2026.`,
    nl: `De referentielonen gelden niet voor dezelfde periode: de mediaan (zł 7.574,76) is van juni 2026, het gemiddelde (zł 9.317,01) van het derde kwartaal van 2026.`,
    fr: `Les salaires de référence ne portent pas sur la même période : la médiane (7 574,76 zł) date de juin 2026, la moyenne (9 317,01 zł) du troisième trimestre 2026.`,
  },
  'gap.mpInsurance': {
    en: `MPs are treated like employees for social security, sickness insurance included, but pay nothing to the Labour Fund since they aren't employees. Both are our assumptions, not confirmed in the law.`,
    nl: `Parlementsleden worden voor de sociale zekerheid als werknemers behandeld, ziekteverzekering inbegrepen, maar betalen niets aan het Arbeidsfonds omdat ze geen werknemers zijn. Beide zijn onze aannames, niet bevestigd in de wet.`,
    fr: `Les députés sont traités comme des salariés pour la sécurité sociale, assurance maladie comprise, mais ne paient rien au Fonds du travail puisqu'ils ne sont pas salariés. Ce sont deux hypothèses de notre part, non confirmées dans la loi.`,
  },
  'gap.mpAllow': {
    en: `The part of the parliamentary allowance above zł 3,000 a month is all taxed at 32% here, though in reality some of it can be taxed at 12%.`,
    nl: `Het deel van de parlementaire vergoeding boven zł 3.000 per maand wordt hier volledig aan 32% belast, al kan een deel ervan in werkelijkheid aan 12% belast worden.`,
    fr: `La part de l'indemnité parlementaire au-delà de 3 000 zł par mois est ici entièrement imposée à 32%, alors qu'en réalité une partie peut l'être à 12%.`,
  },
  'gap.seniority': {
    en: `Ministers' pay here is only the base salary plus the allowance for the post. The bonus for years of service, up to 20%, is left out, so most of them earn more than shown.`,
    nl: `Het ministersloon is hier alleen het basisloon plus de toeslag voor de functie. De toeslag voor dienstjaren, tot 20%, is weggelaten, dus de meesten verdienen meer dan getoond.`,
    fr: `La paie des ministres ne compte ici que le salaire de base et l'indemnité de fonction. La prime d'ancienneté, jusqu'à 20%, est omise : la plupart gagnent donc plus que ce qui est affiché.`,
  },
  'gap.nbp': {
    en: `Central bank president: zł 1,591,068 for 2025 comes from the press. The bank's own page couldn't be read, and another outlet gives zł 1,591,689.`,
    nl: `President van de centrale bank: zł 1.591.068 voor 2025 komt uit de pers. De pagina van de bank zelf konden we niet lezen, en een andere krant geeft zł 1.591.689.`,
    fr: `Président de la banque centrale : 1 591 068 zł pour 2025 vient de la presse. La page de la banque n'a pas pu être lue, et un autre média donne 1 591 689 zł.`,
  },
  'gap.orlen': {
    en: `Orlen CEO: the zł 1,498,000 fixed pay agreed for 2025, from the press. We didn't find the 2025 pay report, and the bonus isn't counted.`,
    nl: `CEO van Orlen: het vaste loon van zł 1.498.000 afgesproken voor 2025, uit de pers. We vonden het loonverslag 2025 niet, en de bonus telt niet mee.`,
    fr: `PDG d'Orlen : la rémunération fixe de 1 498 000 zł convenue pour 2025, d'après la presse. Nous n'avons pas trouvé le rapport de rémunération 2025, et le bonus n'est pas compté.`,
  },
  'gap.notIncl': {
    en: `Civil-law contracts, PPK pension savings and several tax breaks aren't calculated: see "What's not included" above.`,
    nl: `Burgerrechtelijke contracten, PPK-pensioensparen en verschillende belastingvoordelen worden niet berekend: zie "Wat niet is meegerekend" hierboven.`,
    fr: `Les contrats de droit civil, l'épargne retraite PPK et plusieurs avantages fiscaux ne sont pas calculés : voir « Ce qui n'est pas inclus » plus haut.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `These are the legal minimum: half of the gap up to the income limit (1,010 alone, 823 per person in a family). The town can pay up to the full gap. Help with rent (dodatek mieszkaniowy) depends on the real housing costs.`,
    nl: `Dit is het wettelijke minimum: de helft van het verschil met de inkomensgrens (1.010 alleen, 823 per persoon in een gezin). De gemeente mag tot het volledige verschil betalen. Huurhulp (dodatek mieszkaniowy) hangt af van de echte woonkosten.`,
    fr: `C'est le minimum légal : la moitié de l'écart avec le plafond de revenus (1 010 seul, 823 par personne en famille). La commune peut payer jusqu'à la totalité de l'écart. L'aide au logement (dodatek mieszkaniowy) dépend des frais réels.`,
  },
  'social.unemployment': {
    en: `A fixed amount whatever you earned: 1,783.90 for 90 days, then 1,400.90, before tax. The percentages compare it with the median wage. After 20 years of work it is 20% higher.`,
    nl: `Een vast bedrag, wat je ook verdiende: 1.783,90 gedurende 90 dagen, daarna 1.400,90, vóór belasting. De percentages vergelijken het met het mediaanloon. Na 20 jaar werk is het 20% hoger.`,
    fr: `Un montant fixe, quel que soit l'ancien salaire : 1 783,90 pendant 90 jours, puis 1 400,90, avant impôt. Les pourcentages le comparent au salaire médian. Après 20 ans de travail, il est 20 % plus élevé.`,
  },
  'social.child': {
    en: `800 per child for every family. Families with a very low income (674 per person) also get a family allowance of 95 to 135 per child.`,
    nl: `800 per kind voor elk gezin. Gezinnen met een heel laag inkomen (674 per persoon) krijgen ook een gezinstoelage van 95 tot 135 per kind.`,
    fr: `800 par enfant pour toutes les familles. Les familles à très bas revenu (674 par personne) reçoivent aussi une allocation de 95 à 135 par enfant.`,
  },
  'social.leave': {
    en: `The benefit is 100% (parental leave: 70%) of pay after social contributions, which is 86% and 60% of gross. Each parent has 9 of the 41 parental weeks reserved. The mother can pass on 6 of her 20 weeks.`,
    nl: `De uitkering is 100% (ouderschapsverlof: 70%) van het loon na sociale bijdragen, dus 86% en 60% van bruto. Van de 41 weken ouderschapsverlof zijn er 9 per ouder voorbehouden. De moeder kan 6 van haar 20 weken doorgeven.`,
    fr: `L'indemnité vaut 100 % (congé parental : 70 %) du salaire après cotisations, soit 86 % et 60 % du brut. Sur les 41 semaines parentales, 9 sont réservées à chaque parent. La mère peut céder 6 de ses 20 semaines.`,
  },
  'social.sick': {
    en: `80% of pay after social contributions, which is 69% of gross. The employer pays the first 33 days a year (14 from age 50). After 182 days a rehabilitation benefit can follow.`,
    nl: `80% van het loon na sociale bijdragen, dus 69% van bruto. De werkgever betaalt de eerste 33 dagen per jaar (14 vanaf 50 jaar). Na 182 dagen kan een revalidatie-uitkering volgen.`,
    fr: `80 % du salaire après cotisations, soit 69 % du brut. L'employeur paie les 33 premiers jours par an (14 dès 50 ans). Après 182 jours, une prestation de réadaptation peut suivre.`,
  },
  'social.pension': {
    en: `The minimum pension needs 25 years of insurance for men and 20 for women. Without a pension, social assistance (zasiłek stały) pays at most 1,229.`,
    nl: `Voor het minimumpensioen zijn 25 verzekeringsjaren nodig voor mannen en 20 voor vrouwen. Zonder pensioen betaalt de bijstand (zasiłek stały) hoogstens 1.229.`,
    fr: `La pension minimale demande 25 ans d'assurance pour les hommes et 20 pour les femmes. Sans pension, l'aide sociale (zasiłek stały) verse au plus 1 229.`,
  },
  'social.health': {
    en: `Workers, pensioners, the registered unemployed and their families are insured; doctor and hospital are free, medicines cost a fixed fee, 30%, 50% or the full price.`,
    nl: `Werkenden, gepensioneerden, geregistreerde werklozen en hun gezin zijn verzekerd; arts en ziekenhuis zijn gratis, geneesmiddelen kosten een vast bedrag, 30%, 50% of de volle prijs.`,
    fr: `Les travailleurs, retraités, chômeurs inscrits et leur famille sont assurés ; médecin et hôpital sont gratuits, les médicaments coûtent un forfait, 30 %, 50 % ou le prix plein.`,
  },
};
