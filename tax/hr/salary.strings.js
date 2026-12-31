window.TAX_STRINGS = {
  title: { en: `Croatian Buying Power`, nl: `Kroatische koopkracht`, fr: `Pouvoir d'achat en Croatie` },
  eyebrow: { en: `Croatia · income year 2026 · employee`, nl: `Kroatië · inkomstenjaar 2026 · werknemer`, fr: `Croatie · revenus 2026 · salarié` },
  'f.eyebrow': {
    en: `Croatia · income year 2026 · freelancer`,
    nl: `Kroatië · inkomstenjaar 2026 · zelfstandige`,
    fr: `Croatie · revenus 2026 · indépendant`,
  },
  eyebrowMinister: { en: `Croatia · income year 2026 · member of government`, nl: `Kroatië · inkomstenjaar 2026 · regeringslid`, fr: `Croatie · revenus 2026 · membre du gouvernement` },
  lead: {
    en: `Every tax on a Croatian salary in 2026, from what your employer pays to what you can buy.`,
    nl: `Alle belastingen op een Kroatisch loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen.`,
    fr: `Tous les prélèvements sur un salaire croate en 2026, de ce que paie votre employeur à ce que vous pouvez acheter.`,
  },
  'f.lead': {
    en: `Every tax on a Croatian freelancer's turnover in 2026, from what your clients pay to what you can buy.`,
    nl: `Alle belastingen op de omzet van een Kroatische zelfstandige in 2026, van wat je klanten betalen tot wat jij ermee kunt kopen.`,
    fr: `Tous les prélèvements sur le chiffre d'affaires d'un indépendant croate en 2026, de ce que paient vos clients à ce que vous pouvez acheter.`,
  },
  salaryPh: { en: `e.g. 2166`, nl: `bv. 2166`, fr: `p. ex. 2166` },

  // Inputs panel
  coupleHint: {
    en: `Croatia taxes each person alone. If one of you earns up to 3 600 € a year, the other gets 300 € a month more free of tax. The tax break for children goes to the parent who saves the most with it.`,
    nl: `Kroatië belast iedereen apart. Verdient een van jullie hoogstens € 3.600 per jaar, dan krijgt de ander € 300 per maand extra vrij van belasting. Het belastingvoordeel voor kinderen gaat naar de ouder die er het meest mee bespaart.`,
    fr: `La Croatie impose chacun séparément. Si l'un de vous gagne au plus 3 600 € par an, l'autre a 300 € de plus par mois sans impôt. L'avantage fiscal pour enfants va au parent à qui il rapporte le plus.`,
  },
  cadre: { en: `State pension only (no private pension fund)`, nl: `Alleen staatspensioen (geen privé-pensioenfonds)`, fr: `Retraite publique seulement (pas de fonds de pension privé)` },
  commune: { en: `City or municipality`, nl: `Stad of gemeente`, fr: `Ville ou commune` },
  searchCommune: { en: `Search a city or municipality`, nl: `Zoek een stad of gemeente`, fr: `Rechercher une ville ou une commune` },
  searchN: { en: n => `Search ${n} cities and municipalities`, nl: n => `Zoek in ${n} steden en gemeenten`, fr: n => `Rechercher parmi ${n} villes et communes` },
  communesError: {
    en: `Couldn't load the list of cities and municipalities (communes.js next to this page). Set the rate by hand below.`,
    nl: `Kon de lijst met steden en gemeenten niet laden (communes.js naast deze pagina). Stel het tarief hieronder zelf in.`,
    fr: `Impossible de charger la liste des villes et communes (communes.js à côté de cette page). Réglez le taux à la main ci-dessous.`,
  },
  pdLabel: { en: `Income tax, lower rate:`, nl: `Inkomstenbelasting, laag tarief:`, fr: `Impôt sur le revenu, taux bas :` },
  pdHint: {
    en: (kind, lo, hi, cut) => `${kind} · income tax ${lo} on the first 60 000 € a year, ${hi} on the rest${cut ? ' · poorer area: tax cut in half' : ''}`,
    nl: (kind, lo, hi, cut) => `${kind} · inkomstenbelasting ${lo} op de eerste € 60.000 per jaar, ${hi} op de rest${cut ? ' · armere regio: belasting gehalveerd' : ''}`,
    fr: (kind, lo, hi, cut) => `${kind} · impôt sur le revenu ${lo} sur les 60 000 premiers euros par an, ${hi} sur le reste${cut ? ' · zone moins riche : impôt divisé par deux' : ''}`,
  },
  'kind.g': { en: `City (grad)`, nl: `Stad (grad)`, fr: `Ville (grad)` },
  'kind.o': { en: `Municipality (općina)`, nl: `Gemeente (općina)`, fr: `Commune (općina)` },
  'kind.z': { en: `City of Zagreb`, nl: `Stad Zagreb`, fr: `Ville de Zagreb` },
  vatStandard: { en: `(Croatian standard rate is 25%)`, nl: `(het Kroatische normale tarief is 25%)`, fr: `(le taux normal croate est de 25%)` },
  employerSize: { en: `Your age in 2026`, nl: `Je leeftijd in 2026`, fr: `Votre âge en 2026` },
  'size.std': { en: `31 or older`, nl: `31 of ouder`, fr: `31 ans ou plus` },
  'size.u30': { en: `26 to 30`, nl: `26 tot 30`, fr: `26 à 30 ans` },
  'size.u25': { en: `25 or younger`, nl: `25 of jonger`, fr: `25 ans ou moins` },
  region: { en: `Where you live`, nl: `Waar je woont`, fr: `Où vous habitez` },
  'region.std': { en: `Most of Croatia`, nl: `Grootste deel van Kroatië`, fr: `La plupart de la Croatie` },
  'region.pp': { en: `Assisted area (group I) or Vukovar`, nl: `Steungebied (groep I) of Vukovar`, fr: `Zone aidée (groupe I) ou Vukovar` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.dpm': { en: `Deputy Prime Minister`, nl: `Vicepremier`, fr: `Vice-Premier ministre` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'minRole.mp': {
    en: `MP`,
    nl: `Parlementslid`,
    fr: `Député`,
  },
  ministerHint: {
    en: `A minister's salary is taxed like any salary: the same pension contributions and income tax. The State also pays the 16.5% health contribution on top.`,
    nl: `Het loon van een minister wordt belast zoals elk loon: dezelfde pensioenbijdragen en inkomstenbelasting. De staat betaalt er ook de gezondheidsbijdrage van 16,5% bovenop.`,
    fr: `Le salaire d'un ministre est imposé comme tout salaire : mêmes cotisations retraite et même impôt sur le revenu. L'État paie aussi en plus la cotisation santé de 16,5%.`,
  },
  minSalaryHint: {
    en: `Pay for the whole year before tax, without the extra for years of work (0.5% a year, up to 20%). It starts at the official amount.`,
    nl: `Loon voor het hele jaar vóór belasting, zonder de toeslag voor gewerkte jaren (0,5% per jaar, tot 20%). Het begint bij het officiële bedrag.`,
    fr: `Paie de toute l'année avant impôts, sans le supplément pour années de travail (0,5% par an, jusqu'à 20%). On part du montant officiel.`,
  },
  'tip.ministerRules': {
    en: (base, c) => `Officials get a base amount (${base} since July 2024) times a number set by law: ${c.pm} for the Prime Minister, ${c.dpm} for a deputy Prime Minister, ${c.minister} for a minister, ${c.mp} for an MP. Each year they have worked adds 0.5%, up to 20%. The pay is taxed like any salary.`,
    nl: (base, c) => { const n = v => String(v).replace('.', ','); return `Ambtsdragers krijgen een basisbedrag (${base} sinds juli 2024) maal een getal dat de wet vastlegt: ${n(c.pm)} voor de premier, ${n(c.dpm)} voor een vicepremier, ${n(c.minister)} voor een minister, ${n(c.mp)} voor een parlementslid. Elk gewerkt jaar voegt 0,5% toe, tot 20%. Het loon wordt belast zoals elk loon.`; },
    fr: (base, c) => { const n = v => String(v).replace('.', ','); return `Les responsables touchent un montant de base (${base} depuis juillet 2024) multiplié par un chiffre fixé par la loi : ${n(c.pm)} pour le Premier ministre, ${n(c.dpm)} pour un vice-Premier ministre, ${n(c.minister)} pour un ministre, ${n(c.mp)} pour un député. Chaque année de travail ajoute 0,5%, jusqu'à 20%. La paie est imposée comme tout salaire.`; },
  },
  'bd.minGross': { en: `Minister's gross salary`, nl: `Brutoloon van de minister`, fr: `Salaire brut du ministre` },
  'bd.stateCost': { en: `Total paid by the State`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: (base, coef, pay) => `${base} × ${coef} = ${pay} a month before tax. Years of work add 0.5% each, up to 20%, and are not counted here.`,
    nl: (base, coef, pay) => `${base} × ${coef} = ${pay} per maand vóór belasting. Elk gewerkt jaar voegt 0,5% toe, tot 20%. Dat tellen we hier niet mee.`,
    fr: (base, coef, pay) => `${base} × ${coef} = ${pay} par mois avant impôts. Chaque année de travail ajoute 0,5%, jusqu'à 20%. Ce n'est pas compté ici.`,
  },
  'tip.stateCost': {
    en: `The salary plus the 16.5% health contribution the State pays on it. The tax rates on the chart are measured against this total.`,
    nl: `Het loon plus de gezondheidsbijdrage van 16,5% die de staat erop betaalt. De belastingtarieven op de grafiek worden afgemeten aan dit totaal.`,
    fr: `Le salaire plus la cotisation santé de 16,5% que l'État paie dessus. Les taux sur le graphique sont calculés par rapport à ce total.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.pres': {
    en: `President`,
    nl: `President`,
    fr: `Président`,
  },
  'stat.mp': {
    en: `MP`,
    nl: `Parlementslid`,
    fr: `Député`,
  },
  'stat.speaker': { en: `Speaker of the Sabor`, nl: `Voorzitter van de Sabor`, fr: `Président du Sabor` },
  'stat.dpm': { en: `Deputy Prime Minister`, nl: `Vicepremier`, fr: `Vice-Premier ministre` },
  'stat.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'pol.stat.pm': {
    en: `Gross pay by law, 2026`,
    nl: `Brutoloon volgens de wet, 2026`,
    fr: `Salaire brut selon la loi, 2026`,
  },
  'pol.stat.pres': {
    en: `Gross pay by law, 2026`,
    nl: `Brutoloon volgens de wet, 2026`,
    fr: `Salaire brut selon la loi, 2026`,
  },
  'pol.stat.mp': {
    en: `Gross pay by law, 2026`,
    nl: `Brutoloon volgens de wet, 2026`,
    fr: `Salaire brut selon la loi, 2026`,
  },
  'pol.stat.speaker': {
    en: `Gross pay by law, 2026`,
    nl: `Brutoloon volgens de wet, 2026`,
    fr: `Salaire brut selon la loi, 2026`,
  },
  'pol.stat.dpm': {
    en: `Gross pay by law, 2026`,
    nl: `Brutoloon volgens de wet, 2026`,
    fr: `Salaire brut selon la loi, 2026`,
  },
  'pol.stat.minister': {
    en: `Gross pay by law, 2026`,
    nl: `Brutoloon volgens de wet, 2026`,
    fr: `Salaire brut selon la loi, 2026`,
  },
  'polNote.pm': {
    en: `Taxed exactly like a normal salary, so the face and the dot sit at the same pay before tax.`,
    nl: `Belast precies zoals een gewoon loon, dus het gezichtje en het bolletje staan op hetzelfde loon vóór belasting.`,
    fr: `Imposé exactement comme un salaire normal : le visage et le point sont au même salaire avant impôts.`,
  },
  'polNote.minister': {
    en: `Taxed exactly like a normal salary, so the face and the dot sit at the same pay before tax.`,
    nl: `Belast precies zoals een gewoon loon, dus het gezichtje en het bolletje staan op hetzelfde loon vóór belasting.`,
    fr: `Imposé exactement comme un salaire normal : le visage et le point sont au même salaire avant impôts.`,
  },
  'polTipNote.pm': {
    en: `Andrej Plenković. 947.18 € × 7.86 a month before tax. Years of work add up to 20%, not counted here.`,
    nl: `Andrej Plenković. € 947,18 × 7,86 per maand vóór belasting. Gewerkte jaren voegen tot 20% toe; dat tellen we niet mee.`,
    fr: `Andrej Plenković. 947,18 € × 7,86 par mois avant impôts. Les années de travail ajoutent jusqu'à 20%, non comptés ici.`,
  },
  'polTipNote.pres': {
    en: `Zoran Milanović. 947.18 € × 9.30 a month before tax. Years of work add up to 20%, not counted here.`,
    nl: `Zoran Milanović. € 947,18 × 9,30 per maand vóór belasting. Gewerkte jaren voegen tot 20% toe; dat tellen we niet mee.`,
    fr: `Zoran Milanović. 947,18 € × 9,30 par mois avant impôts. Les années de travail ajoutent jusqu'à 20%, non comptés ici.`,
  },
  'polTipNote.mp': {
    en: `One of the 151 members of the Sabor. Committee chairs get more. 947.18 € × 5.27 a month before tax. Years of work add up to 20%, not counted here.`,
    nl: `Een van de 151 leden van de Sabor. Commissievoorzitters krijgen meer. € 947,18 × 5,27 per maand vóór belasting. Gewerkte jaren voegen tot 20% toe; dat tellen we niet mee.`,
    fr: `Un des 151 membres du Sabor. Les présidents de commission touchent plus. 947,18 € × 5,27 par mois avant impôts. Les années de travail ajoutent jusqu'à 20%, non comptés ici.`,
  },
  'polTipNote.speaker': {
    en: `Gordan Jandroković. 947.18 € × 7.86 a month before tax. Years of work add up to 20%, not counted here.`,
    nl: `Gordan Jandroković. € 947,18 × 7,86 per maand vóór belasting. Gewerkte jaren voegen tot 20% toe; dat tellen we niet mee.`,
    fr: `Gordan Jandroković. 947,18 € × 7,86 par mois avant impôts. Les années de travail ajoutent jusqu'à 20%, non comptés ici.`,
  },
  'polTipNote.dpm': {
    en: `Tomislav Ćorić (finance) and the other deputy Prime Ministers. 947.18 € × 7.14 a month before tax. Years of work add up to 20%, not counted here.`,
    nl: `Tomislav Ćorić (Financiën) en de andere vicepremiers. € 947,18 × 7,14 per maand vóór belasting. Gewerkte jaren voegen tot 20% toe; dat tellen we niet mee.`,
    fr: `Tomislav Ćorić (Finances) et les autres vice-Premiers ministres. 947,18 € × 7,14 par mois avant impôts. Les années de travail ajoutent jusqu'à 20%, non comptés ici.`,
  },
  'polTipNote.minister': {
    en: `The same for every minister who is not also deputy Prime Minister. 947.18 € × 6.42 a month before tax. Years of work add up to 20%, not counted here.`,
    nl: `Hetzelfde voor elke minister die niet ook vicepremier is. € 947,18 × 6,42 per maand vóór belasting. Gewerkte jaren voegen tot 20% toe; dat tellen we niet mee.`,
    fr: `Pareil pour chaque ministre qui n'est pas aussi vice-Premier ministre. 947,18 € × 6,42 par mois avant impôts. Les années de travail ajoutent jusqu'à 20%, non comptés ici.`,
  },
  polNote: {
    en: links => `Point at a name to see details, click it to zoom in. Pay is for the year before tax; the chart shows it per month (÷ 12). Top state officials are taxed like normal employees. Pay: ${links}.`,
    nl: links => `Wijs een naam aan voor details, klik om in te zoomen. Het loon is voor het jaar vóór belasting; de grafiek toont het per maand (÷ 12). Hoge staatsambtsdragers worden belast als gewone werknemers. Lonen: ${links}.`,
    fr: links => `Pointez un nom pour voir les détails, cliquez pour zoomer. La paie est celle de l'année avant impôts ; le graphique la montre par mois (÷ 12). Les hauts responsables de l'État sont imposés comme des salariés ordinaires. Salaires : ${links}.`,
  },

  // Zones
  'zone.zmn': {
    en: `Pay replaces assistance`,
    nl: `Loon vervangt bijstand`,
    fr: `Le salaire remplace l'aide`,
  },
  'zoneTitle.zmn': {
    en: z => `Why does a raise cost you money below ${z.to}?`,
    nl: z => `Waarom kost een opslag je geld onder ${z.to}?`,
    fr: z => `Pourquoi une hausse vous coûte-t-elle de l'argent sous ${z.to} ?`,
  },
  'zoneBody.zmn': {
    en: (z, need, home, energy, fee, min) => `Up to ${z.to}${z.per}, the guaranteed minimum (zajamčena minimalna naknada) tops up your household's take-home pay to ${need} a month. Each extra euro you take home cuts it by one euro. The city's help with housing costs is ${home} of that top-up, so it shrinks too, and you end up with less. At ${z.to}${z.per} the help with energy bills, up to ${energy} a month, also stops.${fee ? ` You also pay fixed contributions of ${fee} a month here, however little you bring in.` : ''}${min ? ` A full-time job at the minimum wage pays ${min}, which is above this zone.` : ''}`,
    nl: (z, need, home, energy, fee, min) => `Tot ${z.to}${z.per} vult het gegarandeerde minimum (zajamčena minimalna naknada) het nettoloon van je gezin aan tot ${need} per maand. Van elke extra euro die je netto overhoudt, gaat een euro van die aanvulling af. De hulp van de stad voor woonkosten is ${home} van die aanvulling en krimpt dus mee. Zo hou je minder over. Bij ${z.to}${z.per} stopt ook de hulp voor energiefacturen, tot ${energy} per maand.${fee ? ` Je betaalt hier ook vaste bijdragen van ${fee} per maand, hoe weinig je ook binnenbrengt.` : ''}${min ? ` Een voltijdse job aan het minimumloon betaalt ${min}, en dat ligt boven deze zone.` : ''}`,
    fr: (z, need, home, energy, fee, min) => `Jusqu'à ${z.to}${z.per}, le minimum garanti (zajamčena minimalna naknada) complète le salaire net de votre foyer jusqu'à ${need} par mois. Chaque euro net en plus le réduit d'un euro. L'aide de la ville pour le logement vaut ${home} de ce complément et baisse donc aussi : au final, il vous reste moins. À ${z.to}${z.per}, l'aide pour les factures d'énergie, jusqu'à ${energy} par mois, s'arrête aussi.${fee ? ` Vous payez aussi des cotisations fixes de ${fee} par mois ici, même si vous encaissez très peu.` : ''}${min ? ` Un emploi à temps plein au salaire minimum paie ${min}, au-dessus de cette zone.` : ''}`,
  },
  'zone.depLost': {
    en: `Partner loses tax break`,
    nl: `Partner verliest voordeel`,
    fr: `Le conjoint perd un avantage`,
  },
  'zoneTitle.depLost': {
    en: z => `What do you lose at ${z.from}?`,
    nl: z => `Wat verlies je bij ${z.from}?`,
    fr: z => `Que perdez-vous à ${z.from} ?`,
  },
  'zoneBody.depLost': {
    en: (z, max, ded, lost) => `As long as you earn at most ${max} a year, your partner counts you as someone to support and has ${ded} a month more free of tax. One euro above it, that is gone for the whole year. Your partner then pays about ${lost} a month more, and this page counts that as a cost of your work.`,
    nl: (z, max, ded, lost) => `Zolang je hoogstens ${max} per jaar verdient, telt je partner jou als iemand ten laste en is ${ded} per maand extra vrij van belasting. Eén euro erboven is dat voor het hele jaar weg. Je partner betaalt dan ongeveer ${lost} per maand meer, en deze pagina telt dat als een kost van jouw werk.`,
    fr: (z, max, ded, lost) => `Tant que vous gagnez au plus ${max} par an, votre conjoint vous compte à charge et a ${ded} de plus par mois sans impôt. Un euro au-dessus, c'est perdu pour toute l'année. Votre conjoint paie alors environ ${lost} de plus par mois, et cette page le compte comme un coût de votre travail.`,
  },
  'zone.relief': {
    en: `Pension discount fades out`,
    nl: `Pensioenkorting bouwt af`,
    fr: `La remise retraite diminue`,
  },
  'zoneTitle.relief': {
    en: z => `Why higher between ${z.from} and ${z.to}?`,
    nl: z => `Waarom hoger tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi plus élevé entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.relief': {
    en: (z, full, rate) => `If you earn up to ${z.from} a month, ${full} of your pay is skipped when the ${rate} state pension contribution is worked out. Above that, the skipped part shrinks by 50 cents for each extra euro, so a raise is charged on one and a half times its amount. At ${z.to} the discount is gone and each extra euro pays the normal contribution again. Your future pension is still based on your full pay.`,
    nl: (z, full, rate) => `Verdien je tot ${z.from} per maand, dan wordt ${full} van je loon overgeslagen bij de bijdrage van ${rate} voor het staatspensioen. Daarboven krimpt dat overgeslagen deel met 50 cent per extra euro, dus betaal je op anderhalve keer je opslag. Bij ${z.to} is de korting weg en betaalt elke extra euro weer de gewone bijdrage. Je latere pensioen wordt nog altijd berekend op je volle loon.`,
    fr: (z, full, rate) => `Si vous gagnez jusqu'à ${z.from} par mois, ${full} de votre salaire ne comptent pas pour la cotisation de ${rate} à la retraite publique. Au-delà, cette part baisse de 50 centimes par euro en plus : une hausse cotise donc sur une fois et demie son montant. À ${z.to}, la remise a disparu et chaque euro en plus paie de nouveau la cotisation normale. Votre future retraite reste calculée sur tout votre salaire.`,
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
    en: (z, basic, more, lo, half, fl) => `The first ${basic} a month left after contributions is free of income tax${more ? ', and more with children or a partner to support' : ''}. Here that amount is used up, and each extra euro pays your city's lower rate of ${lo}${half ? ', cut in half until you turn 31' : ''}.${fl ? ' Your contributions are fixed, so income tax is the only thing that grows with your turnover.' : ''}`,
    nl: (z, basic, more, lo, half, fl) => `De eerste ${basic} per maand die na de bijdragen overblijft, is vrij van inkomstenbelasting${more ? ', en meer met kinderen of een partner ten laste' : ''}. Hier is dat bedrag op en betaalt elke extra euro het lage tarief van je stad, ${lo}${half ? ', gehalveerd tot je 31 wordt' : ''}.${fl ? ' Je bijdragen liggen vast, dus alleen de inkomstenbelasting groeit mee met je omzet.' : ''}`,
    fr: (z, basic, more, lo, half, fl) => `La première part de ${basic} par mois qui reste après cotisations est sans impôt${more ? ', et davantage avec des enfants ou un conjoint à charge' : ''}. Ici ce montant est épuisé : chaque euro en plus paie le taux bas de votre ville, ${lo}${half ? ', divisé par deux avant vos 31 ans' : ''}.${fl ? ` Vos cotisations sont fixes : seul l'impôt augmente avec votre chiffre d'affaires.` : ''}`,
  },
  'zone.top': {
    en: `Higher tax rate`,
    nl: `Hoog belastingtarief`,
    fr: `Taux haut de l'impôt`,
  },
  'zoneTitle.top': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.top': {
    en: (z, thr, lo, hi, young) => `Your taxable income passes ${thr} a year here. What comes above it is taxed at your city's higher rate, ${hi}, instead of ${lo}.${young ? ' The tax cut for young people does not touch this part.' : ''}`,
    nl: (z, thr, lo, hi, young) => `Hier komt je belastbaar inkomen boven ${thr} per jaar. Wat erboven komt, wordt belast aan het hoge tarief van je stad, ${hi}, in plaats van ${lo}.${young ? ' De korting voor jongeren geldt niet voor dit deel.' : ''}`,
    fr: (z, thr, lo, hi, young) => `Votre revenu imposable dépasse ici ${thr} par an. Ce qui est au-dessus est imposé au taux haut de votre ville, ${hi}, au lieu de ${lo}.${young ? ' La réduction pour les jeunes ne touche pas cette part.' : ''}`,
  },
  'zone.cap': {
    en: `Pension contributions stop`,
    nl: `Pensioenbijdragen stoppen`,
    fr: `Fin des cotisations retraite`,
  },
  'zoneTitle.cap': {
    en: z => `Why lower from ${z.from}?`,
    nl: z => `Waarom lager vanaf ${z.from}?`,
    fr: z => `Pourquoi plus bas à partir de ${z.from} ?`,
  },
  'zoneBody.cap': {
    en: (z, rate) => `The ${rate} pension contributions are only charged on pay up to ${z.from} a month. Above that you pay only income tax and your employer still pays health insurance, which has no limit.`,
    nl: (z, rate) => `De pensioenbijdragen van ${rate} gelden alleen op loon tot ${z.from} per maand. Daarboven betaal je alleen inkomstenbelasting, en je werkgever betaalt nog de ziekteverzekering, die geen grens heeft.`,
    fr: (z, rate) => `Les cotisations retraite de ${rate} ne portent que sur la paie jusqu'à ${z.from} par mois. Au-delà, vous ne payez que l'impôt, et votre employeur paie encore l'assurance maladie, qui n'a pas de plafond.`,
  },
  'zone.dzDown': {
    en: `Child benefit shrinks`,
    nl: `Kinderbijslag daalt`,
    fr: `Les allocations baissent`,
  },
  'zoneTitle.dzDown': {
    en: z => z.point ? `Why the spike at ${z.from}?` : `Why the spikes between ${z.from} and ${z.to}?`,
    nl: z => z.point ? `Waarom de piek bij ${z.from}?` : `Waarom de pieken tussen ${z.from} en ${z.to}?`,
    fr: z => z.point ? `Pourquoi le pic à ${z.from} ?` : `Pourquoi des pics entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.dzDown': {
    en: (z, points) => `Child benefit (doplatak za djecu) goes down in steps when the household's net income per person goes up. In your situation it drops at ${points}. A raise that crosses such a point costs you part of the benefit; between the points nothing changes.`,
    nl: (z, points) => `De kinderbijslag (doplatak za djecu) daalt in stappen als het netto-inkomen per gezinslid stijgt. In jouw situatie daalt ze bij ${points}. Een opslag over zo'n punt kost je een deel van de bijslag; tussen de punten verandert er niets.`,
    fr: (z, points) => `Les allocations familiales (doplatak za djecu) baissent par paliers quand le revenu net par personne du ménage monte. Dans votre situation, elles baissent à ${points}. Une hausse qui franchit un de ces points vous coûte une partie des allocations ; entre deux points, rien ne change.`,
  },
  'zone.dzEnd': {
    en: `Child benefit ends`,
    nl: `Kinderbijslag stopt`,
    fr: `Fin des allocations`,
  },
  'zoneTitle.dzEnd': {
    en: z => `What do you lose at ${z.from}?`,
    nl: z => `Wat verlies je bij ${z.from}?`,
    fr: z => `Que perdez-vous à ${z.from} ?`,
  },
  'zoneBody.dzEnd': {
    en: (z, cap, month) => `Child benefit stops once the household's net income is above ${cap} a month per person. The last ${month} a month disappears at once. In real life it follows last year's income, so the loss comes a year later.`,
    nl: (z, cap, month) => `De kinderbijslag stopt zodra het gezin netto meer dan ${cap} per maand per persoon heeft. De laatste ${month} per maand valt in één keer weg. In het echt telt het inkomen van vorig jaar, dus komt het verlies een jaar later.`,
    fr: (z, cap, month) => `Les allocations familiales s'arrêtent dès que le revenu net du ménage dépasse ${cap} par mois et par personne. Les derniers ${month} par mois disparaissent d'un coup. En réalité, c'est le revenu de l'année précédente qui compte : la perte arrive un an plus tard.`,
  },
  'zone.fixedFee': {
    en: `Fixed contributions covered`,
    nl: `Vaste bijdragen betaald`,
    fr: `Cotisations fixes couvertes`,
  },
  'zoneTitle.fixedFee': {
    en: z => `Why lower from ${z.from}?`,
    nl: z => `Waarom lager vanaf ${z.from}?`,
    fr: z => `Pourquoi plus bas à partir de ${z.from} ?`,
  },
  'zoneBody.fixedFee': {
    en: (z, fee, base, lump) => `A sole trader pays the same contributions every month, ${fee}, worked out on a fixed ${base} and not on what you earn. Until your turnover covers them, everything goes there. Above it, ${lump ? 'only the small lump-sum tax still grows, a step at a time' : 'you keep each extra euro until income tax starts'}.`,
    nl: (z, fee, base, lump) => `Een zelfstandige betaalt elke maand dezelfde bijdragen, ${fee}, berekend op een vast bedrag van ${base} en niet op wat je verdient. Tot je omzet ze dekt, gaat alles daarheen. Daarboven ${lump ? 'stijgt alleen de kleine forfaitaire belasting nog, stap voor stap' : 'houd je elke extra euro tot de inkomstenbelasting begint'}.`,
    fr: (z, fee, base, lump) => `Un indépendant paie chaque mois les mêmes cotisations, ${fee}, calculées sur un montant fixe de ${base} et non sur ce qu'il gagne. Tant que votre chiffre d'affaires ne les couvre pas, tout y passe. Au-delà, ${lump ? `seul le petit impôt forfaitaire augmente encore, palier par palier` : `vous gardez chaque euro en plus jusqu'au début de l'impôt`}.`,
  },
  'zone.bands': {
    en: `Lump-sum tax steps`,
    nl: `Stappen forfaitaire belasting`,
    fr: `Paliers de l'impôt forfaitaire`,
  },
  'zoneTitle.bands': {
    en: z => `Why the spikes between ${z.from} and ${z.to}?`,
    nl: z => `Waarom de pieken tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi des pics entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.bands': {
    en: (z, lo, hi, points, kids) => `The lump-sum tax is a fixed amount per turnover band, from ${lo} a year in the lowest band to ${hi} in the highest. You move to the next band at ${points} a month. Only the raise that crosses such a point is taxed; between the points you keep all of it.${kids ? ' Child benefit can drop at the same points, because it counts the fixed income of your band.' : ''}`,
    nl: (z, lo, hi, points, kids) => `De forfaitaire belasting is een vast bedrag per omzetschijf, van ${lo} per jaar in de laagste tot ${hi} in de hoogste. Je gaat naar de volgende schijf bij ${points} per maand. Alleen de stijging over zo'n punt wordt belast; tussen de punten houd je alles.${kids ? ' De kinderbijslag kan op dezelfde punten dalen, omdat ze rekent met het vaste inkomen van je schijf.' : ''}`,
    fr: (z, lo, hi, points, kids) => `L'impôt forfaitaire est un montant fixe par tranche de chiffre d'affaires, de ${lo} par an dans la plus basse à ${hi} dans la plus haute. Vous passez à la tranche suivante à ${points} par mois. Seule la hausse qui franchit un de ces points est taxée ; entre deux points, vous gardez tout.${kids ? ' Les allocations familiales peuvent baisser aux mêmes points, car elles comptent le revenu fixe de votre tranche.' : ''}`,
  },

  // Freelance
  'fl.pausal': {
    en: `Flat-rate (paušalni obrt)`,
    nl: `Forfaitair (paušalni obrt)`,
    fr: `Forfait (paušalni obrt)`,
  },
  'fl.obrt': {
    en: `With accounts (obrt)`,
    nl: `Met boekhouding (obrt)`,
    fr: `Avec comptabilité (obrt)`,
  },
  'flHint.pausal': {
    en: `Sole trader with a small fixed tax and fixed contributions, up to 60 000 € of turnover a year.`,
    nl: `Zelfstandige met een kleine vaste belasting en vaste bijdragen, tot € 60.000 omzet per jaar.`,
    fr: `Indépendant avec un petit impôt fixe et des cotisations fixes, jusqu'à 60 000 € de chiffre d'affaires par an.`,
  },
  'flHint.obrt': {
    en: `Sole trader taxed on real profit, at your city's income tax rates. No business expenses counted here.`,
    nl: `Zelfstandige belast op de echte winst, aan de tarieven van je stad. Hier zonder beroepskosten.`,
    fr: `Indépendant imposé sur le bénéfice réel, aux taux de votre ville. Ici sans frais professionnels.`,
  },
  'flTip.pausal': {
    en: `You need no accounts, only a list of your sales. The law assumes a profit of 15% of the top of your turnover band and taxes it at 12%. You can't be registered for VAT, and at 60 000 € a year the scheme stops. It has no tax-free amount: deductions for children or a partner are lost, unless your partner can use them. The cuts for young people and poorer areas don't apply. Tax offices can treat you as an employee if you really work for one client only.`,
    nl: `Je hebt geen boekhouding nodig, alleen een lijst van je verkopen. De wet gaat uit van een winst van 15% van de bovengrens van je omzetschijf en belast die aan 12%. Je mag niet btw-plichtig zijn, en bij € 60.000 per jaar stopt het stelsel. Er is geen belastingvrij bedrag: aftrek voor kinderen of een partner gaat verloren, tenzij je partner die kan gebruiken. De kortingen voor jongeren en armere gebieden gelden niet. De belastingdienst kan je als werknemer behandelen als je in feite voor één klant werkt.`,
    fr: `Pas de comptabilité, juste une liste de vos ventes. La loi suppose un bénéfice de 15% du haut de votre tranche de chiffre d'affaires et le taxe à 12%. Il ne faut pas être assujetti à la TVA, et le régime s'arrête à 60 000 € par an. Il n'y a pas de montant libre d'impôt : les déductions pour enfants ou conjoint sont perdues, sauf si votre conjoint peut les utiliser. Les réductions pour les jeunes et les zones moins riches ne s'appliquent pas. Le fisc peut vous traiter comme salarié si vous travaillez en fait pour un seul client.`,
  },
  'flTip.obrt': {
    en: `You pay income tax on turnover minus expenses and contributions, with the normal tax-free amount and deductions for children. Contributions are fixed: 36.5% of 1 295.45 € a month. Free professions with their own register, such as lawyers or architects, pay on 2 192.30 €, so about 327 € a month more. Tax cuts for young people and poorer areas are only for salaries.`,
    nl: `Je betaalt inkomstenbelasting op je omzet min kosten en bijdragen, met het gewone belastingvrije bedrag en de aftrek voor kinderen. De bijdragen liggen vast: 36,5% van € 1.295,45 per maand. Vrije beroepen met een eigen register, zoals advocaten of architecten, betalen op € 2.192,30, dus ongeveer € 327 per maand meer. De kortingen voor jongeren en armere gebieden gelden alleen voor lonen.`,
    fr: `Vous payez l'impôt sur le chiffre d'affaires moins les frais et les cotisations, avec le montant libre d'impôt normal et les déductions pour enfants. Les cotisations sont fixes : 36,5% de 1 295,45 € par mois. Les professions libérales avec leur propre registre, comme les avocats ou les architectes, paient sur 2 192,30 €, soit environ 327 € de plus par mois. Les réductions pour les jeunes et les zones moins riches ne valent que pour les salaires.`,
  },
  'comp.zdr': {
    en: `Health insurance`,
    nl: `Ziekteverzekering`,
    fr: `Assurance maladie`,
  },
  'bd.pausal': {
    en: `Lump-sum tax`,
    nl: `Forfaitaire belasting`,
    fr: `Impôt forfaitaire`,
  },
  'tip.flBase': {
    en: `Fixed monthly base`,
    nl: `Vaste maandbasis`,
    fr: `Base mensuelle fixe`,
  },
  'tip.upTo': {
    en: v => `up to ${v}`,
    nl: v => `tot ${v}`,
    fr: v => `jusqu'à ${v}`,
  },
  'tip.pausal': {
    en: (rate, share) => `A fixed amount for the year that depends only on your turnover band: ${rate} of ${share} of the top of the band. The table shows the tax per band.`,
    nl: (rate, share) => `Een vast bedrag per jaar dat alleen van je omzetschijf afhangt: ${rate} van ${share} van de bovengrens. De tabel toont de belasting per schijf.`,
    fr: (rate, share) => `Un montant fixe par an qui ne dépend que de votre tranche de chiffre d'affaires : ${rate} de ${share} du haut de la tranche. Le tableau montre l'impôt par tranche.`,
  },
  'f.tip.mio1': {
    en: `Your contribution to the state pension. It is charged on a fixed base, not on what you earn, and there is no discount for low income.`,
    nl: `Je bijdrage voor het staatspensioen. Ze wordt berekend op een vaste basis, niet op wat je verdient, en er is geen korting voor lage inkomens.`,
    fr: `Votre cotisation à la retraite publique. Elle porte sur une base fixe, pas sur ce que vous gagnez, et il n'y a pas de remise pour bas revenus.`,
  },
  'f.tip.mio2': {
    en: `Goes into your own private pension fund, saved in your name. It is charged on the same fixed base.`,
    nl: `Gaat naar je eigen privé-pensioenfonds, gespaard op jouw naam. Ze wordt berekend op dezelfde vaste basis.`,
    fr: `Va dans votre propre fonds de pension privé, épargné à votre nom. Elle porte sur la même base fixe.`,
  },
  'f.tip.zdr': {
    en: `You pay your own health insurance, on the same fixed base.`,
    nl: `Je betaalt je ziekteverzekering zelf, op dezelfde vaste basis.`,
    fr: `Vous payez vous-même votre assurance maladie, sur la même base fixe.`,
  },
  'f.tip.cadre': {
    en: `Some people only pay into the state pension and have no private pension fund. They pay the whole 20% to the state pension, so the total is the same.`,
    nl: `Sommige mensen betalen alleen voor het staatspensioen en hebben geen privé-pensioenfonds. Zij betalen de hele 20% aan het staatspensioen, dus het totaal blijft gelijk.`,
    fr: `Certaines personnes ne cotisent qu'à la retraite publique, sans fonds de pension privé. Elles y versent les 20% entiers : le total ne change pas.`,
  },
  'f.tip.reg': {
    en: `The 50% tax cut in poorer areas is for salaries only. It does not lower a freelancer's own tax, but a partner with a salary can still get it.`,
    nl: `De belastingkorting van 50% in armere gebieden geldt alleen voor lonen. Ze verlaagt de belasting van een zelfstandige niet, maar een partner met een loon kan ze wel krijgen.`,
    fr: `La réduction de 50% dans les zones moins riches ne vaut que pour les salaires. Elle ne baisse pas l'impôt d'un indépendant, mais un conjoint salarié peut l'avoir.`,
  },
  'f.tip.doh': {
    en: `Your turnover minus the contributions you pay. Real business expenses would come off here too.`,
    nl: `Je omzet min de bijdragen die je betaalt. Echte beroepskosten zouden hier ook afgaan.`,
    fr: `Votre chiffre d'affaires moins les cotisations que vous payez. De vrais frais professionnels seraient aussi déduits ici.`,
  },
  'f.tip.net': {
    en: calc => `What you keep over the year${calc}: turnover minus contributions and income tax, plus child benefit if counted.`,
    nl: calc => `Wat je over het jaar overhoudt${calc}: omzet min bijdragen en inkomstenbelasting, plus kinderbijslag als die meetelt.`,
    fr: calc => `Ce que vous gardez sur l'année${calc} : chiffre d'affaires moins cotisations et impôt, plus allocations familiales si elles sont comptées.`,
  },


  // Tax components
  'comp.er': { en: `Health insurance, paid by the employer`, nl: `Ziekteverzekering, betaald door de werkgever`, fr: `Assurance maladie, payée par l'employeur` },
  'comp.mio1': { en: `State pension (pillar I, MIO I)`, nl: `Staatspensioen (pijler I, MIO I)`, fr: `Retraite publique (pilier I, MIO I)` },
  'comp.mio2': { en: `Private pension fund (pillar II, MIO II)`, nl: `Privé-pensioenfonds (pijler II, MIO II)`, fr: `Fonds de pension privé (pilier II, MIO II)` },
  'comp.pd': { en: `Income tax (porez na dohodak)`, nl: `Inkomstenbelasting (porez na dohodak)`, fr: `Impôt sur le revenu (porez na dohodak)` },
  'comp.dz': { en: `Child benefit (doplatak za djecu)`, nl: `Kinderbijslag (doplatak za djecu)`, fr: `Allocations familiales (doplatak za djecu)` },
  dzReceived: { en: `+ Child benefit, paid by HZMO`, nl: `+ Kinderbijslag, betaald door HZMO`, fr: `+ Allocations familiales, versées par le HZMO` },
  dzLost: {
    en: `Child benefit lost`,
    nl: `Verloren kinderbijslag`,
    fr: `Allocations familiales perdues`,
  },
  'comp.zmn': {
    en: `Benefits for low incomes`,
    nl: `Steun voor lage inkomens`,
    fr: `Aides aux bas revenus`,
  },
  zmnReceived: { en: `+ Benefits for low incomes, paid to the household`, nl: `+ Steun voor lage inkomens, betaald aan het gezin`, fr: `+ Aides aux bas revenus, versées au foyer` },
  zmnLost: { en: `Benefits your pay costs the household`, nl: `Steun die je loon het gezin kost`, fr: `Aides que votre salaire fait perdre au foyer` },
  'zmn.zmn': {
    en: `Guaranteed minimum`,
    nl: `Gegarandeerd minimum`,
    fr: `Minimum garanti`,
  },
  'zmn.home': {
    en: `Housing costs`,
    nl: `Woonkosten`,
    fr: `Frais de logement`,
  },
  'zmn.energy': {
    en: `Energy bills`,
    nl: `Energiefacturen`,
    fr: `Factures d'énergie`,
  },
  'tip.zmnNeed': {
    en: `Guaranteed minimum for your household, per month`,
    nl: `Gegarandeerd minimum voor je gezin, per maand`,
    fr: `Minimum garanti pour votre foyer, par mois`,
  },
  'tip.zmnCounted': {
    en: `Take-home pay that counts, per month`,
    nl: `Nettoloon dat meetelt, per maand`,
    fr: `Salaire net pris en compte, par mois`,
  },
  'tip.paToggle': {
    en: `Counts the guaranteed minimum (zajamčena minimalna naknada), which tops up very low pay, and child benefit. You have to ask for both. Untick it if you don't.`,
    nl: `Telt het gegarandeerde minimum (zajamčena minimalna naknada) mee, dat heel lage lonen aanvult, en de kinderbijslag. Je moet ze allebei aanvragen. Vink dit uit als je dat niet doet.`,
    fr: `Compte le minimum garanti (zajamčena minimalna naknada), qui complète les très bas salaires, et les allocations familiales. Il faut demander les deux. Décochez si vous ne le faites pas.`,
  },
  'tip.zmn': {
    en: (home, energy) => `The guaranteed minimum (zajamčena minimalna naknada) fills the gap between your household's take-home pay and a legal limit. With it, the city pays at least ${home} of the same amount for housing costs, and the State pays up to ${energy} a month of energy bills. Child benefit doesn't count as income here.`,
    nl: (home, energy) => `Het gegarandeerde minimum (zajamčena minimalna naknada) vult het nettoloon van je gezin aan tot een wettelijke grens. Wie het krijgt, krijgt van de stad ook minstens ${home} van datzelfde bedrag voor woonkosten, en van de staat tot ${energy} per maand voor energiefacturen. Kinderbijslag telt hier niet als inkomen.`,
    fr: (home, energy) => `Le minimum garanti (zajamčena minimalna naknada) complète le salaire net de votre foyer jusqu'à un plafond légal. Avec lui, la ville verse au moins ${home} du même montant pour les frais de logement, et l'État paie jusqu'à ${energy} par mois de factures d'énergie. Les allocations familiales ne comptent pas comme revenu ici.`,
  },
  'tip.dzMember': {
    en: `Net income per person`,
    nl: `Netto-inkomen per persoon`,
    fr: `Revenu net par personne`,
  },
  'tip.dzHome': {
    en: r => `Household benefit (${r} per child)`,
    nl: r => `Bijslag van het gezin (${r} per kind)`,
    fr: r => `Allocations du ménage (${r} par enfant)`,
  },
  'tip.dzWithout': {
    en: `Without your income`,
    nl: `Zonder jouw inkomen`,
    fr: `Sans vos revenus`,
  },
  'tip.dzYours': {
    en: `Your share for the year`,
    nl: `Jouw deel voor het jaar`,
    fr: `Votre part pour l'année`,
  },
  'bd.relief': { en: `State pension discount for low pay`, nl: `Korting staatspensioen voor lage lonen`, fr: `Remise retraite publique pour bas salaires` },
  'bd.doh': { en: `Income after contributions (dohodak)`, nl: `Inkomen na bijdragen (dohodak)`, fr: `Revenu après cotisations (dohodak)` },
  'bd.ded': { en: `Personal deduction (osobni odbitak)`, nl: `Persoonlijke aftrek (osobni odbitak)`, fr: `Abattement personnel (osobni odbitak)` },
  'bd.base': { en: `Tax base`, nl: `Belastbare grondslag`, fr: `Base imposable` },
  'bd.pdGross': { en: `Income tax`, nl: `Inkomstenbelasting`, fr: `Impôt sur le revenu` },
  'bd.youth': { en: `Youth tax cut`, nl: `Belastingkorting voor jongeren`, fr: `Réduction d'impôt jeunes` },
  'bd.area': { en: `Assisted-area tax cut (50%)`, nl: `Korting steungebied (50%)`, fr: `Réduction zone aidée (50%)` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries. Croatia has no 13th month by law. Many employers pay Christmas and holiday bonuses that are tax-free up to a limit; they are not counted here.`,
    nl: `12 maandlonen. Kroatië heeft geen wettelijke 13de maand. Veel werkgevers betalen kerst- en vakantiepremies die tot een grens belastingvrij zijn; die tellen hier niet mee.`,
    fr: `12 salaires mensuels. La Croatie n'a pas de 13e mois obligatoire. Beaucoup d'employeurs versent des primes de Noël et de vacances non imposées jusqu'à une limite ; elles ne sont pas comptées ici.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: max => `Couples don't file together: each partner is taxed on their own income. A partner who earns at most ${max} a year counts as someone you support, so 300 € a month more of your income is free of tax. This works the other way too: if you earn more than ${max}, your partner loses it. The tax break for children can go to either parent, and this page gives it to whoever saves the most. Your tax here = the household's tax with your income − the household's tax without it.`,
    nl: max => `Koppels doen geen gezamenlijke aangifte: elke partner wordt belast op het eigen inkomen. Een partner die hoogstens ${max} per jaar verdient, telt als iemand die je onderhoudt, dus is € 300 per maand extra van je inkomen vrij van belasting. Dat werkt ook omgekeerd: verdien jij meer dan ${max}, dan verliest je partner dat voordeel. Het voordeel voor kinderen kan naar elke ouder, en deze pagina geeft het aan wie er het meest mee bespaart. Jouw belasting hier = de belasting van het gezin met jouw inkomen − zonder jouw inkomen.`,
    fr: max => `Les couples ne déclarent pas ensemble : chacun est imposé sur ses revenus. Un conjoint qui gagne au plus ${max} par an compte comme personne à votre charge : 300 € de plus par mois de vos revenus sont alors sans impôt. Cela marche aussi dans l'autre sens : si vous gagnez plus de ${max}, votre conjoint perd cet avantage. L'avantage pour enfants peut aller à l'un ou l'autre parent, et cette page le donne à celui qui économise le plus. Votre impôt ici = l'impôt du ménage avec vos revenus − sans vos revenus.`,
  },
  'tip.cadre': {
    en: `Some workers only pay into the state pension and have no private pension fund (mostly people who were over 50 in 2002, or who left the private fund). They pay the whole 20% to the state pension. The discount for low pay then applies to all 20%.`,
    nl: `Sommige werknemers betalen alleen voor het staatspensioen en hebben geen privé-pensioenfonds (vooral wie in 2002 ouder was dan 50, of wie uit het privéfonds stapte). Zij betalen de hele 20% aan het staatspensioen. De korting voor lage lonen geldt dan op de volle 20%.`,
    fr: `Certains salariés ne cotisent qu'à la retraite publique, sans fonds de pension privé (surtout ceux qui avaient plus de 50 ans en 2002, ou qui ont quitté le fonds privé). Ils versent les 20% entiers à la retraite publique. La remise pour bas salaires s'applique alors aux 20%.`,
  },
  'tip.dzToggle': {
    en: cap => `Child benefit is paid by the pension office (HZMO) for children until they finish school. You get it if, the year before, the household's net income was at most ${cap} a month per person. The amount drops in steps as income goes up, so a raise can make you lose part of it.`,
    nl: cap => `De kinderbijslag wordt betaald door de pensioendienst (HZMO) voor kinderen tot ze klaar zijn met school. Je krijgt ze als het netto-inkomen van het gezin het jaar ervoor hoogstens ${cap} per maand per persoon was. Het bedrag daalt in stappen als het inkomen stijgt, dus door een opslag kun je een deel ervan verliezen.`,
    fr: cap => `Les allocations familiales sont versées par la caisse de retraite (HZMO) pour les enfants jusqu'à la fin de leur scolarité. Vous y avez droit si, l'année d'avant, le revenu net du ménage était au plus de ${cap} par mois et par personne. Le montant baisse par paliers quand le revenu monte : une augmentation peut vous en faire perdre une partie.`,
  },
  'tip.pdRule': {
    en: `Since 2024, each city and town sets its own two income tax rates, within limits: towns 15 to 20% and 25 to 30%, cities up to 21% and 31%, large cities and regional capitals up to 22% and 32%, Zagreb up to 23% and 33%. If a city decided nothing, 20% and 30% apply. Pick your city above, or set the lower rate here; the higher one is then 10 points more.`,
    nl: `Sinds 2024 bepaalt elke stad en gemeente haar eigen twee tarieven voor inkomstenbelasting, binnen grenzen: gemeenten 15 tot 20% en 25 tot 30%, steden tot 21% en 31%, grote steden en provinciehoofdsteden tot 22% en 32%, Zagreb tot 23% en 33%. Besliste een stad niets, dan gelden 20% en 30%. Kies je stad hierboven, of stel hier het lage tarief in; het hoge is dan 10 punten meer.`,
    fr: `Depuis 2024, chaque ville et commune fixe ses deux taux d'impôt sur le revenu, dans des limites : communes de 15 à 20% et de 25 à 30%, villes jusqu'à 21% et 31%, grandes villes et chefs-lieux de région jusqu'à 22% et 32%, Zagreb jusqu'à 23% et 33%. Si une ville n'a rien décidé, 20% et 30% s'appliquent. Choisissez votre ville ci-dessus, ou réglez ici le taux bas ; le taux haut est alors 10 points de plus.`,
  },
  'tip.size': {
    en: `Up to the year you turn 25, you pay no income tax at the lower rate on your salary. From 26 to 30 you pay half. The whole year in which you reach that age counts. Tax at the higher rate is not reduced.`,
    nl: `Tot het jaar waarin je 25 wordt, betaal je geen inkomstenbelasting aan het lage tarief op je loon. Van 26 tot 30 betaal je de helft. Het hele jaar waarin je die leeftijd bereikt, telt mee. Belasting aan het hoge tarief wordt niet verlaagd.`,
    fr: `Jusqu'à l'année de vos 25 ans, vous ne payez pas l'impôt au taux bas sur votre salaire. De 26 à 30 ans, vous en payez la moitié. Toute l'année où vous atteignez cet âge compte. L'impôt au taux haut n'est pas réduit.`,
  },
  'tip.reg': {
    en: `If you live in one of the poorest areas (group I: the least developed quarter of towns and cities, NN 3/2024) or in the city of Vukovar, you pay half the income tax on your salary. Picking your town sets this for you.`,
    nl: `Woon je in een van de armste gebieden (groep I: het minst ontwikkelde kwart van de steden en gemeenten, NN 3/2024) of in de stad Vukovar, dan betaal je de helft van de inkomstenbelasting op je loon. Als je je gemeente kiest, wordt dit voor je ingesteld.`,
    fr: `Si vous habitez une des zones les moins riches (groupe I : le quart le moins développé des villes et communes, NN 3/2024) ou la ville de Vukovar, vous payez la moitié de l'impôt sur votre salaire. Choisir votre commune règle cela pour vous.`,
  },
  'tip.costShort': { en: `Your gross salary plus the health contribution your employer pays on top.`, nl: `Je brutoloon plus de gezondheidsbijdrage die je werkgever erbovenop betaalt.`, fr: `Votre salaire brut plus la cotisation santé que votre employeur paie en plus.` },
  'tip.er': {
    en: `Health insurance of 16.5% on all your gross pay, with no upper limit. Your employer pays it on top of your salary. Since 2019 it is the only thing employers pay on top.`,
    nl: `Ziekteverzekering van 16,5% op je hele brutoloon, zonder bovengrens. Je werkgever betaalt ze bovenop je loon. Sinds 2019 is dat het enige wat werkgevers erbovenop betalen.`,
    fr: `Assurance maladie de 16,5% sur tout votre salaire brut, sans limite. Votre employeur la paie en plus de votre salaire. Depuis 2019, c'est la seule chose que les employeurs paient en plus.`,
  },
  'tip.mio1': {
    en: (cap, full, lo, hi) => `15% of your gross pay goes to the state pension, on pay up to ${cap} a month. If you earn up to ${lo} a month, ${full} of your pay is skipped. Between ${lo} and ${hi}, the skipped amount shrinks to zero.`,
    nl: (cap, full, lo, hi) => `15% van je brutoloon gaat naar het staatspensioen, op loon tot ${cap} per maand. Verdien je tot ${lo} per maand, dan wordt ${full} van je loon overgeslagen. Tussen ${lo} en ${hi} krimpt het overgeslagen bedrag tot nul.`,
    fr: (cap, full, lo, hi) => `15% de votre salaire brut vont à la retraite publique, sur la paie jusqu'à ${cap} par mois. Si vous gagnez jusqu'à ${lo} par mois, ${full} de votre salaire ne sont pas comptés. Entre ${lo} et ${hi}, ce montant non compté diminue jusqu'à zéro.`,
  },
  'tip.base': { en: `Gross pay, capped`, nl: `Brutoloon, begrensd`, fr: `Salaire brut, plafonné` },
  'tip.relief': {
    en: (full, lo, hi) => `${full} a month if you earn up to ${lo}, then 0.5 × (${hi} − your monthly gross pay). It only lowers the state pension contribution, and your future pension is still based on your full pay.`,
    nl: (full, lo, hi) => `${full} per maand als je tot ${lo} verdient, daarna 0,5 × (${hi} − je bruto maandloon). Het verlaagt alleen de bijdrage voor het staatspensioen, en je latere pensioen wordt nog altijd op je volle loon berekend.`,
    fr: (full, lo, hi) => `${full} par mois si vous gagnez jusqu'à ${lo}, puis 0,5 × (${hi} − votre brut mensuel). Cela ne réduit que la cotisation à la retraite publique, et votre future retraite reste calculée sur tout votre salaire.`,
  },
  'tip.mio2': {
    en: cap => `5% of your gross pay goes into your own private pension fund, saved in your name, on pay up to ${cap} a month. There is no discount for low pay.`,
    nl: cap => `5% van je brutoloon gaat naar je eigen privé-pensioenfonds, gespaard op jouw naam, op loon tot ${cap} per maand. Er is geen korting voor lage lonen.`,
    fr: cap => `5% de votre salaire brut vont dans votre propre fonds de pension privé, épargnés à votre nom, sur la paie jusqu'à ${cap} par mois. Il n'y a pas de remise pour bas salaires.`,
  },
  'tip.doh': {
    en: `Gross pay minus pension contributions. Income tax is worked out from this.`,
    nl: `Brutoloon min pensioenbijdragen. De inkomstenbelasting wordt hiervan berekend.`,
    fr: `Salaire brut moins cotisations retraite. L'impôt sur le revenu est calculé à partir de là.`,
  },
  'tip.ded': {
    en: (basic, dep) => `Everyone pays no tax on the first ${basic} a month. Each person you support adds a share of that: 0.5 for a partner or other family member earning at most ${dep} a year; 0.5, 0.7, 1.0, 1.4, 1.9 … for the 1st, 2nd, 3rd, 4th, 5th child.`,
    nl: (basic, dep) => `Iedereen betaalt geen belasting op de eerste ${basic} per maand. Elke persoon die je onderhoudt, voegt daar een deel van toe: 0,5 voor een partner of ander gezinslid die hoogstens ${dep} per jaar verdient; 0,5, 0,7, 1,0, 1,4, 1,9 … voor het 1e, 2e, 3e, 4e, 5e kind.`,
    fr: (basic, dep) => `Chacun ne paie pas d'impôt sur les ${basic} premiers euros par mois. Chaque personne à votre charge ajoute une part de ce montant : 0,5 pour un conjoint ou autre membre de la famille gagnant au plus ${dep} par an ; 0,5, 0,7, 1,0, 1,4, 1,9 … pour le 1er, 2e, 3e, 4e, 5e enfant.`,
  },
  'tip.dedBasic': { en: `Basic deduction (600 € × 12)`, nl: `Basisaftrek (€ 600 × 12)`, fr: `Abattement de base (600 € × 12)` },
  'tip.dedKids': { en: n => `Children (${n})`, nl: n => `Kinderen (${n})`, fr: n => `Enfants (${n})` },
  'tip.dedDep': { en: `Dependent partner`, nl: `Partner ten laste`, fr: `Conjoint à charge` },
  'tip.dedPartner': { en: `Children's deduction used by your partner`, nl: `Kinderaftrek gebruikt door je partner`, fr: `Déduction enfants utilisée par votre conjoint` },
  'tip.baseTxt': {
    en: thr => `Income after contributions minus your tax-free amount. The lower rate applies up to ${thr} a year, the higher rate above that.`,
    nl: thr => `Inkomen na bijdragen min je belastingvrije bedrag. Het lage tarief geldt tot ${thr} per jaar, het hoge daarboven.`,
    fr: thr => `Revenu après cotisations moins votre montant libre d'impôt. Le taux bas s'applique jusqu'à ${thr} par an, le taux haut au-delà.`,
  },
  'tip.pdShort': {
    en: `Your city's lower rate on taxable income up to 60 000 € a year and its higher rate above that, minus the cuts for young people and poorer areas.`,
    nl: `Het lage tarief van je stad op het belastbaar inkomen tot € 60.000 per jaar en het hoge daarboven, min de kortingen voor jongeren en armere gebieden.`,
    fr: `Le taux bas de votre ville sur le revenu imposable jusqu'à 60 000 € par an et son taux haut au-delà, moins les réductions pour les jeunes et les zones moins riches.`,
  },
  'tip.pd': {
    en: (name, lo, hi, thr) => `${name ? name + ': ' : ''}${lo} on taxable income up to ${thr} a year, ${hi} above that. The tax goes to the city or town where you live.`,
    nl: (name, lo, hi, thr) => `${name ? name + ': ' : ''}${lo} op belastbaar inkomen tot ${thr} per jaar, ${hi} daarboven. De belasting gaat naar de stad of gemeente waar je woont.`,
    fr: (name, lo, hi, thr) => `${name ? name + ' : ' : ''}${lo} sur le revenu imposable jusqu'à ${thr} par an, ${hi} au-delà. L'impôt va à la ville ou commune où vous habitez.`,
  },
  'tip.pdPartner': { en: `Change in your partner's tax`, nl: `Verschil in de belasting van je partner`, fr: `Variation de l'impôt de votre conjoint` },
  'tip.dz': {
    en: (base, cap, max, min, extra) => `It depends on the household's net income per person per month. Up to 20% of a reference amount set in the state budget (${base}), you get 14% of it per child (${max}). Then 12.5%, 11%, 9% and 7% (${min}) up to ${cap}; nothing above that. Plus ${extra} for the 3rd and 4th child. If your partner also earns, your share = what the household gets with your income − without it, so your work can cost part of it.`,
    nl: (base, cap, max, min, extra) => `Het hangt af van het netto-inkomen van het gezin per persoon per maand. Tot 20% van een referentiebedrag uit de staatsbegroting (${base}) krijg je 14% ervan per kind (${max}). Daarna 12,5%, 11%, 9% en 7% (${min}) tot ${cap}; daarboven niets. Plus ${extra} voor het 3e en 4e kind. Verdient je partner ook, dan is jouw deel = wat het gezin krijgt met jouw inkomen − zonder, dus je werk kan een deel ervan kosten.`,
    fr: (base, cap, max, min, extra) => `Cela dépend du revenu net du ménage par personne et par mois. Jusqu'à 20% d'un montant de référence fixé dans le budget de l'État (${base}), vous recevez 14% de celui-ci par enfant (${max}). Puis 12,5%, 11%, 9% et 7% (${min}) jusqu'à ${cap} ; rien au-delà. Plus ${extra} pour le 3e et le 4e enfant. Si votre conjoint gagne aussi, votre part = ce que touche le ménage avec vos revenus − sans, donc votre travail peut en coûter une partie.`,
  },
  'tip.vatM': {
    en: `Restaurants, hotels and some food have 13% VAT, bread, milk, books and medicine 5%, and things like rent have none. We don't count those, so the real VAT you pay is probably lower than this.`,
    nl: `Restaurants, hotels en sommige voeding hebben 13% btw, brood, melk, boeken en geneesmiddelen 5%, en zaken zoals huur hebben geen btw. Dat rekenen we niet mee, dus de echte btw die je betaalt, ligt waarschijnlijk lager.`,
    fr: `Les restaurants, hôtels et certains aliments ont 13% de TVA, le pain, le lait, les livres et les médicaments 5%, et des choses comme le loyer n'en ont pas. Nous ne les comptons pas : la TVA réelle que vous payez est donc sans doute plus basse.`,
  },
  'tip.net': {
    en: calc => `What reaches your bank account over the year${calc}. Gross pay minus pension contributions minus income tax, plus child benefit if counted.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Brutoloon min pensioenbijdragen min inkomstenbelasting, plus kinderbijslag als die meetelt.`,
    fr: calc => `Ce qui arrive sur votre compte en banque sur l'année${calc}. Salaire brut moins cotisations retraite moins impôt, plus allocations familiales si elles sont comptées.`,
  },

  // Rules used
  refEyebrow: {
    en: `Rules used · income year 2026`,
    nl: `Gebruikte regels · inkomstenjaar 2026`,
    fr: `Règles utilisées · revenus 2026`,
  },
  'ref.contrib': {
    en: { h: `1 · Contributions`, li: [
      `You pay: state pension <span class="num">15%</span> and private pension fund <span class="num">5%</span>, on pay up to <span class="num">11 958 €</span> a month (143 496 € a year).`,
      `Discount for low pay on the state pension: 300 € of pay skipped up to 700 € gross a month, then 0.5 × (1 300 € − gross pay).`,
      `Your employer pays: health insurance <span class="num">16.5%</span> on all pay, no upper limit.`,
    ] },
    nl: { h: `1 · Bijdragen`, li: [
      `Jij betaalt: staatspensioen <span class="num">15%</span> en privé-pensioenfonds <span class="num">5%</span>, op loon tot <span class="num">€ 11.958</span> per maand (€ 143.496 per jaar).`,
      `Korting voor lage lonen op het staatspensioen: € 300 van het loon overgeslagen tot € 700 bruto per maand, daarna 0,5 × (€ 1.300 − brutoloon).`,
      `Je werkgever betaalt: ziekteverzekering <span class="num">16,5%</span> op het hele loon, zonder bovengrens.`,
    ] },
    fr: { h: `1 · Cotisations`, li: [
      `Vous payez : retraite publique <span class="num">15%</span> et fonds de pension privé <span class="num">5%</span>, sur la paie jusqu'à <span class="num">11 958 €</span> par mois (143 496 € par an).`,
      `Remise bas salaires sur la retraite publique : 300 € de salaire non comptés jusqu'à 700 € brut par mois, puis 0,5 × (1 300 € − brut).`,
      `Votre employeur paie : assurance maladie <span class="num">16,5%</span> sur toute la paie, sans limite.`,
    ] },
  },
  'ref.tax': {
    en: br => ({ h: `2 · Income tax`, li: [
      `Taxable income = gross pay − pension contributions − tax-free amount. Standard rates on yearly taxable income, used where the city decided nothing. Each rate only applies to the slice of income in its step:${br}`,
      `Cities and towns set their own: lower rate <span class="num">15%</span> to <span class="num">23%</span>, higher rate <span class="num">25%</span> to <span class="num">33%</span>. The rates of all 556 come from the Tax Administration's 2026 table.`,
      `Young people pay less tax at the lower rate: nothing up to 25, half from 26 to 30. Poorest areas (group I) and Vukovar: half of what is left.`,
    ] }),
    nl: br => ({ h: `2 · Inkomstenbelasting`, li: [
      `Belastbaar inkomen = brutoloon − pensioenbijdragen − belastingvrij bedrag. Standaardtarieven op het jaarlijkse belastbaar inkomen, gebruikt waar de stad niets besliste. Elk tarief geldt alleen voor het stuk inkomen in die stap:${br}`,
      `Steden en gemeenten bepalen hun eigen: laag tarief <span class="num">15%</span> tot <span class="num">23%</span>, hoog tarief <span class="num">25%</span> tot <span class="num">33%</span>. De tarieven van alle 556 komen uit de tabel 2026 van de belastingdienst.`,
      `Jongeren betalen minder belasting aan het lage tarief: niets tot 25, de helft van 26 tot 30. Armste gebieden (groep I) en Vukovar: de helft van wat overblijft.`,
    ] }),
    fr: br => ({ h: `2 · Impôt sur le revenu`, li: [
      `Revenu imposable = salaire brut − cotisations retraite − montant libre d'impôt. Taux standard sur le revenu imposable annuel, utilisés là où la ville n'a rien décidé. Chaque taux ne touche que la part du revenu dans son palier :${br}`,
      `Villes et communes fixent les leurs : taux bas de <span class="num">15%</span> à <span class="num">23%</span>, taux haut de <span class="num">25%</span> à <span class="num">33%</span>. Les taux des 556 viennent du tableau 2026 de l'administration fiscale.`,
      `Les jeunes paient moins d'impôt au taux bas : rien jusqu'à 25 ans, la moitié de 26 à 30 ans. Zones les moins riches (groupe I) et Vukovar : la moitié de ce qui reste.`,
    ] }),
  },
  'ref.ded': {
    en: { h: `3 · Tax-free amount`, li: [
      `<span class="num">600 €</span> a month (7 200 € a year) of your income is not taxed, for everyone.`,
      `Children add 0.5, 0.7, 1.0, 1.4, 1.9, 2.5, 3.2, 4.0, 4.9 × 600 € for the 1st to 9th child. A partner you support adds 0.5 × 600 € if they earn at most 3 600 € a year.`,
    ] },
    nl: { h: `3 · Belastingvrij bedrag`, li: [
      `<span class="num">€ 600</span> per maand (€ 7.200 per jaar) van je inkomen wordt niet belast, voor iedereen.`,
      `Kinderen voegen 0,5, 0,7, 1,0, 1,4, 1,9, 2,5, 3,2, 4,0, 4,9 × € 600 toe voor het 1e tot 9e kind. Een partner die je onderhoudt, voegt 0,5 × € 600 toe als die hoogstens € 3.600 per jaar verdient.`,
    ] },
    fr: { h: `3 · Montant libre d'impôt`, li: [
      `<span class="num">600 €</span> par mois (7 200 € par an) de votre revenu ne sont pas imposés, pour tous.`,
      `Les enfants ajoutent 0,5, 0,7, 1,0, 1,4, 1,9, 2,5, 3,2, 4,0, 4,9 × 600 € du 1er au 9e enfant. Un conjoint à charge ajoute 0,5 × 600 € s'il gagne au plus 3 600 € par an.`,
    ] },
  },
  'ref.dz': {
    en: { h: `4 · Child benefit`, li: [
      `Reference amount from the state budget: <span class="num">441.44 €</span>. Per child you get 14%, 12.5%, 11%, 9% or 7% of it, if the household's net income per person is up to 20%, 40%, 60%, 100% or 140% of it a month.`,
      `Plus <span class="num">66.36 €</span> for the 3rd and the 4th child.`,
    ] },
    nl: { h: `4 · Kinderbijslag`, li: [
      `Referentiebedrag uit de staatsbegroting: <span class="num">€ 441,44</span>. Per kind krijg je 14%, 12,5%, 11%, 9% of 7% ervan, als het netto-inkomen van het gezin per persoon tot 20%, 40%, 60%, 100% of 140% ervan per maand is.`,
      `Plus <span class="num">€ 66,36</span> voor het 3e en het 4e kind.`,
    ] },
    fr: { h: `4 · Allocations familiales`, li: [
      `Montant de référence du budget de l'État : <span class="num">441,44 €</span>. Par enfant, vous recevez 14%, 12,5%, 11%, 9% ou 7% de celui-ci, si le revenu net du ménage par personne va jusqu'à 20%, 40%, 60%, 100% ou 140% de celui-ci par mois.`,
      `Plus <span class="num">66,36 €</span> pour le 3e et le 4e enfant.`,
    ] },
  },
  'ref.zmn': {
    en: { h: `5 · Benefits for low incomes`, li: [
      `Guaranteed minimum per month, with take-home pay taken off in full: <span class="num">170 €</span> for one adult, <span class="num">442 €</span> for a single parent with 1 child, <span class="num">637.50 €</span> with 2 children, <span class="num">561 €</span> for a couple with 2 children.`,
      `On top: at least <span class="num">30%</span> of the amount paid for housing costs, and up to <span class="num">70 €</span> a month for energy bills until 31 March 2027.`,
    ] },
    nl: { h: `5 · Steun voor lage inkomens`, li: [
      `Gegarandeerd minimum per maand, waar het nettoloon volledig van afgaat: <span class="num">€ 170</span> voor één volwassene, <span class="num">€ 442</span> voor een alleenstaande ouder met 1 kind, <span class="num">€ 637,50</span> met 2 kinderen, <span class="num">€ 561</span> voor een koppel met 2 kinderen.`,
      `Daarbovenop: minstens <span class="num">30%</span> van het uitbetaalde bedrag voor woonkosten, en tot <span class="num">€ 70</span> per maand voor energiefacturen tot 31 maart 2027.`,
    ] },
    fr: { h: `5 · Aides aux bas revenus`, li: [
      `Minimum garanti par mois, dont le salaire net est déduit en entier : <span class="num">170 €</span> pour un adulte, <span class="num">442 €</span> pour un parent seul avec 1 enfant, <span class="num">637,50 €</span> avec 2 enfants, <span class="num">561 €</span> pour un couple avec 2 enfants.`,
      `En plus : au moins <span class="num">30%</span> du montant versé pour le logement, et jusqu'à <span class="num">70 €</span> par mois pour les factures d'énergie jusqu'au 31 mars 2027.`,
    ] },
  },
  'ref.vat': {
    en: { h: `6 · VAT on spending`, li: [
      `VAT is the tax hidden in shop prices. Normal rate <span class="num">25%</span>, counted here as if you spent all your net pay. Move the slider to try other rates.`,
      `The VAT part of a price = price × r / (100 + r). At 25%, that's 25 / 125 = <span class="num">20%</span> of what you pay.`,
    ] },
    nl: { h: `6 · Btw op uitgaven`, li: [
      `Btw is de belasting die in winkelprijzen zit. Normaal tarief <span class="num">25%</span>, hier gerekend alsof je je hele nettoloon uitgeeft. Verschuif de schuifregelaar om andere tarieven te proberen.`,
      `Het btw-deel van een prijs = prijs × r / (100 + r). Bij 25% is dat 25 / 125 = <span class="num">20%</span> van wat je betaalt.`,
    ] },
    fr: { h: `6 · TVA sur les dépenses`, li: [
      `La TVA est la taxe cachée dans les prix. Taux normal <span class="num">25%</span>, compté ici comme si vous dépensiez tout votre salaire net. Bougez le curseur pour essayer d'autres taux.`,
      `La part de TVA dans un prix = prix × r / (100 + r). À 25%, cela fait 25 / 125 = <span class="num">20%</span> de ce que vous payez.`,
    ] },
  },
  'ref.fl': {
    en: { h: `7 · Freelancers`, li: [
      `Contributions are <span class="num">36.5%</span> of a fixed base: <span class="num">797.20 €</span> a month in the flat-rate scheme (290.98 €), <span class="num">1 295.45 €</span> with accounts (472.84 €).`,
      `Flat-rate scheme: <span class="num">12%</span> tax on 15% of the top of your turnover band, from <span class="num">203.40 €</span> a year (up to 11 300 €) to <span class="num">1 080 €</span> (up to 60 000 €).`,
      `With accounts: your city's rates on turnover − expenses − contributions − tax-free amount.`,
    ] },
    nl: { h: `7 · Zelfstandigen`, li: [
      `De bijdragen zijn <span class="num">36,5%</span> van een vaste basis: <span class="num">€ 797,20</span> per maand in het forfaitaire stelsel (€ 290,98), <span class="num">€ 1.295,45</span> met boekhouding (€ 472,84).`,
      `Forfaitair stelsel: <span class="num">12%</span> belasting op 15% van de bovengrens van je omzetschijf, van <span class="num">€ 203,40</span> per jaar (tot € 11.300) tot <span class="num">€ 1.080</span> (tot € 60.000).`,
      `Met boekhouding: de tarieven van je stad op omzet − kosten − bijdragen − belastingvrij bedrag.`,
    ] },
    fr: { h: `7 · Indépendants`, li: [
      `Les cotisations sont de <span class="num">36,5%</span> d'une base fixe : <span class="num">797,20 €</span> par mois au forfait (290,98 €), <span class="num">1 295,45 €</span> avec comptabilité (472,84 €).`,
      `Forfait : <span class="num">12%</span> d'impôt sur 15% du haut de votre tranche de chiffre d'affaires, de <span class="num">203,40 €</span> par an (jusqu'à 11 300 €) à <span class="num">1 080 €</span> (jusqu'à 60 000 €).`,
      `Avec comptabilité : les taux de votre ville sur chiffre d'affaires − frais − cotisations − montant libre d'impôt.`,
    ] },
  },
  'ref.minister': {
    en: { h: `8 · Officials`, li: [
      `Base of <span class="num">947.18 €</span> a month × 9.30 for the President, 7.86 for the Prime Minister and the Speaker, 7.14 for a deputy Prime Minister, 6.42 for a minister, 5.27 for an MP. Plus 0.5% per year of work, up to 20%.`,
      `Taxed like salaries; the State pays the health contribution on them.`,
    ] },
    nl: { h: `8 · Ambtsdragers`, li: [
      `Basis van <span class="num">€ 947,18</span> per maand × 9,30 voor de president, 7,86 voor de premier en de parlementsvoorzitter, 7,14 voor een vicepremier, 6,42 voor een minister, 5,27 voor een parlementslid. Plus 0,5% per gewerkt jaar, tot 20%.`,
      `Belast als lonen; de staat betaalt er de gezondheidsbijdrage op.`,
    ] },
    fr: { h: `8 · Responsables publics`, li: [
      `Base de <span class="num">947,18 €</span> par mois × 9,30 pour le président, 7,86 pour le Premier ministre et le président du Parlement, 7,14 pour un vice-Premier ministre, 6,42 pour un ministre, 5,27 pour un député. Plus 0,5% par année de travail, jusqu'à 20%.`,
      `Imposés comme des salaires ; l'État paie la cotisation santé dessus.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Tax-free extras (Christmas bonus, meal and travel money), the tax cut for Croatians coming back from abroad, tax breaks for disability, voluntary private pension savings, lower kindergarten fees, other income and the yearly tax return.`,
      `Child benefit is really based on last year's income; here we use this year's. `,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Belastingvrije extra's (kerstpremie, maaltijd- en reisgeld), de belastingkorting voor Kroaten die uit het buitenland terugkeren, belastingvoordelen bij handicap, vrijwillig privé-pensioensparen, lagere prijzen voor kinderopvang, ander inkomen en de jaarlijkse aangifte.`,
      `Kinderbijslag hangt eigenlijk af van het inkomen van vorig jaar; hier gebruiken we dat van dit jaar.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Les extras non imposés (prime de Noël, indemnités de repas et de transport), la baisse d'impôt pour les Croates qui reviennent de l'étranger, les avantages liés au handicap, l'épargne retraite privée volontaire, les tarifs réduits des crèches et maternelles, les autres revenus et la déclaration annuelle.`,
      `Les allocations familiales se calculent en réalité sur les revenus de l'année précédente ; ici sur ceux de l'année.`,
    ] },
  },

  inheritLink: {
    en: `Inheritance tax in Croatia: 4%, close family exempt →`,
    nl: `Erfbelasting in Kroatië: 4%, naaste familie vrijgesteld →`,
    fr: `Droits de succession en Croatie : 4%, famille proche exonérée →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your payslip and the Tax Administration's yearly assessment decide.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je loonstrook en de jaarlijkse aanslag van de belastingdienst zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seuls votre fiche de paie et le calcul annuel de l'administration fiscale font foi.`,
  },

  'src.zpd': { en: `Income Tax Act (zakon.hr)`, nl: `Wet op de inkomstenbelasting (zakon.hr)`, fr: `Loi sur l'impôt sur le revenu (zakon.hr)` },
  'src.rates': { en: `Tax Administration: income tax rates by city 2026`, nl: `Belastingdienst: tarieven per stad 2026`, fr: `Administration fiscale : taux par ville 2026` },
  'src.groups': { en: `Development groups of local units (NN 3/2024)`, nl: `Ontwikkelingsgroepen van lokale besturen (NN 3/2024)`, fr: `Groupes de développement des collectivités (NN 3/2024)` },
  'src.doprinosi': { en: `Contributions Act (zakon.hr)`, nl: `Wet op de bijdragen (zakon.hr)`, fr: `Loi sur les cotisations (zakon.hr)` },
  'src.bases': { en: `Contribution bases for 2026 (NN 150/25)`, nl: `Grondslagen voor bijdragen 2026 (NN 150/25)`, fr: `Bases de cotisations 2026 (NN 150/25)` },
  'src.relief': { en: `Government: 2024 tax changes and pillar I relief`, nl: `Regering: belastingwijzigingen 2024 en korting pijler I`, fr: `Gouvernement : réforme fiscale 2024 et allègement pilier I` },
  'src.zmn': { en: `Social Welfare Act (zakon.hr)`, nl: `Wet op de sociale bijstand (zakon.hr)`, fr: `Loi sur l'aide sociale (zakon.hr)` },
  'src.zmnBase': { en: `NN 5/26: base of the guaranteed minimum 2026`, nl: `NN 5/26: basis van het gegarandeerde minimum 2026`, fr: `NN 5/26 : base du minimum garanti 2026` },
  'src.zmnEx': { en: `Government: examples for 2026`, nl: `Regering: voorbeelden voor 2026`, fr: `Gouvernement : exemples pour 2026` },
  'src.energy': { en: `NN 101/26: help with energy bills`, nl: `NN 101/26: hulp voor energiefacturen`, fr: `NN 101/26 : aide pour les factures d'énergie` },
  'src.dz': { en: `Child Benefit Act (zakon.hr)`, nl: `Wet op de kinderbijslag (zakon.hr)`, fr: `Loi sur les allocations familiales (zakon.hr)` },
  'src.minWage': {
    en: `Minimum wage decree for 2026 (NN 132/25)`,
    nl: `Besluit minimumloon 2026 (NN 132/25)`,
    fr: `Décret sur le salaire minimum 2026 (NN 132/25)`,
  },
  'src.vat': { en: `PwC: Croatia, VAT and other taxes`, nl: `PwC: Kroatië, btw en andere belastingen`, fr: `PwC : Croatie, TVA et autres impôts` },
  'src.govPay': {
    en: `Act on the rights of state officials: pay coefficients (zakon.hr)`,
    nl: `Wet op de rechten van ambtsdragers: looncoëfficiënten (zakon.hr)`,
    fr: `Loi sur les droits des dignitaires : coefficients de paie (zakon.hr)`,
  },
  'src.govBase': {
    en: `Base amount for officials' pay (NN 88/24)`,
    nl: `Basisbedrag voor het loon van ambtsdragers (NN 88/24)`,
    fr: `Montant de base de la paie des dignitaires (NN 88/24)`,
  },
  'src.pausal': {
    en: `Tax Administration: guide for flat-rate sole traders`,
    nl: `Belastingdienst: gids voor het forfaitaire stelsel`,
    fr: `Administration fiscale : guide du régime forfaitaire`,
  },
  'src.dzBase': {
    en: `RRiF: child benefit in 2026`,
    nl: `RRiF: kinderbijslag in 2026`,
    fr: `RRiF : allocations familiales en 2026`,
  },
  'src.wages': {
    en: `Average wage January to August 2026 (NN 136/26)`,
    nl: `Gemiddeld loon januari tot augustus 2026 (NN 136/26)`,
    fr: `Salaire moyen janvier à août 2026 (NN 136/26)`,
  },
  'src.median': {
    en: `Statistics office: wages in June 2026, with the median`,
    nl: `Statistiekbureau: lonen in juni 2026, met de mediaan`,
    fr: `Office statistique : salaires de juin 2026, avec la médiane`,
  },

  'gap.next': {
    en: `From 2027: the minimum wage becomes 1 130 €, some towns change their rates, and flat-rate freelancers pay more tax and contributions above 40 000 € of turnover (tax of 1 800 € or 3 240 € a year instead of 900 € or 1 080 €).`,
    nl: `Vanaf 2027: het minimumloon wordt € 1.130, sommige gemeenten wijzigen hun tarieven, en zelfstandigen in het forfait betalen meer belasting en bijdragen boven € 40.000 omzet (€ 1.800 of € 3.240 belasting per jaar in plaats van € 900 of € 1.080).`,
    fr: `À partir de 2027 : le salaire minimum passe à 1 130 €, certaines communes changent leurs taux, et les indépendants au forfait paient plus d'impôt et de cotisations au-delà de 40 000 € de chiffre d'affaires (1 800 € ou 3 240 € d'impôt par an au lieu de 900 € ou 1 080 €).`,
  },
  'gap.polBase': {
    en: `Officials' pay uses the 947.18 € base of July 2024. We found no newer decision for them, while civil servants got a raise in 2026.`,
    nl: `Voor het loon van ambtsdragers gebruiken we de basis van € 947,18 van juli 2024. We vonden geen nieuwer besluit voor hen, terwijl ambtenaren in 2026 wel opslag kregen.`,
    fr: `La paie des responsables utilise la base de 947,18 € de juillet 2024. Nous n'avons pas trouvé de décision plus récente pour eux, alors que les fonctionnaires ont été augmentés en 2026.`,
  },
  'gap.flScope': {
    en: `Free professions such as lawyers pay contributions on a higher base (2 192.30 € a month) and have no button here. A freelance job next to a normal job, or a sole trader who pays company tax, follows other rules.`,
    nl: `Vrije beroepen zoals advocaten betalen bijdragen op een hogere basis (€ 2.192,30 per maand) en hebben hier geen knop. Voor een zaak naast een gewone job, of een zelfstandige die vennootschapsbelasting betaalt, gelden andere regels.`,
    fr: `Les professions libérales comme les avocats cotisent sur une base plus élevée (2 192,30 € par mois) et n'ont pas de bouton ici. Une activité à côté d'un emploi, ou un indépendant à l'impôt des sociétés, suit d'autres règles.`,
  },
  'gap.flCosts': {
    en: `Freelancers: business expenses, chamber of trades fees and an accountant are not counted. We count a full year of work.`,
    nl: `Zelfstandigen: beroepskosten, de bijdrage aan de ambachtskamer en een boekhouder tellen niet mee. We rekenen met een volledig jaar.`,
    fr: `Indépendants : les frais professionnels, la cotisation à la chambre des métiers et un comptable ne sont pas comptés. Nous comptons une année complète.`,
  },
  'gap.flDz': {
    en: `For child benefit, we count a flat-rate freelancer's fixed income (15% of the band, minus tax). That is how we read the law; we found no official example.`,
    nl: `Voor de kinderbijslag tellen we het vaste inkomen van een zelfstandige in het forfait (15% van de schijf, min belasting). Zo lezen we de wet; een officieel voorbeeld vonden we niet.`,
    fr: `Pour les allocations familiales, nous comptons le revenu fixe de l'indépendant au forfait (15% de la tranche, moins l'impôt). C'est notre lecture de la loi ; nous n'avons pas trouvé d'exemple officiel.`,
  },
  'gap.seniority': {
    en: `Officials get 0.5% more per year of work, up to 20%. It depends on the person, so we leave it out: real pay is higher.`,
    nl: `Ambtsdragers krijgen 0,5% extra per gewerkt jaar, tot 20%. Dat hangt van de persoon af, dus laten we het weg: het echte loon ligt hoger.`,
    fr: `Les responsables touchent 0,5% de plus par année de travail, jusqu'à 20%. Cela dépend de la personne, donc nous ne le comptons pas : la vraie paie est plus élevée.`,
  },
  'gap.areas': {
    en: `Poorer areas use the January 2024 list of group I towns plus Vukovar. We found no newer list, but one is due.`,
    nl: `Voor armere gebieden gebruiken we de lijst van groep I van januari 2024 plus Vukovar. We vonden geen nieuwere, maar er moet er een komen.`,
    fr: `Les zones moins riches suivent la liste du groupe I de janvier 2024 plus Vukovar. Nous n'en avons pas trouvé de plus récente, mais une mise à jour est attendue.`,
  },
  'gap.dz': {
    en: `Child benefit really follows last year's income; we use this year's. The extra for single parents whose partner died or is unknown is left out.`,
    nl: `De kinderbijslag hangt eigenlijk af van het inkomen van vorig jaar; wij nemen dat van dit jaar. De toeslag voor wie alleen is omdat de andere ouder overleden of onbekend is, telt niet mee.`,
    fr: `Les allocations familiales suivent en réalité les revenus de l'année précédente ; nous prenons ceux de l'année. Le supplément quand l'autre parent est décédé ou inconnu n'est pas compté.`,
  },
  'gap.zmn': {
    en: `The guaranteed minimum depends on what you own too: we assume no savings, no second home and no expensive car. We count the legal minimum for housing (30%) and the full 70 € for energy. Cities can pay more, and people with lower bills get less. After at least 6 months on this help, a new job can keep half of it for 3 months. We don't count that.`,
    nl: `Het gegarandeerde minimum hangt ook af van wat je bezit: we nemen aan dat je geen spaargeld, tweede woning of dure auto hebt. Voor wonen tellen we het wettelijke minimum (30%) en voor energie de volle € 70. Steden kunnen meer geven, en wie lagere facturen heeft, krijgt minder. Na minstens 6 maanden steun kun je bij een nieuwe job 3 maanden lang de helft houden. Dat tellen we niet mee.`,
    fr: `Le minimum garanti dépend aussi de ce que vous possédez : nous supposons aucune épargne, pas de second logement ni de voiture chère. Nous comptons le minimum légal pour le logement (30%) et les 70 € entiers pour l'énergie. Les villes peuvent donner plus, et ceux qui ont des factures plus basses reçoivent moins. Après au moins 6 mois d'aide, un nouvel emploi permet d'en garder la moitié pendant 3 mois. Nous ne le comptons pas.`,
  },
  'gap.zmnLone': {
    en: `For a single parent, the guaranteed minimum assumes the other parent pays nothing. If the other parent helps, the limit is lower: 476 € instead of 637.50 € with 2 children.`,
    nl: `Voor een alleenstaande ouder gaan we er bij het gegarandeerde minimum van uit dat de andere ouder niets betaalt. Betaalt die wel mee, dan ligt de grens lager: € 476 in plaats van € 637,50 met 2 kinderen.`,
    fr: `Pour un parent seul, le minimum garanti suppose que l'autre parent ne paie rien. S'il participe, le plafond est plus bas : 476 € au lieu de 637,50 € avec 2 enfants.`,
  },
  'gap.zmnFl': {
    en: `For a flat-rate freelancer, the law looks at the fixed income of the turnover band. For the guaranteed minimum we count the money you really keep, because it would pile up as savings and end the help.`,
    nl: `Voor een zelfstandige in het forfait kijkt de wet naar het vaste inkomen van de omzetschijf. Voor het gegarandeerde minimum tellen wij het geld dat je echt overhoudt, want dat zou spaargeld worden en de steun stoppen.`,
    fr: `Pour un indépendant au forfait, la loi regarde le revenu fixe de la tranche. Pour le minimum garanti, nous comptons l'argent que vous gardez vraiment, car il deviendrait de l'épargne et mettrait fin à l'aide.`,
  },
  'gap.zmnOut': {
    en: `If nobody else at home has a pay, we don't count the help you would get without working as something your job takes away. The gain from starting to work is smaller than it looks here.`,
    nl: `Als niemand anders in huis een loon heeft, tellen we de steun die je zonder werk zou krijgen niet als iets wat je job je afneemt. Beginnen werken levert dus minder op dan het hier lijkt.`,
    fr: `Si personne d'autre au foyer n'a de salaire, nous ne comptons pas l'aide que vous auriez sans travailler comme une perte due à l'emploi. Commencer à travailler rapporte donc moins qu'il n'y paraît ici.`,
  },
  'gap.kinder': {
    en: `Kindergarten fees depend on income, but each city sets its own, so we leave them out. In Zagreb a full day costs 19.91 € to 79.63 € a month per child, in steps of about 20 €.`,
    nl: `De prijs van kinderopvang hangt af van het inkomen, maar elke stad bepaalt die zelf. Daarom tellen we die niet mee. In Zagreb kost een volledige dag € 19,91 tot € 79,63 per maand per kind, in stappen van ongeveer € 20.`,
    fr: `Le prix des crèches et maternelles dépend du revenu, mais chaque ville fixe le sien : nous ne le comptons pas. À Zagreb, la journée complète coûte de 19,91 € à 79,63 € par mois et par enfant, par paliers d'environ 20 €.`,
  },
  'gap.hiRate': {
    en: `When you set the city's lower rate yourself, we put the higher rate 10 points above it. A city can choose a different gap within the limits.`,
    nl: `Als je het lage tarief van de stad zelf instelt, zetten we het hoge 10 punten hoger. Een stad kan binnen de grenzen een ander verschil kiezen.`,
    fr: `Si vous fixez vous-même le taux bas de la ville, nous plaçons le taux haut 10 points au-dessus. Une ville peut choisir un autre écart dans les limites.`,
  },
  'gap.notIncl': {
    en: `Tax-free bonuses, the tax cut for returning Croatians, disability tax breaks and the yearly tax return are left out. See "What's not included" below.`,
    nl: `Belastingvrije premies, de belastingkorting voor terugkerende Kroaten, belastingvoordelen bij handicap en de jaarlijkse aangifte tellen niet mee. Zie "Wat niet is meegerekend" hieronder.`,
    fr: `Les primes non imposées, la baisse d'impôt pour les Croates de retour, les avantages liés au handicap et la déclaration annuelle ne sont pas comptés. Voir « Ce qui n'est pas inclus » plus bas.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `The town adds housing help of at least 30% of this amount (51 for one person). An energy allowance comes on top.`,
    nl: `De gemeente voegt woonhulp toe van minstens 30% van dit bedrag (51 voor één persoon). Daar komt een energietoelage bij.`,
    fr: `La commune ajoute une aide au logement d'au moins 30 % de ce montant (51 pour une personne). Une aide à l'énergie s'y ajoute.`,
  },
  'social.unemployment': {
    en: `60% of gross for 90 days, 35% for the next 90, then 30%. The cap is low, so the median wage already hits it. Duration grows with years worked, up to 450 days.`,
    nl: `60% van bruto gedurende 90 dagen, 35% de volgende 90, daarna 30%. Het maximum is laag, dus het mediaanloon zit er al aan. De duur groeit met de gewerkte jaren, tot 450 dagen.`,
    fr: `60 % du brut pendant 90 jours, 35 % les 90 suivants, puis 30 %. Le plafond est bas : le salaire médian l'atteint déjà. La durée augmente avec les années travaillées, jusqu'à 450 jours.`,
  },
  'social.child': {
    en: `Between 30.90 and 61.80 per child, and nothing above 618.02 net per person a month. Paid until 19 for pupils in secondary school. A tax cut for children is separate.`,
    nl: `Tussen 30,90 en 61,80 per kind, en niets boven 618,02 netto per persoon per maand. Betaald tot 19 jaar voor leerlingen in het secundair. Een belastingvoordeel voor kinderen staat daar los van.`,
    fr: `Entre 30,90 et 61,80 par enfant, et rien au-delà de 618,02 net par personne et par mois. Versé jusqu'à 19 ans pour les élèves du secondaire. Une réduction d'impôt pour enfants existe à part.`,
  },
  'social.leave': {
    en: `The benefit is 100% of net pay, which is about 69% of gross at the median wage. Parental leave is 4 months for each parent and only 6 in total if one parent takes it all, so 2 months are reserved. Parental pay stops at 3,001.79 a month.`,
    nl: `De uitkering is 100% van het nettoloon, ongeveer 69% van bruto bij het mediaanloon. Het ouderschapsverlof is 4 maanden per ouder en samen maar 6 als één ouder alles neemt, dus 2 maanden zijn voorbehouden. De ouderschapsuitkering stopt bij 3.001,79 per maand.`,
    fr: `L'indemnité vaut 100 % du salaire net, soit environ 69 % du brut au salaire médian. Le congé parental est de 4 mois par parent, mais 6 au total si un seul le prend, donc 2 mois sont réservés. L'indemnité parentale s'arrête à 3 001,79 par mois.`,
  },
  'social.sick': {
    en: `At least 70% of the average pay of the last 6 months; collective agreements often give more. After 42 days the health fund pays, at most 995.45 a month. After 18 months the benefit is halved.`,
    nl: `Minstens 70% van het gemiddelde loon van de laatste 6 maanden; cao's geven vaak meer. Na 42 dagen betaalt het ziekenfonds, hoogstens 995,45 per maand. Na 18 maanden wordt de uitkering gehalveerd.`,
    fr: `Au moins 70 % du salaire moyen des 6 derniers mois ; les conventions collectives donnent souvent plus. Après 42 jours, la caisse de santé paie, au plus 995,45 par mois. Après 18 mois, l'indemnité est réduite de moitié.`,
  },
  'social.pension': {
    en: `The minimum pension is 16.58 per year worked, shown here for 40 years. People over 65 without a pension can get a national allowance of 160.22 (2026), and social assistance fills it up to 221. The age for women is 64 years and 3 months in 2027 and reaches 65 in 2030.`,
    nl: `Het minimumpensioen is 16,58 per gewerkt jaar, hier voor 40 jaar. Wie boven 65 geen pensioen heeft, kan een nationale uitkering van 160,22 krijgen (2026), en de bijstand vult aan tot 221. De leeftijd voor vrouwen is 64 jaar en 3 maanden in 2027 en wordt 65 in 2030.`,
    fr: `La pension minimale est de 16,58 par année travaillée, ici pour 40 ans. Après 65 ans sans pension, on peut recevoir une allocation nationale de 160,22 (2026), que l'aide sociale complète jusqu'à 221. L'âge des femmes est de 64 ans et 3 mois en 2027 et atteindra 65 ans en 2030.`,
  },
  'social.health': {
    en: `Every resident is insured; patients pay 1.32 for a family doctor visit or a prescription and 20% of specialist and hospital costs, at most 530.88 per bill.`,
    nl: `Elke inwoner is verzekerd; patiënten betalen 1,32 voor een huisartsbezoek of voorschrift en 20% van specialist en ziekenhuis, hoogstens 530,88 per rekening.`,
    fr: `Tout résident est assuré ; les patients paient 1,32 par visite chez le généraliste ou ordonnance et 20 % des frais de spécialiste et d'hôpital, au plus 530,88 par facture.`,
  },
};
