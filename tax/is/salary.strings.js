window.TAX_STRINGS = {
  title: { en: `Icelandic Buying Power`, nl: `IJslandse koopkracht`, fr: `Pouvoir d'achat islandais` },
  eyebrow: { en: `Iceland · income year 2026 · employee`, nl: `IJsland · inkomstenjaar 2026 · werknemer`, fr: `Islande · revenus 2026 · salarié` },
  'f.eyebrow': {
    en: `Iceland · income year 2026 · freelancer`,
    nl: `IJsland · inkomstenjaar 2026 · zelfstandige`,
    fr: `Islande · revenus 2026 · indépendant`,
  },
  eyebrowMinister: { en: `Iceland · income year 2026 · minister`, nl: `IJsland · inkomstenjaar 2026 · minister`, fr: `Islande · revenus 2026 · ministre` },
  lead: {
    en: `Every tax on an Icelandic salary in 2026, from what your employer pays to what you can buy.`,
    nl: `Alle belastingen op een IJslands loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen.`,
    fr: `Tous les impôts sur un salaire islandais en 2026, de ce que paie votre employeur à ce que vous pouvez acheter.`,
  },
  salaryPh: { en: `e.g. 900000`, nl: `bv. 900000`, fr: `p. ex. 900000` },
  coupleHint: {
    en: `Married, or living together as a registered couple with a child or for at least a year. You file one tax return together.`,
    nl: `Getrouwd, of geregistreerd samenwonend met een kind of al minstens een jaar. Jullie dienen samen één aangifte in.`,
    fr: `Mariés, ou en couple enregistré avec un enfant ou depuis au moins un an. Vous faites une seule déclaration ensemble.`,
  },
  commune: { en: `Municipality (sveitarfélag)`, nl: `Gemeente (sveitarfélag)`, fr: `Commune (sveitarfélag)` },
  searchCommune: { en: `Search a municipality`, nl: `Zoek een gemeente`, fr: `Rechercher une commune` },
  searchN: { en: n => `Search ${n} municipalities`, nl: n => `Zoek in ${n} gemeenten`, fr: n => `Rechercher parmi ${n} communes` },
  communesError: {
    en: `Couldn't load the municipality list (communes.js next to this page). Set the rate by hand below.`,
    nl: `Kon de lijst met gemeenten niet laden (communes.js naast deze pagina). Stel het tarief hieronder zelf in.`,
    fr: `Impossible de charger la liste des communes (communes.js à côté de cette page). Réglez le taux à la main ci-dessous.`,
  },
  komLabel: { en: `Municipal tax (útsvar):`, nl: `Gemeentebelasting (útsvar):`, fr: `Impôt communal (útsvar) :` },
  komHint: {
    en: (k, reg) => `Útsvar ${k} · ${reg}`,
    nl: (k, reg) => `Útsvar ${k} · ${reg}`,
    fr: (k, reg) => `Útsvar ${k} · ${reg}`,
  },
  vatStandard: { en: `(11% on food, books and lodging)`, nl: `(11% op voeding, boeken en logies)`, fr: `(11% sur l'alimentation, les livres et l'hébergement)` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Impôts et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux d'imposition par salaire` },

  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `Icelandic ministers: pay set by law and taxed like any salary, including the 4% that goes to a pension fund.`,
    nl: `IJslandse ministers: loon vastgelegd bij wet en belast zoals elk loon, inclusief de 4% die naar een pensioenfonds gaat.`,
    fr: `Ministres islandais : paie fixée par la loi et imposée comme tout salaire, y compris les 4% versés à une caisse de retraite.`,
  },
  minSalaryHint: {
    en: `Yearly pay at the rate in force since 1 July 2026. The Prime Minister's amount is an estimate.`,
    nl: `Jaarloon aan het bedrag dat geldt sinds 1 juli 2026. Het bedrag van de premier is een schatting.`,
    fr: `Paie annuelle au montant en vigueur depuis le 1er juillet 2026. Celui du chef du gouvernement est une estimation.`,
  },
  'tip.ministerRules': {
    en: `The pay of ministers, MPs and top officials is set by law and updated every 1 July. In 2026 parliament limited the rise to 3.5% (law 60/2026), instead of the 9.7% the old formula would have given. It is taxed like any salary: 4% to a pension fund, state and town income tax, minus the tax discount everyone gets. The state also pays the employer's pension share and social security tax (tryggingagjald) on it.`,
    nl: `Het loon van ministers, parlementsleden en topambtenaren is bij wet vastgelegd en wordt elk jaar op 1 juli bijgewerkt. In 2026 beperkte het parlement de stijging tot 3,5% (wet 60/2026), in plaats van de 9,7% die de oude formule zou geven. Het wordt belast zoals elk loon: 4% naar een pensioenfonds, inkomstenbelasting voor staat en gemeente, min de belastingkorting die iedereen krijgt. De staat betaalt er ook het werkgeversdeel van het pensioen en de socialezekerheidsbelasting (tryggingagjald) op.`,
    fr: `La paie des ministres, des députés et des hauts fonctionnaires est fixée par la loi et mise à jour chaque 1er juillet. En 2026, le parlement a limité la hausse à 3,5% (loi 60/2026), au lieu des 9,7% que l'ancienne formule aurait donnés. Elle est imposée comme tout salaire : 4% à une caisse de retraite, impôt de l'État et de la commune, moins la réduction d'impôt que tout le monde reçoit. L'État paie aussi dessus la part patronale de retraite et la taxe de sécurité sociale (tryggingagjald).`,
  },
  'bd.minGross': { en: `Ministerial pay`, nl: `Ministerswedde`, fr: `Rémunération de ministre` },
  'bd.stateCost': { en: `Total paid by the state`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: (pm, min, mp) => `Monthly pay since 1 July 2026: Prime Minister ${pm} (estimate), minister ${min}, MP ${mp}.`,
    nl: (pm, min, mp) => `Maandloon sinds 1 juli 2026: premier ${pm} (schatting), minister ${min}, parlementslid ${mp}.`,
    fr: (pm, min, mp) => `Paie mensuelle depuis le 1er juillet 2026 : chef du gouvernement ${pm} (estimation), ministre ${min}, député ${mp}.`,
  },

  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Chef du gouvernement` },
  'stat.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.mp': { en: `Member of the Althing`, nl: `Lid van de Althing`, fr: `Député à l'Althing` },
  'pol.stat.pm': { en: `Pay set by law, estimate from 1 July 2026`, nl: `Loon bij wet vastgelegd, schatting vanaf 1 juli 2026`, fr: `Rémunération fixée par la loi, estimation au 1er juillet 2026` },
  'pol.stat.minister': {
    en: `Pay since 1 July 2026`,
    nl: `Loon sinds 1 juli 2026`,
    fr: `Rémunération depuis le 1er juillet 2026`,
  },
  'pol.stat.mp': {
    en: `MP base pay (þingfararkaup) since 1 July 2026`,
    nl: `Basisloon parlementslid (þingfararkaup) sinds 1 juli 2026`,
    fr: `Paie de base de député (þingfararkaup) depuis le 1er juillet 2026`,
  },
  'polTitle.gov': { en: `Public offices`, nl: `Openbare ambten`, fr: `Fonctions publiques` },
  'pol.cb': { en: `Governor, Central Bank of Iceland`, nl: `Gouverneur, Centrale Bank van IJsland`, fr: `Gouverneur, Banque centrale d'Islande` },
  'polNote.stat': {
    en: `Taxed like any salary. The dot is their pay.`,
    nl: `Belast zoals elk loon. Het bolletje is hun loon.`,
    fr: `Imposé comme tout salaire. Le point est leur paie.`,
  },
  'polTipNote.pm': {
    en: `Estimate: the amount written in the law, raised by the yearly updates up to 3.5% on 1 July 2026. Taxed like any salary.`,
    nl: `Schatting: het bedrag uit de wet, verhoogd met de jaarlijkse aanpassingen tot en met 3,5% op 1 juli 2026. Belast zoals elk loon.`,
    fr: `Estimation : le montant inscrit dans la loi, augmenté des mises à jour annuelles jusqu'aux 3,5% du 1er juillet 2026. Imposée comme tout salaire.`,
  },
  'polTipNote.minister': {
    en: `The amount paid each month since 1 July 2026, from a written answer to parliament. Taxed like any salary.`,
    nl: `Het bedrag dat sinds 1 juli 2026 elke maand betaald wordt, uit een schriftelijk antwoord aan het parlement. Belast zoals elk loon.`,
    fr: `Le montant versé chaque mois depuis le 1er juillet 2026, tiré d'une réponse écrite au parlement. Imposé comme tout salaire.`,
  },
  'polTipNote.mp': {
    en: `An MP's base pay. The Speaker, committee chairs and party leaders get extra. Travel and housing costs are paid back on top.`,
    nl: `Het basisloon van een parlementslid. De voorzitter, commissievoorzitters en partijleiders krijgen extra. Reis- en woonkosten worden er bovenop terugbetaald.`,
    fr: `La paie de base d'un député. Le président, les présidents de commission et les chefs de parti touchent un supplément. Les frais de déplacement et de logement sont remboursés en plus.`,
  },
  'polTipNote.cb': {
    en: `Governor since 2019. Estimate: the amount in the central bank law, raised by the same yearly updates as MPs' pay.`,
    nl: `Gouverneur sinds 2019. Schatting: het bedrag uit de wet op de centrale bank, met dezelfde jaarlijkse aanpassingen als het loon van parlementsleden.`,
    fr: `Gouverneur depuis 2019. Estimation : le montant de la loi sur la banque centrale, avec les mêmes mises à jour annuelles que la paie des députés.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Pay is yearly, shown on the chart as the yearly amount divided by 12. Their pay is taxed like yours, so each one sits at their own gross pay. Sources: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Het loon is jaarlijks, op de grafiek getoond als jaarbedrag gedeeld door 12. Hun loon wordt belast zoals het jouwe, dus iedereen staat op zijn eigen brutoloon. Bronnen: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. La paie est annuelle, placée sur le graphique en montant annuel divisé par 12. Elle est imposée comme la vôtre : chacun est placé à son propre brut. Sources : ${links}.`,
  },
  'zone.start': {
    en: `Income tax and fees start`,
    nl: `Belasting en bijdragen beginnen`,
    fr: `Début de l'impôt`,
  },
  'zoneTitle.start': {
    en: z => `What starts at ${z.from}?`,
    nl: z => `Wat begint er bij ${z.from}?`,
    fr: z => `Qu'est-ce qui commence à ${z.from} ?`,
  },
  'zoneBody.start': {
    en: (z, pf, fees) => `Two things at once. Below this point the tax discount of ${pf} a year cancels all income tax. Above it, state and town tax are due on every extra krona. And from almost the same income, two flat fees (public broadcasting and elderly care homes) are due in full: ${fees} a year. The fees make the short peak. The income tax stays.`,
    nl: (z, pf, fees) => `Twee dingen tegelijk. Onder dit punt heft de belastingkorting van ${pf} per jaar alle inkomstenbelasting op. Erboven betaal je staats- en gemeentebelasting op elke extra kroon. En vanaf bijna hetzelfde inkomen zijn twee vaste bijdragen (publieke omroep en ouderenzorg) meteen volledig verschuldigd: ${fees} per jaar. De bijdragen geven de korte piek. De inkomstenbelasting blijft.`,
    fr: (z, pf, fees) => `Deux choses à la fois. Sous ce point, la réduction d'impôt de ${pf} par an efface tout l'impôt sur le revenu. Au-dessus, l'impôt de l'État et de la commune touche chaque couronne en plus. Et presque au même revenu, deux redevances fixes (audiovisuel public et maisons de retraite) sont dues en entier : ${fees} par an. Les redevances font le pic court. L'impôt, lui, reste.`,
  },
  'zone.fees': {
    en: `Two flat fees`,
    nl: `Twee vaste bijdragen`,
    fr: `Deux redevances fixes`,
  },
  'zoneTitle.fees': {
    en: z => `Why the peak at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi le pic à ${z.from} ?`,
  },
  'zoneBody.fees': {
    en: (z, fees, lo) => `Once your own taxable income passes ${lo} a year, two flat fees are due in full: public broadcasting and elderly care homes, ${fees} a year together. They don't grow after that, so the peak is short.`,
    nl: (z, fees, lo) => `Zodra je eigen belastbaar inkomen boven ${lo} per jaar komt, zijn twee vaste bijdragen volledig verschuldigd: publieke omroep en ouderenzorg, samen ${fees} per jaar. Daarna stijgen ze niet meer, dus de piek is kort.`,
    fr: (z, fees, lo) => `Dès que votre propre revenu imposable dépasse ${lo} par an, deux redevances fixes sont dues en entier : audiovisuel public et maisons de retraite, ${fees} par an au total. Elles n'augmentent plus ensuite, le pic est donc court.`,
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
    en: (z, pf, couple) => `Up to here, the tax discount${couple ? ` of both partners` : ` of ${pf} a year`} cancels all income tax. Above it, state and town tax are due on every extra krona.${couple ? ` What your partner can't use of theirs goes to you.` : ``}`,
    nl: (z, pf, couple) => `Tot hier heft de belastingkorting${couple ? ` van beide partners` : ` van ${pf} per jaar`} alle inkomstenbelasting op. Erboven betaal je staats- en gemeentebelasting op elke extra kroon.${couple ? ` Wat je partner niet kan gebruiken, gaat naar jou.` : ``}`,
    fr: (z, pf, couple) => `Jusqu'ici, la réduction d'impôt${couple ? ` des deux partenaires` : ` de ${pf} par an`} efface tout l'impôt sur le revenu. Au-dessus, l'impôt de l'État et de la commune touche chaque couronne en plus.${couple ? ` Ce que votre partenaire ne peut pas utiliser vous revient.` : ``}`,
  },
  'zone.b2': {
    en: `Tax step 2`,
    nl: `Schijf 2`,
    fr: `Tranche 2`,
  },
  'zoneTitle.b2': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.b2': {
    en: (z, b, a, c) => `Your taxable income passes ${b} a year. The state tax on each extra krona goes from ${a} to ${c}. The town tax doesn't change.`,
    nl: (z, b, a, c) => `Je belastbaar inkomen komt boven ${b} per jaar. De staatsbelasting op elke extra kroon gaat van ${a} naar ${c}. De gemeentebelasting verandert niet.`,
    fr: (z, b, a, c) => `Votre revenu imposable dépasse ${b} par an. L'impôt d'État sur chaque couronne en plus passe de ${a} à ${c}. L'impôt communal ne change pas.`,
  },
  'zone.b3': {
    en: `Tax step 3`,
    nl: `Schijf 3`,
    fr: `Tranche 3`,
  },
  'zoneTitle.b3': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.b3': {
    en: (z, b, a, c, top) => `Your taxable income passes ${b} a year. The state tax on each extra krona goes from ${a} to ${c}. With your town's tax that makes ${top}, the highest rate there is.`,
    nl: (z, b, a, c, top) => `Je belastbaar inkomen komt boven ${b} per jaar. De staatsbelasting op elke extra kroon gaat van ${a} naar ${c}. Met je gemeentebelasting erbij is dat ${top}, het hoogste tarief dat er is.`,
    fr: (z, b, a, c, top) => `Votre revenu imposable dépasse ${b} par an. L'impôt d'État sur chaque couronne en plus passe de ${a} à ${c}. Avec l'impôt de votre commune, cela fait ${top}, le taux le plus haut.`,
  },
  'zone.hb': { en: `Housing benefit shrinks`, nl: `Huurtoeslag daalt`, fr: `Aide au logement en baisse` },
  'zoneTitle.hb': {
    en: (z, lo, rate, two, already) => already ? `Why does a raise cost more up to ${z.to}?` : `Why does a raise cost more between ${z.from} and ${z.to}?`,
    nl: (z, lo, rate, two, already) => already ? `Waarom kost opslag meer tot ${z.to}?` : `Waarom kost opslag meer tussen ${z.from} en ${z.to}?`,
    fr: (z, lo, rate, two, already) => already ? `Pourquoi une hausse coûte-t-elle plus jusqu'à ${z.to} ?` : `Pourquoi une hausse coûte-t-elle plus entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.hb': {
    en: (z, lo, rate, two, already) => `Tenants get housing benefit (húsnæðisbætur). It goes down by ${rate} of the household's income above ${lo} a year, counted before tax but after the 4% pension. You pay that on top of the usual tax, so a raise loses up to ${z.peak}.${two ? already ? ` Your partner's pay is already past that limit, so your very first krona lowers the benefit.` : ` Your partner's pay counts too, so this starts at a lower pay for you.` : ''} At ${z.to} the benefit is gone and the extra ${rate} stops. If you own your home, turn off "I rent my home".`,
    nl: (z, lo, rate, two, already) => `Huurders krijgen huurtoeslag (húsnæðisbætur). Die daalt met ${rate} van het inkomen van het gezin boven ${lo} per jaar, geteld vóór belasting maar na de 4% pensioen. Dat komt boven op de gewone belasting, dus van opslag verlies je tot ${z.peak}.${two ? already ? ` Het loon van je partner ligt al boven die grens, dus verlaagt je allereerste kroon de toeslag al.` : ` Het loon van je partner telt ook mee, dus begint dit bij een lager loon voor jou.` : ''} Bij ${z.to} is de toeslag op en valt die extra ${rate} weg. Heb je een eigen woning, zet dan "Ik huur mijn woning" uit.`,
    fr: (z, lo, rate, two, already) => `Les locataires reçoivent une aide au logement (húsnæðisbætur). Elle baisse de ${rate} du revenu du foyer au-delà de ${lo} par an, compté avant impôt mais après les 4% de retraite. Cela s'ajoute à l'impôt habituel : une hausse perd jusqu'à ${z.peak}.${two ? already ? ` Le salaire de votre partenaire dépasse déjà cette limite, donc votre toute première couronne réduit l'aide.` : ` Le salaire de votre partenaire compte aussi, donc cela commence à un salaire plus bas pour vous.` : ''} À ${z.to}, l'aide a disparu et ces ${rate} en plus s'arrêtent. Si vous êtes propriétaire, décochez « Je suis locataire ».`,
  },
  'zone.fam': {
    en: `Child benefit shrinks`,
    nl: `Kinderbijslag daalt`,
    fr: `Allocations en baisse`,
  },
  'zoneTitle.fam': {
    en: z => `Why does a raise cost more between ${z.from} and ${z.to}?`,
    nl: z => `Waarom kost opslag meer tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.fam': {
    en: (z, lo, n, couple) => `Child benefit goes down by 4% of ${couple ? `the couple's combined` : `your`} taxable income above ${lo} a year. The rate is the same for any number of children. At the end of this stretch nothing is left of the benefit for ${n === 1 ? `your child` : `your ${n} children`}, so the extra 4% stops.`,
    nl: (z, lo, n, couple) => `De kinderbijslag daalt met 4% van ${couple ? `het gezamenlijke belastbaar inkomen van het koppel` : `je belastbaar inkomen`} boven ${lo} per jaar. Het percentage is hetzelfde voor elk aantal kinderen. Aan het einde van dit stuk is er niets meer over van de bijslag voor ${n === 1 ? `je kind` : `je ${n} kinderen`}, dus valt die extra 4% weg.`,
    fr: (z, lo, n, couple) => `Les allocations familiales baissent de 4% du revenu imposable ${couple ? `total du couple ` : ``}au-delà de ${lo} par an. Le taux est le même quel que soit le nombre d'enfants. Au bout de ce passage, il ne reste rien des allocations pour ${n === 1 ? `votre enfant` : `vos ${n} enfants`}, et ces 4% en plus s'arrêtent.`,
  },
  'zone.cap': {
    en: `No more contributions`,
    nl: `Geen bijdragen meer`,
    fr: `Fin des cotisations`,
  },
  'zoneTitle.cap': {
    en: z => `Why does the tax on extra turnover drop at ${z.from}?`,
    nl: z => `Waarom daalt de belasting op extra omzet bij ${z.from}?`,
    fr: z => `Pourquoi l'impôt sur le chiffre d'affaires en plus baisse-t-il à ${z.from} ?`,
  },
  'zoneBody.cap': {
    en: (z, ref) => `From here you pay yourself the ${ref} a month the tax office expects. Anything more is profit. It has income tax, but no pension contribution and no social security tax. You also build up no pension on it.`,
    nl: (z, ref) => `Vanaf hier betaal je jezelf de ${ref} per maand die de belastingdienst verwacht. Alles daarboven is winst. Daarop betaal je inkomstenbelasting, maar geen pensioenbijdrage en geen socialezekerheidsbelasting. Je bouwt er ook geen pensioen mee op.`,
    fr: (z, ref) => `À partir d'ici, vous vous versez les ${ref} par mois que le fisc attend. Le reste est du bénéfice. Il est soumis à l'impôt sur le revenu, mais pas à la cotisation retraite ni à la taxe de sécurité sociale. Il ne vous donne pas non plus de droits à la retraite.`,
  },


  'comp.er': { en: `Employer pension and social security tax`, nl: `Werkgeverspensioen en socialezekerheidsbelasting`, fr: `Retraite patronale et taxe de sécurité sociale` },
  'comp.ee': { en: `Pension contribution (4%)`, nl: `Pensioenbijdrage (4%)`, fr: `Cotisation retraite (4%)` },
  'comp.sp': {
    en: `Pension contribution (15.5%)`,
    nl: `Pensioenbijdrage (15,5%)`,
    fr: `Cotisation retraite (15,5%)`,
  },
  'comp.sf': {
    en: `Social security tax (tryggingagjald)`,
    nl: `Socialezekerheidsbelasting (tryggingagjald)`,
    fr: `Taxe de sécurité sociale (tryggingagjald)`,
  },
  'bd.endur': {
    en: `Pay you set yourself (reiknað endurgjald)`,
    nl: `Loon dat je jezelf toekent (reiknað endurgjald)`,
    fr: `Paie que vous vous attribuez (reiknað endurgjald)`,
  },
  'bd.profit': {
    en: `Profit on top of that pay`,
    nl: `Winst bovenop dat loon`,
    fr: `Bénéfice au-delà de cette paie`,
  },
  'tip.sfBase': {
    en: `Your pay + the 11.5% pension share`,
    nl: `Je loon + het pensioendeel van 11,5%`,
    fr: `Votre paie + la part retraite de 11,5%`,
  },
  'comp.stat': { en: `State income tax`, nl: `Rijksinkomstenbelasting`, fr: `Impôt d'État sur le revenu` },
  'comp.kom': { en: `Town income tax (útsvar)`, nl: `Gemeentelijke inkomstenbelasting (útsvar)`, fr: `Impôt communal (útsvar)` },
  'comp.fees': { en: `Broadcasting and elderly care fees`, nl: `Omroep- en ouderenzorgbijdrage`, fr: `Redevances audiovisuel et maisons de retraite` },
  'comp.fam': { en: `Child benefit lost because of your pay`, nl: `Kinderbijslag verloren door je loon`, fr: `Allocations familiales perdues à cause de votre paie` },
  'comp.hb': { en: `Housing benefit`, nl: `Huurtoeslag`, fr: `Aide au logement` },
  hbReceived: { en: `+ Housing benefit, paid to the household`, nl: `+ Huurtoeslag, betaald aan het gezin`, fr: `+ Aide au logement, versée au foyer` },
  hbLost: { en: `Housing benefit lost because of your pay`, nl: `Huurtoeslag verloren door je loon`, fr: `Aide au logement perdue à cause de votre paie` },
  'opt.tenant': { en: `I rent my home`, nl: `Ik huur mijn woning`, fr: `Je suis locataire` },
  'tip.paToggle': {
    en: `Counts two benefits that shrink when you earn more: child benefit (barnabætur) and, for tenants, housing benefit (húsnæðisbætur). We assume you apply for them and have few savings. Turned off, the page only shows taxes and contributions.`,
    nl: `Telt twee uitkeringen mee die dalen als je meer verdient: de kinderbijslag (barnabætur) en, voor huurders, de huurtoeslag (húsnæðisbætur). We nemen aan dat je ze aanvraagt en weinig spaargeld hebt. Uitgeschakeld toont de pagina alleen belastingen en bijdragen.`,
    fr: `Compte deux aides qui baissent quand vous gagnez plus : les allocations familiales (barnabætur) et, pour les locataires, l'aide au logement (húsnæðisbætur). On suppose que vous les demandez et que vous avez peu d'épargne. Sans cette option, la page ne montre que les impôts et cotisations.`,
  },
  'tip.tenant': {
    en: `Housing benefit only goes to tenants with a registered lease. Turn this off if you own your home. The rent itself changes nothing here: the benefit can't be more than 75% of it, and normal rents are well above that.`,
    nl: `Huurtoeslag is er alleen voor huurders met een geregistreerd huurcontract. Zet dit uit als je een eigen woning hebt. De huur zelf verandert hier niets: de toeslag mag hoogstens 75% ervan zijn, en gewone huren liggen daar ruim boven.`,
    fr: `L'aide au logement est réservée aux locataires avec un bail enregistré. Décochez si vous êtes propriétaire. Le loyer lui-même ne change rien ici : l'aide ne peut pas dépasser 75% du loyer, et les loyers normaux sont bien au-dessus.`,
  },
  'tip.hb': {
    en: `The State helps tenants with the rent. The amount depends on how many people live at home and on the income of all adults there, before tax but after the 4% pension. For a couple, your share is the benefit with your pay minus the benefit without it.`,
    nl: `De staat helpt huurders met de huur. Het bedrag hangt af van het aantal mensen in huis en van het inkomen van alle volwassenen daar, vóór belasting maar na de 4% pensioen. Bij een koppel is jouw deel de toeslag met jouw loon min de toeslag zonder.`,
    fr: `L'État aide les locataires à payer le loyer. Le montant dépend du nombre de personnes au foyer et du revenu de tous les adultes, avant impôt mais après les 4% de retraite. En couple, votre part est l'aide avec votre paie moins l'aide sans elle.`,
  },
  'tip.hbBase': { en: `Highest benefit for your household`, nl: `Hoogste toeslag voor je gezin`, fr: `Aide maximale pour votre foyer` },
  'tip.hbNow': { en: `Housing benefit a year`, nl: `Huurtoeslag per jaar`, fr: `Aide au logement par an` },
  'tip.hbWithout': { en: `without your pay`, nl: `zonder jouw loon`, fr: `sans votre paie` },
  'tip.hbM': {
    en: rent => `${rent ? `We assume a rent of at least ${rent} a month, so the 75% limit plays no part. ` : ''}If nobody at home has pay, what you would get isn't counted as lost by working.`,
    nl: rent => `${rent ? `We nemen een huur van minstens ${rent} per maand aan, dus speelt de grens van 75% geen rol. ` : ''}Heeft niemand in huis loon, dan telt wat je zou krijgen niet als verloren door te werken.`,
    fr: rent => `${rent ? `On suppose un loyer d'au moins ${rent} par mois, donc la limite de 75% ne joue pas. ` : ''}Si personne n'a de salaire dans le foyer, ce que vous toucheriez n'est pas compté comme perdu en travaillant.`,
  },
  'er.pen': { en: `Employer pension contribution`, nl: `Pensioenbijdrage werkgever`, fr: `Cotisation retraite patronale` },
  'er.tg': { en: `Tryggingagjald (social security tax)`, nl: `Tryggingagjald (socialezekerheidsbelasting)`, fr: `Tryggingagjald (taxe de sécurité sociale)` },
  'er.rehab': {
    en: `Rehabilitation fund (VIRK)`,
    nl: `Re-integratiefonds (VIRK)`,
    fr: `Fonds de réadaptation (VIRK)`,
  },
  'bd.taxable': { en: `Taxable income`, nl: `Belastbaar inkomen`, fr: `Revenu imposable` },
  'bd.stateGross': { en: `State tax before the discount`, nl: `Staatsbelasting vóór de korting`, fr: `Impôt d'État avant la réduction` },
  'bd.utsGross': { en: `Town tax before the discount`, nl: `Gemeentebelasting vóór de korting`, fr: `Impôt communal avant la réduction` },
  'bd.credit': { en: `Tax discount used`, nl: `Gebruikte belastingkorting`, fr: `Réduction d'impôt utilisée` },
  'tax.b1': { en: `Step 1`, nl: `Schijf 1`, fr: `Tranche 1` },
  'tax.b2': { en: `Step 2`, nl: `Schijf 2`, fr: `Tranche 2` },
  'tax.b3': { en: `Step 3`, nl: `Schijf 3`, fr: `Tranche 3` },

  'tip.f12': {
    en: `12 monthly salaries. Most union agreements add a fixed holiday bonus (orlofsuppbót) and a December bonus (desemberuppbót); they are not counted here.`,
    nl: `12 maandlonen. De meeste cao's voegen een vaste vakantiepremie (orlofsuppbót) en een decemberpremie (desemberuppbót) toe; die tellen hier niet mee.`,
    fr: `12 salaires mensuels. La plupart des conventions collectives ajoutent une prime de vacances (orlofsuppbót) et une prime de décembre (desemberuppbót) fixes ; elles ne sont pas comptées ici.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: pf => `Each partner is taxed on their own pay. But when one can't use all of their tax discount (${pf} a year), the rest goes to the other. So a couple with one income gets the discount twice. With two incomes, each uses their own. Until 2025 couples could also share tax steps 2 and 3. That ended in 2026. Child benefit and housing benefit depend on both incomes added up.`,
    nl: pf => `Elke partner wordt op zijn eigen loon belast. Maar kan de ene zijn belastingkorting (${pf} per jaar) niet volledig gebruiken, dan gaat de rest naar de andere. Een koppel met één inkomen krijgt de korting dus twee keer. Met twee inkomens gebruikt elk zijn eigen korting. Tot 2025 konden koppels ook schijf 2 en 3 delen. Dat is in 2026 afgeschaft. Kinderbijslag en huurtoeslag hangen af van beide inkomens samen.`,
    fr: pf => `Chaque partenaire est imposé sur sa propre paie. Mais si l'un ne peut pas utiliser toute sa réduction d'impôt (${pf} par an), le reste passe à l'autre. Un couple avec un seul revenu a donc la réduction deux fois. Avec deux revenus, chacun utilise la sienne. Jusqu'en 2025, les couples pouvaient aussi partager les tranches 2 et 3. C'est fini depuis 2026. Les allocations familiales et l'aide au logement dépendent des deux revenus additionnés.`,
  },
  'tip.jointCalc': {
    en: `Your share is what the couple pays with your pay, minus what the couple would pay if you earned nothing. That is because otherwise your unused discount would lower your partner's tax.`,
    nl: `Jouw deel is wat het koppel betaalt met jouw loon, min wat het koppel zou betalen als jij niets verdiende. Anders zou je ongebruikte korting immers de belasting van je partner verlagen.`,
    fr: `Votre part est ce que paie le couple avec votre paie, moins ce qu'il paierait si vous ne gagniez rien. Sinon, votre réduction inutilisée baisserait l'impôt de votre partenaire.`,
  },
  'tip.komRule': {
    en: (lo, hi, avg) => `Each town sets its own income tax (útsvar), between ${lo} and ${hi} in 2026. The legal maximum is 14.97% and almost all towns charge it. Employers take the average, ${avg}, from each payslip; the difference is settled in the yearly tax bill.`,
    nl: (lo, hi, avg) => `Elke gemeente legt haar eigen inkomstenbelasting (útsvar) vast, tussen ${lo} en ${hi} in 2026. Het wettelijke maximum is 14,97% en bijna alle gemeenten vragen dat. Werkgevers houden het gemiddelde, ${avg}, in op elke loonstrook; het verschil wordt in de jaarlijkse aanslag verrekend.`,
    fr: (lo, hi, avg) => `Chaque commune fixe son impôt sur le revenu (útsvar), entre ${lo} et ${hi} en 2026. Le maximum légal est de 14,97% et presque toutes l'appliquent. L'employeur retient la moyenne, ${avg}, sur chaque fiche de paie ; la différence est réglée dans l'avis d'impôt annuel.`,
  },
  'tip.costShort': {
    en: `Gross salary plus the employer's pension share and social security tax (tryggingagjald).`,
    nl: `Brutoloon plus het pensioendeel van de werkgever en de socialezekerheidsbelasting (tryggingagjald).`,
    fr: `Salaire brut plus la part patronale de retraite et la taxe de sécurité sociale (tryggingagjald).`,
  },
  'tip.er': {
    en: `Your employer puts at least 11.5% of your pay into your pension fund. It also pays 6.35% social security tax (tryggingagjald) to the state, on your pay and on that pension share: 4.90% general social security, 1.35% unemployment insurance, and 0.05% each for a fund that guarantees unpaid wages and a market fee. A last 0.10% goes to the fund that helps sick workers back to work (VIRK).`,
    nl: `Je werkgever stort minstens 11,5% van je loon in je pensioenfonds. Hij betaalt ook 6,35% socialezekerheidsbelasting (tryggingagjald) aan de staat, op je loon en op dat pensioendeel: 4,90% algemene sociale zekerheid, 1,35% werkloosheidsverzekering, en elk 0,05% voor een fonds dat onbetaalde lonen waarborgt en een marktbijdrage. Een laatste 0,10% gaat naar het fonds dat zieke werknemers weer aan het werk helpt (VIRK).`,
    fr: `L'employeur verse au moins 11,5% de votre paie à votre caisse de retraite. Il paie aussi 6,35% de taxe de sécurité sociale (tryggingagjald) à l'État, sur votre paie et sur cette part de retraite : 4,90% de sécurité sociale générale, 1,35% d'assurance chômage, et 0,05% chacun pour un fonds qui garantit les salaires impayés et une contribution de marché. Un dernier 0,10% va au fonds qui aide les salariés malades à reprendre le travail (VIRK).`,
  },
  'tip.erM': {
    en: `Union agreements also make employers pay into union funds (sick pay, holiday homes, training, about 1.5%), and often add 2% when you save extra for your pension. These are left out.`,
    nl: `Cao's laten werkgevers ook betalen aan vakbondsfondsen (ziekte, vakantiewoningen, opleiding, ongeveer 1,5%), en vaak 2% bijleggen als je extra spaart voor je pensioen. Die zijn weggelaten.`,
    fr: `Les conventions collectives font aussi payer à l'employeur des fonds syndicaux (maladie, maisons de vacances, formation, environ 1,5%), et souvent 2% en plus quand vous épargnez davantage pour la retraite. Ils sont laissés de côté.`,
  },
  'tip.ee': {
    en: `Every employee pays 4% of gross pay into a pension fund. This part is taken off before income tax is worked out.`,
    nl: `Elke werknemer stort 4% van het brutoloon in een pensioenfonds. Dat deel gaat eraf voordat de inkomstenbelasting berekend wordt.`,
    fr: `Chaque salarié verse 4% de son brut à une caisse de retraite. Cette part est retirée avant le calcul de l'impôt sur le revenu.`,
  },
  'tip.taxable': {
    en: calc => `The part of your pay that is taxed: gross minus the 4% pension${calc}. Both the state tax and the town tax are charged on this.`,
    nl: calc => `Het deel van je loon dat belast wordt: bruto min de 4% pensioen${calc}. Zowel de staats- als de gemeentebelasting worden hierop berekend.`,
    fr: calc => `La part de votre paie qui est imposée : brut moins les 4% de retraite${calc}. L'impôt de l'État et celui de la commune portent sur ce montant.`,
  },
  'tip.statShort': {
    en: `Three slices taxed at 16.55%, 23.05% and 31.35%, on top of the town tax, minus the tax discount everyone gets.`,
    nl: `Drie schijven belast aan 16,55%, 23,05% en 31,35%, bovenop de gemeentebelasting, min de belastingkorting die iedereen krijgt.`,
    fr: `Trois tranches taxées à 16,55%, 23,05% et 31,35%, en plus de l'impôt communal, moins la réduction d'impôt de tout le monde.`,
  },
  'tip.statM': {
    en: (b1, b2) => `On taxable income: the second rate applies above ${b1}, the third above ${b2} a year. The tax discount comes off this tax first.`,
    nl: (b1, b2) => `Op het belastbaar inkomen: het tweede tarief geldt boven ${b1}, het derde boven ${b2} per jaar. De belastingkorting gaat eerst van deze belasting af.`,
    fr: (b1, b2) => `Sur le revenu imposable : le deuxième taux s'applique au-delà de ${b1}, le troisième au-delà de ${b2} par an. La réduction d'impôt est d'abord retirée de cet impôt.`,
  },
  'tip.yourShare': { en: `Your share for the couple`, nl: `Jouw deel voor het koppel`, fr: `Votre part pour le couple` },
  'tip.kom': {
    en: (name, rate) => `${name ? `${name} charges ${rate}` : `Rate ${rate}`} of taxable income, with no tax-free part. Whatever is left of your tax discount after the state tax comes off it.`,
    nl: (name, rate) => `${name ? `${name} rekent ${rate}` : `Tarief ${rate}`} van het belastbaar inkomen, zonder belastingvrij deel. Wat er na de staatsbelasting overblijft van je belastingkorting, gaat ervan af.`,
    fr: (name, rate) => `${name ? `${name} prélève ${rate}` : `Taux de ${rate}`} du revenu imposable, sans part exonérée. Ce qui reste de votre réduction d'impôt après l'impôt d'État est retiré ici.`,
  },
  'tip.creditLeft': { en: `Discount left after state tax`, nl: `Korting over na staatsbelasting`, fr: `Réduction restant après l'impôt d'État` },
  'tip.credit': {
    en: (y, m) => `Every resident aged 16 or over gets ${y} a year (${m} a month) off their tax: first off the state tax, then off the town tax. It is never paid out as cash. Any unused part goes to a spouse.`,
    nl: (y, m) => `Elke inwoner van 16 jaar of ouder krijgt ${y} per jaar (${m} per maand) korting op zijn belasting: eerst op de staatsbelasting, dan op de gemeentebelasting. Ze wordt nooit in geld uitbetaald. Wat niet gebruikt wordt, gaat naar de echtgenoot.`,
    fr: (y, m) => `Tout résident de 16 ans ou plus a ${y} par an (${m} par mois) de réduction d'impôt : d'abord sur l'impôt d'État, puis sur l'impôt communal. Elle n'est jamais versée en argent. La part non utilisée passe au conjoint.`,
  },
  'tip.fees': {
    en: (utv, fra, lo) => `Two fixed fees for everyone aged 16 to 69, added to the yearly tax bill once income is above ${lo}: the public broadcasting fee (${utv}) and the fund for building elderly care homes (${fra}). Amounts for 2026.`,
    nl: (utv, fra, lo) => `Twee vaste bijdragen voor iedereen van 16 tot 69, toegevoegd aan de jaarlijkse aanslag zodra het inkomen boven ${lo} ligt: de bijdrage voor de publieke omroep (${utv}) en het fonds voor de bouw van ouderenzorg (${fra}). Bedragen van 2026.`,
    fr: (utv, fra, lo) => `Deux redevances fixes pour tous de 16 à 69 ans, ajoutées à l'avis d'impôt annuel dès que le revenu dépasse ${lo} : la redevance de l'audiovisuel public (${utv}) et le fonds pour construire des maisons de retraite (${fra}). Montants de 2026.`,
  },
  'tip.fam': {
    en: (single, lo, couple, loC) => `Child benefit (barnabætur) for a child aged 7 or older: ${single} a year for a single parent, reduced by 4% of income above ${lo}; ${couple} for a couple, reduced by 4% of their combined income above ${loC}, and split in two. Children under 7 get kr 130,000 more. The benefit your pay makes you lose counts as tax here.`,
    nl: (single, lo, couple, loC) => `Kinderbijslag (barnabætur) voor een kind van 7 jaar of ouder: ${single} per jaar voor een alleenstaande ouder, verminderd met 4% van het inkomen boven ${lo}; ${couple} voor een koppel, verminderd met 4% van hun samengeteld inkomen boven ${loC}, en in twee gedeeld. Kinderen jonger dan 7 krijgen kr 130.000 meer. De bijslag die je door je loon verliest, telt hier als belasting.`,
    fr: (single, lo, couple, loC) => `Allocations familiales (barnabætur) pour un enfant de 7 ans ou plus : ${single} par an pour un parent seul, réduites de 4% du revenu au-delà de ${lo} ; ${couple} pour un couple, réduites de 4% du revenu total du couple au-delà de ${loC}, et partagées en deux. Les enfants de moins de 7 ans reçoivent 130 000 kr de plus. Ce que votre paie vous fait perdre compte ici comme un impôt.`,
  },
  'tip.famBenefit': { en: `Child benefit before the income cut`, nl: `Kinderbijslag vóór de vermindering door inkomen`, fr: `Allocations avant la baisse liée au revenu` },
  'tip.famCut': { en: `lost to income`, nl: `verloren door inkomen`, fr: `perdu à cause du revenu` },
  'tip.vatM': {
    en: `Iceland's normal VAT is 24%, and 11% on food, books, hotels and a few other things. Some spending, like rent and healthcare, has no VAT. We apply 24% to everything anyway, so this is the most it could be.`,
    nl: `De normale btw in IJsland is 24%, en 11% op voeding, boeken, hotels en enkele andere dingen. Sommige uitgaven, zoals huur en gezondheidszorg, hebben geen btw. We passen toch 24% op alles toe, dus dit is het maximum.`,
    fr: `La TVA normale en Islande est de 24%, et 11% sur l'alimentation, les livres, les hôtels et quelques autres choses. Certaines dépenses, comme le loyer et la santé, n'en ont pas. On applique quand même 24% à tout : c'est donc un maximum.`,
  },
  'tip.net': {
    en: calc => `What reaches your bank account over the year${calc}. Gross pay minus the 4% pension, minus state tax, minus town tax, minus the two fees, minus any child benefit you lose, plus or minus housing benefit if you count it.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Brutoloon min de 4% pensioen, min staatsbelasting, min gemeentebelasting, min de twee bijdragen, min de kinderbijslag die je verliest, plus of min de huurtoeslag als je die meetelt.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Salaire brut moins les 4% de retraite, moins l'impôt d'État, moins l'impôt communal, moins les deux redevances, moins les allocations perdues, plus ou moins l'aide au logement si vous la comptez.`,
  },
  'fl.sole': {
    en: `Sole trader`,
    nl: `Eenmanszaak`,
    fr: `Entreprise individuelle`,
  },
  'flHint.sole': {
    en: `Einstaklingsrekstur: you invoice in your own name and pay yourself a set wage, taxed like a salary.`,
    nl: `Einstaklingsrekstur: je factureert op eigen naam en kent jezelf een loon toe, belast zoals elk loon.`,
    fr: `Einstaklingsrekstur : vous facturez à votre nom et vous vous attribuez une paie, imposée comme un salaire.`,
  },
  'flTip.sole': {
    en: `The tax office expects you to pay yourself what someone else would pay you for the same work (reiknað endurgjald). You pay both pension shares and the social security tax on that pay. Profit above it only has income tax. Many freelancers use their own company (ehf.) instead. That is not modelled here.`,
    nl: `De belastingdienst verwacht dat je jezelf betaalt wat een ander je voor hetzelfde werk zou betalen (reiknað endurgjald). Op dat loon betaal je beide pensioendelen en de socialezekerheidsbelasting. Op de winst daarboven betaal je alleen inkomstenbelasting. Veel zelfstandigen werken met een eigen vennootschap (ehf.). Die is hier niet nagebouwd.`,
    fr: `Le fisc attend que vous vous versiez ce qu'un autre vous paierait pour le même travail (reiknað endurgjald). Sur cette paie, vous payez les deux parts de retraite et la taxe de sécurité sociale. Le bénéfice au-delà n'a que l'impôt sur le revenu. Beaucoup d'indépendants passent par leur propre société (ehf.). Elle n'est pas calculée ici.`,
  },
  'f.tip.komRule': {
    en: (lo, hi, avg) => `Each town sets its own income tax (útsvar), between ${lo} and ${hi} in 2026. The legal maximum is 14.97% and almost all towns charge it. Your monthly advance payments use the average, ${avg}; the difference is settled in the yearly tax bill.`,
    nl: (lo, hi, avg) => `Elke gemeente legt haar eigen inkomstenbelasting (útsvar) vast, tussen ${lo} en ${hi} in 2026. Het wettelijke maximum is 14,97% en bijna alle gemeenten vragen dat. Je maandelijkse voorschotten gebruiken het gemiddelde, ${avg}; het verschil wordt in de jaarlijkse aanslag verrekend.`,
    fr: (lo, hi, avg) => `Chaque commune fixe son impôt sur le revenu (útsvar), entre ${lo} et ${hi} en 2026. Le maximum légal est de 14,97% et presque toutes l'appliquent. Vos acomptes mensuels utilisent la moyenne, ${avg} ; la différence est réglée dans l'avis d'impôt annuel.`,
  },
  'f.tip.endur': {
    en: ref => `The tax office publishes a minimum for each trade. This page uses ${ref} a month, the lowest one for specialists (group A). If your turnover can't carry that, the page takes the highest pay it can carry once contributions are paid.`,
    nl: ref => `De belastingdienst publiceert een minimum per beroep. Deze pagina gebruikt ${ref} per maand, het laagste voor specialisten (groep A). Is je omzet daarvoor te laag, dan neemt de pagina het hoogste loon dat na de bijdragen nog kan.`,
    fr: ref => `Le fisc publie un minimum par métier. Cette page utilise ${ref} par mois, le plus bas pour les spécialistes (groupe A). Si votre chiffre d'affaires ne suffit pas, la page prend la paie la plus haute possible une fois les cotisations payées.`,
  },
  'f.tip.sp': {
    en: `You pay both shares yourself: 4% and 11.5% of the pay you set yourself, plus 0.10% for the rehabilitation fund (VIRK). None of it is taxed as income. Profit above that pay has no pension contribution.`,
    nl: `Je betaalt beide delen zelf: 4% en 11,5% van het loon dat je jezelf toekent, plus 0,10% voor het re-integratiefonds (VIRK). Op dat geld betaal je geen inkomstenbelasting. Op winst boven dat loon is er geen pensioenbijdrage.`,
    fr: `Vous payez les deux parts vous-même : 4% et 11,5% de la paie que vous vous attribuez, plus 0,10% pour le fonds de réadaptation (VIRK). Rien de tout cela n'est imposé comme revenu. Le bénéfice au-delà de cette paie n'a pas de cotisation retraite.`,
  },
  'f.tip.sf': {
    en: `6.35% of the pay you set yourself plus its 11.5% pension share. It counts as a business cost, so it is not taxed as income. Profit above that pay is outside it.`,
    nl: `6,35% van het loon dat je jezelf toekent plus het pensioendeel van 11,5%. Het telt als beroepskost, dus je betaalt er geen inkomstenbelasting op. Winst boven dat loon valt erbuiten.`,
    fr: `6,35% de la paie que vous vous attribuez plus sa part retraite de 11,5%. C'est une charge de l'activité, donc pas imposée comme revenu. Le bénéfice au-delà de cette paie n'y est pas soumis.`,
  },
  'f.tip.profit': {
    en: `What is left of your turnover after your pay, your pension and the social security tax. It is added to your pay and gets the same state and town income tax.`,
    nl: `Wat er van je omzet overblijft na je loon, je pensioen en de socialezekerheidsbelasting. Het komt bij je loon en krijgt dezelfde inkomstenbelasting voor staat en gemeente.`,
    fr: `Ce qui reste de votre chiffre d'affaires après votre paie, votre retraite et la taxe de sécurité sociale. Il s'ajoute à votre paie et subit le même impôt de l'État et de la commune.`,
  },
  'f.tip.taxable': {
    en: `The pay you set yourself, minus the 4% pension share, plus any profit. Both the state tax and the town tax are charged on this.`,
    nl: `Het loon dat je jezelf toekent, min het pensioendeel van 4%, plus de winst. Zowel de staats- als de gemeentebelasting worden hierop berekend.`,
    fr: `La paie que vous vous attribuez, moins la part retraite de 4%, plus le bénéfice. L'impôt de l'État et celui de la commune portent sur ce montant.`,
  },
  'f.tip.net': {
    en: `Your turnover minus pension, social security tax, state tax, town tax, the two fees and any child benefit you lose, plus or minus housing benefit if you count it.`,
    nl: `Je omzet min pensioen, socialezekerheidsbelasting, staatsbelasting, gemeentebelasting, de twee bijdragen en de kinderbijslag die je verliest, plus of min de huurtoeslag als je die meetelt.`,
    fr: `Votre chiffre d'affaires moins la retraite, la taxe de sécurité sociale, l'impôt d'État, l'impôt communal, les deux redevances et les allocations perdues, plus ou moins l'aide au logement si vous la comptez.`,
  },

  refEyebrow: { en: `Rules used · income year 2026`, nl: `Gebruikte regels · inkomstenjaar 2026`, fr: `Règles utilisées · revenus 2026` },
  'ref.er': {
    en: { h: `1 · Pension and employer charges`, li: [
      `Pension: <span class="num">4%</span> from you (not taxed), at least <span class="num">11.5%</span> from your employer.`,
      `Social security tax (tryggingagjald) <span class="num">6.35%</span> of wages and of that 11.5%, plus 0.10% for the rehabilitation fund, paid by the employer.`,
    ] },
    nl: { h: `1 · Pensioen en werkgeverslasten`, li: [
      `Pensioen: <span class="num">4%</span> van jou (niet belast), minstens <span class="num">11,5%</span> van je werkgever.`,
      `Socialezekerheidsbelasting (tryggingagjald) <span class="num">6,35%</span> van het loon en van die 11,5%, plus 0,10% voor het re-integratiefonds, betaald door de werkgever.`,
    ] },
    fr: { h: `1 · Retraite et charges patronales`, li: [
      `Retraite : <span class="num">4%</span> pour vous (non imposés), au moins <span class="num">11,5%</span> pour l'employeur.`,
      `Taxe de sécurité sociale (tryggingagjald) de <span class="num">6,35%</span> des salaires et de ces 11,5%, plus 0,10% pour le fonds de réadaptation, payés par l'employeur.`,
    ] },
  },
  'ref.taxable': {
    en: br => ({ h: `2 · State income tax`, li: [
      `Taxable income = gross pay minus the 4% pension.`,
      `State tax on each slice of taxable income, before the discount:${br}`,
      `Monthly limits used on payslips: kr 498,122 and kr 1,398,450.`,
    ] }),
    nl: br => ({ h: `2 · Staatsinkomstenbelasting`, li: [
      `Belastbaar inkomen = brutoloon min de 4% pensioen.`,
      `Staatsbelasting op elke schijf van het belastbaar inkomen, vóór de korting:${br}`,
      `Maandgrenzen op de loonstrook: kr 498.122 en kr 1.398.450.`,
    ] }),
    fr: br => ({ h: `2 · Impôt d'État sur le revenu`, li: [
      `Revenu imposable = brut moins les 4% de retraite.`,
      `Impôt d'État sur chaque tranche du revenu imposable, avant la réduction :${br}`,
      `Seuils mensuels utilisés sur la fiche de paie : 498 122 kr et 1 398 450 kr.`,
    ] }),
  },
  'ref.levels': {
    en: { h: `3 · Town income tax (útsvar)`, li: [
      `One rate on all income, from <span class="num">12.44%</span> (Fljótsdalshreppur) to the legal maximum of <span class="num">14.97%</span>, charged by Reykjavík and most others; average 14.94%. Rates for all 62 towns from the Association of Local Authorities.`,
      `Highest rate on each extra krona: 31.35% + 14.97% = <span class="num">46.32%</span>.`,
    ] },
    nl: { h: `3 · Gemeentelijke inkomstenbelasting (útsvar)`, li: [
      `Eén tarief op al het inkomen, van <span class="num">12,44%</span> (Fljótsdalshreppur) tot het wettelijke maximum van <span class="num">14,97%</span>, dat Reykjavík en de meeste andere vragen; gemiddeld 14,94%. Tarieven van alle 62 gemeenten van de Vereniging van Lokale Besturen.`,
      `Hoogste tarief op elke extra kroon: 31,35% + 14,97% = <span class="num">46,32%</span>.`,
    ] },
    fr: { h: `3 · Impôt communal (útsvar)`, li: [
      `Un seul taux sur tout le revenu, de <span class="num">12,44%</span> (Fljótsdalshreppur) au maximum légal de <span class="num">14,97%</span>, appliqué par Reykjavík et la plupart des autres ; moyenne 14,94%. Taux des 62 communes selon l'Association des collectivités locales.`,
      `Taux le plus haut sur chaque couronne en plus : 31,35% + 14,97% = <span class="num">46,32%</span>.`,
    ] },
  },
  'ref.credit': {
    en: { h: `4 · Tax discount and fees`, li: [
      `Tax discount for everyone: <span class="num">kr 869,898</span> a year (kr 72,492 a month), off state tax first, then town tax. Nothing is due on pay up to about kr 240,000 a month.`,
      `Broadcasting fee kr 22,200 and elderly care fund fee kr 14,614, per person aged 16 to 69 with income above kr 2,762,458.`,
    ] },
    nl: { h: `4 · Belastingkorting en bijdragen`, li: [
      `Belastingkorting voor iedereen: <span class="num">kr 869.898</span> per jaar (kr 72.492 per maand), eerst van de staatsbelasting, dan van de gemeentebelasting. Tot ongeveer kr 240.000 loon per maand is niets verschuldigd.`,
      `Omroepbijdrage kr 22.200 en ouderenzorgbijdrage kr 14.614, per persoon van 16 tot 69 met een inkomen boven kr 2.762.458.`,
    ] },
    fr: { h: `4 · Réduction d'impôt et redevances`, li: [
      `Réduction d'impôt pour tous : <span class="num">869 898 kr</span> par an (72 492 kr par mois), d'abord sur l'impôt d'État, puis sur l'impôt communal. Rien n'est dû jusqu'à environ 240 000 kr de paie par mois.`,
      `Redevance audiovisuelle de 22 200 kr et redevance maisons de retraite de 14 614 kr, par personne de 16 à 69 ans dont le revenu dépasse 2 762 458 kr.`,
    ] },
  },
  'ref.couple': {
    en: { h: `5 · Couples`, li: [
      `Married and registered couples are taxed separately. All of an unused tax discount goes to the other partner, so a couple with one income gets it twice. Sharing tax steps 2 and 3 ended in 2026.`,
      `Here, your tax is what the couple pays minus what the couple would pay if you earned nothing.`,
    ] },
    nl: { h: `5 · Koppels`, li: [
      `Getrouwde en geregistreerde koppels worden apart belast. Een ongebruikte belastingkorting gaat volledig naar de andere partner, dus een koppel met één inkomen krijgt ze twee keer. Schijf 2 en 3 delen kan sinds 2026 niet meer.`,
      `Hier is jouw belasting wat het koppel betaalt min wat het koppel zou betalen als jij niets verdiende.`,
    ] },
    fr: { h: `5 · Couples`, li: [
      `Les couples mariés et enregistrés sont imposés séparément. Toute la réduction d'impôt inutilisée passe à l'autre partenaire : un couple avec un seul revenu l'a donc deux fois. Le partage des tranches 2 et 3 a pris fin en 2026.`,
      `Ici, votre impôt est ce que paie le couple moins ce qu'il paierait si vous ne gagniez rien.`,
    ] },
  },
  'ref.fam': {
    en: { h: `6 · Children`, li: [
      `No tax break for children. Child benefit per child: <span class="num">kr 514,500</span> a year for a single parent, kr 345,000 for a couple, plus kr 130,000 under age 7; this page uses a child aged 7 or older.`,
      `Reduced by <span class="num">4%</span> of income above kr 5,844,000 (single) or kr 11,688,000 (couple, combined income).`,
    ] },
    nl: { h: `6 · Kinderen`, li: [
      `Geen belastingvoordeel voor kinderen. Kinderbijslag per kind: <span class="num">kr 514.500</span> per jaar voor een alleenstaande ouder, kr 345.000 voor een koppel, plus kr 130.000 onder 7 jaar; deze pagina rekent met een kind van 7 jaar of ouder.`,
      `Verminderd met <span class="num">4%</span> van het inkomen boven kr 5.844.000 (alleenstaand) of kr 11.688.000 (koppel, samengeteld inkomen).`,
    ] },
    fr: { h: `6 · Enfants`, li: [
      `Aucun avantage fiscal pour les enfants. Allocations par enfant : <span class="num">514 500 kr</span> par an pour un parent seul, 345 000 kr pour un couple, plus 130 000 kr avant 7 ans ; cette page utilise un enfant de 7 ans ou plus.`,
      `Réduites de <span class="num">4%</span> du revenu au-delà de 5 844 000 kr (seul) ou 11 688 000 kr (couple, revenu total).`,
    ] },
  },
  'ref.fl': {
    en: { h: `7 · Freelancers`, li: [
      `Sole trader: pay yourself at least what the tax office expects for your trade; <span class="num">kr 1,199,000</span> a month here.`,
      `On that pay: pension <span class="num">15.5%</span>, rehabilitation fund 0.10%, and tryggingagjald <span class="num">6.35%</span> of the pay plus its 11.5% pension share.`,
      `Profit above it: state and town income tax only.`,
    ] },
    nl: { h: `7 · Zelfstandigen`, li: [
      `Eenmanszaak: betaal jezelf minstens wat de belastingdienst voor je beroep verwacht; hier <span class="num">kr 1.199.000</span> per maand.`,
      `Op dat loon: pensioen <span class="num">15,5%</span>, re-integratiefonds 0,10%, en tryggingagjald <span class="num">6,35%</span> van het loon plus het pensioendeel van 11,5%.`,
      `Winst daarboven: alleen inkomstenbelasting voor staat en gemeente.`,
    ] },
    fr: { h: `7 · Indépendants`, li: [
      `Entreprise individuelle : versez-vous au moins ce que le fisc attend pour votre métier ; ici <span class="num">1 199 000 kr</span> par mois.`,
      `Sur cette paie : retraite <span class="num">15,5%</span>, fonds de réadaptation 0,10%, et tryggingagjald <span class="num">6,35%</span> de la paie plus sa part retraite de 11,5%.`,
      `Bénéfice au-delà : seulement l'impôt de l'État et de la commune.`,
    ] },
  },
  'ref.vat': {
    en: { h: `8 · VAT on spending`, li: [
      `Standard rate <span class="num">24%</span>, applied to all of your net pay as if you spent all of it.`,
      `The VAT hidden in a price = price × 24 / 124 = <span class="num">19.35%</span> of what you pay.`,
    ] },
    nl: { h: `8 · Btw op uitgaven`, li: [
      `Normaal tarief <span class="num">24%</span>, toegepast op je hele nettoloon alsof je het helemaal uitgeeft.`,
      `De btw verstopt in een prijs = prijs × 24 / 124 = <span class="num">19,35%</span> van wat je betaalt.`,
    ] },
    fr: { h: `8 · TVA sur les dépenses`, li: [
      `Taux normal de <span class="num">24%</span>, appliqué à tout votre salaire net comme si vous le dépensiez entièrement.`,
      `La TVA cachée dans un prix = prix × 24 / 124 = <span class="num">19,35%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `9 · Ministers and MPs`, li: [
      `Pay set by law and raised every 1 July: +3.5% in 2026 (law 60/2026). Since 1 July 2026: Prime Minister about <span class="num">kr 3.00 million</span> a month (estimate), minister kr 2,718,270, MP kr 1,667,683.`,
      `Taxed like any salary. MPs' travel and housing costs are paid back separately.`,
    ] },
    nl: { h: `9 · Ministers en parlementsleden`, li: [
      `Loon vastgelegd bij wet en elk jaar op 1 juli verhoogd: +3,5% in 2026 (wet 60/2026). Sinds 1 juli 2026: premier ongeveer <span class="num">kr 3,00 miljoen</span> per maand (schatting), minister kr 2.718.270, parlementslid kr 1.667.683.`,
      `Belast zoals elk loon. Reis- en woonkosten van parlementsleden worden apart terugbetaald.`,
    ] },
    fr: { h: `9 · Ministres et députés`, li: [
      `Paie fixée par la loi et augmentée chaque 1er juillet : +3,5% en 2026 (loi 60/2026). Depuis le 1er juillet 2026 : chef du gouvernement environ <span class="num">3,00 millions kr</span> par mois (estimation), ministre 2 718 270 kr, député 1 667 683 kr.`,
      `Imposée comme tout salaire. Les frais de déplacement et de logement des députés sont remboursés à part.`,
    ] },
  },
  'ref.hb': {
    en: { h: `10 · Housing benefit`, li: [
      `For tenants, per year for 1 to 6 people at home: <span class="num">kr 609,504</span>, kr 810,641, kr 944,732, kr 1,023,967, kr 1,109,298, kr 1,194,628. At most 75% of the rent.`,
      `Reduced by <span class="num">11%</span> of household income above kr 6,365,773, kr 8,466,478, kr 9,866,948, kr 10,694,499, kr 11,585,707 or kr 12,476,915. Income is before tax, after the 4% pension.`,
    ] },
    nl: { h: `10 · Huurtoeslag`, li: [
      `Voor huurders, per jaar voor 1 tot 6 mensen in huis: <span class="num">kr 609.504</span>, kr 810.641, kr 944.732, kr 1.023.967, kr 1.109.298, kr 1.194.628. Hoogstens 75% van de huur.`,
      `Verminderd met <span class="num">11%</span> van het gezinsinkomen boven kr 6.365.773, kr 8.466.478, kr 9.866.948, kr 10.694.499, kr 11.585.707 of kr 12.476.915. Inkomen vóór belasting, na de 4% pensioen.`,
    ] },
    fr: { h: `10 · Aide au logement`, li: [
      `Pour les locataires, par an pour 1 à 6 personnes au foyer : <span class="num">609 504 kr</span>, 810 641 kr, 944 732 kr, 1 023 967 kr, 1 109 298 kr, 1 194 628 kr. Au plus 75% du loyer.`,
      `Réduite de <span class="num">11%</span> du revenu du foyer au-delà de 6 365 773 kr, 8 466 478 kr, 9 866 948 kr, 10 694 499 kr, 11 585 707 kr ou 12 476 915 kr. Revenu avant impôt, après les 4% de retraite.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Holiday and December bonuses, union fees (about 1%), extra pension savings (up to 4%, not taxed, with 2% added by the employer) and the union funds the employer pays into.`,
      `Help with loan interest, Reykjavik's extra rent support, welfare from your town, kindergarten fees, tax on savings and investment income (22%), and the 6% tax on income of children under 16.`,
      `The figures are your final tax for the year, not what is taken from each payslip using the average town tax.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Vakantie- en decemberpremie, vakbondsbijdrage (ongeveer 1%), extra pensioensparen (tot 4%, niet belast, met 2% bijgelegd door de werkgever) en de vakbondsfondsen waarin de werkgever stort.`,
      `Steun voor rente op leningen, de extra huursteun van Reykjavik, bijstand van je gemeente, de prijs van de kleuteropvang, belasting op spaar- en beleggingsinkomen (22%), en de belasting van 6% op inkomen van kinderen onder 16.`,
      `De bedragen zijn je uiteindelijke belasting voor het jaar, niet wat van elke loonstrook gaat volgens de gemiddelde gemeentebelasting.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Primes de vacances et de décembre, cotisation syndicale (environ 1%), épargne retraite en plus (jusqu'à 4%, non imposée, avec 2% ajoutés par l'employeur) et les fonds syndicaux payés par l'employeur.`,
      `L'aide aux intérêts d'emprunt, l'aide au loyer en plus de Reykjavik, l'aide sociale de la commune, le prix de la garderie, l'impôt sur l'épargne et les placements (22%), et l'impôt de 6% sur les revenus des enfants de moins de 16 ans.`,
      `Les montants sont votre impôt final de l'année, pas ce qui est retenu sur chaque fiche de paie avec l'impôt communal moyen.`,
    ] },
  },
  inheritLink: {
    en: `What you'd pay on what you inherit, by relationship →`,
    nl: `Wat je zou betalen op wat je erft, per verwantschap →`,
    fr: `Ce que vous paieriez sur un héritage, par lien de parenté →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your yearly assessment (álagning) from Skatturinn decides.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je jaarlijkse aanslag (álagning) van Skatturinn is bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seule votre imposition annuelle (álagning) par Skatturinn fait foi.`,
  },
  'src.brackets': { en: `Skatturinn: tax steps 2026`, nl: `Skatturinn: belastingschijven 2026`, fr: `Skatturinn : tranches 2026` },
  'src.withholding': { en: `Skatturinn: withholding 2026`, nl: `Skatturinn: inhouding 2026`, fr: `Skatturinn : retenue à la source 2026` },
  'src.utsvar': { en: `Association of Local Authorities: útsvar rates`, nl: `Vereniging van Lokale Besturen: útsvar-tarieven`, fr: `Association des collectivités locales : taux d'útsvar` },
  'src.pwc': { en: `PwC: Iceland, other taxes`, nl: `PwC: IJsland, andere belastingen`, fr: `PwC : Islande, autres impôts` },
  'src.utv': { en: `island.is: broadcasting fee`, nl: `island.is: omroepbijdrage`, fr: `island.is : redevance audiovisuelle` },
  'src.fra': { en: `island.is: elderly fund fee`, nl: `island.is: ouderenfondsbijdrage`, fr: `island.is : fonds pour les aînés` },
  'src.hb': { en: `island.is: housing benefit`, nl: `island.is: huurtoeslag`, fr: `island.is : aide au logement` },
  'src.hbPay': { en: `island.is: income that counts for housing benefit`, nl: `island.is: inkomen dat telt voor huurtoeslag`, fr: `island.is : revenus pris en compte pour l'aide au logement` },
  'src.hbLimits': { en: `Regulation 1200/2016: income limits`, nl: `Reglement 1200/2016: inkomensgrenzen`, fr: `Règlement 1200/2016 : plafonds de revenu` },
  'src.bb': { en: `island.is: child benefit amounts`, nl: `island.is: bedragen kinderbijslag`, fr: `island.is : montants des allocations familiales` },
  'src.vat': { en: `PwC: Iceland, VAT`, nl: `PwC: IJsland, btw`, fr: `PwC : Islande, TVA` },
  'src.wages': { en: `Statistics Iceland: earnings 2025`, nl: `Statistics Iceland: lonen 2025`, fr: `Statistics Iceland : salaires 2025` },
  'src.minPay': { en: `Government: officials' pay update 2026`, nl: `Regering: loonaanpassing ambtsdragers 2026`, fr: `Gouvernement : hausse des rémunérations 2026` },
  'src.mpPay': {
    en: `Althingi: MPs' pay`,
    nl: `Althingi: loon parlementsleden`,
    fr: `Althingi : paie des députés`,
  },
  'src.ministerPay': {
    en: `Althingi: answer on ministers' pay 2026`,
    nl: `Althingi: antwoord over ministerlonen 2026`,
    fr: `Althingi : réponse sur la paie des ministres 2026`,
  },
  'src.pmPay': {
    en: `Government Offices Act 115/2011`,
    nl: `Wet op de regeringsdiensten 115/2011`,
    fr: `Loi 115/2011 sur les services du gouvernement`,
  },
  'src.cbPay': {
    en: `Central Bank Act 92/2019`,
    nl: `Wet op de centrale bank 92/2019`,
    fr: `Loi 92/2019 sur la banque centrale`,
  },
  'src.changes': {
    en: `Government: tax changes 2026`,
    nl: `Regering: belastingwijzigingen 2026`,
    fr: `Gouvernement : changements fiscaux 2026`,
  },
  'src.tgBase': {
    en: `Skatturinn: what tryggingagjald is charged on`,
    nl: `Skatturinn: waarop tryggingagjald geldt`,
    fr: `Skatturinn : assiette du tryggingagjald`,
  },
  'src.rehab': {
    en: `Act 60/2012: rehabilitation fund`,
    nl: `Wet 60/2012: re-integratiefonds`,
    fr: `Loi 60/2012 : fonds de réadaptation`,
  },
  'src.endur': {
    en: `Skatturinn: reiknað endurgjald 2026`,
    nl: `Skatturinn: reiknað endurgjald 2026`,
    fr: `Skatturinn : reiknað endurgjald 2026`,
  },
  'src.flPens': {
    en: `Lífeyrismál: pension for the self-employed`,
    nl: `Lífeyrismál: pensioen voor zelfstandigen`,
    fr: `Lífeyrismál : retraite des indépendants`,
  },
  'src.next': {
    en: `Government: withholding changes 2027`,
    nl: `Regering: wijzigingen inhouding 2027`,
    fr: `Gouvernement : retenue à la source 2027`,
  },

  // Known gaps and caveats
  'gap.polPay': {
    en: `The pay of the Prime Minister and of the central bank governor is an estimate: the amount in the law, plus the yearly updates. The same sum gives the published pay of ministers and MPs.`,
    nl: `Het loon van de premier en van de gouverneur van de centrale bank is een schatting: het bedrag uit de wet, plus de jaarlijkse aanpassingen. Dezelfde berekening geeft het gepubliceerde loon van ministers en parlementsleden.`,
    fr: `La paie du chef du gouvernement et du gouverneur de la banque centrale est une estimation : le montant de la loi, plus les mises à jour annuelles. Le même calcul donne la paie publiée des ministres et des députés.`,
  },
  'gap.polYear': {
    en: `Public pay since 1 July 2026 is used for the whole year, though January to June was paid at the lower 2025 amount.`,
    nl: `Het loon van ambtsdragers sinds 1 juli 2026 wordt voor het hele jaar gebruikt, hoewel januari tot juni aan het lagere bedrag van 2025 werd betaald.`,
    fr: `La rémunération publique en vigueur depuis le 1er juillet 2026 est utilisée pour toute l'année, alors que de janvier à juin c'était le montant plus bas de 2025.`,
  },
  'gap.check': {
    en: `The page finds the same tax-free wage as the government (kr 239,798 a month at the average town tax). Full take-home pay was not checked against the tax office's calculator, which could not be reached.`,
    nl: `De pagina vindt hetzelfde belastingvrije loon als de regering (kr 239.798 per maand bij de gemiddelde gemeentebelasting). Het volledige nettoloon is niet nagerekend met de rekentool van de belastingdienst, want die was onbereikbaar.`,
    fr: `La page trouve le même salaire non imposable que le gouvernement (239 798 kr par mois avec l'impôt communal moyen). Le net complet n'a pas été vérifié avec le simulateur du fisc, qui était injoignable.`,
  },
  'gap.hbTenant': {
    en: `Housing benefit: we assume a tenant with a registered lease and few savings. It is cut when the household's wealth passes kr 13,900,000, and gone 60% above that. Income of other adults at home, such as children over 18, would count too.`,
    nl: `Huurtoeslag: we gaan uit van een huurder met een geregistreerd contract en weinig spaargeld. De toeslag daalt als het vermogen van het gezin boven kr 13.900.000 komt, en is weg bij 60% daarboven. Inkomen van andere volwassenen in huis, zoals kinderen boven 18, zou ook meetellen.`,
    fr: `Aide au logement : on suppose un locataire avec un bail enregistré et peu d'épargne. L'aide baisse quand le patrimoine du foyer dépasse 13 900 000 kr, et disparaît 60% plus haut. Le revenu d'autres adultes au foyer, comme des enfants de plus de 18 ans, compterait aussi.`,
  },
  'gap.hbPay': {
    en: `Housing benefit is paid monthly from an income estimate and corrected after the year ends, so a raise may only cost you later, as money to pay back. The official page counts "taxable income before tax". We take that as pay after the 4% pension, as for income tax, but couldn't confirm it: the law's website refuses automated reading. If the 4% isn't taken off, the benefit shrinks and ends at a pay 4% lower.`,
    nl: `Huurtoeslag wordt elke maand betaald op basis van een geschat inkomen en na het jaar rechtgezet. Opslag kan je dus pas later iets kosten, als terugbetaling. De officiële pagina telt "belastbaar inkomen vóór belasting". We lezen dat als loon na de 4% pensioen, zoals bij de inkomstenbelasting, maar konden het niet bevestigen: de website met de wet weigert automatisch lezen. Gaat die 4% er niet af, dan daalt en stopt de toeslag bij een loon dat 4% lager ligt.`,
    fr: `L'aide au logement est versée chaque mois selon un revenu estimé, puis corrigée après la fin de l'année. Une hausse peut donc ne coûter que plus tard, sous forme de remboursement. La page officielle compte le « revenu imposable avant impôt ». On le lit comme la paie après les 4% de retraite, comme pour l'impôt sur le revenu, mais sans confirmation : le site de la loi refuse la lecture automatique. Si ces 4% ne sont pas retirés, l'aide baisse et s'arrête à une paie 4% plus basse.`,
  },
  'gap.local': {
    en: `Help decided by each town isn't counted. Reykjavik adds extra rent support after a social assessment, and it shrinks fast just above the income limit for the full housing benefit. Welfare (fjárhagsaðstoð) in Reykjavik goes up to kr 259,951 a month for one person and kr 415,922 for a couple. Pay comes off it, so very low or part-time pay gains little.`,
    nl: `Steun waarover elke gemeente zelf beslist, is niet meegeteld. Reykjavik geeft extra huursteun na een sociaal onderzoek, en die daalt snel net boven de inkomensgrens voor de volle huurtoeslag. De bijstand (fjárhagsaðstoð) gaat in Reykjavik tot kr 259.951 per maand voor één persoon en kr 415.922 voor een koppel. Loon gaat ervan af, dus een heel laag of deeltijds loon levert weinig op.`,
    fr: `Les aides décidées par chaque commune ne sont pas comptées. Reykjavik ajoute une aide au loyer après une évaluation sociale, et elle baisse vite juste au-dessus du plafond de revenu de l'aide au logement complète. L'aide sociale (fjárhagsaðstoð) y va jusqu'à 259 951 kr par mois pour une personne et 415 922 kr pour un couple. Le salaire en est déduit : une paie très basse ou à temps partiel rapporte donc peu.`,
  },
  'gap.care': {
    en: `Kindergarten fees aren't counted: each town sets its own. In Reykjavik, for a child there 8 hours a day, the discount drops in steps as the parents' income rises (at 8 and 13 million kr a year for a single parent, 11 and 18 million for a couple). Each step costs about kr 1,800 to 4,600 a month. New prices start on 1 February 2027.`,
    nl: `De prijs van de kleuteropvang is niet meegeteld: elke gemeente bepaalt die zelf. In Reykjavik daalt de korting voor een kind dat er 8 uur per dag is in stappen als het inkomen van de ouders stijgt (bij 8 en 13 miljoen kr per jaar voor een alleenstaande ouder, 11 en 18 miljoen voor een koppel). Elke stap kost ongeveer kr 1.800 tot 4.600 per maand. Vanaf 1 februari 2027 gelden nieuwe prijzen.`,
    fr: `Le prix de la garderie n'est pas compté : chaque commune fixe le sien. À Reykjavik, pour un enfant présent 8 heures par jour, la remise baisse par paliers quand le revenu des parents monte (à 8 et 13 millions de kr par an pour un parent seul, 11 et 18 millions pour un couple). Chaque palier coûte environ 1 800 à 4 600 kr par mois. De nouveaux prix s'appliquent dès le 1er février 2027.`,
  },
  'gap.loan': {
    en: `Homeowners: the State's help with mortgage interest (vaxtabætur) isn't counted. It is your loan interest minus 8.5% of your income, and also depends on what you own, so it can't be worked out here.`,
    nl: `Eigenaars: de staatssteun voor hypotheekrente (vaxtabætur) is niet meegeteld. Dat is je leningrente min 8,5% van je inkomen, en hangt ook af van je vermogen. We kunnen het hier dus niet berekenen.`,
    fr: `Propriétaires : l'aide de l'État aux intérêts d'emprunt (vaxtabætur) n'est pas comptée. C'est vos intérêts moins 8,5% de votre revenu, et elle dépend aussi de votre patrimoine : elle ne peut pas être calculée ici.`,
  },
  'gap.famYear': {
    en: `Child benefit and the two flat fees use the amounts paid in 2026. In reality your 2026 income decides what you get and pay in 2027, when those amounts are a bit higher.`,
    nl: `De kinderbijslag en de twee vaste bijdragen gebruiken de bedragen van 2026. In werkelijkheid bepaalt je inkomen van 2026 wat je in 2027 krijgt en betaalt, en dan liggen die bedragen iets hoger.`,
    fr: `Les allocations familiales et les deux redevances utilisent les montants de 2026. En réalité, vos revenus de 2026 décident de ce que vous recevez et payez en 2027, avec des montants un peu plus élevés.`,
  },
  'gap.flRef': {
    en: `Freelancers: the minimum pay depends on your trade and on whether you have staff. Specialists range from kr 1,199,000 to kr 2,397,000 a month, and the page uses the lowest. We could not open the official table to confirm which subgroup it belongs to. A lower amount is possible if you can justify it.`,
    nl: `Zelfstandigen: het minimumloon hangt af van je beroep en van je personeel. Voor specialisten gaat het van kr 1.199.000 tot kr 2.397.000 per maand, en de pagina gebruikt het laagste. We konden de officiële tabel niet openen om te bevestigen bij welke subgroep het hoort. Een lager bedrag kan als je het kunt verantwoorden.`,
    fr: `Indépendants : la paie minimum dépend de votre métier et de votre personnel. Pour les spécialistes, elle va de 1 199 000 à 2 397 000 kr par mois, et la page prend la plus basse. Nous n'avons pas pu ouvrir le tableau officiel pour confirmer le sous-groupe. Un montant plus bas est possible si vous pouvez le justifier.`,
  },
  'gap.flOut': {
    en: `Freelancers: your own company (ehf.) with dividends, real business costs, and the small yearly minimum base for tryggingagjald (kr 748,224) are left out. No official worked example was found to check the result.`,
    nl: `Zelfstandigen: een eigen vennootschap (ehf.) met dividend, echte beroepskosten en de kleine jaarlijkse minimumbasis voor tryggingagjald (kr 748.224) ontbreken. We vonden geen officieel rekenvoorbeeld om het resultaat na te gaan.`,
    fr: `Indépendants : la société (ehf.) avec dividendes, les vrais frais professionnels et la petite base annuelle minimum du tryggingagjald (748 224 kr) sont laissés de côté. Aucun exemple officiel n'a été trouvé pour vérifier le résultat.`,
  },
  'gap.next': {
    en: `From 1 January 2027 the tax discount is kr 914,974 and the tax steps start at kr 6,287,207 and kr 17,650,965. The rates stay the same. Higher child benefit was also proposed for 2027; we could not confirm the final vote.`,
    nl: `Vanaf 1 januari 2027 is de belastingkorting kr 914.974 en beginnen de schijven bij kr 6.287.207 en kr 17.650.965. De tarieven blijven gelijk. Er is ook een hogere kinderbijslag voorgesteld voor 2027; de eindstemming konden we niet bevestigen.`,
    fr: `À partir du 1er janvier 2027, la réduction d'impôt est de 914 974 kr et les tranches commencent à 6 287 207 kr et 17 650 965 kr. Les taux ne changent pas. Des allocations familiales plus élevées ont aussi été proposées pour 2027 ; nous n'avons pas pu confirmer le vote final.`,
  },
  'gap.under7': {
    en: `All children are taken as aged 7 or more. The kr 130,000 extra for a child under 7 is not added.`,
    nl: `Alle kinderen worden als 7 jaar of ouder beschouwd. De kr 130.000 extra voor een kind jonger dan 7 wordt niet bijgeteld.`,
    fr: `Tous les enfants sont supposés avoir 7 ans ou plus. Les 130 000 kr supplémentaires pour un enfant de moins de 7 ans ne sont pas ajoutés.`,
  },
  'gap.pension': {
    en: `The employer's pension share is 11.5% of pay, the usual rate in the private sector, also for politicians. Public sector funds and some union agreements use other rates.`,
    nl: `Het pensioendeel van de werkgever is 11,5% van het loon, het gewone tarief in de privésector, ook voor politici. Overheidsfondsen en sommige cao's gebruiken andere tarieven.`,
    fr: `La part patronale de retraite est de 11,5% du salaire, le taux habituel du privé, y compris pour les politiciens. Les caisses publiques et certaines conventions appliquent d'autres taux.`,
  },
  'gap.wages': {
    en: `The median wage (half of employees earn more, half less) and the average wage are 2025 figures from Statistics Iceland, a year older than the tax rules.`,
    nl: `Het mediaanloon (de helft van de werknemers verdient meer, de helft minder) en het gemiddelde loon zijn cijfers van 2025 van Statistics Iceland, een jaar ouder dan de belastingregels.`,
    fr: `Le salaire médian (la moitié des salariés gagne plus, l'autre moitié moins) et le salaire moyen sont des chiffres 2025 de Statistics Iceland, un an plus anciens que les règles fiscales.`,
  },
  'gap.notIncl': {
    en: `Holiday and December bonuses, union fees, extra pension savings and the rest of "What's not included" are left out.`,
    nl: `Vakantie- en decemberpremie, vakbondsbijdragen, extra pensioensparen en de rest van "Wat niet is meegerekend" ontbreken.`,
    fr: `Primes de vacances et de décembre, cotisations syndicales, épargne retraite en plus et le reste de « Ce qui n'est pas inclus » sont laissés de côté.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `These are the highest amounts in Reykjavík; each town sets its own. The couple's amount does not rise with children, but child benefit comes on top. The rent help is the national one; Reykjavík can raise it to 110,000 in total for people in a hard social situation.`,
    nl: `Dit zijn de hoogste bedragen in Reykjavik; elke gemeente kiest haar eigen bedragen. Het bedrag voor een koppel stijgt niet met kinderen, maar kinderbijslag komt erbovenop. De huurhulp is de nationale; Reykjavik kan ze optrekken tot 110.000 in totaal voor mensen in een moeilijke sociale situatie.`,
    fr: `Ce sont les montants maximaux à Reykjavik ; chaque commune fixe les siens. Le montant du couple n'augmente pas avec les enfants, mais les allocations familiales s'ajoutent. L'aide au loyer est nationale ; Reykjavik peut la porter à 110 000 au total pour les situations sociales difficiles.`,
  },
  'social.unemployment': {
    en: `The first two weeks and everything after the next three months are a flat 383,870 a month. The median wage hits the maximum in between. That needs 12 months of full-time work; 7 months gives a smaller share. Each child under 18 adds 15,355. Taxable.`,
    nl: `De eerste twee weken en alles na de drie maanden daarna zijn een vast bedrag van 383.870 per maand. Daartussen zit het mediaanloon aan het maximum. Daarvoor zijn 12 maanden voltijds werk nodig; 7 maanden geeft een kleiner deel. Elk kind onder 18 telt voor 15.355 extra. Belastbaar.`,
    fr: `Les deux premières semaines, puis tout ce qui suit les trois mois suivants, sont un forfait de 383 870 par mois. Entre les deux, le salaire médian atteint le maximum. Il faut 12 mois à temps plein ; 7 mois donnent une part réduite. Chaque enfant de moins de 18 ans ajoute 15 355. Imposable.`,
  },
  'social.child': {
    en: `The yearly amount divided by 12; it is paid in a few instalments. It includes 130,000 a year for a child under 7. It shrinks once a couple earns more than 12,214,000 a year.`,
    nl: `Het jaarbedrag gedeeld door 12; het wordt in enkele keren betaald. Er zit 130.000 per jaar in voor een kind onder 7. Het daalt zodra een koppel meer dan 12.214.000 per jaar verdient.`,
    fr: `Montant annuel divisé par 12 ; il est versé en quelques fois. Il comprend 130 000 par an pour un enfant de moins de 7 ans. Il baisse dès qu'un couple gagne plus de 12 214 000 par an.`,
  },
  'social.leave': {
    en: `One leave of 12 months, six for each parent; each can give six weeks to the other. So about 20 weeks are reserved for each parent. The mother must take the first two weeks after the birth. Paid up to 900,000 a month.`,
    nl: `Eén verlof van 12 maanden, zes per ouder; elk kan zes weken aan de ander geven. Dus ongeveer 20 weken zijn voorbehouden aan elke ouder. De moeder moet de eerste twee weken na de geboorte nemen. Betaald tot 900.000 per maand.`,
    fr: `Un seul congé de 12 mois, six par parent ; chacun peut céder six semaines à l'autre. Environ 20 semaines sont donc réservées à chacun. La mère doit prendre les deux premières semaines après la naissance. Payé jusqu'à 900 000 par mois.`,
  },
  'social.sick': {
    en: `For someone with a year at the same employer. In the first year you only earn two paid days per month worked; after five years it is three months. Then the state pays just 2,667 a day; most people also get money from their union's sickness fund.`,
    nl: `Voor wie een jaar bij dezelfde werkgever werkt. In het eerste jaar bouw je maar twee betaalde dagen per gewerkte maand op; na vijf jaar is het drie maanden. Daarna betaalt de staat slechts 2.667 per dag; de meesten krijgen ook geld uit het ziekenfonds van hun vakbond.`,
    fr: `Pour un an chez le même employeur. La première année ne donne que deux jours payés par mois travaillé ; après cinq ans, c'est trois mois. Ensuite l'État ne verse que 2 667 par jour ; la plupart reçoivent aussi une aide de la caisse maladie de leur syndicat.`,
  },
  'social.pension': {
    en: `For someone living alone, with 40 years of living in Iceland; with fewer years it is lower. It is the 2026 amount (365,592, plus 92,384 for living alone) raised by the 7.0% announced for January 2027. Other income reduces it. Taxable.`,
    nl: `Voor iemand die alleen woont en 40 jaar in IJsland woonde; met minder jaren is het lager. Het is het bedrag van 2026 (365.592, plus 92.384 voor wie alleen woont) verhoogd met de 7,0% die voor januari 2027 is aangekondigd. Ander inkomen verlaagt het. Belastbaar.`,
    fr: `Pour une personne vivant seule, avec 40 ans de résidence en Islande ; moins d'années, montant plus bas. C'est le montant de 2026 (365 592, plus 92 384 pour qui vit seul) relevé des 7,0 % annoncés pour janvier 2027. Les autres revenus le réduisent. Imposable.`,
  },
  'social.health': {
    en: `All residents are covered after six months. You pay part of each visit, at most 37,794 kr. in a month; a hospital stay is free.`,
    nl: `Alle inwoners zijn gedekt na zes maanden. Je betaalt een deel van elk bezoek, hoogstens 37.794 kr. in een maand; een ziekenhuisopname is gratis.`,
    fr: `Tous les résidents sont couverts après six mois. On paie une part de chaque visite, au plus 37 794 kr. en un mois ; l'hospitalisation est gratuite.`,
  },
};
