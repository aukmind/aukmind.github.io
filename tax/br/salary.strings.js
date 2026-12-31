window.TAX_STRINGS = {
  title: { en: `Brazilian Buying Power`, nl: `Braziliaanse koopkracht`, fr: `Pouvoir d'achat au Brésil` },
  eyebrow: { en: `Brazil · income 2026 · CLT employee`, nl: `Brazilië · inkomen 2026 · CLT-werknemer`, fr: `Brésil · revenus 2026 · salarié CLT` },
  'f.eyebrow': { en: `Brazil · income 2026 · freelancer`, nl: `Brazilië · inkomen 2026 · zelfstandige`, fr: `Brésil · revenus 2026 · indépendant` },
  eyebrowMinister: { en: `Brazil · income 2026 · minister`, nl: `Brazilië · inkomen 2026 · minister`, fr: `Brésil · revenus 2026 · ministre` },
  lead: {
    en: `Every tax on a Brazilian salary in 2026, from what your employer pays to what you can buy. Heavy employer charges, no income tax up to R$ 5,000 a month since January, and taxes on spending hidden inside every price.`,
    nl: `Alle belastingen op een Braziliaans loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen. Zware werkgeverslasten, geen inkomstenbelasting tot R$ 5.000 per maand sinds januari, en belastingen op uitgaven verstopt in elke prijs.`,
    fr: `Tous les prélèvements sur un salaire brésilien en 2026, de ce que paie votre employeur à ce que vous pouvez acheter. De lourdes charges patronales, pas d'impôt sur le revenu jusqu'à 5 000 R$ par mois depuis janvier, et des taxes sur la consommation cachées dans chaque prix.`,
  },

  // Inputs panel
  'coupleHint': {
    en: `Married or living together. You can file two tax returns or one joint one: the page takes the cheaper. A partner without income counts as your dependant, which takes R$ 2,275 off taxable income if you don't use the flat 20% deduction.`,
    nl: `Getrouwd of samenwonend. Jullie kunnen twee aangiftes doen of één gezamenlijke: de pagina neemt de goedkoopste. Een partner zonder inkomen is bij jou ten laste. Dat haalt R$ 2.275 van je belastbaar inkomen af, als je de vaste aftrek van 20% niet gebruikt.`,
    fr: `Mariés ou en union. Vous pouvez faire deux déclarations ou une seule commune : la page prend la moins chère. Un partenaire sans revenu est à votre charge, ce qui retire 2 275 R$ du revenu imposable si vous n'utilisez pas l'abattement forfaitaire de 20%.`,
  },
  employerSize: { en: `Employer's tax regime`, nl: `Belastingregime van de werkgever`, fr: `Régime fiscal de l'employeur` },
  'size.general': { en: `Standard`, nl: `Standaard`, fr: `Normal` },
  'size.simples': { en: `Simples Nacional`, nl: `Simples Nacional`, fr: `Simples Nacional` },
  vatStandard: {
    en: `(Brazil has no single rate: about 28% is the target rate of the new IBS/CBS taxes coming in)`,
    nl: `(Brazilië heeft geen enkel tarief: ongeveer 28% is het richttarief van de nieuwe IBS/CBS-belastingen die eraan komen)`,
    fr: `(le Brésil n'a pas de taux unique : environ 28% est le taux visé des nouvelles taxes IBS/CBS à venir)`,
  },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.min': { en: `Minister of State`, nl: `Minister`, fr: `Ministre d'État` },
  'minRole.pres': { en: `President`, nl: `President`, fr: `Président` },
  ministerHint: {
    en: `R$ 46,366.19 a month since February 2025, paid 13 times a year. Taxed like a salary. No FGTS (the savings account employers fill for workers).`,
    nl: `R$ 46.366,19 per maand sinds februari 2025, 13 keer per jaar uitbetaald. Belast zoals een loon. Geen FGTS (de spaarrekening die werkgevers voor werknemers vullen).`,
    fr: `46 366,19 R$ par mois depuis février 2025, versés 13 fois par an. Imposé comme un salaire. Pas de FGTS (le compte d'épargne que l'employeur alimente pour le salarié).`,
  },
  minSalaryHint: {
    en: `Yearly pay: the monthly amount × 13, with the Christmas bonus. By default, the amount set by law.`,
    nl: `Jaarloon: het maandbedrag × 13, met de kerstbonus. Standaard het bedrag dat de wet vastlegt.`,
    fr: `Rémunération annuelle : le montant mensuel × 13, avec le 13e mois. Par défaut, le montant fixé par la loi.`,
  },
  'tip.ministerRules': {
    en: pay => `Congress sets one single pay for deputies, senators, the President, the Vice-President and ministers: ${pay} a month since February 2025. That is the same as a Supreme Court judge, and no federal employee may earn more. It is taxed like a salary, with income tax (IRPF) and social security (INSS). Here the State pays 20% employer social security and no FGTS.`,
    nl: pay => `Het Congres legt één enkel loon vast voor kamerleden, senatoren, de president, de vicepresident en ministers: ${pay} per maand sinds februari 2025. Dat is evenveel als een rechter van het Hooggerechtshof, en geen enkele federale werknemer mag meer verdienen. Het wordt belast zoals een loon, met inkomstenbelasting (IRPF) en sociale zekerheid (INSS). Hier betaalt de staat 20% sociale zekerheid als werkgever en geen FGTS.`,
    fr: pay => `Le Congrès fixe une seule paie pour les députés, les sénateurs, le Président, le vice-président et les ministres : ${pay} par mois depuis février 2025. C'est autant qu'un juge de la Cour suprême, et aucun agent fédéral ne peut gagner plus. Elle est imposée comme un salaire, avec l'impôt sur le revenu (IRPF) et la sécurité sociale (INSS). Ici, l'État paie 20% de sécurité sociale patronale et pas de FGTS.`,
  },

  // Politicians on the chart
  'stat.pres': { en: `President`, nl: `President`, fr: `Président` },
  'stat.min': { en: `Minister of State`, nl: `Minister`, fr: `Ministre d'État` },
  'stat.mp': { en: `Deputy or senator`, nl: `Kamerlid of senator`, fr: `Député ou sénateur` },
  'pol.stat.pres': { en: `Same pay as a minister or deputy`, nl: `Zelfde loon als een minister of kamerlid`, fr: `Même rémunération qu'un ministre ou un député` },
  'pol.stat.min': { en: `R$ 46,366.19 a month, × 13`, nl: `R$ 46.366,19 per maand, × 13`, fr: `46 366,19 R$ par mois, × 13` },
  'pol.stat.mp': { en: `R$ 46,366.19 a month, × 13, without office allowances`, nl: `R$ 46.366,19 per maand, × 13, zonder ambtsvergoedingen`, fr: `46 366,19 R$ par mois, × 13, hors frais de mandat` },
  'polNote.stat': {
    en: `Taxed like any salary. The face sits at their gross pay.`,
    nl: `Belast zoals elk loon. Het hoofdje staat op hun brutoloon.`,
    fr: `Imposé comme tout salaire. La tête est placée à leur salaire brut.`,
  },
  'polTipNote.pres': {
    en: `Luiz Inácio Lula da Silva. Same R$ 46,366.19 a month as ministers and members of Congress, plus the official residence and staff.`,
    nl: `Luiz Inácio Lula da Silva. Dezelfde R$ 46.366,19 per maand als ministers en parlementsleden, plus de ambtswoning en personeel.`,
    fr: `Luiz Inácio Lula da Silva. Les mêmes 46 366,19 R$ par mois que les ministres et les parlementaires, plus la résidence officielle et le personnel.`,
  },
  'polTipNote.min': {
    en: `R$ 46,366.19 a month, the same for every minister. A minister who is also a civil servant can't combine both pays above the federal maximum.`,
    nl: `R$ 46.366,19 per maand, voor elke minister gelijk. Een minister die ook ambtenaar is, kan beide lonen niet samentellen boven het federale maximum.`,
    fr: `46 366,19 R$ par mois, pareil pour tous les ministres. Un ministre aussi fonctionnaire ne peut pas cumuler les deux paies au-delà du maximum fédéral.`,
  },
  'polTipNote.mp': {
    en: `R$ 46,366.19 a month for deputies and senators, as listed on the Chamber's pages for each deputy in 2026. Money for housing, an office and staff comes on top and is not counted.`,
    nl: `R$ 46.366,19 per maand voor kamerleden en senatoren, zoals vermeld op de pagina's van de Kamer per kamerlid in 2026. Geld voor woning, kantoor en personeel komt erbovenop en telt niet mee.`,
    fr: `46 366,19 R$ par mois pour les députés et sénateurs, comme indiqué sur la page de chaque député de la Chambre en 2026. L'argent pour le logement, le bureau et le personnel s'ajoute et n'est pas compté.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Pay is yearly gross with the 13th month, shown on the chart as the yearly amount divided by the months paid. Brazilian politicians are taxed like employees, so each one sits at their own gross pay. Sources: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Het loon is jaarlijks bruto met de 13e maand, op de grafiek getoond als jaarbedrag gedeeld door het aantal betaalde maanden. Braziliaanse politici worden belast als werknemers, dus iedereen staat op zijn eigen brutoloon. Bronnen: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. La paie est un brut annuel avec le 13e mois, placé sur le graphique en montant annuel divisé par les mois payés. Les politiciens brésiliens sont imposés comme des salariés : chacun est placé à son propre brut. Sources : ${links}.`,
  },
  'src.pol.pres': { en: `Senate: federal pay schedule`, nl: `Senaat: federaal loonschema`, fr: `Sénat : barème de rémunération fédéral` },
  'src.pol.min': { en: `Senate: federal pay schedule`, nl: `Senaat: federaal loonschema`, fr: `Sénat : barème de rémunération fédéral` },
  'src.pol.mp': { en: `Chamber of Deputies: a deputy's page`, nl: `Kamer van Afgevaardigden: pagina van een kamerlid`, fr: `Chambre des députés : page d'un député` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  'zone.fam': {
    en: `Salário-família stops`,
    nl: `Salário-família stopt`,
    fr: `Fin du salário-família`,
  },
  'zoneTitle.fam': {
    en: z => `Why does a raise cost so much at ${z.from}?`,
    nl: z => `Waarom kost opslag zoveel bij ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle si cher à ${z.from} ?`,
  },
  'zoneBody.fam': {
    en: (z, lim, amt, n) => `The child benefit (salário-família) is only paid up to ${lim} a month. One real more and it is all gone: ${amt} a month for ${n === 1 ? 'your child' : `your ${n} children`}. After that, a raise is taxed as before.`,
    nl: (z, lim, amt, n) => `De kinderbijslag (salário-família) wordt alleen betaald tot ${lim} per maand. Eén real meer en alles is weg: ${amt} per maand voor ${n === 1 ? 'je kind' : `je ${n} kinderen`}. Daarna wordt opslag weer belast zoals ervoor.`,
    fr: (z, lim, amt, n) => `L'allocation pour enfant (salário-família) n'est versée que jusqu'à ${lim} par mois. Un real de plus et tout disparaît : ${amt} par mois pour ${n === 1 ? 'votre enfant' : `vos ${n} enfants`}. Ensuite, une hausse est taxée comme avant.`,
  },
  'zone.fade': {
    en: `Tax cut fades out`,
    nl: `Belastingverlaging dooft uit`,
    fr: `La baisse d'impôt s'efface`,
  },
  'zoneTitle.fade': {
    en: z => `Why does a raise cost more from ${z.from} to ${z.to}?`,
    nl: z => `Waarom kost opslag meer van ${z.from} tot ${z.to}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus de ${z.from} à ${z.to} ?`,
  },
  'zoneBody.fade': {
    en: (z, full, end, fl) => `A 2026 law wipes out the income tax on up to ${full} of taxable income a year. Above that, two things happen at once: the normal tax table applies, and the tax cut shrinks with every real you earn. At ${end} a year it is gone.${fl ? '' : ' Your 13th month has its own tax cut, which ends at R$ 7,350.'} Past ${z.to}, a raise only pays the normal rate.`,
    nl: (z, full, end, fl) => `Een wet van 2026 schrapt de inkomstenbelasting tot ${full} belastbaar inkomen per jaar. Daarboven gebeuren er twee dingen tegelijk: de gewone belastingtabel geldt, en de verlaging krimpt met elke real die je verdient. Bij ${end} per jaar is ze weg.${fl ? '' : ' Je 13e maand heeft een eigen verlaging, die stopt bij R$ 7.350.'} Boven ${z.to} betaalt opslag alleen nog het gewone tarief.`,
    fr: (z, full, end, fl) => `Une loi de 2026 efface l'impôt sur le revenu jusqu'à ${full} de revenu imposable par an. Au-delà, deux choses arrivent en même temps : le barème normal s'applique, et la baisse d'impôt fond à chaque real gagné. À ${end} par an, il n'en reste rien.${fl ? '' : ' Votre 13e mois a sa propre baisse, qui finit à 7 350 R$.'} Au-delà de ${z.to}, une hausse ne paie plus que le taux normal.`,
  },
  'zone.ceil': {
    en: `INSS ceiling`,
    nl: `INSS-plafond`,
    fr: `Plafond INSS`,
  },
  'zoneTitle.ceil': {
    en: z => `Why does tax on a raise drop at ${z.from}?`,
    nl: z => `Waarom daalt de belasting op opslag bij ${z.from}?`,
    fr: z => `Pourquoi la taxe sur une hausse baisse-t-elle à ${z.from} ?`,
  },
  'zoneBody.ceil': {
    en: (z, c, r, fl) => `Social security (INSS) is only due on the first ${c} a month. Above it, the ${r} contribution stops and just the income tax is left.${fl ? '' : ' Your employer has no such ceiling: it keeps paying on your whole salary.'}`,
    nl: (z, c, r, fl) => `Sociale zekerheid (INSS) betaal je alleen op de eerste ${c} per maand. Daarboven stopt de bijdrage van ${r} en blijft alleen de inkomstenbelasting over.${fl ? '' : ' Je werkgever heeft zo\'n plafond niet: die blijft op je hele loon betalen.'}`,
    fr: (z, c, r, fl) => `La sécurité sociale (INSS) n'est due que sur les premiers ${c} par mois. Au-delà, la cotisation de ${r} s'arrête et il ne reste que l'impôt sur le revenu.${fl ? '' : ' Votre employeur n\'a pas ce plafond : il continue de payer sur tout votre salaire.'}`,
  },
  'zone.proMin': {
    en: `Minimum pay reached`,
    nl: `Minimumloon bereikt`,
    fr: `Paie minimum atteinte`,
  },
  'zoneTitle.proMin': {
    en: z => `Why does tax on extra income drop at ${z.from}?`,
    nl: z => `Waarom daalt de belasting op extra inkomen bij ${z.from}?`,
    fr: z => `Pourquoi la taxe sur un revenu en plus baisse-t-elle à ${z.from} ?`,
  },
  'zoneBody.proMin': {
    en: (z, mw, r) => `An owner who works in the company must take a pay (pró-labore) of at least ${mw} a month. Below this point, everything left after the company tax goes to that pay, which costs ${r} of social security. Above it, the rest comes out as profit, free of social security.`,
    nl: (z, mw, r) => `Een eigenaar die in zijn bedrijf werkt, moet zich een loon (pró-labore) van minstens ${mw} per maand geven. Onder dit punt gaat alles wat na de bedrijfsbelasting overblijft naar dat loon, en dat kost ${r} sociale zekerheid. Daarboven komt de rest eruit als winst, zonder sociale zekerheid.`,
    fr: (z, mw, r) => `Un patron qui travaille dans sa société doit se verser une paie (pró-labore) d'au moins ${mw} par mois. En dessous de ce point, tout ce qui reste après l'impôt de la société va à cette paie, qui coûte ${r} de sécurité sociale. Au-delà, le reste sort en bénéfice, sans sécurité sociale.`,
  },
  'zone.proLabore': {
    en: `28% pay rule`,
    nl: `28%-regel`,
    fr: `Règle des 28%`,
  },
  'zoneTitle.proLabore': {
    en: z => `Why the small step at ${z.from}?`,
    nl: z => `Waarom de kleine sprong bij ${z.from}?`,
    fr: z => `Pourquoi la petite marche à ${z.from} ?`,
  },
  'zoneBody.proLabore': {
    en: (z, mw, f, r) => `To stay in the cheap tax table (Anexo III), your own pay must be at least ${f} of turnover. Up to here, the minimum pay of ${mw} is enough. From here on, your pay has to grow with your turnover, and it costs ${r} of social security.`,
    nl: (z, mw, f, r) => `Om in de goedkope belastingtabel (Anexo III) te blijven, moet je eigen loon minstens ${f} van de omzet zijn. Tot hier volstaat het minimumloon van ${mw}. Vanaf hier moet je loon meegroeien met je omzet, en dat kost ${r} sociale zekerheid.`,
    fr: (z, mw, f, r) => `Pour rester dans le barème bon marché (Anexo III), votre propre paie doit atteindre ${f} du chiffre d'affaires. Jusqu'ici, la paie minimum de ${mw} suffit. À partir d'ici, elle doit grandir avec le chiffre d'affaires, et elle coûte ${r} de sécurité sociale.`,
  },
  'zone.das2': {
    en: `Simples 2nd band`,
    nl: `Simples schijf 2`,
    fr: `Simples tranche 2`,
  },
  'zone.das4': {
    en: `Simples 4th band`,
    nl: `Simples schijf 4`,
    fr: `Simples tranche 4`,
  },
  'zone.das5': {
    en: `Simples 5th band`,
    nl: `Simples schijf 5`,
    fr: `Simples tranche 5`,
  },
  'zoneTitle.das2': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.das2': {
    en: (z, lim, a, b) => `Past ${lim} of turnover a year, the company moves to the next Simples band. The tax on extra turnover goes from ${a} to ${b}. Turnover below that point keeps its lower rate.`,
    nl: (z, lim, a, b) => `Boven ${lim} omzet per jaar komt het bedrijf in de volgende Simples-schijf. De belasting op extra omzet gaat van ${a} naar ${b}. De omzet onder dat punt houdt zijn lagere tarief.`,
    fr: (z, lim, a, b) => `Au-delà de ${lim} de chiffre d'affaires par an, la société passe à la tranche suivante du Simples. L'impôt sur le chiffre d'affaires en plus passe de ${a} à ${b}. Ce qui est en dessous garde son taux plus bas.`,
  },
  'zoneTitle.das4': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.das4': {
    en: (z, lim, a, b) => `Past ${lim} of turnover a year, the company moves to the next Simples band. The tax on extra turnover goes from ${a} to ${b}. Turnover below that point keeps its lower rate.`,
    nl: (z, lim, a, b) => `Boven ${lim} omzet per jaar komt het bedrijf in de volgende Simples-schijf. De belasting op extra omzet gaat van ${a} naar ${b}. De omzet onder dat punt houdt zijn lagere tarief.`,
    fr: (z, lim, a, b) => `Au-delà de ${lim} de chiffre d'affaires par an, la société passe à la tranche suivante du Simples. L'impôt sur le chiffre d'affaires en plus passe de ${a} à ${b}. Ce qui est en dessous garde son taux plus bas.`,
  },
  'zoneTitle.das5': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.das5': {
    en: (z, lim, a, b) => `Past ${lim} of turnover a year, the company moves to the next Simples band. The tax on extra turnover goes from ${a} to ${b}. Turnover below that point keeps its lower rate.`,
    nl: (z, lim, a, b) => `Boven ${lim} omzet per jaar komt het bedrijf in de volgende Simples-schijf. De belasting op extra omzet gaat van ${a} naar ${b}. De omzet onder dat punt houdt zijn lagere tarief.`,
    fr: (z, lim, a, b) => `Au-delà de ${lim} de chiffre d'affaires par an, la société passe à la tranche suivante du Simples. L'impôt sur le chiffre d'affaires en plus passe de ${a} à ${b}. Ce qui est en dessous garde son taux plus bas.`,
  },
  'zone.snIr': {
    en: `Income tax starts`,
    nl: `Inkomstenbelasting begint`,
    fr: `Début de l'impôt`,
  },
  'zoneTitle.snIr': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.snIr': {
    en: (z, f, full, ceil) => `Your pay is ${f} of turnover. Here it passes ${full} a year, the amount free of income tax since 2026, so income tax starts on it. Your profit stays untaxed. From about ${ceil} a month of turnover, social security stops growing and the rate eases a little.`,
    nl: (z, f, full, ceil) => `Je loon is ${f} van de omzet. Hier komt het boven ${full} per jaar, het bedrag dat sinds 2026 vrij is van inkomstenbelasting. Vanaf dan betaal je dus belasting op dat loon. Je winst blijft onbelast. Vanaf ongeveer ${ceil} omzet per maand stijgt de sociale zekerheid niet meer en zakt het tarief een beetje.`,
    fr: (z, f, full, ceil) => `Votre paie est de ${f} du chiffre d'affaires. Ici, elle dépasse ${full} par an, le montant sans impôt sur le revenu depuis 2026 : l'impôt commence donc. Votre bénéfice reste non imposé. À partir d'environ ${ceil} de chiffre d'affaires par mois, la sécurité sociale ne monte plus et le taux baisse un peu.`,
  },
  'zone.minTax': {
    en: `Minimum tax phases in`,
    nl: `Minimumbelasting`,
    fr: `Impôt minimum`,
  },
  'zoneTitle.minTax': {
    en: z => `Why does extra income cost more from ${z.from} to ${z.to}?`,
    nl: z => `Waarom kost extra inkomen meer van ${z.from} tot ${z.to}?`,
    fr: z => `Pourquoi un revenu en plus coûte-t-il plus cher de ${z.from} à ${z.to} ?`,
  },
  'zoneBody.minTax': {
    en: (z, a, b, r) => `Since 2026, high incomes pay a minimum tax. It counts your profit too. The rate climbs from 0% at ${a} of income a year to ${r} at ${b}, and it applies to the whole income, so each extra real also raises the tax on all the others. Income tax already paid on your pay is taken off, which is why it only bites from ${z.from} on. Past ${z.to}, the rate stays at ${r}.`,
    nl: (z, a, b, r) => `Sinds 2026 betalen hoge inkomens een minimumbelasting. Ook je winst telt mee. Het tarief klimt van 0% bij ${a} inkomen per jaar tot ${r} bij ${b}, en het geldt op het hele inkomen. Elke extra real verhoogt dus ook de belasting op alle andere. De belasting die je al op je loon betaalde gaat eraf, daarom voel je dit pas vanaf ${z.from}. Boven ${z.to} blijft het tarief ${r}.`,
    fr: (z, a, b, r) => `Depuis 2026, les hauts revenus paient un impôt minimum. Votre bénéfice compte aussi. Le taux monte de 0% à ${a} de revenu par an jusqu'à ${r} à ${b}, et il s'applique à tout le revenu : chaque real en plus augmente donc aussi l'impôt sur tous les autres. L'impôt déjà payé sur votre paie est déduit, c'est pourquoi il ne se sent qu'à partir de ${z.from}. Au-delà de ${z.to}, le taux reste à ${r}.`,
  },
  'zone.iss': {
    en: `City tax on top`,
    nl: `Stadsbelasting erbij`,
    fr: `Taxe municipale en plus`,
  },
  'zoneTitle.iss': {
    en: z => `Why the sudden loss at ${z.from}?`,
    nl: z => `Waarom het plotse verlies bij ${z.from}?`,
    fr: z => `Pourquoi la perte soudaine à ${z.from} ?`,
  },
  'zoneBody.iss': {
    en: (z, lim, r) => `Above ${lim} of turnover a year, the city tax on services (ISS) is no longer part of the single Simples tax. The company pays it on its own, up to ${r} of the whole turnover. Crossing this line costs more than it brings in.`,
    nl: (z, lim, r) => `Boven ${lim} omzet per jaar zit de stadsbelasting op diensten (ISS) niet meer in de ene Simples-belasting. Het bedrijf betaalt ze apart, tot ${r} van de hele omzet. Deze grens overschrijden kost meer dan het opbrengt.`,
    fr: (z, lim, r) => `Au-delà de ${lim} de chiffre d'affaires par an, la taxe municipale sur les services (ISS) sort de l'impôt unique du Simples. La société la paie à part, jusqu'à ${r} de tout le chiffre d'affaires. Franchir ce seuil coûte plus que cela ne rapporte.`,
  },
  'fl.simples': {
    en: `Own company (Simples)`,
    nl: `Eigen bedrijf (Simples)`,
    fr: `Société (Simples)`,
  },
  'fl.autonomo': {
    en: `Autônomo (no company)`,
    nl: `Autônomo (zonder bedrijf)`,
    fr: `Autônomo (sans société)`,
  },
  'fl.mei': {
    en: `MEI (micro)`,
    nl: `MEI (micro)`,
    fr: `MEI (micro)`,
  },
  'flHint.simples': {
    en: `One-person company in Simples Nacional, up to R$ 4.8 million a year. Usual for developers and consultants. You pay yourself 28% of turnover, the rest is profit.`,
    nl: `Eenpersoonsbedrijf in de Simples Nacional, tot R$ 4,8 miljoen per jaar. Gebruikelijk voor ontwikkelaars en consultants. Je betaalt jezelf 28% van de omzet, de rest is winst.`,
    fr: `Société d'une personne au Simples Nacional, jusqu'à 4,8 millions de R$ par an. Courant pour les développeurs et consultants. Vous vous versez 28% du chiffre d'affaires, le reste est du bénéfice.`,
  },
  'flHint.autonomo': {
    en: `You invoice private or foreign clients in your own name. 20% INSS and income tax paid each month (carnê-leão).`,
    nl: `Je factureert particulieren of buitenlandse klanten op eigen naam. 20% INSS en elke maand inkomstenbelasting (carnê-leão).`,
    fr: `Vous facturez des particuliers ou des clients étrangers en votre nom. 20% d'INSS et l'impôt payé chaque mois (carnê-leão).`,
  },
  'flHint.mei': {
    en: `Fixed fee of about R$ 86 a month, up to R$ 81,000 a year. Not open to developers, consultants and most other office professions.`,
    nl: `Vast bedrag van ongeveer R$ 86 per maand, tot R$ 81.000 per jaar. Niet voor ontwikkelaars, consultants en de meeste andere kantoorberoepen.`,
    fr: `Forfait d'environ 86 R$ par mois, jusqu'à 81 000 R$ par an. Fermé aux développeurs, consultants et à la plupart des métiers de bureau.`,
  },
  'flTip.simples': {
    en: `Simples Nacional rolls the company's taxes into one monthly payment (DAS). Services like software and consulting fall under Anexo III (from 6%) if your pay is at least 28% of turnover, and under Anexo V (from 15.5%) if not. The page picks the cheaper option: 28% pay in Anexo III, or the minimum wage in Anexo V. In practice that is Anexo III, except for very large turnovers.`,
    nl: `De Simples Nacional bundelt de belastingen van het bedrijf in één maandelijkse betaling (DAS). Diensten zoals software en advies vallen onder Anexo III (vanaf 6%) als je loon minstens 28% van de omzet is, en anders onder Anexo V (vanaf 15,5%). De pagina kiest de goedkoopste optie: 28% loon in Anexo III, of het minimumloon in Anexo V. In de praktijk is dat Anexo III, behalve bij een heel hoge omzet.`,
    fr: `Le Simples Nacional regroupe les impôts de la société en un paiement mensuel (DAS). Les services comme le logiciel et le conseil relèvent de l'Anexo III (dès 6%) si votre paie atteint 28% du chiffre d'affaires, sinon de l'Anexo V (dès 15,5%). La page prend l'option la moins chère : 28% de paie en Anexo III, ou le salaire minimum en Anexo V. En pratique, c'est l'Anexo III, sauf pour de très gros chiffres d'affaires.`,
  },
  'flTip.autonomo': {
    en: `No company: you are taxed as a person on everything you earn. It is simple, but above about R$ 5,000 a month it costs far more than a small company. With Brazilian companies as clients it works differently: they hold back 11% INSS and pay 20% on top themselves.`,
    nl: `Geen bedrijf: je wordt als persoon belast op alles wat je verdient. Het is eenvoudig, maar boven ongeveer R$ 5.000 per maand kost het veel meer dan een klein bedrijf. Met Braziliaanse bedrijven als klant werkt het anders: die houden 11% INSS in en betalen zelf 20% bovenop.`,
    fr: `Pas de société : vous êtes imposé comme personne sur tout ce que vous gagnez. C'est simple, mais au-delà d'environ 5 000 R$ par mois, cela coûte bien plus qu'une petite société. Avec des entreprises brésiliennes comme clients, c'est différent : elles retiennent 11% d'INSS et paient elles-mêmes 20% en plus.`,
  },
  'flTip.mei': {
    en: `The microentrepreneur status, for a closed list of trades: hairdresser, electrician, cook, craftsperson and so on. Software developers, consultants, engineers and other regulated or intellectual professions are not on the list. The limit is R$ 81,000 a year in 2026.`,
    nl: `Het statuut van micro-ondernemer, voor een vaste lijst beroepen: kapper, elektricien, kok, ambachtspersoon enzovoort. Softwareontwikkelaars, consultants, ingenieurs en andere gereglementeerde of intellectuele beroepen staan er niet op. De grens is R$ 81.000 per jaar in 2026.`,
    fr: `Le statut de micro-entrepreneur, pour une liste fermée de métiers : coiffeur, électricien, cuisinier, artisan, etc. Les développeurs, consultants, ingénieurs et autres professions réglementées ou intellectuelles n'y figurent pas. Le plafond est de 81 000 R$ par an en 2026.`,
  },
  'comp.das': {
    en: `Company tax (DAS)`,
    nl: `Bedrijfsbelasting (DAS)`,
    fr: `Impôt de la société (DAS)`,
  },
  'comp.im': {
    en: `Minimum tax on high incomes`,
    nl: `Minimumbelasting op hoge inkomens`,
    fr: `Impôt minimum sur les hauts revenus`,
  },
  'bd.pay': {
    en: `Your own pay (pró-labore)`,
    nl: `Je eigen loon (pró-labore)`,
    fr: `Votre propre paie (pró-labore)`,
  },
  'bd.div': {
    en: `Profit paid out to you`,
    nl: `Winst aan jou uitgekeerd`,
    fr: `Bénéfice qui vous est versé`,
  },
  'bd.meiFree': {
    en: `Tax-free part of turnover`,
    nl: `Belastingvrij deel van de omzet`,
    fr: `Part du chiffre d'affaires sans impôt`,
  },
  'f.bd.taxable': {
    en: `Taxable for IRPF (year)`,
    nl: `Belastbaar voor IRPF (jaar)`,
    fr: `Imposable à l'IRPF (année)`,
  },
  'f.tip.das': {
    en: k => k === 'mei' ? `The city tax on services (ISS), a fixed R$ 5 a month. It is paid in the same monthly bill as your social security.` : `One monthly payment that covers the company's profit tax, sales taxes, city tax and employer social security. The rate depends on the turnover of the last 12 months, and a fixed amount is taken off so that only the extra turnover pays the higher rate.`,
    nl: k => k === 'mei' ? `De stadsbelasting op diensten (ISS), vast R$ 5 per maand. Je betaalt ze op dezelfde maandelijkse factuur als je sociale zekerheid.` : `Eén maandelijkse betaling voor de winstbelasting, omzetbelastingen, stadsbelasting en werkgeversbijdragen van het bedrijf. Het tarief hangt af van de omzet van de laatste 12 maanden, en er gaat een vast bedrag af zodat alleen de extra omzet het hogere tarief betaalt.`,
    fr: k => k === 'mei' ? `La taxe municipale sur les services (ISS), 5 R$ fixes par mois. Elle est payée sur la même facture mensuelle que votre sécurité sociale.` : `Un seul paiement mensuel pour l'impôt sur le bénéfice, les taxes sur les ventes, la taxe municipale et la sécurité sociale patronale de la société. Le taux dépend du chiffre d'affaires des 12 derniers mois, et un montant fixe est retiré pour que seul le chiffre d'affaires en plus paie le taux supérieur.`,
  },
  'f.tip.dasDed': {
    en: `fixed amount taken off`,
    nl: `vaste aftrek`,
    fr: `montant fixe déduit`,
  },
  'f.tip.dasIss': {
    en: r => `City tax paid apart, ${r}`,
    nl: r => `Stadsbelasting apart betaald, ${r}`,
    fr: r => `Taxe municipale payée à part, ${r}`,
  },
  'f.tip.dasTot': {
    en: a => `DAS, Anexo ${a}`,
    nl: a => `DAS, Anexo ${a}`,
    fr: a => `DAS, Anexo ${a}`,
  },
  'f.tip.ee': {
    en: (k, c) => k === 'mei' ? `5% of the minimum wage each month, whatever you invoice. It gives basic cover: a minimum-wage pension, sick pay and maternity pay.` : k === 'autonomo' ? `You pay 20% of what you earn, up to ${c} a month. Nothing is due above that.` : `11% of your own pay (pró-labore), up to ${c} a month. Nothing is due on the profit. The company's share is already in the DAS.`,
    nl: (k, c) => k === 'mei' ? `5% van het minimumloon per maand, wat je ook factureert. Het geeft basisdekking: een minimumpensioen, ziekte- en moederschapsuitkering.` : k === 'autonomo' ? `Je betaalt 20% op wat je verdient, tot ${c} per maand. Daarboven betaal je niets.` : `11% van je eigen loon (pró-labore), tot ${c} per maand. Op de winst betaal je niets. Het deel van het bedrijf zit al in de DAS.`,
    fr: (k, c) => k === 'mei' ? `5% du salaire minimum par mois, quel que soit votre chiffre d'affaires. Cela donne une couverture de base : retraite au minimum, congé maladie et maternité.` : k === 'autonomo' ? `Vous payez 20% de ce que vous gagnez, jusqu'à ${c} par mois. Rien n'est dû au-delà.` : `11% de votre propre paie (pró-labore), jusqu'à ${c} par mois. Rien n'est dû sur le bénéfice. La part de la société est déjà dans le DAS.`,
  },
  'f.tip.pay': {
    en: (f, mw, a) => a === 'v' ? `Here the page gives you the legal minimum of ${mw} a month and leaves the company in Anexo V, because that is cheaper at this turnover.` : `The page pays you ${f} of turnover, just enough for the cheaper Anexo III, and never less than the minimum wage of ${mw} a month.`,
    nl: (f, mw, a) => a === 'v' ? `Hier geeft de pagina je het wettelijke minimum van ${mw} per maand en blijft het bedrijf in Anexo V, omdat dat bij deze omzet goedkoper is.` : `De pagina betaalt je ${f} van de omzet, net genoeg voor de goedkopere Anexo III, en nooit minder dan het minimumloon van ${mw} per maand.`,
    fr: (f, mw, a) => a === 'v' ? `Ici, la page vous verse le minimum légal de ${mw} par mois et laisse la société en Anexo V, car c'est moins cher à ce chiffre d'affaires.` : `La page vous verse ${f} du chiffre d'affaires, juste assez pour l'Anexo III moins cher, et jamais moins que le salaire minimum de ${mw} par mois.`,
  },
  'f.tip.div': {
    en: `What is left after the company tax and your pay. It reaches you without income tax if the company keeps proper accounts. Since 2026, a month with more than R$ 50,000 paid out has 10% held back. That is only an advance: it is settled in the yearly return, where the minimum tax on high incomes is worked out.`,
    nl: `Wat overblijft na de bedrijfsbelasting en je loon. Je krijgt het zonder inkomstenbelasting als het bedrijf een echte boekhouding heeft. Sinds 2026 wordt er 10% ingehouden in een maand met meer dan R$ 50.000 uitkering. Dat is maar een voorschot: het wordt verrekend in de jaarlijkse aangifte, waar de minimumbelasting op hoge inkomens wordt berekend.`,
    fr: `Ce qui reste après l'impôt de la société et votre paie. Vous le recevez sans impôt sur le revenu si la société tient une vraie comptabilité. Depuis 2026, un mois où plus de 50 000 R$ sont versés subit une retenue de 10%. Ce n'est qu'une avance : elle est réglée dans la déclaration annuelle, où l'impôt minimum sur les hauts revenus est calculé.`,
  },
  'f.tip.meiFree': {
    en: r => `Without accounts, ${r} of a service provider's turnover counts as tax-free profit. The rest goes in your tax return like a salary. At the MEI limit it stays under R$ 60,000, so no income tax is due if you have no other income.`,
    nl: r => `Zonder boekhouding telt ${r} van de omzet van een dienstverlener als belastingvrije winst. De rest gaat in je aangifte zoals een loon. Zelfs aan de MEI-grens blijft dat onder R$ 60.000, dus betaal je geen inkomstenbelasting als je geen ander inkomen hebt.`,
    fr: r => `Sans comptabilité, ${r} du chiffre d'affaires d'un prestataire compte comme bénéfice non imposé. Le reste va dans votre déclaration comme un salaire. Même au plafond du MEI, il reste sous 60 000 R$ : pas d'impôt sur le revenu si vous n'avez pas d'autre revenu.`,
  },
  'f.tip.deduct': {
    en: `In the yearly return you pick whichever is higher: a flat 20% off taxable income (at most R$ 17,640), or your social security plus R$ 2,275.08 per dependant.`,
    nl: `In de jaarlijkse aangifte kies je het hoogste: een vaste 20% van je belastbaar inkomen (hoogstens R$ 17.640), of je sociale zekerheid plus R$ 2.275,08 per persoon ten laste.`,
    fr: `Dans la déclaration annuelle, vous prenez le plus élevé : 20% forfaitaires du revenu imposable (au plus 17 640 R$), ou votre sécurité sociale plus 2 275,08 R$ par personne à charge.`,
  },
  'f.tip.taxable': {
    en: k => k === 'simples' ? `Your own pay for the year, minus the better deduction. The profit is not in it.` : k === 'mei' ? `Your turnover without its tax-free part, minus the better deduction.` : `Your income for the year, minus the better deduction.`,
    nl: k => k === 'simples' ? `Je eigen loon van het jaar, min de beste aftrek. De winst zit er niet in.` : k === 'mei' ? `Je omzet zonder het belastingvrije deel, min de beste aftrek.` : `Je inkomen van het jaar, min de beste aftrek.`,
    fr: k => k === 'simples' ? `Votre propre paie de l'année, moins la meilleure déduction. Le bénéfice n'y est pas.` : k === 'mei' ? `Votre chiffre d'affaires sans sa part exonérée, moins la meilleure déduction.` : `Votre revenu de l'année, moins la meilleure déduction.`,
  },
  'f.tip.ir': {
    en: k => `The same yearly table as for employees (0 to 27.5%)${k === 'simples' ? ', on your own pay only' : ''}. The 2026 tax cut wipes it out up to R$ 60,000 of taxable income a year, then fades away until R$ 88,200.${k === 'autonomo' ? ' You pay it yourself each month through the carnê-leão, and settle it in the yearly return.' : ''}`,
    nl: k => `Dezelfde jaartabel als voor werknemers (0 tot 27,5%)${k === 'simples' ? ', alleen op je eigen loon' : ''}. De verlaging van 2026 veegt de belasting weg tot R$ 60.000 belastbaar inkomen per jaar, en dooft dan uit tot R$ 88.200.${k === 'autonomo' ? ' Je betaalt ze zelf elke maand via de carnê-leão en rekent af in de jaarlijkse aangifte.' : ''}`,
    fr: k => `Le même barème annuel que pour les salariés (0 à 27,5%)${k === 'simples' ? ', sur votre propre paie seulement' : ''}. La baisse de 2026 l'efface jusqu'à 60 000 R$ de revenu imposable par an, puis diminue jusqu'à 88 200 R$.${k === 'autonomo' ? ' Vous le payez vous-même chaque mois par le carnê-leão, puis réglez le solde dans la déclaration annuelle.' : ''}`,
  },
  'f.tip.im': {
    en: (a, b, r) => `New for 2026 income: anyone whose total income, tax-free profit included, passes ${a} a year must pay a minimum. The rate climbs to ${r} at ${b}. The income tax you already paid is taken off.`,
    nl: (a, b, r) => `Nieuw voor inkomen van 2026: wie in totaal meer dan ${a} per jaar verdient, belastingvrije winst inbegrepen, moet een minimum betalen. Het tarief klimt tot ${r} bij ${b}. De inkomstenbelasting die je al betaalde, gaat eraf.`,
    fr: (a, b, r) => `Nouveau pour les revenus de 2026 : qui dépasse ${a} de revenu total par an, bénéfice exonéré compris, doit payer un minimum. Le taux monte à ${r} pour ${b}. L'impôt sur le revenu déjà payé est déduit.`,
  },
  'f.tip.imTotal': {
    en: `Your pay + profit`,
    nl: `Je loon + winst`,
    fr: `Votre paie + bénéfice`,
  },
  'f.tip.net': {
    en: k => k === 'simples' ? `Your pay and your profit, once the company tax, social security and income tax are paid.` : `Your turnover once social security and taxes are paid.`,
    nl: k => k === 'simples' ? `Je loon en je winst, als de bedrijfsbelasting, sociale zekerheid en inkomstenbelasting betaald zijn.` : `Je omzet als de sociale zekerheid en belastingen betaald zijn.`,
    fr: k => k === 'simples' ? `Votre paie et votre bénéfice, une fois payés l'impôt de la société, la sécurité sociale et l'impôt sur le revenu.` : `Votre chiffre d'affaires une fois payés la sécurité sociale et les impôts.`,
  },
  // Tax components
  'comp.er': { en: `Employer INSS, RAT and third parties`, nl: `Werkgevers-INSS, RAT en derden`, fr: `INSS patronale, RAT et tiers` },
  'comp.ee': { en: `Social security (INSS)`, nl: `Sociale zekerheid (INSS)`, fr: `Sécurité sociale (INSS)` },
  'comp.ir': { en: `Income tax (IRPF)`, nl: `Inkomstenbelasting (IRPF)`, fr: `Impôt sur le revenu (IRPF)` },
  'comp.fam': { en: `Salário-família`, nl: `Salário-família`, fr: `Salário-família` },
  'comp.fgts': { en: `FGTS, into your own account`, nl: `FGTS, op je eigen rekening`, fr: `FGTS, sur votre propre compte` },
  famReceived: { en: `+ Salário-família received`, nl: `+ Ontvangen salário-família`, fr: `+ Salário-família reçu` },
  famLost: { en: `Salário-família lost`, nl: `Verloren salário-família`, fr: `Salário-família perdu` },
  'bd.simp': { en: `Simplified discount (20%, capped)`, nl: `Vereenvoudigde aftrek (20%, begrensd)`, fr: `Abattement simplifié (20%, plafonné)` },
  'bd.legal': { en: `INSS and dependents deducted`, nl: `Afgetrokken INSS en personen ten laste`, fr: `INSS et personnes à charge déduites` },
  'bd.deduct': { en: `Deductions`, nl: `Aftrekposten`, fr: `Déductions` },
  'bd.taxable': { en: `Taxable for IRPF (year, without the 13th)`, nl: `Belastbaar voor IRPF (jaar, zonder 13e maand)`, fr: `Imposable à l'IRPF (année, hors 13e mois)` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries, without the 13th month and without the holiday bonus. Only for comparison: every employee with a formal contract (CLT) gets both.`,
    nl: `12 maandlonen, zonder 13e maand en zonder vakantiebonus. Enkel ter vergelijking: elke werknemer met een formeel contract (CLT) krijgt beide.`,
    fr: `12 salaires mensuels, sans 13e mois ni prime de vacances. Pour comparaison seulement : tout salarié sous contrat formel (CLT) a droit aux deux.`,
  },
  'tip.f13': {
    en: `12 monthly salaries plus a 13th one, paid in November and December. The 13th has its own social security and its own income tax, taken straight from it with the monthly table.`,
    nl: `12 maandlonen plus een 13e, betaald in november en december. Het 13e loon heeft zijn eigen sociale zekerheid en eigen inkomstenbelasting, er meteen van afgehouden met de maandtabel.`,
    fr: `12 salaires mensuels plus un 13e, versé en novembre et décembre. Le 13e a sa propre sécurité sociale et son propre impôt, retenus directement avec le barème mensuel.`,
  },
  'tip.f1333': {
    en: `The normal year for a formal employee: 12 salaries, the 13th, and a holiday bonus of one third of a month's pay, guaranteed by the Constitution. The bonus is taxed with the year's pay; the 13th is taxed on its own.`,
    nl: `Het gewone jaar voor een formele werknemer: 12 lonen, de 13e maand, en een vakantiebonus van een derde maandloon, gewaarborgd door de grondwet. De bonus wordt belast met het jaarloon; de 13e maand apart.`,
    fr: `L'année normale d'un salarié formel : 12 salaires, le 13e, et une prime de vacances d'un tiers de mois, garantie par la Constitution. La prime est imposée avec le salaire de l'année ; le 13e à part.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: `Each person can file alone, or the couple files one joint return. A joint return adds both incomes in one table, so it only pays off when one of you earns very little. Children count for one parent only. The page tries every option and keeps the cheapest. Your tax here is what the couple pays minus what your partner would pay without your income.`,
    nl: `Ieder kan apart aangifte doen, of het koppel doet één gezamenlijke aangifte. Zo'n gezamenlijke aangifte telt beide inkomens samen in één tabel, dus ze loont alleen als één van jullie heel weinig verdient. Kinderen tellen bij één ouder. De pagina probeert elke optie en houdt de goedkoopste. Jouw belasting is hier wat het koppel betaalt min wat je partner zou betalen zonder jouw inkomen.`,
    fr: `Chacun peut déclarer seul, ou le couple fait une déclaration commune. Celle-ci additionne les deux revenus dans un seul barème : elle n'est intéressante que si l'un de vous gagne très peu. Les enfants comptent pour un seul parent. La page essaie chaque option et garde la moins chère. Votre impôt est ici ce que paie le couple moins ce que paierait votre partenaire sans votre revenu.`,
  },
  'tip.size': {
    en: `Most employers pay 20% for social security (INSS), about 2% for work accident insurance (RAT: 1 to 3%, times a factor based on the firm's record), and about 5.8% for training and support bodies (SESC/SENAC or SESI/SENAI, SEBRAE, INCRA, education). Small firms in the Simples Nacional system pay these inside one monthly tax on their sales instead (annexes I, II, III and V), so a salary only costs them the 8% FGTS.`,
    nl: `De meeste werkgevers betalen 20% voor sociale zekerheid (INSS), ongeveer 2% voor de verzekering arbeidsongevallen (RAT: 1 tot 3%, maal een factor op basis van het verleden van het bedrijf), en ongeveer 5,8% voor opleidings- en steunorganisaties (SESC/SENAC of SESI/SENAI, SEBRAE, INCRA, onderwijs). Kleine bedrijven in het Simples Nacional-systeem betalen die in één maandelijkse belasting op hun omzet (bijlagen I, II, III en V), dus kost een loon hen enkel de 8% FGTS.`,
    fr: `La plupart des employeurs paient 20% de sécurité sociale (INSS), environ 2% d'assurance accidents du travail (RAT : 1 à 3%, fois un facteur selon l'historique de l'entreprise), et environ 5,8% pour des organismes de formation et d'appui (SESC/SENAC ou SESI/SENAI, SEBRAE, INCRA, éducation). Les petites entreprises au Simples Nacional les paient à la place dans un impôt mensuel unique sur leurs ventes (annexes I, II, III et V) : un salaire ne leur coûte donc que les 8% de FGTS.`,
  },
  'tip.costShort': { en: `Gross salary plus the employer's social security, accident insurance, training levies and FGTS.`, nl: `Brutoloon plus de sociale zekerheid van de werkgever, de ongevallenverzekering, de opleidingsbijdragen en FGTS.`, fr: `Salaire brut plus la sécurité sociale patronale, l'assurance accidents, les contributions formation et le FGTS.` },
  'tip.er': {
    en: `What your employer pays on top of all your pay, 13th month and holiday bonus included, with no upper limit: 20% social security, about 2% accident insurance and about 5.8% for training bodies. Firms in Simples Nacional pay none of this on salaries.`,
    nl: `Wat je werkgever betaalt bovenop je hele loon, 13e maand en vakantiebonus inbegrepen, zonder bovengrens: 20% sociale zekerheid, ongeveer 2% ongevallenverzekering en ongeveer 5,8% voor opleidingsorganisaties. Bedrijven in de Simples Nacional betalen daarvan niets op lonen.`,
    fr: `Ce que l'employeur paie en plus de tout votre salaire, 13e mois et prime de vacances compris, sans plafond : 20% de sécurité sociale, environ 2% d'assurance accidents et environ 5,8% pour les organismes de formation. Les entreprises au Simples Nacional n'en paient rien sur les salaires.`,
  },
  'tip.fgts': {
    en: `Your employer puts 8% of all your pay into a savings account in your name at the bank Caixa. You can't spend it freely. You get it if you are fired without a valid reason (plus a 40% penalty paid by the employer), when you retire, buy a home or fall seriously ill. So it is part of what you cost, but it is neither tax nor take-home pay.`,
    nl: `Je werkgever stort 8% van je hele loon op een spaarrekening op jouw naam bij de bank Caixa. Je kunt het niet vrij uitgeven. Je krijgt het als je zonder geldige reden ontslagen wordt (plus een boete van 40% die de werkgever betaalt), bij je pensioen, als je een woning koopt of ernstig ziek wordt. Het hoort dus bij wat je kost, maar is geen belasting en geen nettoloon.`,
    fr: `L'employeur verse 8% de tout votre salaire sur un compte d'épargne à votre nom à la banque Caixa. Vous ne pouvez pas le dépenser librement. Vous le touchez si vous êtes licencié sans motif valable (plus une pénalité de 40% payée par l'employeur), à la retraite, pour acheter un logement ou en cas de maladie grave. Il fait donc partie de ce que vous coûtez, sans être un impôt ni du salaire net.`,
  },
  'tip.ee': {
    en: `Taken from your pay each month, slice by slice: 7.5% up to R$ 1,621, 9% up to R$ 2,902.84, 12% up to R$ 4,354.27, 14% up to R$ 8,475.55. Nothing above that, so at most R$ 988.09 a month. The 13th month pays its own; the holiday bonus counts with that month's pay.`,
    nl: `Elke maand van je loon afgehouden, schijf per schijf: 7,5% tot R$ 1.621, 9% tot R$ 2.902,84, 12% tot R$ 4.354,27, 14% tot R$ 8.475,55. Niets daarboven, dus hoogstens R$ 988,09 per maand. De 13e maand betaalt apart; de vakantiebonus telt mee met het loon van die maand.`,
    fr: `Retirée de votre paie chaque mois, tranche par tranche : 7,5% jusqu'à 1 621 R$, 9% jusqu'à 2 902,84 R$, 12% jusqu'à 4 354,27 R$, 14% jusqu'à 8 475,55 R$. Rien au-delà, donc au plus 988,09 R$ par mois. Le 13e paie à part ; la prime de vacances compte avec le salaire de ce mois.`,
  },
  'tip.inssMonths': { en: `12 months, holiday bonus included`, nl: `12 maanden, vakantiebonus inbegrepen`, fr: `12 mois, prime de vacances comprise` },
  'tip.inss13': { en: `On the 13th salary`, nl: `Op het 13e loon`, fr: `Sur le 13e salaire` },
  'tip.deduct': {
    en: `In the yearly tax return you pick whichever lowers your tax more: a flat 20% off taxable pay (at most R$ 17,640), or your real costs. Here that means social security plus R$ 2,275.08 per child you support.`,
    nl: `In de jaarlijkse aangifte kies je wat je belasting het meest verlaagt: een vaste 20% van het belastbare loon (hoogstens R$ 17.640), of je echte kosten. Hier is dat sociale zekerheid plus R$ 2.275,08 per kind ten laste.`,
    fr: `Dans la déclaration annuelle, vous choisissez ce qui baisse le plus votre impôt : 20% forfaitaires du revenu imposable (au plus 17 640 R$), ou vos frais réels. Ici, cela veut dire la sécurité sociale plus 2 275,08 R$ par enfant à charge.`,
  },
  'tip.legal': {
    en: n => `INSS${n ? ` + ${n} dependent${n > 1 ? 's' : ''}` : ''}`,
    nl: n => `INSS${n ? ` + ${n} ten laste` : ''}`,
    fr: n => `INSS${n ? ` + ${n} à charge` : ''}`,
  },
  'tip.simp': { en: `Flat 20% discount`, nl: `Vaste aftrek van 20%`, fr: `Abattement forfaitaire de 20%` },
  'tip.taxable': {
    en: calc => `The part of your pay that is taxed: the year's pay without the 13th month, minus whichever deduction is better${calc}.`,
    nl: calc => `Het deel van je loon dat belast wordt: het jaarloon zonder de 13e maand, min de beste aftrek${calc}.`,
    fr: calc => `La part de votre paie qui est imposée : le salaire de l'année sans le 13e mois, moins la meilleure déduction${calc}.`,
  },
  'tip.ir': {
    en: `Taken from your pay each month, then corrected in the yearly tax return using the yearly table (0 to 27.5%). New in 2026: a tax cut that wipes out the tax up to R$ 60,000 of taxable income a year, then fades away until R$ 88,200. The 13th month is taxed on its own, with the monthly table and the same kind of cut up to R$ 5,000.`,
    nl: `Elke maand van je loon afgehouden, daarna rechtgezet in de jaarlijkse aangifte met de jaartabel (0 tot 27,5%). Nieuw in 2026: een belastingverlaging die de belasting wegveegt tot R$ 60.000 belastbaar inkomen per jaar, en dan afneemt tot R$ 88.200. De 13e maand wordt apart belast, met de maandtabel en dezelfde soort verlaging tot R$ 5.000.`,
    fr: `Retenu sur votre paie chaque mois, puis corrigé dans la déclaration annuelle avec le barème annuel (0 à 27,5%). Nouveau en 2026 : une baisse qui efface l'impôt jusqu'à 60 000 R$ de revenu imposable par an, puis diminue jusqu'à 88 200 R$. Le 13e est imposé à part, avec le barème mensuel et le même type de baisse jusqu'à 5 000 R$.`,
  },
  'tip.irTable': { en: `Yearly table`, nl: `Jaartabel`, fr: `Barème annuel` },
  'tip.red': { en: `2026 tax cut (Lei 15.270)`, nl: `Belastingverlaging 2026 (Lei 15.270)`, fr: `Baisse d'impôt 2026 (Lei 15.270)` },
  'tip.irYear': { en: `IRPF on the year's pay`, nl: `IRPF op het jaarloon`, fr: `IRPF sur le salaire de l'année` },
  'tip.ir13': { en: base => `IRPF on the 13th (base ${base})`, nl: base => `IRPF op het 13e loon (basis ${base})`, fr: base => `IRPF sur le 13e (base ${base})` },
  'tip.irJoint': {
    en: `Effect of living as a couple`,
    nl: `Effect van het samenwonen`,
    fr: `Effet de la vie en couple`,
  },
  'tip.irReturn': {
    en: `Effect of the joint return`,
    nl: `Effect van de gezamenlijke aangifte`,
    fr: `Effet de la déclaration commune`,
  },
  'tip.fam': {
    en: (q, lim) => `A child benefit paid with the salary to employees who earn up to ${lim} a month: ${q} a month for each child under 14. If both parents qualify, both get it. Above the limit it stops all at once.`,
    nl: (q, lim) => `Een kinderbijslag uitbetaald met het loon aan werknemers die tot ${lim} per maand verdienen: ${q} per maand voor elk kind jonger dan 14. Komen beide ouders in aanmerking, dan krijgen ze het allebei. Boven de grens valt het in één keer weg.`,
    fr: (q, lim) => `Une allocation pour enfant versée avec le salaire aux salariés qui gagnent jusqu'à ${lim} par mois : ${q} par mois pour chaque enfant de moins de 14 ans. Si les deux parents y ont droit, les deux la touchent. Au-delà du plafond, elle s'arrête d'un coup.`,
  },
  'tip.vatM': {
    en: `Brazil has no VAT yet. Instead, several taxes are hidden in prices: ICMS (17 to 23% depending on the state), PIS/Cofins (9.25%), ISS and IPI, each charged on a price that already includes them. A 2023 reform replaces them with two new taxes, IBS and CBS, by 2033. The latest official estimate is a combined rate of 27.91%, rounded to 28%, used here by default. Basic food is taxed less, so this is the most it could be.`,
    nl: `Brazilië heeft nog geen btw. In de plaats zitten er verschillende belastingen verstopt in de prijzen: ICMS (17 tot 23% naargelang de staat), PIS/Cofins (9,25%), ISS en IPI, elk berekend op een prijs die ze al bevat. Een hervorming van 2023 vervangt ze tegen 2033 door twee nieuwe belastingen, IBS en CBS. De laatste officiële raming is samen 27,91%, afgerond tot 28%, hier de standaard. Basisvoeding wordt minder belast, dus dit is het maximum.`,
    fr: `Le Brésil n'a pas encore de TVA. À la place, plusieurs taxes sont cachées dans les prix : l'ICMS (17 à 23% selon l'État), le PIS/Cofins (9,25%), l'ISS et l'IPI, chacun calculé sur un prix qui les contient déjà. Une réforme de 2023 les remplace d'ici 2033 par deux nouvelles taxes, l'IBS et la CBS. La dernière estimation officielle est un taux combiné de 27,91%, arrondi à 28%, pris ici par défaut. Les produits de base sont moins taxés : c'est donc un maximum.`,
  },
  'tip.net': {
    en: calc => `What reaches your bank account over the year${calc}. Gross pay minus social security (INSS), minus income tax (IRPF), plus the benefits you count, if you get them. FGTS goes to your savings account and is not included.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Brutoloon min sociale zekerheid (INSS), min inkomstenbelasting (IRPF), plus de steun die je meetelt, als je die krijgt. FGTS gaat naar je spaarrekening en zit er niet in.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Salaire brut moins la sécurité sociale (INSS), moins l'impôt sur le revenu (IRPF), plus les aides que vous comptez, si vous les touchez. Le FGTS va sur votre compte d'épargne et n'est pas inclus.`,
  },

  // Rules used
  refEyebrow: { en: `Rules used · income 2026`, nl: `Gebruikte regels · inkomen 2026`, fr: `Règles utilisées · revenus 2026` },
  'ref.er': {
    en: { h: `1 · Employer`, li: [
      `Social security (INSS) <span class="num">20%</span>, accident insurance (RAT) <span class="num">2%</span> (1 to 3% × a factor for the firm, FAP), training bodies <span class="num">5.8%</span>: <span class="num">27.8%</span> of all pay, no upper limit. Firms in Simples Nacional: none of this on salaries.`,
      `FGTS <span class="num">8%</span>, paid into the employee's own savings account.`,
    ] },
    nl: { h: `1 · Werkgever`, li: [
      `Sociale zekerheid (INSS) <span class="num">20%</span>, ongevallenverzekering (RAT) <span class="num">2%</span> (1 tot 3% × een factor voor het bedrijf, FAP), opleidingsorganisaties <span class="num">5,8%</span>: <span class="num">27,8%</span> van het hele loon, zonder bovengrens. Bedrijven in de Simples Nacional: niets daarvan op lonen.`,
      `FGTS <span class="num">8%</span>, gestort op de eigen spaarrekening van de werknemer.`,
    ] },
    fr: { h: `1 · Employeur`, li: [
      `Sécurité sociale (INSS) <span class="num">20%</span>, assurance accidents (RAT) <span class="num">2%</span> (1 à 3% × un facteur propre à l'entreprise, FAP), organismes de formation <span class="num">5,8%</span> : <span class="num">27,8%</span> de tout le salaire, sans plafond. Entreprises au Simples Nacional : rien de cela sur les salaires.`,
      `FGTS <span class="num">8%</span>, versé sur le compte d'épargne du salarié.`,
    ] },
  },
  'ref.ee': {
    en: { h: `2 · Employee social security (INSS)`, li: [`Each slice of monthly pay has its own rate: <span class="num">7.5%</span> up to R$ 1,621.00, <span class="num">9%</span> up to R$ 2,902.84, <span class="num">12%</span> up to R$ 4,354.27, <span class="num">14%</span> up to R$ 8,475.55. Nothing above.`] },
    nl: { h: `2 · Sociale zekerheid werknemer (INSS)`, li: [`Elke schijf van het maandloon heeft haar eigen tarief: <span class="num">7,5%</span> tot R$ 1.621,00, <span class="num">9%</span> tot R$ 2.902,84, <span class="num">12%</span> tot R$ 4.354,27, <span class="num">14%</span> tot R$ 8.475,55. Niets daarboven.`] },
    fr: { h: `2 · Sécurité sociale salariale (INSS)`, li: [`Chaque tranche du salaire mensuel a son propre taux : <span class="num">7,5%</span> jusqu'à 1 621,00 R$, <span class="num">9%</span> jusqu'à 2 902,84 R$, <span class="num">12%</span> jusqu'à 4 354,27 R$, <span class="num">14%</span> jusqu'à 8 475,55 R$. Rien au-delà.`] },
  },
  'ref.ir': {
    en: br => ({ h: `3 · Income tax (IRPF), yearly table`, li: [br, `R$ 2,275.08 a year off per child or other dependant, or instead a flat 20% off, up to R$ 17,640. The 13th month uses the monthly table (no tax up to R$ 2,428.80, 27.5% above R$ 4,664.68).`] }),
    nl: br => ({ h: `3 · Inkomstenbelasting (IRPF), jaartabel`, li: [br, `R$ 2.275,08 per jaar aftrek per kind of andere persoon ten laste, of in de plaats een vaste 20% aftrek, tot R$ 17.640. De 13e maand gebruikt de maandtabel (geen belasting tot R$ 2.428,80, 27,5% boven R$ 4.664,68).`] }),
    fr: br => ({ h: `3 · Impôt sur le revenu (IRPF), barème annuel`, li: [br, `2 275,08 R$ par an de déduction par enfant ou autre personne à charge, ou à la place 20% forfaitaires, jusqu'à 17 640 R$. Le 13e utilise le barème mensuel (pas d'impôt jusqu'à 2 428,80 R$, 27,5% au-delà de 4 664,68 R$).`] }),
  },
  'ref.red': {
    en: { h: `4 · 2026 tax cut (Lei 15.270/2025)`, li: [
      `Yearly: no tax on taxable income up to <span class="num">R$ 60,000</span>. Between that and R$ 88,200 the cut is R$ 8,429.73 − 0.095575 × income.`,
      `13th month and monthly payroll: no tax up to <span class="num">R$ 5,000</span>. Then the cut is R$ 978.62 − 0.133145 × income, gone at R$ 7,350.`,
      `Minimum tax: for total income above <span class="num">R$ 600,000</span> a year, profit included, the rate climbs to 10% at R$ 1,200,000. Income tax already paid is taken off, so someone living on wages owes nothing more. It counts for 2026 income and is settled in 2027.`,
    ] },
    nl: { h: `4 · Belastingverlaging 2026 (Lei 15.270/2025)`, li: [
      `Per jaar: geen belasting op belastbaar inkomen tot <span class="num">R$ 60.000</span>. Tussen dat bedrag en R$ 88.200 is de verlaging R$ 8.429,73 − 0,095575 × inkomen.`,
      `13e maand en maandelijkse inhouding: geen belasting tot <span class="num">R$ 5.000</span>. Daarna is de verlaging R$ 978,62 − 0,133145 × inkomen, weg bij R$ 7.350.`,
      `Minimumbelasting: voor een totaal inkomen boven <span class="num">R$ 600.000</span> per jaar, winst inbegrepen, klimt het tarief tot 10% bij R$ 1.200.000. De al betaalde inkomstenbelasting gaat eraf, dus wie van een loon leeft betaalt niets extra. Ze geldt voor inkomen van 2026 en wordt verrekend in 2027.`,
    ] },
    fr: { h: `4 · Baisse d'impôt 2026 (Lei 15.270/2025)`, li: [
      `À l'année : pas d'impôt jusqu'à <span class="num">60 000 R$</span> de revenu imposable. Entre ce montant et 88 200 R$, la baisse vaut 8 429,73 R$ − 0,095575 × revenu.`,
      `13e mois et retenue mensuelle : pas d'impôt jusqu'à <span class="num">5 000 R$</span>. Ensuite la baisse vaut 978,62 R$ − 0,133145 × revenu, nulle à 7 350 R$.`,
      `Impôt minimum : pour un revenu total de plus de <span class="num">600 000 R$</span> par an, bénéfice compris, le taux monte jusqu'à 10% à 1 200 000 R$. L'impôt déjà payé est déduit : qui vit d'un salaire ne doit rien de plus. Il vaut pour les revenus de 2026 et se règle en 2027.`,
    ] },
  },
  'ref.fam': {
    en: { h: `5 · Benefits that stop with pay`, li: [
      `Salário-família: <span class="num">R$ 67.54</span> a month per child under 14, for employees earning up to <span class="num">R$ 1,980.38</span>.`,
      `Abono salarial (PIS/PASEP): <span class="num">R$ 1,621</span> a year for employees earning up to <span class="num">R$ 2,765.93</span> a month on average.`,
      `Bolsa Família, if you switch it on: <span class="num">R$ 164</span> a month per person, at least R$ 691 per family, + R$ 58 per child aged 7 to 17. In full up to <span class="num">R$ 218</span> of income per person, half up to <span class="num">R$ 706</span>, for 18 months.`,
    ] },
    nl: { h: `5 · Steun die stopt als je meer verdient`, li: [
      `Salário-família: <span class="num">R$ 67,54</span> per maand per kind jonger dan 14, voor werknemers die tot <span class="num">R$ 1.980,38</span> verdienen.`,
      `Abono salarial (PIS/PASEP): <span class="num">R$ 1.621</span> per jaar voor werknemers die gemiddeld tot <span class="num">R$ 2.765,93</span> per maand verdienen.`,
      `Bolsa Família, als je ze aanzet: <span class="num">R$ 164</span> per maand per persoon, minstens R$ 691 per gezin, + R$ 58 per kind van 7 tot 17. Volledig tot <span class="num">R$ 218</span> inkomen per persoon, de helft tot <span class="num">R$ 706</span>, 18 maanden lang.`,
    ] },
    fr: { h: `5 · Aides qui s'arrêtent quand le salaire monte`, li: [
      `Salário-família : <span class="num">67,54 R$</span> par mois par enfant de moins de 14 ans, pour les salariés qui gagnent jusqu'à <span class="num">1 980,38 R$</span>.`,
      `Abono salarial (PIS/PASEP) : <span class="num">1 621 R$</span> par an pour les salariés qui gagnent en moyenne jusqu'à <span class="num">2 765,93 R$</span> par mois.`,
      `Bolsa Família, si vous l'activez : <span class="num">164 R$</span> par mois et par personne, au moins 691 R$ par famille, + 58 R$ par enfant de 7 à 17 ans. En entier jusqu'à <span class="num">218 R$</span> de revenu par personne, la moitié jusqu'à <span class="num">706 R$</span>, pendant 18 mois.`,
    ] },
  },
  'ref.vat': {
    en: { h: `6 · Taxes on spending`, li: [
      `No VAT yet: ICMS, PIS/Cofins, ISS and IPI are hidden in prices. By default <span class="num">28%</span>, close to the expected rate of the new IBS and CBS, applied to all of your net pay as if you spent all of it.`,
      `The tax hidden in a price = price × r / (100 + r). At 28% that is 28 / 128 = <span class="num">21.88%</span> of what you pay.`,
    ] },
    nl: { h: `6 · Belastingen op uitgaven`, li: [
      `Nog geen btw: ICMS, PIS/Cofins, ISS en IPI zitten verstopt in de prijzen. Standaard <span class="num">28%</span>, dicht bij het verwachte tarief van de nieuwe IBS en CBS, toegepast op je hele nettoloon alsof je het helemaal uitgeeft.`,
      `De belasting verstopt in een prijs = prijs × r / (100 + r). Bij 28% is dat 28 / 128 = <span class="num">21,88%</span> van wat je betaalt.`,
    ] },
    fr: { h: `6 · Taxes sur les dépenses`, li: [
      `Pas encore de TVA : ICMS, PIS/Cofins, ISS et IPI sont cachés dans les prix. Par défaut <span class="num">28%</span>, proche du taux attendu des nouvelles IBS et CBS, appliqué à tout votre salaire net comme si vous le dépensiez entièrement.`,
      `La taxe cachée dans un prix = prix × r / (100 + r). À 28%, cela fait 28 / 128 = <span class="num">21,88%</span> de ce que vous payez.`,
    ] },
  },
  'ref.fl': {
    en: { h: `7 · Freelancer`, li: [
      `Own company in Simples Nacional: <span class="num">6%</span> of turnover up to R$ 180,000 a year, then <span class="num">11.2%</span>, <span class="num">13.5%</span>, <span class="num">16%</span> and <span class="num">21%</span> on the next bands (Anexo III). Pay of at least <span class="num">28%</span> of turnover, with <span class="num">11%</span> INSS and income tax on it. Profit is free of income tax, apart from the minimum tax on high incomes.`,
      `Autônomo: <span class="num">20%</span> INSS up to R$ 8,475.55 a month, then the normal income tax.`,
      `MEI: R$ 81.05 INSS + R$ 5 city tax a month, up to <span class="num">R$ 81,000</span> a year. Closed list of trades.`,
    ] },
    nl: { h: `7 · Zelfstandige`, li: [
      `Eigen bedrijf in de Simples Nacional: <span class="num">6%</span> van de omzet tot R$ 180.000 per jaar, dan <span class="num">11,2%</span>, <span class="num">13,5%</span>, <span class="num">16%</span> en <span class="num">21%</span> op de volgende schijven (Anexo III). Een loon van minstens <span class="num">28%</span> van de omzet, met <span class="num">11%</span> INSS en inkomstenbelasting. Winst is vrij van inkomstenbelasting, op de minimumbelasting voor hoge inkomens na.`,
      `Autônomo: <span class="num">20%</span> INSS tot R$ 8.475,55 per maand, dan de gewone inkomstenbelasting.`,
      `MEI: R$ 81,05 INSS + R$ 5 stadsbelasting per maand, tot <span class="num">R$ 81.000</span> per jaar. Vaste lijst beroepen.`,
    ] },
    fr: { h: `7 · Indépendant`, li: [
      `Société au Simples Nacional : <span class="num">6%</span> du chiffre d'affaires jusqu'à 180 000 R$ par an, puis <span class="num">11,2%</span>, <span class="num">13,5%</span>, <span class="num">16%</span> et <span class="num">21%</span> sur les tranches suivantes (Anexo III). Une paie d'au moins <span class="num">28%</span> du chiffre d'affaires, avec <span class="num">11%</span> d'INSS et l'impôt sur le revenu. Le bénéfice n'est pas imposé, sauf l'impôt minimum sur les hauts revenus.`,
      `Autônomo : <span class="num">20%</span> d'INSS jusqu'à 8 475,55 R$ par mois, puis l'impôt sur le revenu normal.`,
      `MEI : 81,05 R$ d'INSS + 5 R$ de taxe municipale par mois, jusqu'à <span class="num">81 000 R$</span> par an. Liste fermée de métiers.`,
    ] },
  },
  'ref.minister': {
    en: { h: `8 · Government and Congress`, li: [
      `President, Vice-President, ministers, deputies and senators: <span class="num">R$ 46,366.19</span> a month since February 2025, 13 times a year. No federal employee may earn more.`,
      `Taxed like any salary.`,
    ] },
    nl: { h: `8 · Regering en Congres`, li: [
      `President, vicepresident, ministers, kamerleden en senatoren: <span class="num">R$ 46.366,19</span> per maand sinds februari 2025, 13 keer per jaar. Geen enkele federale werknemer mag meer verdienen.`,
      `Belast zoals elk loon.`,
    ] },
    fr: { h: `8 · Gouvernement et Congrès`, li: [
      `Président, vice-président, ministres, députés et sénateurs : <span class="num">46 366,19 R$</span> par mois depuis février 2025, 13 fois par an. Aucun agent fédéral ne peut gagner plus.`,
      `Imposés comme tout salaire.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Meal and transport vouchers (the employee pays up to 6% of pay for transport), health plans, and profit sharing (PLR, which has its own tax table).`,
      `Help for families registered in CadÚnico, such as cheaper electricity, free cooking gas and the Pé-de-Meia school savings. Most of it stops at an income of about half a minimum wage per person.`,
      `Health, school and private pension costs you can deduct in the yearly tax return. The tax shown is the final income tax for the year, not what is taken from each payslip.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Maaltijd- en vervoerbonnen (de werknemer betaalt tot 6% van het loon voor vervoer), zorgplannen, en winstdeling (PLR, met een eigen belastingtabel).`,
      `Steun voor gezinnen die in CadÚnico staan, zoals goedkopere stroom, gratis kookgas en het schoolspaargeld Pé-de-Meia. Het meeste stopt bij een inkomen van ongeveer een half minimumloon per persoon.`,
      `Kosten voor gezondheid, school en privépensioen die je in de jaarlijkse aangifte kunt aftrekken. De getoonde belasting is de uiteindelijke inkomstenbelasting van het jaar, niet wat van elke loonstrook gaat.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Tickets repas et bons de transport (le salarié paie jusqu'à 6% du salaire pour le transport), plans de santé, et participation aux bénéfices (PLR, avec son propre barème).`,
      `Les aides aux familles inscrites au CadÚnico, comme l'électricité moins chère, le gaz de cuisine gratuit et l'épargne scolaire Pé-de-Meia. La plupart s'arrêtent à un revenu d'environ un demi-salaire minimum par personne.`,
      `Les frais de santé, d'école et de retraite privée déductibles dans la déclaration annuelle. L'impôt affiché est l'impôt final de l'année, pas ce qui est retenu sur chaque fiche de paie.`,
    ] },
  },

  inheritLink: {
    en: `What an heir pays on an inheritance, by state →`,
    nl: `Wat een erfgenaam betaalt op een erfenis, per staat →`,
    fr: `Ce que paie un héritier sur une succession, selon l'État →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your payslip and the Receita Federal decide.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je loonstrook en de Receita Federal zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seuls votre fiche de paie et la Receita Federal font foi.`,
  },

  'src.irpf': { en: `Receita Federal: IRPF tables 2026`, nl: `Receita Federal: IRPF-tabellen 2026`, fr: `Receita Federal : barèmes IRPF 2026` },
  'src.lei': { en: `Lei 15.270/2025`, nl: `Lei 15.270/2025`, fr: `Lei 15.270/2025` },
  'src.inss': { en: `INSS: contribution table 2026`, nl: `INSS: bijdragetabel 2026`, fr: `INSS : barème des cotisations 2026` },
  'src.sf': { en: `INSS: salário-família 2026`, nl: `INSS: salário-família 2026`, fr: `INSS : salário-família 2026` },
  'src.pwc': { en: `PwC: Brazil, other taxes`, nl: `PwC: Brazilië, andere belastingen`, fr: `PwC : Brésil, autres impôts` },
  'src.l8212': { en: `Lei 8.212/1991: social security funding`, nl: `Lei 8.212/1991: financiering sociale zekerheid`, fr: `Lei 8.212/1991 : financement de la sécurité sociale` },
  'src.fgts': { en: `Lei 8.036/1990: FGTS`, nl: `Lei 8.036/1990: FGTS`, fr: `Lei 8.036/1990 : FGTS` },
  'src.simples': { en: `LC 123/2006: Simples Nacional`, nl: `LC 123/2006: Simples Nacional`, fr: `LC 123/2006 : Simples Nacional` },
  'src.ibge': {
    en: `IBGE PNAD: pay of private employees, Aug to Oct 2026`,
    nl: `IBGE PNAD: loon van werknemers in de privésector, aug. tot okt. 2026`,
    fr: `IBGE PNAD : salaire des salariés du privé, août à oct. 2026`,
  },
  'src.irCheck': {
    en: `Contabilizei: worked IRPF examples 2026`,
    nl: `Contabilizei: uitgewerkte IRPF-voorbeelden 2026`,
    fr: `Contabilizei : exemples de calcul IRPF 2026`,
  },
  'src.snTables': {
    en: `Simples tables, Anexo III and V, 2026`,
    nl: `Simples-tabellen, Anexo III en V, 2026`,
    fr: `Barèmes du Simples, Anexo III et V, 2026`,
  },
  'src.snDiv': {
    en: `Portal Tributário: 10% on Simples profits`,
    nl: `Portal Tributário: 10% op winst van de Simples`,
    fr: `Portal Tributário : 10% sur les bénéfices du Simples`,
  },
  'src.mei': {
    en: `Ministry of Entrepreneurship: MEI limit`,
    nl: `Ministerie van Ondernemerschap: MEI-grens`,
    fr: `Ministère de l'Entrepreneuriat : plafond du MEI`,
  },
  'src.meiNew': {
    en: `CRC-MA: Lei Complementar 238/2026`,
    nl: `CRC-MA: Lei Complementar 238/2026`,
    fr: `CRC-MA : Lei Complementar 238/2026`,
  },
  'src.reform': { en: `LC 214/2025: IBS and CBS`, nl: `LC 214/2025: IBS en CBS`, fr: `LC 214/2025 : IBS et CBS` },
  'src.depPay': { en: `Chamber of Deputies: a deputy's pay`, nl: `Kamer van Afgevaardigden: loon van een kamerlid`, fr: `Chambre des députés : rémunération d'un député` },
  'src.govPay': { en: `Senate: federal pay schedule`, nl: `Senaat: federaal loonschema`, fr: `Sénat : barème de rémunération fédéral` },

  // Known gaps and caveats
  'gap.flMemory': { en: `Three freelance details were not checked against a source: the 5% ISS city tax charged separately above R$ 3.6 million under Simples, and for the MEI the R$ 5 of monthly ISS and the 32% of turnover that can be paid out tax-free.`, nl: `Drie details voor zelfstandigen zijn niet aan een bron getoetst: de 5% stadsbelasting ISS die boven R$ 3,6 miljoen apart betaald wordt onder Simples, en voor de MEI de R$ 5 ISS per maand en de 32% van de omzet die belastingvrij uitgekeerd kan worden.`, fr: `Trois détails pour les indépendants n'ont pas été vérifiés dans une source : les 5% de taxe municipale ISS payés à part au-delà de 3,6 millions R$ sous Simples et, pour le MEI, les 5 R$ d'ISS par mois et les 32% du chiffre d'affaires distribuables sans impôt.` },
  'gap.check': {
    en: `Monthly INSS and income tax match an accountant's worked examples (R$ 5,800 and R$ 10,000). The yearly result was not checked in the Receita Federal's own calculator.`,
    nl: `INSS en inkomstenbelasting per maand kloppen met uitgewerkte voorbeelden van een boekhouder (R$ 5.800 en R$ 10.000). Het jaarresultaat is niet nagerekend met de rekentool van de Receita Federal.`,
    fr: `L'INSS et l'impôt mensuels correspondent aux exemples chiffrés d'un comptable (5 800 R$ et 10 000 R$). Le résultat annuel n'a pas été vérifié avec le calculateur de la Receita Federal.`,
  },
  'gap.rat': {
    en: `Work accident insurance (RAT) is set at 2%. The real rate is 1, 2 or 3% depending on how risky the work is, times a factor of 0.5 to 2 based on the firm's accident record.`,
    nl: `De verzekering arbeidsongevallen (RAT) staat op 2%. Het echte tarief is 1, 2 of 3% naargelang hoe riskant het werk is, maal een factor van 0,5 tot 2 op basis van de ongevallen in het bedrijf.`,
    fr: `L'assurance accidents du travail (RAT) est fixée à 2%. Le vrai taux est de 1, 2 ou 3% selon le risque du métier, fois un facteur de 0,5 à 2 selon les accidents dans l'entreprise.`,
  },
  'gap.third': {
    en: `The training levies are 5.8%, the rate for shops and services. Industry, farming, banks and other sectors pay a different mix.`,
    nl: `De opleidingsbijdragen zijn 5,8%, het tarief voor handel en diensten. Industrie, landbouw, banken en andere sectoren betalen een andere mix.`,
    fr: `Les contributions formation sont de 5,8%, le taux du commerce et des services. L'industrie, l'agriculture, les banques et d'autres secteurs paient un autre mélange.`,
  },
  'gap.simples': {
    en: `Here a Simples Nacional employer pays no tax on salaries. Its tax on sales is not counted. Firms in annex IV, which still pay 20% social security, are not covered.`,
    nl: `Hier betaalt een werkgever in de Simples Nacional geen belasting op lonen. Zijn belasting op de omzet telt niet mee. Bedrijven in bijlage IV, die toch 20% sociale zekerheid betalen, vallen erbuiten.`,
    fr: `Ici, un employeur au Simples Nacional ne paie rien sur les salaires. Son impôt sur les ventes n'est pas compté. Les entreprises de l'annexe IV, qui paient quand même 20% de sécurité sociale, ne sont pas couvertes.`,
  },
  'gap.couple': {
    en: `An unmarried partner only counts as a dependant after 5 years together or with a child in common. The page doesn't check this. Children count as dependants up to 21 (24 if studying), but the child benefit stops at 14.`,
    nl: `Een ongehuwde partner telt pas als persoon ten laste na 5 jaar samenwonen of met een gezamenlijk kind. De pagina controleert dat niet. Kinderen zijn ten laste tot 21 jaar (24 als ze studeren), maar de kinderbijslag stopt op 14.`,
    fr: `Un partenaire non marié ne compte à charge qu'après 5 ans de vie commune ou avec un enfant en commun. La page ne le vérifie pas. Les enfants sont à charge jusqu'à 21 ans (24 s'ils étudient), mais l'allocation s'arrête à 14 ans.`,
  },
  'gap.snDiv': {
    en: `The tax office applies the 10% hold-back and the minimum tax to profits from Simples companies too. Courts are split, because an older law exempts those profits. We follow the tax office. No final Supreme Court ruling was found.`,
    nl: `De belastingdienst past de inhouding van 10% en de minimumbelasting ook toe op winst van Simples-bedrijven. Rechters zijn verdeeld, want een oudere wet stelt die winst vrij. We volgen de belastingdienst. Een definitief arrest van het Hooggerechtshof is niet gevonden.`,
    fr: `Le fisc applique la retenue de 10% et l'impôt minimum aussi aux bénéfices des sociétés du Simples. Les tribunaux sont partagés, car une loi plus ancienne les exonère. Nous suivons le fisc. Aucun arrêt définitif de la Cour suprême n'a été trouvé.`,
  },
  'gap.snOut': {
    en: `Own company: the same turnover every month for over a year, no staff, all profit paid out. Accountant and bank fees (often a few hundred reais a month) are not counted. Exports of services pay less than shown. Above R$ 3.6 million a year, city tax is set at 5%, the highest rate allowed.`,
    nl: `Eigen bedrijf: elke maand dezelfde omzet, al meer dan een jaar, geen personeel, alle winst uitgekeerd. Kosten voor boekhouder en bank (vaak enkele honderden reais per maand) tellen niet mee. Wie diensten exporteert, betaalt minder dan getoond. Boven R$ 3,6 miljoen per jaar rekenen we 5% stadsbelasting, het hoogste toegelaten tarief.`,
    fr: `Société : le même chiffre d'affaires chaque mois depuis plus d'un an, pas de personnel, tout le bénéfice versé. Les frais de comptable et de banque (souvent quelques centaines de reais par mois) ne sont pas comptés. L'exportation de services paie moins que ce qui est affiché. Au-delà de 3,6 millions de R$ par an, la taxe municipale est prise à 5%, le taux maximum permis.`,
  },
  'gap.auto': {
    en: `Autônomo: the city tax on services (ISS) is left out. It is zero in some cities, a fixed yearly fee or 2 to 5% in others. Expenses you can prove (livro-caixa) also lower the tax. Below the minimum wage, 20% INSS doesn't count as a full month unless you top it up. The cheaper 11% plan, on the minimum wage only, is not shown.`,
    nl: `Autônomo: de stadsbelasting op diensten (ISS) is weggelaten. Ze is nul in sommige steden, een vast jaarbedrag of 2 tot 5% in andere. Kosten die je kunt bewijzen (livro-caixa) verlagen de belasting ook. Onder het minimumloon telt 20% INSS niet als een volledige maand, tenzij je bijbetaalt. Het goedkopere plan van 11%, enkel op het minimumloon, staat er niet bij.`,
    fr: `Autônomo : la taxe municipale sur les services (ISS) est laissée de côté. Elle est nulle dans certaines villes, un forfait annuel ou 2 à 5% ailleurs. Les frais prouvés (livro-caixa) réduisent aussi l'impôt. Sous le salaire minimum, 20% d'INSS ne valident pas un mois complet sans complément. Le plan moins cher à 11%, sur le seul salaire minimum, n'est pas montré.`,
  },
  'gap.mei': {
    en: `MEI: worked out for a service provider without accounts. Shops pay R$ 1 state tax instead of R$ 5 city tax.`,
    nl: `MEI: berekend voor een dienstverlener zonder boekhouding. Winkels betalen R$ 1 staatsbelasting in plaats van R$ 5 stadsbelasting.`,
    fr: `MEI : calculé pour un prestataire de services sans comptabilité. Les commerces paient 1 R$ de taxe d'État au lieu de 5 R$ de taxe municipale.`,
  },
  'gap.consumption': {
    en: `The 28% default for taxes on spending is an estimate of the final rate of the new IBS and CBS (27.91% in the 2026 official method), not a rate you pay today. Today's mix of ICMS, PIS/Cofins, ISS and IPI differs by state and by product.`,
    nl: `De standaard van 28% belasting op uitgaven is een raming van het eindtarief van de nieuwe IBS en CBS (27,91% in de officiële methode van 2026), geen tarief dat je nu betaalt. De huidige mix van ICMS, PIS/Cofins, ISS en IPI verschilt per staat en per product.`,
    fr: `Les 28% par défaut de taxes sur les dépenses sont une estimation du taux final des nouvelles IBS et CBS (27,91% dans la méthode officielle de 2026), pas un taux payé aujourd'hui. Le mélange actuel d'ICMS, PIS/Cofins, ISS et IPI varie selon l'État et le produit.`,
  },
  'gap.pol': {
    en: `The amount was read for deputies and Supreme Court judges, and was still in force in November 2026. That the President and ministers get the same comes from a 2022 decree we did not re-read.`,
    nl: `Het bedrag is nagekeken voor kamerleden en rechters van het Hooggerechtshof, en gold nog in november 2026. Dat de president en ministers evenveel krijgen, komt uit een decreet van 2022 dat we niet opnieuw hebben gelezen.`,
    fr: `Le montant a été lu pour les députés et les juges de la Cour suprême, et valait encore en novembre 2026. Que le Président et les ministres touchent autant vient d'un décret de 2022 que nous n'avons pas relu.`,
  },
  'gap.polCost': {
    en: `For politicians we assume the State pays 20% employer social security and no FGTS, on 13 payments a year. Their real system was not checked.`,
    nl: `Voor politici nemen we aan dat de staat 20% sociale zekerheid als werkgever betaalt en geen FGTS, op 13 betalingen per jaar. Hun echte stelsel is niet nagekeken.`,
    fr: `Pour les politiciens, on suppose que l'État paie 20% de sécurité sociale patronale et pas de FGTS, sur 13 versements par an. Leur vrai régime n'a pas été vérifié.`,
  },
  'gap.median': {
    en: `The average line (R$ 3,420) is the usual pay of private employees with a formal contract, August to October 2026. No 2026 median wage (the pay that half of employees are above) was found.`,
    nl: `De lijn van het gemiddelde (R$ 3.420) is het gewone loon van werknemers in de privésector met een formeel contract, augustus tot oktober 2026. Een mediaanloon voor 2026 (het loon waar de helft boven zit) is niet gevonden.`,
    fr: `La ligne de la moyenne (3 420 R$) est le salaire habituel des salariés du privé avec contrat formel, d'août à octobre 2026. Aucun salaire médian 2026 (celui que la moitié dépasse) n'a été trouvé.`,
  },
  'gap.next': {
    en: `Already decided for 2027: the MEI limit goes to R$ 110,000 (R$ 140,000 in 2028), and the new CBS tax on spending starts at 10.4%. The minimum wage is announced at R$ 1,743.`,
    nl: `Al beslist voor 2027: de MEI-grens gaat naar R$ 110.000 (R$ 140.000 in 2028), en de nieuwe CBS-belasting op uitgaven begint met 10,4%. Het minimumloon is aangekondigd op R$ 1.743.`,
    fr: `Déjà décidé pour 2027 : le plafond du MEI passe à 110 000 R$ (140 000 R$ en 2028), et la nouvelle taxe CBS sur les dépenses démarre à 10,4%. Le salaire minimum est annoncé à 1 743 R$.`,
  },
  'gap.notIncl': {
    en: `Vouchers, health plans, profit sharing, yearly deductions and the rest of "What's not included" are left out.`,
    nl: `Bonnen, zorgplannen, winstdeling, jaarlijkse aftrekposten en de rest van "Wat niet is meegerekend" ontbreken.`,
    fr: `Tickets, plans de santé, participation aux bénéfices, déductions annuelles et le reste de « Ce qui n'est pas inclus » sont laissés de côté.`,
  },

  // Benefits that stop with pay
  'opt.bolsa': {
    en: `Household already gets Bolsa Família`,
    nl: `Gezin krijgt al Bolsa Família`,
    fr: `Le foyer touche déjà la Bolsa Família`,
  },
  'comp.ab': {
    en: `Yearly wage bonus (PIS/PASEP)`,
    nl: `Jaarlijkse loonbonus (PIS/PASEP)`,
    fr: `Prime annuelle (PIS/PASEP)`,
  },
  'abReceived': {
    en: `+ Yearly wage bonus (PIS/PASEP)`,
    nl: `+ Jaarlijkse loonbonus (PIS/PASEP)`,
    fr: `+ Prime annuelle (PIS/PASEP)`,
  },
  'abLost': {
    en: `Yearly wage bonus lost`,
    nl: `Verloren jaarlijkse loonbonus`,
    fr: `Prime annuelle perdue`,
  },
  'comp.bf': {
    en: `Bolsa Família`,
    nl: `Bolsa Família`,
    fr: `Bolsa Família`,
  },
  'bfReceived': {
    en: `+ Bolsa Família, paid to the household`,
    nl: `+ Bolsa Família, betaald aan het gezin`,
    fr: `+ Bolsa Família, versée au foyer`,
  },
  'bfLost': {
    en: `Bolsa Família your pay costs the household`,
    nl: `Bolsa Família die je loon het gezin kost`,
    fr: `Bolsa Família que votre salaire fait perdre au foyer`,
  },
  'tip.paToggle': {
    en: `Counts the money that stops when you earn more. For employees: the child benefit salário-família and the yearly wage bonus (abono salarial). Both stop all at once above a certain pay. You can also add Bolsa Família below. Public office gets none of this.`,
    nl: `Telt het geld mee dat stopt als je meer verdient. Voor werknemers: de kinderbijslag salário-família en de jaarlijkse loonbonus (abono salarial). Beide stoppen in één keer boven een bepaald loon. Hieronder kun je ook Bolsa Família toevoegen. Wie een openbaar ambt bekleedt, krijgt niets hiervan.`,
    fr: `Compte l'argent qui s'arrête quand vous gagnez plus. Pour les salariés : l'allocation pour enfant salário-família et la prime annuelle (abono salarial). Les deux s'arrêtent d'un coup au-delà d'un certain salaire. Vous pouvez aussi ajouter la Bolsa Família ci-dessous. Une fonction publique ne donne droit à rien de tout cela.`,
  },
  'tip.ab': {
    en: (amt, lim) => `The abono salarial is one extra minimum wage a year, ${amt}, for employees who earn up to ${lim} a month on average. You must have been registered for 5 years and work the whole year to get all of it. It is paid two years later, so it follows what you earned then. We use this year's pay. Freelancers, domestic workers and people employed by a private person don't get it.`,
    nl: (amt, lim) => `De abono salarial is één extra minimumloon per jaar, ${amt}, voor werknemers die gemiddeld tot ${lim} per maand verdienen. Je moet 5 jaar ingeschreven zijn en het hele jaar werken om alles te krijgen. Hij wordt twee jaar later betaald, dus hij volgt wat je toen verdiende. Wij nemen het loon van dit jaar. Zelfstandigen, huispersoneel en wie voor een particulier werkt, krijgen hem niet.`,
    fr: (amt, lim) => `L'abono salarial est un salaire minimum de plus par an, ${amt}, pour les salariés qui gagnent en moyenne jusqu'à ${lim} par mois. Il faut être inscrit depuis 5 ans et travailler toute l'année pour toucher le tout. Il est versé deux ans plus tard et suit donc ce que vous gagniez alors. Nous prenons le salaire de cette année. Les indépendants, les employés de maison et ceux qui travaillent pour un particulier ne l'ont pas.`,
  },
  'tip.perYear': {
    en: `For the whole year`,
    nl: `Voor het hele jaar`,
    fr: `Pour toute l'année`,
  },
  'tip.bolsa': {
    en: (full, max, half) => `Bolsa Família is monthly help for poor families. New families only get in with an income up to ${full} per person, and not all of them at once. That is why this is off. Switch it on if your household already gets it: when your pay goes up, you keep ${half} for a while, as long as you stay under ${max} per person.`,
    nl: (full, max, half) => `Bolsa Família is maandelijkse steun voor arme gezinnen. Nieuwe gezinnen komen er enkel in met een inkomen tot ${full} per persoon, en niet allemaal meteen. Daarom staat dit uit. Zet het aan als je gezin het al krijgt: stijgt je loon, dan houd je een tijd ${half}, zolang je onder ${max} per persoon blijft.`,
    fr: (full, max, half) => `La Bolsa Família est une aide mensuelle aux familles pauvres. Les nouvelles familles n'y entrent qu'avec un revenu jusqu'à ${full} par personne, et pas toutes tout de suite. C'est pourquoi c'est désactivé. Activez-la si votre foyer la touche déjà : si votre salaire monte, vous en gardez ${half} pendant un temps, tant que vous restez sous ${max} par personne.`,
  },
  'tip.bf': {
    en: (full, max, half) => `The page adds up the pay of the household and divides it by the number of people. Up to ${full} per person you get all of it. Up to ${max} per person you get ${half}, but only for 18 months. Then it stops. Children are taken as 7 to 17 years old: R$ 58 each. A child under 7 brings R$ 173 instead.`,
    nl: (full, max, half) => `De pagina telt het loon van het gezin op en deelt het door het aantal personen. Tot ${full} per persoon krijg je alles. Tot ${max} per persoon krijg je ${half}, maar slechts 18 maanden lang. Daarna stopt het. We nemen kinderen van 7 tot 17 jaar: elk R$ 58. Een kind jonger dan 7 brengt R$ 173 op.`,
    fr: (full, max, half) => `La page additionne les salaires du foyer et divise par le nombre de personnes. Jusqu'à ${full} par personne, vous touchez tout. Jusqu'à ${max} par personne, vous touchez ${half}, mais pendant 18 mois seulement. Ensuite, tout s'arrête. Les enfants sont supposés avoir de 7 à 17 ans : 58 R$ chacun. Un enfant de moins de 7 ans rapporte 173 R$ à la place.`,
  },
  'tip.bfFull': {
    en: n => `Full amount for ${n} ${n === 1 ? 'person' : 'people'}, per month`,
    nl: n => `Volledig bedrag voor ${n} ${n === 1 ? 'persoon' : 'personen'}, per maand`,
    fr: n => `Montant complet pour ${n} ${n === 1 ? 'personne' : 'personnes'}, par mois`,
  },
  'tip.bfEach': {
    en: `Income per person, per month`,
    nl: `Inkomen per persoon, per maand`,
    fr: `Revenu par personne, par mois`,
  },
  'tip.bfPaid': {
    en: `Bolsa Família per month`,
    nl: `Bolsa Família per maand`,
    fr: `Bolsa Família par mois`,
  },
  'tip.bfWithout': {
    en: `What the household would get without your pay`,
    nl: `Wat het gezin zonder jouw loon zou krijgen`,
    fr: `Ce que le foyer toucherait sans votre salaire`,
  },
  'tip.bfYear': {
    en: `Your share, per year`,
    nl: `Jouw deel, per jaar`,
    fr: `Votre part, par an`,
  },
  'zone.ab': {
    en: `Wage bonus stops`,
    nl: `Loonbonus stopt`,
    fr: `Fin de la prime annuelle`,
  },
  'zoneTitle.ab': {
    en: z => `Why does a raise cost so much at ${z.from}?`,
    nl: z => `Waarom kost opslag zoveel bij ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle si cher à ${z.from} ?`,
  },
  'zoneBody.ab': {
    en: (z, amt, lim) => `Employees who earn up to ${lim} a month on average get one extra minimum wage a year, ${amt} (abono salarial). One real more and you get nothing. The bonus is paid two years later, so you only notice then. After this point, a raise is taxed as before.`,
    nl: (z, amt, lim) => `Werknemers die gemiddeld tot ${lim} per maand verdienen, krijgen één extra minimumloon per jaar, ${amt} (abono salarial). Eén real meer en je krijgt niets. De bonus wordt twee jaar later betaald, dus je merkt het pas dan. Voorbij dit punt wordt opslag weer belast zoals ervoor.`,
    fr: (z, amt, lim) => `Les salariés qui gagnent en moyenne jusqu'à ${lim} par mois touchent un salaire minimum de plus par an, ${amt} (abono salarial). Un real de plus et vous n'avez rien. La prime est versée deux ans plus tard : vous ne le remarquez donc qu'à ce moment-là. Passé ce point, une hausse est taxée comme avant.`,
  },
  'zone.bfHalf': {
    en: `Bolsa Família halved`,
    nl: `Bolsa Família gehalveerd`,
    fr: `Bolsa Família réduite de moitié`,
  },
  'zoneTitle.bfHalf': {
    en: z => `Why does a raise cost so much at ${z.from}?`,
    nl: z => `Waarom kost opslag zoveel bij ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle si cher à ${z.from} ?`,
  },
  'zoneBody.bfHalf': {
    en: (z, loss, full, max, n, two) => `Bolsa Família is paid in full while the household earns up to ${full} a month per person${n > 1 ? `, counting all ${n} of you` : ''}. One real more and half of it goes: ${loss} a month.${two ? ' Your partner\'s pay counts too.' : ''} You keep the other half for up to 18 months, as long as you stay under ${max} per person.`,
    nl: (z, loss, full, max, n, two) => `Bolsa Família wordt volledig betaald zolang het gezin tot ${full} per maand per persoon verdient${n > 1 ? `, met jullie ${n} samen geteld` : ''}. Eén real meer en de helft is weg: ${loss} per maand.${two ? ' Het loon van je partner telt ook mee.' : ''} De andere helft houd je tot 18 maanden, zolang je onder ${max} per persoon blijft.`,
    fr: (z, loss, full, max, n, two) => `La Bolsa Família est versée en entier tant que le foyer gagne jusqu'à ${full} par mois et par personne${n > 1 ? `, en vous comptant tous les ${n}` : ''}. Un real de plus et la moitié disparaît : ${loss} par mois.${two ? ' Le salaire de votre partenaire compte aussi.' : ''} Vous gardez l'autre moitié jusqu'à 18 mois, tant que vous restez sous ${max} par personne.`,
  },
  'zone.bfEnd': {
    en: `Bolsa Família stops`,
    nl: `Bolsa Família stopt`,
    fr: `Fin de la Bolsa Família`,
  },
  'zoneTitle.bfEnd': {
    en: z => `Why does a raise cost so much at ${z.from}?`,
    nl: z => `Waarom kost opslag zoveel bij ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle si cher à ${z.from} ?`,
  },
  'zoneBody.bfEnd': {
    en: (z, loss, full, max, n, two) => `Your household still gets half of Bolsa Família here. That stops as soon as you earn more than ${max} a month per person${n > 1 ? `, counting all ${n} of you` : ''}: ${loss} a month gone at once.${two ? ' Your partner\'s pay counts too.' : ''} Even below that, the half stops after 18 months.`,
    nl: (z, loss, full, max, n, two) => `Je gezin krijgt hier nog de helft van Bolsa Família. Dat stopt zodra jullie meer dan ${max} per maand per persoon verdienen${n > 1 ? `, met jullie ${n} samen geteld` : ''}: ${loss} per maand in één keer weg.${two ? ' Het loon van je partner telt ook mee.' : ''} Ook daaronder stopt die helft na 18 maanden.`,
    fr: (z, loss, full, max, n, two) => `Votre foyer touche encore ici la moitié de la Bolsa Família. Elle s'arrête dès que vous gagnez plus de ${max} par mois et par personne${n > 1 ? `, en vous comptant tous les ${n}` : ''} : ${loss} par mois de moins d'un coup.${two ? ' Le salaire de votre partenaire compte aussi.' : ''} Même en dessous, cette moitié s'arrête après 18 mois.`,
  },
  'src.ab': {
    en: `Ministry of Labour: abono salarial`,
    nl: `Ministerie van Arbeid: abono salarial`,
    fr: `Ministère du Travail : abono salarial`,
  },
  'src.bf': {
    en: `Decreto 13.120/2026: Bolsa Família amounts`,
    nl: `Decreto 13.120/2026: bedragen van Bolsa Família`,
    fr: `Decreto 13.120/2026 : montants de la Bolsa Família`,
  },
  'src.bfRule': {
    en: `Ministry of Social Development: protection rule, 18 months (June 2026)`,
    nl: `Ministerie van Sociale Ontwikkeling: beschermingsregel, 18 maanden (juni 2026)`,
    fr: `Ministère du Développement social : règle de protection, 18 mois (juin 2026)`,
  },
  'gap.ab': {
    en: `The yearly wage bonus paid in 2026 looks at your pay in 2024, up to R$ 2,765.93 a month. For the one paid in 2027 the press gives R$ 2,873.87, on 2025 pay. The limit for what you earn in 2026 isn't known yet. We use the 2026 limit and this year's pay.`,
    nl: `De jaarlijkse loonbonus van 2026 kijkt naar je loon van 2024, tot R$ 2.765,93 per maand. Voor die van 2027 geeft de pers R$ 2.873,87, op het loon van 2025. De grens voor wat je in 2026 verdient, is nog niet bekend. Wij nemen de grens van 2026 en het loon van dit jaar.`,
    fr: `La prime annuelle versée en 2026 regarde votre salaire de 2024, jusqu'à 2 765,93 R$ par mois. Pour celle de 2027, la presse donne 2 873,87 R$, sur le salaire de 2025. Le plafond pour ce que vous gagnez en 2026 n'est pas encore connu. Nous prenons le plafond de 2026 et le salaire de cette année.`,
  },
  'gap.bf': {
    en: `Bolsa Família uses the amounts paid since October 2026, for the whole year. Before that they were lower: R$ 142 per person, at least R$ 600 per family. We take your gross pay as the household's income and leave out the 13th month. For a freelancer we count all of the turnover, minus the Simples tax.`,
    nl: `Bolsa Família gebruikt de bedragen die sinds oktober 2026 gelden, voor het hele jaar. Daarvoor waren ze lager: R$ 142 per persoon, minstens R$ 600 per gezin. We nemen je brutoloon als gezinsinkomen en laten de 13e maand weg. Voor een zelfstandige tellen we de hele omzet, min de Simples-belasting.`,
    fr: `La Bolsa Família reprend les montants versés depuis octobre 2026, pour toute l'année. Avant, ils étaient plus bas : 142 R$ par personne, au moins 600 R$ par famille. Nous prenons votre salaire brut comme revenu du foyer, sans le 13e mois. Pour un indépendant, tout le chiffre d'affaires compte, moins l'impôt Simples.`,
  },
  'gap.bfTime': {
    en: `How long the half of Bolsa Família lasts: 18 months according to the ministry's June 2026 presentation, while some of its other pages still say 12. It is 2 months for homes with a steady income such as a pension. The page shows those months. After them, anything above R$ 218 per person brings nothing.`,
    nl: `Hoelang de helft van Bolsa Família duurt: 18 maanden volgens de presentatie van het ministerie van juni 2026, terwijl andere pagina's van het ministerie nog 12 zeggen. Voor gezinnen met een vast inkomen zoals een pensioen is het 2 maanden. De pagina toont die maanden. Daarna krijg je boven R$ 218 per persoon niets meer.`,
    fr: `Durée de la moitié de la Bolsa Família : 18 mois selon la présentation du ministère de juin 2026, alors que d'autres de ses pages disent encore 12. C'est 2 mois pour les foyers avec un revenu stable comme une pension. La page montre ces mois-là. Ensuite, au-delà de 218 R$ par personne, vous n'avez plus rien.`,
  },
  'gap.bfAge': {
    en: `Children are taken as 7 to 13 years old. For Bolsa Família a child under 7 brings R$ 173 a month instead of R$ 58, so families with small children lose more at each step.`,
    nl: `We gaan uit van kinderen van 7 tot 13 jaar. Voor Bolsa Família brengt een kind jonger dan 7 R$ 173 per maand op in plaats van R$ 58. Gezinnen met kleine kinderen verliezen dus meer bij elke stap.`,
    fr: `Les enfants sont supposés avoir de 7 à 13 ans. Pour la Bolsa Família, un enfant de moins de 7 ans rapporte 173 R$ par mois au lieu de 58 R$ : les familles avec de jeunes enfants perdent donc plus à chaque palier.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `A household gets R$ 164 per person and at least R$ 691 in all, so one person and a couple get the same. The family amount already includes the child parts (R$ 173 under 7, R$ 58 from 7); places depend on the budget, so there can be a wait.`,
    nl: `Een huishouden krijgt R$ 164 per persoon en minstens R$ 691 in totaal, dus een alleenstaande en een koppel krijgen evenveel. In het gezinsbedrag zitten de kinderdelen al (R$ 173 onder 7 jaar, R$ 58 vanaf 7); de plaatsen hangen af van het budget, dus er kan een wachttijd zijn.`,
    fr: `Un ménage reçoit 164 R$ par personne et au moins 691 R$ en tout : une personne seule et un couple touchent donc autant. Le montant familial comprend déjà les parts enfant (173 R$ avant 7 ans, 58 R$ ensuite) ; les places dépendent du budget, d'où une attente possible.`,
  },
  'social.unemployment': {
    en: `80% holds only up to R$ 2,222 of pay; above that you keep half of the rest, so the average wage gets about 69%. The dismissed worker also gets the savings the employer paid into the FGTS account. The minimum is the 2027 minimum wage; the other amounts are the 2026 scale, updated during January.`,
    nl: `80% geldt alleen tot R$ 2.222 loon; daarboven krijg je de helft van de rest, dus het gemiddelde loon komt op ongeveer 69%. De ontslagen werknemer krijgt ook het spaargeld dat de werkgever op de FGTS-rekening stortte. Het minimum is het minimumloon van 2027; de andere bedragen volgen de schaal van 2026, die in januari wordt aangepast.`,
    fr: `Les 80 % ne valent que jusqu'à 2 222 R$ de salaire ; au-delà, on garde la moitié du reste, soit environ 69 % au salaire moyen. Le salarié licencié récupère aussi l'épargne versée par l'employeur sur le compte FGTS. Le minimum est le salaire minimum de 2027 ; les autres montants suivent le barème de 2026, révisé en janvier.`,
  },
  'social.child': {
    en: `Nothing at the average wage: the family allowance of R$ 67.54 per child stops above R$ 1,980.38 of monthly pay. Poor families get child amounts through Bolsa Família instead.`,
    nl: `Niets bij het gemiddelde loon: de gezinstoelage van R$ 67,54 per kind stopt boven R$ 1.980,38 maandloon. Arme gezinnen krijgen kinderbedragen via Bolsa Família.`,
    fr: `Rien au salaire moyen : l'allocation de 67,54 R$ par enfant s'arrête au-delà de 1 980,38 R$ de salaire mensuel. Les familles pauvres reçoivent des montants par enfant via Bolsa Família.`,
  },
  'social.leave': {
    en: `120 days for the mother and 10 for the father, up from 5 before 2027. The father gets 15 days in 2028 and 20 in 2029, the last step only if the state meets its budget target.`,
    nl: `120 dagen voor de moeder en 10 voor de vader, tegen 5 voor 2027. De vader krijgt 15 dagen in 2028 en 20 in 2029, die laatste stap alleen als de staat zijn begrotingsdoel haalt.`,
    fr: `120 jours pour la mère et 10 pour le père, contre 5 avant 2027. Le père aura 15 jours en 2028 et 20 en 2029, cette dernière étape seulement si l'État atteint son objectif budgétaire.`,
  },
  'social.sick': {
    en: `The employer pays full wages for 15 days, then social security pays 91% of the average insured pay for as long as its doctors confirm the illness. The average counts older, lower wages too, so it is often less than 91% of the last wage.`,
    nl: `De werkgever betaalt 15 dagen het volle loon, daarna betaalt de sociale zekerheid 91% van het gemiddelde verzekerde loon zolang haar artsen de ziekte bevestigen. Oudere, lagere lonen tellen mee, dus het is vaak minder dan 91% van het laatste loon.`,
    fr: `L'employeur paie le salaire entier pendant 15 jours, puis la sécurité sociale verse 91 % du salaire assuré moyen tant que ses médecins confirment la maladie. Les anciens salaires, plus bas, comptent aussi : c'est souvent moins de 91 % du dernier salaire.`,
  },
  'social.pension': {
    en: `Both amounts equal the minimum wage. The floor (BPC) starts at 65 for men and women, needs a household income of at most a quarter of the minimum wage per person, and has no 13th month; the pension has one.`,
    nl: `Beide bedragen zijn gelijk aan het minimumloon. De bodem (BPC) begint op 65 voor mannen en vrouwen, vraagt een gezinsinkomen van hoogstens een kwart van het minimumloon per persoon en kent geen 13e maand; het pensioen wel.`,
    fr: `Les deux montants égalent le salaire minimum. Le plancher (BPC) commence à 65 ans pour tous, exige un revenu du ménage d'au plus un quart du salaire minimum par personne et n'a pas de 13e mois ; la pension en a un.`,
  },
  'social.health': {
    en: `Everyone in the country can use the public service (SUS) free of charge, hospital included; many people also pay for private insurance to avoid the waits.`,
    nl: `Iedereen in het land kan gratis naar de openbare dienst (SUS), ook in het ziekenhuis; veel mensen betalen daarnaast een privéverzekering om wachttijden te vermijden.`,
    fr: `Toute personne présente dans le pays peut se soigner gratuitement au service public (SUS), hôpital compris ; beaucoup paient en plus une assurance privée pour éviter l'attente.`,
  },
};
