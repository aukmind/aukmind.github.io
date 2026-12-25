window.TAX_STRINGS = {
  title: { en: `Canadian Buying Power`, nl: `Canadese koopkracht`, fr: `Pouvoir d'achat au Canada` },
  eyebrow: { en: `Canada · tax year 2026 · employee`, nl: `Canada · belastingjaar 2026 · werknemer`, fr: `Canada · année d'imposition 2026 · salarié` },
  eyebrowMinister: { en: `Canada · tax year 2026 · Member of Parliament`, nl: `Canada · belastingjaar 2026 · parlementslid`, fr: `Canada · année d'imposition 2026 · député` },
  'f.eyebrow': {
    en: `Canada · tax year 2026 · freelancer`,
    nl: `Canada · belastingjaar 2026 · zelfstandige`,
    fr: `Canada · année d'imposition 2026 · travailleur autonome`,
  },
  lead: {
    en: `Every tax on a Canadian salary in 2026, from what your employer pays to what you can buy: CPP or QPP, Employment Insurance, federal income tax, your province's or territory's income tax, the Canada Workers Benefit and the Canada Child Benefit.`,
    nl: `Alle belastingen op een Canadees loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen: CPP of QPP, Employment Insurance, federale inkomstenbelasting, de inkomstenbelasting van je provincie of territorium, de Canada Workers Benefit en de Canada Child Benefit.`,
    fr: `Tous les prélèvements sur un salaire canadien en 2026, de ce que paie votre employeur à ce que vous pouvez acheter : RPC ou RRQ, assurance-emploi, impôt fédéral, impôt de votre province ou territoire, Allocation canadienne pour les travailleurs et Allocation canadienne pour enfants.`,
  },

  // Inputs panel
  'coupleHint': {
    en: `Married or living together as a couple (common-law). Each partner fills in their own tax return, but a partner with little income lowers the other's tax, and the Canada Child Benefit and Canada Workers Benefit look at both incomes.`,
    nl: `Gehuwd of samenwonend als koppel (common-law). Elke partner vult een eigen aangifte in, maar een partner met weinig inkomen verlaagt de belasting van de andere, en de Canada Child Benefit en de Canada Workers Benefit kijken naar beide inkomens.`,
    fr: `Mariés ou en couple de fait. Chacun remplit sa propre déclaration, mais un conjoint qui gagne peu fait baisser l'impôt de l'autre, et l'Allocation canadienne pour enfants et l'Allocation pour les travailleurs regardent les deux revenus.`,
  },

  under3: { en: `Of whom under 6`, nl: `Waarvan jonger dan 6`, fr: `Dont moins de 6 ans` },
  fewerUnder3: { en: `Fewer children under 6`, nl: `Minder kinderen onder 6`, fr: `Moins d'enfants de moins de 6 ans` },
  moreUnder3: { en: `More children under 6`, nl: `Meer kinderen onder 6`, fr: `Plus d'enfants de moins de 6 ans` },
  includePa: { en: `Count the Canada Workers Benefit`, nl: `Canada Workers Benefit meetellen`, fr: `Compter l'Allocation canadienne pour les travailleurs` },
  commune: { en: `Province or territory`, nl: `Provincie of territorium`, fr: `Province ou territoire` },
  searchCommune: { en: `Search a province or territory`, nl: `Zoek een provincie of territorium`, fr: `Rechercher une province ou un territoire` },
  searchN: { en: n => `Search ${n} provinces and territories`, nl: n => `Zoek in ${n} provincies en territoria`, fr: n => `Rechercher parmi ${n} provinces et territoires` },
  loadingCommunes: { en: `Loading provinces…`, nl: `Provincies laden…`, fr: `Chargement des provinces…` },
  noCommune: { en: q => `Nothing matches "${q}"`, nl: q => `Niets gevonden voor "${q}"`, fr: q => `Rien ne correspond à « ${q} »` },
  communesError: { en: `Couldn't load the province list.`, nl: `De lijst met provincies kon niet geladen worden.`, fr: `Impossible de charger la liste des provinces.` },
  setByCommune: { en: `(set by the province)`, nl: `(volgt uit de provincie)`, fr: `(déterminé par la province)` },
  noProv: { en: `no province picked`, nl: `geen provincie gekozen`, fr: `aucune province choisie` },
  'provHint.std': {
    en: (top, sales) => `The province takes at most ${top} of each extra dollar, on top of up to 33% for Ottawa. Sales tax ${sales} (GST plus HST or PST).`,
    nl: (top, sales) => `De provincie neemt hoogstens ${top} van elke extra dollar, bovenop tot 33% voor Ottawa. Omzetbelasting ${sales} (GST plus HST of PST).`,
    fr: (top, sales) => `La province prend au plus ${top} de chaque dollar en plus, en plus de 33% au maximum pour Ottawa. Taxe de vente ${sales} (TPS plus TVH ou TVP).`,
  },
  'provHint.on': {
    en: (top, sales) => `Highest rate ${top}, pushed up to 20.53% by Ontario's extra tax on top (surtax), plus the Ontario Health Premium. Sales tax (HST) ${sales}.`,
    nl: (top, sales) => `Hoogste tarief ${top}, door de extra belasting van Ontario (surtax) opgetrokken tot 20,53%, plus de Ontario Health Premium. Omzetbelasting (HST) ${sales}.`,
    fr: (top, sales) => `Taux le plus élevé ${top}, porté à 20,53% par la surtaxe de l'Ontario, plus la contribution-santé de l'Ontario. Taxe de vente (TVH) ${sales}.`,
  },
  'provHint.qc': {
    en: (top, sales) => `Quebec has its own income tax (highest rate ${top}), its own pension plan (QPP) and its own parental leave insurance (QPIP). In exchange, federal tax is cut by 16.5%. Sales tax (GST + QST) ${sales}.`,
    nl: (top, sales) => `Quebec heeft een eigen inkomstenbelasting (hoogste tarief ${top}), een eigen pensioenstelsel (QPP) en een eigen verzekering voor ouderschapsverlof (QPIP). In ruil daalt de federale belasting met 16,5%. Omzetbelasting (GST + QST) ${sales}.`,
    fr: (top, sales) => `Le Québec a son propre impôt (taux le plus élevé ${top}), son propre régime de retraite (RRQ) et sa propre assurance pour les congés parentaux (RQAP). En échange, l'impôt fédéral baisse de 16,5%. Taxe de vente (TPS + TVQ) ${sales}.`,
  },
  'prov.AB': { en: `Alberta`, nl: `Alberta`, fr: `Alberta` },
  'prov.BC': { en: `British Columbia`, nl: `Brits-Columbia`, fr: `Colombie-Britannique` },
  'prov.MB': { en: `Manitoba`, nl: `Manitoba`, fr: `Manitoba` },
  'prov.NB': { en: `New Brunswick`, nl: `New Brunswick`, fr: `Nouveau-Brunswick` },
  'prov.NL': { en: `Newfoundland and Labrador`, nl: `Newfoundland en Labrador`, fr: `Terre-Neuve-et-Labrador` },
  'prov.NS': { en: `Nova Scotia`, nl: `Nova Scotia`, fr: `Nouvelle-Écosse` },
  'prov.NT': { en: `Northwest Territories`, nl: `Northwest Territories`, fr: `Territoires du Nord-Ouest` },
  'prov.NU': { en: `Nunavut`, nl: `Nunavut`, fr: `Nunavut` },
  'prov.ON': { en: `Ontario`, nl: `Ontario`, fr: `Ontario` },
  'prov.PE': { en: `Prince Edward Island`, nl: `Prins Edwardeiland`, fr: `Île-du-Prince-Édouard` },
  'prov.QC': { en: `Quebec`, nl: `Quebec`, fr: `Québec` },
  'prov.SK': { en: `Saskatchewan`, nl: `Saskatchewan`, fr: `Saskatchewan` },
  'prov.YT': { en: `Yukon`, nl: `Yukon`, fr: `Yukon` },
  'size.small': { en: `Small payroll`, nl: `Kleine loonsom`, fr: `Petite masse salariale` },
  'size.large': { en: `Large payroll`, nl: `Grote loonsom`, fr: `Grande masse salariale` },
  'tip.size': {
    en: `Five provinces tax employers on the total they pay in wages. A big employer pays the full rate on every salary: Ontario and BC 1.95%, Manitoba 2.15%, Newfoundland and Labrador 2%, and in Quebec 4.26% for the Health Services Fund plus 1% for training. A small employer (total wages under CA$1 million in Ontario and BC, CA$2.5 million in Manitoba, CA$2 million in Newfoundland and Labrador) pays nothing, except in Quebec, where the Health Services Fund starts at 1.65%.`,
    nl: `Vijf provincies belasten werkgevers op het totaal dat ze aan lonen betalen. Een grote werkgever betaalt het volle tarief op elk loon: Ontario en BC 1,95%, Manitoba 2,15%, Newfoundland en Labrador 2%, en in Quebec 4,26% voor het Health Services Fund plus 1% voor opleiding. Een kleine werkgever (totale loonsom onder CA$ 1 miljoen in Ontario en BC, CA$ 2,5 miljoen in Manitoba, CA$ 2 miljoen in Newfoundland en Labrador) betaalt niets, behalve in Quebec, waar het Health Services Fund begint bij 1,65%.`,
    fr: `Cinq provinces taxent les employeurs sur le total des salaires qu'ils versent. Un grand employeur paie le plein taux sur chaque salaire : Ontario et C.-B. 1,95%, Manitoba 2,15%, Terre-Neuve-et-Labrador 2%, et au Québec 4,26% pour le Fonds des services de santé plus 1% pour la formation. Un petit employeur (masse salariale sous 1 million CA$ en Ontario et en C.-B., 2,5 millions au Manitoba, 2 millions à Terre-Neuve-et-Labrador) ne paie rien, sauf au Québec où le FSS commence à 1,65%.`,
  },
  vatStandard: { en: `(GST + provincial sales tax)`, nl: `(GST + provinciale omzetbelasting)`, fr: `(TPS + taxe de vente provinciale)` },
  includeVat: { en: `Include sales tax on what you spend`, nl: `Omzetbelasting op je uitgaven meerekenen`, fr: `Inclure la taxe de vente sur vos dépenses` },
  vatRateLabel: { en: `Sales tax rate:`, nl: `Omzetbelasting:`, fr: `Taux de taxe de vente :` },
  'comp.vat': { en: `GST/HST/PST`, nl: `GST/HST/PST`, fr: `TPS/TVH/TVP` },
  'bd.vat': { en: r => `Sales tax on spending it all (${r})`, nl: r => `Omzetbelasting als je alles uitgeeft (${r})`, fr: r => `Taxe de vente si vous dépensez tout (${r})` },
  'rowDesc.full': { en: `employer + employee + sales tax`, nl: `werkgever + werknemer + omzetbelasting`, fr: `employeur + salarié + taxe de vente` },
  'rowTipM.full': {
    en: `Everything your employer pays on top, plus the taxes taken from you, plus sales tax, as a share of what your job costs your employer.`,
    nl: `Alles wat je werkgever bovenop betaalt, plus de belastingen die van jou worden ingehouden, plus omzetbelasting, als deel van wat je job je werkgever kost.`,
    fr: `Tout ce que votre employeur paie en plus, plus les impôts retenus sur vous, plus la taxe de vente, en part de ce que votre emploi coûte à votre employeur.`,
  },
  afterTaxVat: { en: v => `${v} after tax and sales tax`, nl: v => `${v} na belasting en omzetbelasting`, fr: v => `${v} après impôts et taxe de vente` },
  vatWhenSpent: { en: `Sales tax, paid when you spend it`, nl: `Omzetbelasting, betaald wanneer je het uitgeeft`, fr: `Taxe de vente, payée quand vous le dépensez` },
  'chip.full': {
    en: `<b>Full tax</b>: of everything your job costs your employer, the share that ends up as tax, sales tax included.`,
    nl: `<b>Totale belasting</b>: van alles wat je job je werkgever kost, het deel dat als belasting eindigt, omzetbelasting inbegrepen.`,
    fr: `<b>Taxation totale</b> : sur tout ce que votre emploi coûte à votre employeur, la part qui finit en impôts, taxe de vente comprise.`,
  },
  'chip.power': {
    en: vat => `<b>Buying power</b>: of everything your job costs your employer, the share you can really spend on things${vat ? ', after sales tax' : ''}. It's what's left after ${vat ? 'Full' : 'Work'} tax.`,
    nl: vat => `<b>Koopkracht</b>: van alles wat je job je werkgever kost, het deel dat je echt aan dingen kunt uitgeven${vat ? ', na omzetbelasting' : ''}. Het is wat overblijft na de ${vat ? 'totale belasting' : 'belasting op arbeid'}.`,
    fr: vat => `<b>Pouvoir d'achat</b> : sur tout ce que votre emploi coûte à votre employeur, la part que vous pouvez vraiment dépenser${vat ? ', après taxe de vente' : ''}. C'est ce qui reste après la ${vat ? 'taxation totale' : 'taxation du travail'}.`,
  },
  raise: {
    en: o => `A raise of <b>${o.h} gross/month</b> costs your employer <b>${o.cost}</b>/month and adds <b>${o.net}</b> to your net pay${o.afterVat ? `, which buys <b>${o.afterVat}</b> worth of goods after sales tax` : ''}. <b>${o.taxShare}</b> of what your employer pays for the raise goes to tax.`,
    nl: o => `Een opslag van <b>${o.h} bruto/maand</b> kost je werkgever <b>${o.cost}</b>/maand en levert je <b>${o.net}</b> extra nettoloon op${o.afterVat ? `, waarmee je na omzetbelasting voor <b>${o.afterVat}</b> aan goederen koopt` : ''}. <b>${o.taxShare}</b> van wat je werkgever voor de opslag betaalt, gaat naar belastingen.`,
    fr: o => `Une augmentation de <b>${o.h} brut/mois</b> coûte <b>${o.cost}</b>/mois à votre employeur et ajoute <b>${o.net}</b> à votre salaire net${o.afterVat ? `, de quoi acheter <b>${o.afterVat}</b> de biens après taxe de vente` : ''}. <b>${o.taxShare}</b> de ce que votre employeur paie pour l'augmentation va aux impôts.`,
  },
  'tip.vatH': { en: `Sales tax on what you spend`, nl: `Omzetbelasting op wat je uitgeeft`, fr: `Taxe de vente sur vos dépenses` },
  'tip.vat1': {
    en: (r, base, price, vat) => `Sales tax of ${r} is added at the till: an item tagged ${base} costs <b>${price}</b>, and ${vat} of that goes to Ottawa and the province.`,
    nl: (r, base, price, vat) => `Omzetbelasting van ${r} komt er aan de kassa bij: een product met een prijskaartje van ${base} kost <b>${price}</b>, en ${vat} daarvan gaat naar Ottawa en de provincie.`,
    fr: (r, base, price, vat) => `La taxe de vente de ${r} s'ajoute en caisse : un article affiché ${base} coûte <b>${price}</b>, dont ${vat} vont à Ottawa et à la province.`,
  },
  'tip.vat2': {
    en: (r, rr, share) => `So sales tax is ${r} ÷ ${rr} = <b>${share}</b> of what you pay, not ${r}%.`,
    nl: (r, rr, share) => `Omzetbelasting is dus ${r} ÷ ${rr} = <b>${share}</b> van wat je betaalt, niet ${r}%.`,
    fr: (r, rr, share) => `La taxe de vente représente donc ${r} ÷ ${rr} = <b>${share}</b> de ce que vous payez, pas ${r}%.`,
  },
  'tip.yoursVat': {
    en: `Your net salary minus the sales tax paid on everything you buy with it.`,
    nl: `Je nettoloon min de omzetbelasting op alles wat je ermee koopt.`,
    fr: `Votre salaire net moins la taxe de vente payée sur tout ce que vous achetez avec.`,
  },
  'tip.vatM': {
    en: `GST is 5% everywhere. Five provinces combine it with their own tax into one HST (13% to 15%). British Columbia, Manitoba and Saskatchewan add their own sales tax (PST), Quebec adds QST, and Alberta and the territories only have GST. Basic food, rent and many services carry no sales tax, so the real amount you pay is usually lower than this.`,
    nl: `GST is overal 5%. Vijf provincies voegen die samen met hun eigen belasting tot één HST (13% tot 15%). Brits-Columbia, Manitoba en Saskatchewan heffen een eigen omzetbelasting (PST) erbovenop, Quebec een QST, en Alberta en de territoria hebben enkel GST. Op basisvoeding, huur en veel diensten zit geen omzetbelasting, dus wat je echt betaalt is meestal lager.`,
    fr: `La TPS est de 5% partout. Cinq provinces la fusionnent avec leur propre taxe en une TVH (13% à 15%). La Colombie-Britannique, le Manitoba et la Saskatchewan ajoutent leur taxe de vente (TVP), le Québec la TVQ, et l'Alberta et les territoires n'ont que la TPS. L'épicerie de base, les loyers et beaucoup de services ne sont pas taxés : ce que vous payez vraiment est donc souvent plus bas.`,
  },

  // Minister mode
  ministerOn: { en: `🏛️ I AM AN MP OR MINISTER`, nl: `🏛️ IK BEN PARLEMENTSLID OF MINISTER`, fr: `🏛️ JE SUIS DÉPUTÉ OU MINISTRE` },
  'minRole.mp': { en: `Member of Parliament`, nl: `Parlementslid`, fr: `Député` },
  'minRole.sec': { en: `Secretary of State`, nl: `Staatssecretaris`, fr: `Secrétaire d'État` },
  'minRole.min': { en: `Cabinet Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `An MP's base pay (sessional allowance) plus the extra salary for the job. Taxed like any wage, with CPP or QPP pension contributions. MPs don't pay Employment Insurance.`,
    nl: `Het basisloon van een parlementslid (parlementaire vergoeding) plus het extra loon voor de functie. Belast zoals elk loon, met CPP- of QPP-pensioenbijdragen. Parlementsleden betalen geen Employment Insurance.`,
    fr: `La paie de base d'un député (indemnité de session) plus le traitement en plus pour la fonction. Imposé comme tout salaire, avec les cotisations de retraite RPC ou RRQ. Les députés ne cotisent pas à l'assurance-emploi.`,
  },
  minSalaryHint: {
    en: `Yearly pay from 1 April 2026. By default, the amount set by law.`,
    nl: `Jaarloon vanaf 1 april 2026. Standaard het bedrag dat de wet vastlegt.`,
    fr: `Paie annuelle depuis le 1er avril 2026. Par défaut, le montant fixé par la loi.`,
  },
  'tip.ministerRules': {
    en: `Every MP gets the same base pay (sessional allowance): CA$217,700 from 1 April 2026. It goes up each April in line with pay deals in private companies. Some jobs add a salary on top: CA$217,700 more for the Prime Minister, CA$103,600 for a Cabinet Minister, CA$77,500 for a Secretary of State. It is all taxed like a normal wage, with CPP or QPP but no Employment Insurance. Not counted: what they pay into the MP pension plan, the official homes, and the travel and office budgets.`,
    nl: `Elk parlementslid krijgt hetzelfde basisloon (parlementaire vergoeding): CA$ 217.700 vanaf 1 april 2026. Het stijgt elk jaar in april zoals de loonakkoorden in privébedrijven. Sommige functies geven er een loon bovenop: CA$ 217.700 extra voor de premier, CA$ 103.600 voor een minister, CA$ 77.500 voor een staatssecretaris. Alles wordt belast als een gewoon loon, met CPP of QPP maar zonder Employment Insurance. Niet meegeteld: wat ze in het pensioenplan voor parlementsleden storten, de ambtswoningen, en de reis- en kantoorbudgetten.`,
    fr: `Chaque député reçoit la même paie de base (indemnité de session) : 217 700 CA$ depuis le 1er avril 2026. Elle augmente chaque avril comme les hausses négociées dans les entreprises privées. Certaines fonctions ajoutent un traitement : 217 700 CA$ de plus pour le premier ministre, 103 600 CA$ pour un ministre, 77 500 CA$ pour un secrétaire d'État. Tout est imposé comme un salaire normal, avec RPC ou RRQ mais sans assurance-emploi. Non comptés : ce qu'ils versent au régime de retraite des députés, les résidences officielles, et les budgets de déplacement et de bureau.`,
  },
  'bd.minGross': { en: `Sessional allowance and salary`, nl: `Parlementaire vergoeding en loon`, fr: `Indemnité et traitement` },
  'bd.minEr': { en: `Government CPP/QPP contributions`, nl: `CPP/QPP-bijdragen van de overheid`, fr: `Cotisations RPC/RRQ de l'État` },
  'bd.minEe': { en: `CPP/QPP contributions`, nl: `CPP/QPP-bijdragen`, fr: `Cotisations RPC/RRQ` },
  'bd.stateCost': { en: `Total paid by the government`, nl: `Totaal betaald door de overheid`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: `The MP's base pay plus the extra salary for the job. Office budget, official home and travel are not included.`,
    nl: `Het basisloon van een parlementslid plus het extra loon voor de functie. Kantoorbudget, ambtswoning en reizen zitten er niet in.`,
    fr: `La paie de base du député plus le traitement en plus pour la fonction. Budget de bureau, résidence officielle et déplacements non compris.`,
  },
  'tip.stateCost': {
    en: `The pay plus the same CPP or QPP amount paid again by the employer. The federal government doesn't pay the provincial tax on wages.`,
    nl: `Het loon plus hetzelfde CPP- of QPP-bedrag, nog eens betaald door de werkgever. De federale overheid betaalt geen provinciale belasting op lonen.`,
    fr: `La paie plus le même montant de RPC ou RRQ, versé une seconde fois par l'employeur. L'État fédéral ne paie pas la taxe provinciale sur les salaires.`,
  },
  'tip.minEr': {
    en: `The House of Commons pays the same CPP or QPP amount as the MP. No Employment Insurance and no provincial tax on wages. We don't count what the House puts into the MP pension plan.`,
    nl: `Het Lagerhuis betaalt hetzelfde CPP- of QPP-bedrag als het parlementslid. Geen Employment Insurance en geen provinciale belasting op lonen. Wat het Lagerhuis in het pensioenplan voor parlementsleden stort, tellen we niet mee.`,
    fr: `La Chambre des communes verse le même montant de RPC ou RRQ que le député. Pas d'assurance-emploi ni de taxe provinciale sur les salaires. Ce que la Chambre verse au régime de retraite des députés n'est pas compté.`,
  },
  'tip.minEe': {
    en: `CPP or QPP like any employee, up to the second upper limit. MPs aren't covered by Employment Insurance. We don't count what they pay into the MP pension plan.`,
    nl: `CPP of QPP zoals elke werknemer, tot de tweede bovengrens. Parlementsleden zijn niet verzekerd bij Employment Insurance. Wat ze in het pensioenplan voor parlementsleden storten, tellen we niet mee.`,
    fr: `RPC ou RRQ comme tout salarié, jusqu'au second plafond. Les députés ne sont pas couverts par l'assurance-emploi. Ce qu'ils versent au régime de retraite des députés n'est pas compté.`,
  },
  'tip.minCwb': { en: `Nobody gets it at this income.`, nl: `Bij dit inkomen krijgt niemand ze.`, fr: `Personne ne la reçoit à ce revenu.` },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.min': { en: `Cabinet Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.sec': { en: `Secretary of State`, nl: `Staatssecretaris`, fr: `Secrétaire d'État` },
  'stat.mp': { en: `Member of Parliament`, nl: `Parlementslid`, fr: `Député` },
  'pol.stat.pm': { en: `Sessional allowance plus the Prime Minister's salary`, nl: `Parlementaire vergoeding plus het loon van de premier`, fr: `Indemnité de session plus le traitement du premier ministre` },
  'pol.stat.min': { en: `Sessional allowance plus a minister's salary`, nl: `Parlementaire vergoeding plus het loon van een minister`, fr: `Indemnité de session plus le traitement d'un ministre` },
  'pol.stat.sec': { en: `Sessional allowance plus a Secretary of State's salary`, nl: `Parlementaire vergoeding plus het loon van een staatssecretaris`, fr: `Indemnité de session plus le traitement d'un secrétaire d'État` },
  'pol.stat.mp': { en: `Sessional allowance, without the office budget`, nl: `Parlementaire vergoeding, zonder kantoorbudget`, fr: `Indemnité de session, hors budget de bureau` },
  'polNote.pm': {
    en: `Taxed like a wage, with CPP or QPP, no Employment Insurance. The official homes (24 Sussex, Harrington Lake) and travel aren't counted. The face sits at the salary an ordinary employee would need to take home the same, with your household. The dot is the real gross pay.`,
    nl: `Belast als loon, met CPP of QPP, zonder Employment Insurance. De ambtswoningen (24 Sussex, Harrington Lake) en reizen tellen niet mee. Het hoofdje staat bij het loon dat een gewone werknemer nodig heeft om hetzelfde over te houden, met jouw gezin. Het bolletje is het echte brutoloon.`,
    fr: `Imposé comme un salaire, avec RPC ou RRQ, sans assurance-emploi. Les résidences officielles (24 Sussex, lac Harrington) et les déplacements ne sont pas comptés. La tête est placée au salaire dont un salarié ordinaire aurait besoin pour toucher le même net, avec votre foyer. Le point est le vrai brut.`,
  },
  'polNote.min': {
    en: `Taxed like a wage, with CPP or QPP, no Employment Insurance. The MP pension contribution isn't counted. The face sits at the salary an ordinary employee would need to take home the same. The dot is the real gross pay.`,
    nl: `Belast als loon, met CPP of QPP, zonder Employment Insurance. De pensioenbijdrage van parlementsleden telt niet mee. Het hoofdje staat bij het loon dat een gewone werknemer nodig heeft om hetzelfde over te houden. Het bolletje is het echte brutoloon.`,
    fr: `Imposé comme un salaire, avec RPC ou RRQ, sans assurance-emploi. La cotisation de retraite des députés n'est pas comptée. La tête est placée au salaire dont un salarié ordinaire aurait besoin pour toucher le même net. Le point est le vrai brut.`,
  },
  'polNote.sec': {
    en: `Taxed like a wage, with CPP or QPP, no Employment Insurance. The MP pension contribution isn't counted. The face sits at the salary an ordinary employee would need to take home the same. The dot is the real gross pay.`,
    nl: `Belast als loon, met CPP of QPP, zonder Employment Insurance. De pensioenbijdrage van parlementsleden telt niet mee. Het hoofdje staat bij het loon dat een gewone werknemer nodig heeft om hetzelfde over te houden. Het bolletje is het echte brutoloon.`,
    fr: `Imposé comme un salaire, avec RPC ou RRQ, sans assurance-emploi. La cotisation de retraite des députés n'est pas comptée. La tête est placée au salaire dont un salarié ordinaire aurait besoin pour toucher le même net. Le point est le vrai brut.`,
  },
  'polNote.mp': {
    en: `Taxed like a wage, with CPP or QPP, no Employment Insurance. The MP pension contribution and the office and staff budgets aren't counted. The face sits at the salary an ordinary employee would need to take home the same. The dot is the real gross pay.`,
    nl: `Belast als loon, met CPP of QPP, zonder Employment Insurance. De pensioenbijdrage van parlementsleden en het kantoor- en personeelsbudget tellen niet mee. Het hoofdje staat bij het loon dat een gewone werknemer nodig heeft om hetzelfde over te houden. Het bolletje is het echte brutoloon.`,
    fr: `Imposé comme un salaire, avec RPC ou RRQ, sans assurance-emploi. La cotisation de retraite des députés et les budgets de bureau et de personnel ne sont pas comptés. La tête est placée au salaire dont un salarié ordinaire aurait besoin pour toucher le même net. Le point est le vrai brut.`,
  },
  polNote: {
    en: links => `Hover a name for details, click it to zoom in. Their yearly gross pay is shown per month (÷ 12). Each one sits where an ordinary employee in your province would take home the same. Pay rates: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Hun jaarlijks brutoloon staat per maand op de grafiek (÷ 12). Elk staat waar een gewone werknemer in jouw provincie hetzelfde zou overhouden. Lonen: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. Leur brut annuel est montré par mois (÷ 12). Chacun est placé là où un salarié ordinaire de votre province toucherait le même net. Rémunérations : ${links}.`,
  },
  'src.pol.pm': { en: `House of Commons: additional salaries 2026`, nl: `Lagerhuis: extra lonen 2026`, fr: `Chambre des communes : traitements 2026` },
  'src.pol.min': { en: `House of Commons: additional salaries 2026`, nl: `Lagerhuis: extra lonen 2026`, fr: `Chambre des communes : traitements 2026` },
  'src.pol.sec': { en: `House of Commons: additional salaries 2026`, nl: `Lagerhuis: extra lonen 2026`, fr: `Chambre des communes : traitements 2026` },
  'src.pol.mp': { en: `House of Commons: sessional allowance 2026`, nl: `Lagerhuis: parlementaire vergoeding 2026`, fr: `Chambre des communes : indemnité de session 2026` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Zones on the chart
  'zone.taxStart': { en: `Income tax starts`, nl: `Inkomstenbelasting begint`, fr: `Début de l'impôt` },
  'zoneTitle.taxStart': {
    en: z => `Why does a raise cost more from ${z.from}?`,
    nl: z => `Waarom kost opslag meer vanaf ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus à partir de ${z.from} ?`,
  },
  'zoneBody.taxStart': {
    en: (z, bpa, two, p) => `Until here, tax credits wipe out your federal tax. The main one is the basic personal amount of ${bpa} a year${two ? ', counted a second time (or nearly) for your partner or your first child' : ''}. From ${z.from} on they are used up, and each extra dollar pays the first federal rate.${p ? ` The tax of ${p} works the same way and starts ${z.point ? 'at the same point' : `by ${z.to}`}.` : ''}`,
    nl: (z, bpa, two, p) => `Tot hier vegen belastingkredieten je federale belasting weg. Het belangrijkste is het persoonlijk basisbedrag van ${bpa} per jaar${two ? ', dat (bijna) een tweede keer telt voor je partner of je eerste kind' : ''}. Vanaf ${z.from} zijn ze op, en betaalt elke extra dollar het eerste federale tarief.${p ? ` De belasting van ${p} werkt net zo en begint ${z.point ? 'op hetzelfde punt' : `uiterlijk bij ${z.to}`}.` : ''}`,
    fr: (z, bpa, two, p) => `Jusqu'ici, les crédits d'impôt effacent votre impôt fédéral. Le principal est le montant personnel de base de ${bpa} par an${two ? ', compté une seconde fois (ou presque) pour votre conjoint ou votre premier enfant' : ''}. À partir de ${z.from}, ils sont épuisés et chaque dollar en plus paie le premier taux fédéral.${p ? ` L'impôt provincial (${p}) marche de la même façon et commence ${z.point ? 'au même point' : `au plus tard à ${z.to}`}.` : ''}`,
  },
  'zone.spouse': { en: `Partner's tax break shrinks`, nl: `Voordeel van je partner krimpt`, fr: `L'avantage du conjoint fond` },
  'zoneTitle.spouse': {
    en: z => `Why is a small second income taxed up to ${z.to}?`,
    nl: z => `Waarom wordt een klein tweede inkomen belast tot ${z.to}?`,
    fr: z => `Pourquoi un petit second revenu est-il taxé jusqu'à ${z.to} ?`,
  },
  'zoneBody.spouse': {
    en: (z, bpa, p) => `You pay little or no income tax yourself yet, but your partner does. They get a tax break for a partner with little income: up to ${bpa} a year for the federal tax, and an amount set by ${p} for its own tax. Each dollar you earn shrinks it, so your partner pays more. At ${z.to} the break is used up.`,
    nl: (z, bpa, p) => `Je betaalt zelf nog weinig of geen inkomstenbelasting, maar je partner wel. Die krijgt een belastingvoordeel voor een partner met weinig inkomen: tot ${bpa} per jaar voor de federale belasting, en een eigen bedrag voor de belasting van ${p}. Elke dollar die jij verdient, verkleint dat voordeel, dus je partner betaalt meer. Bij ${z.to} is het op.`,
    fr: (z, bpa, p) => `Vous ne payez encore que peu ou pas d'impôt vous-même, mais votre conjoint en paie. Il a droit à un avantage pour un conjoint qui gagne peu : jusqu'à ${bpa} par an pour l'impôt fédéral, et un montant propre à l'impôt provincial (${p}). Chaque dollar que vous gagnez le réduit, et votre conjoint paie donc plus. À ${z.to}, il n'en reste rien.`,
  },
  'zone.cwbFull': { en: `Workers Benefit at its top`, nl: `Workers Benefit op haar top`, fr: `L'aide aux travailleurs au maximum` },
  'zoneTitle.cwbFull': {
    en: z => `Why does a raise cost more from ${z.from}?`,
    nl: z => `Waarom kost opslag meer vanaf ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus à partir de ${z.from} ?`,
  },
  'zoneBody.cwbFull': {
    en: (z, max, inn) => `At very low pay, the Canada Workers Benefit adds ${inn} to each extra dollar you earn. At ${z.from} it reaches its maximum of ${max} a year and stops growing, so a raise no longer gets that bonus.`,
    nl: (z, max, inn) => `Bij een heel laag loon legt de Canada Workers Benefit ${inn} bij op elke extra dollar die je verdient. Bij ${z.from} bereikt ze haar maximum van ${max} per jaar en groeit ze niet meer, dus opslag krijgt die bonus niet meer.`,
    fr: (z, max, inn) => `À très bas revenu, l'Allocation canadienne pour les travailleurs ajoute ${inn} à chaque dollar gagné en plus. À ${z.from}, elle atteint son maximum de ${max} par an et n'augmente plus : une hausse n'a donc plus ce bonus.`,
  },
  'zone.cwb': { en: `Workers Benefit shrinks`, nl: `Workers Benefit krimpt`, fr: `L'aide aux travailleurs baisse` },
  'zoneTitle.cwb': {
    en: z => `Why so high between ${z.from} and ${z.to}?`,
    nl: z => `Waarom zo hoog tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi si élevé entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.cwb': {
    en: (z, max, out, fam) => `The Canada Workers Benefit tops up low pay by up to ${max} a year${fam ? ' for your household' : ''}. Here you lose ${out} of each extra dollar of net income from it, on top of contributions and income tax. At ${z.to} it is all gone.`,
    nl: (z, max, out, fam) => `De Canada Workers Benefit vult lage lonen aan met tot ${max} per jaar${fam ? ' voor jouw gezin' : ''}. Hier verlies je er ${out} van elke extra dollar netto-inkomen van, bovenop bijdragen en inkomstenbelasting. Bij ${z.to} is ze helemaal weg.`,
    fr: (z, max, out, fam) => `L'Allocation canadienne pour les travailleurs complète les bas revenus, jusqu'à ${max} par an${fam ? ' pour votre foyer' : ''}. Ici, vous en perdez ${out} de chaque dollar de revenu net en plus, en plus des cotisations et de l'impôt. À ${z.to}, elle a disparu.`,
  },
  'zone.provLow': { en: `Provincial break fades`, nl: `Provinciaal voordeel krimpt`, fr: `L'allègement provincial fond` },
  'zoneTitle.provLow': {
    en: z => `Why so high between ${z.from} and ${z.to}?`,
    nl: z => `Waarom zo hoog tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi si élevé entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.provLow': {
    en: (z, p, on) => `${p} cuts the tax of people with low incomes${on ? ', with the Ontario tax reduction and the LIFT credit' : ''}. Up to ${z.from} the cut covers most or all of your provincial tax. Then it shrinks as you earn more, so each extra dollar is taxed and also costs you part of the cut. At ${z.to} nothing is left of it.`,
    nl: (z, p, on) => `${p} verlaagt de belasting van mensen met een laag inkomen${on ? ', met de Ontario tax reduction en het LIFT-krediet' : ''}. Tot ${z.from} dekt die verlaging het grootste deel of alles van je provinciale belasting. Daarna krimpt ze als je meer verdient: elke extra dollar wordt belast en kost je ook een stuk van de verlaging. Bij ${z.to} blijft er niets van over.`,
    fr: (z, p, on) => `Province : ${p}. L'impôt des bas revenus y est réduit${on ? ', avec la réduction d\'impôt de l\'Ontario et le crédit LIFT' : ''}. Jusqu'à ${z.from}, cette réduction couvre l'essentiel ou la totalité de votre impôt provincial. Ensuite, elle fond quand vous gagnez plus : chaque dollar en plus est imposé et vous coûte aussi un bout de la réduction. À ${z.to}, il n'en reste rien.`,
  },
  'zone.ccb': { en: `Child benefit shrinks`, nl: `Kinderbijslag krimpt`, fr: `L'allocation enfants baisse` },
  'zoneTitle.ccb': {
    en: z => `Why so high between ${z.from} and ${z.to}?`,
    nl: z => `Waarom zo hoog tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi si élevé entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.ccb': {
    en: (z, r1, r2, a, b) => `The Canada Child Benefit is paid in full up to a family net income of ${a} a year. Above that you lose ${r1} of each extra dollar. From ${b} (${z.to} here) you lose only ${r2}.`,
    nl: (z, r1, r2, a, b) => `De Canada Child Benefit wordt volledig betaald tot een netto gezinsinkomen van ${a} per jaar. Daarboven verlies je ${r1} van elke extra dollar. Vanaf ${b} (hier ${z.to}) verlies je nog maar ${r2}.`,
    fr: (z, r1, r2, a, b) => `L'Allocation canadienne pour enfants est versée en entier jusqu'à un revenu net familial de ${a} par an. Au-delà, vous perdez ${r1} de chaque dollar en plus. À partir de ${b} (${z.to} ici), vous n'en perdez plus que ${r2}.`,
  },
  'zone.ccbSlow': { en: `Child benefit falls slower`, nl: `Kinderbijslag daalt trager`, fr: `L'allocation baisse moins vite` },
  'zoneTitle.ccbSlow': {
    en: z => `Why does the rate drop at ${z.from}?`,
    nl: z => `Waarom daalt het tarief bij ${z.from}?`,
    fr: z => `Pourquoi le taux baisse-t-il à ${z.from} ?`,
  },
  'zoneBody.ccbSlow': {
    en: (z, r1, r2, b) => `Your partner's income has already started cutting the Canada Child Benefit, so your first dollar costs the family ${r1} of it. Once the family's net income reaches ${b} a year, each extra dollar costs only ${r2}.`,
    nl: (z, r1, r2, b) => `Door het inkomen van je partner daalt de Canada Child Benefit al, dus je eerste dollar kost het gezin er ${r1} van. Zodra het netto gezinsinkomen ${b} per jaar bereikt, kost elke extra dollar nog maar ${r2}.`,
    fr: (z, r1, r2, b) => `Le revenu de votre conjoint fait déjà baisser l'Allocation canadienne pour enfants : votre premier dollar en coûte ${r1} au foyer. Quand le revenu net familial atteint ${b} par an, chaque dollar en plus n'en coûte plus que ${r2}.`,
  },
  'zone.ccbEnd': { en: `Child benefit is gone`, nl: `Kinderbijslag is op`, fr: `Fin de l'allocation enfants` },
  'zoneTitle.ccbEnd': {
    en: z => `Why does the rate drop at ${z.from}?`,
    nl: z => `Waarom daalt het tarief bij ${z.from}?`,
    fr: z => `Pourquoi le taux baisse-t-il à ${z.from} ?`,
  },
  'zoneBody.ccbEnd': {
    en: (z, last, r2) => `Until here, each extra dollar still took ${r2} off your Canada Child Benefit. At a family net income of about ${last} a year nothing is left to lose, so a raise costs you less.`,
    nl: (z, last, r2) => `Tot hier ging er van elke extra dollar nog ${r2} van je Canada Child Benefit af. Bij een netto gezinsinkomen van ongeveer ${last} per jaar valt er niets meer te verliezen, dus kost opslag je minder.`,
    fr: (z, last, r2) => `Jusqu'ici, chaque dollar en plus retirait encore ${r2} de votre Allocation canadienne pour enfants. À un revenu net familial d'environ ${last} par an, il n'y a plus rien à perdre : une hausse vous coûte donc moins.`,
  },
  'zone.prov2': { en: `2nd provincial bracket`, nl: `2e provinciale schijf`, fr: `2e tranche provinciale` },
  'zoneTitle.prov2': {
    en: z => `Why does a raise cost more from ${z.from}?`,
    nl: z => `Waarom kost opslag meer vanaf ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus à partir de ${z.from} ?`,
  },
  'zoneBody.prov2': {
    en: (z, p, a, b, at) => `Above ${at} of net income a year, the rate of ${p} goes from ${a} to ${b}. Only the part above that amount pays the higher rate.`,
    nl: (z, p, a, b, at) => `Boven ${at} netto-inkomen per jaar gaat het tarief van ${p} van ${a} naar ${b}. Enkel het deel boven dat bedrag betaalt het hogere tarief.`,
    fr: (z, p, a, b, at) => `Au-delà de ${at} de revenu net par an, le taux provincial (${p}) passe de ${a} à ${b}. Seule la part au-dessus de ce montant paie le taux plus élevé.`,
  },
  'zone.second': { en: `2nd tax bracket`, nl: `2e belastingschijf`, fr: `2e tranche d'impôt` },
  'zoneTitle.second': {
    en: z => `Why does a raise cost more from ${z.from}?`,
    nl: z => `Waarom kost opslag meer vanaf ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus à partir de ${z.from} ?`,
  },
  'zoneBody.second': {
    en: (z, f, pv, p) => `The second tax bracket starts here: at ${f} of net income a year for the federal tax${pv ? `, and at ${pv} for ${p}` : ''}. Only the part above pays the higher rate, so a raise never makes you lose money.`,
    nl: (z, f, pv, p) => `Hier begint de tweede belastingschijf: bij ${f} netto-inkomen per jaar voor de federale belasting${pv ? `, en bij ${pv} voor ${p}` : ''}. Enkel het deel erboven betaalt het hogere tarief, dus door opslag verlies je nooit geld.`,
    fr: (z, f, pv, p) => `La deuxième tranche d'impôt commence ici : à ${f} de revenu net par an pour l'impôt fédéral${pv ? `, et à ${pv} pour l'impôt provincial (${p})` : ''}. Seule la part au-dessus paie le taux plus élevé : une hausse ne vous fait donc jamais perdre d'argent.`,
  },
  'zone.ohp': { en: `Health Premium step`, nl: `Trap in de Health Premium`, fr: `Palier contribution-santé` },
  'zoneTitle.ohp': {
    en: z => `Why the bump at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi la bosse à ${z.from} ?`,
  },
  'zoneBody.ohp': {
    en: (z, a, b) => `The Ontario Health Premium goes up in steps. Here it climbs from ${a} to ${b} a year over just CA$600 of extra income, a quarter of each dollar. After that it stays flat until the next step. Smaller, gentler steps (6 cents per dollar) start at CA$20,000 and CA$36,000 of income a year.`,
    nl: (z, a, b) => `De Ontario Health Premium stijgt in trappen. Hier gaat ze van ${a} naar ${b} per jaar over amper CA$ 600 extra inkomen, een kwart van elke dollar. Daarna blijft ze gelijk tot de volgende trap. Kleinere, zachtere trappen (6 cent per dollar) beginnen bij CA$ 20.000 en CA$ 36.000 inkomen per jaar.`,
    fr: (z, a, b) => `La contribution-santé de l'Ontario monte par paliers. Ici, elle passe de ${a} à ${b} par an sur seulement 600 CA$ de revenu en plus, soit un quart de chaque dollar. Ensuite, elle ne bouge plus jusqu'au palier suivant. Des paliers plus doux (6 cents par dollar) commencent à 20 000 CA$ et 36 000 CA$ de revenu par an.`,
  },
  'zone.ohp2': { en: `Health Premium step`, nl: `Trap in de Health Premium`, fr: `Palier contribution-santé` },
  'zoneTitle.ohp2': {
    en: z => `Why the bump at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi la bosse à ${z.from} ?`,
  },
  'zoneBody.ohp2': {
    en: (z, a, b) => `The Ontario Health Premium goes up in steps. Here it climbs from ${a} to ${b} a year over just CA$600 of extra income, a quarter of each dollar. After that it stays flat until the next step.`,
    nl: (z, a, b) => `De Ontario Health Premium stijgt in trappen. Hier gaat ze van ${a} naar ${b} per jaar over amper CA$ 600 extra inkomen, een kwart van elke dollar. Daarna blijft ze gelijk tot de volgende trap.`,
    fr: (z, a, b) => `La contribution-santé de l'Ontario monte par paliers. Ici, elle passe de ${a} à ${b} par an sur seulement 600 CA$ de revenu en plus, soit un quart de chaque dollar. Ensuite, elle ne bouge plus jusqu'au palier suivant.`,
  },
  'zone.ohp3': { en: `Health Premium step`, nl: `Trap in de Health Premium`, fr: `Palier contribution-santé` },
  'zoneTitle.ohp3': {
    en: z => `Why the bump at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi la bosse à ${z.from} ?`,
  },
  'zoneBody.ohp3': {
    en: (z, a, b) => `The Ontario Health Premium goes up in steps. Here it climbs from ${a} to ${b} a year over just CA$600 of extra income, a quarter of each dollar. After that it stays flat until the next step.`,
    nl: (z, a, b) => `De Ontario Health Premium stijgt in trappen. Hier gaat ze van ${a} naar ${b} per jaar over amper CA$ 600 extra inkomen, een kwart van elke dollar. Daarna blijft ze gelijk tot de volgende trap.`,
    fr: (z, a, b) => `La contribution-santé de l'Ontario monte par paliers. Ici, elle passe de ${a} à ${b} par an sur seulement 600 CA$ de revenu en plus, soit un quart de chaque dollar. Ensuite, elle ne bouge plus jusqu'au palier suivant.`,
  },
  'zone.caps': { en: `Contributions stop`, nl: `Bijdragen stoppen`, fr: `Fin des cotisations` },
  'zoneTitle.caps': {
    en: z => `Why does the rate fall between ${z.from} and ${z.to}?`,
    nl: z => `Waarom daalt het tarief tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi le taux baisse-t-il entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.caps': {
    en: (z, y1, y2, ei, qc, se) => `Contributions have upper limits.${se ? '' : ` Employment Insurance stops at ${ei} a year.`} ${qc ? 'QPP' : 'CPP'} drops to a lower rate above ${y1} and stops at ${y2}. ${se ? 'You pay both shares, so the fall is bigger than for an employee.' : 'This holds for your share and for your employer\'s.'} Past ${z.to}, a raise pays little more than income tax.`,
    nl: (z, y1, y2, ei, qc, se) => `Bijdragen hebben een bovengrens.${se ? '' : ` Employment Insurance stopt bij ${ei} per jaar.`} ${qc ? 'QPP' : 'CPP'} zakt boven ${y1} naar een lager tarief en stopt bij ${y2}. ${se ? 'Je betaalt beide delen, dus de daling is groter dan bij een werknemer.' : 'Dat geldt voor jouw deel en voor dat van je werkgever.'} Voorbij ${z.to} betaal je op opslag bijna alleen nog inkomstenbelasting.`,
    fr: (z, y1, y2, ei, qc, se) => `Les cotisations ont un plafond.${se ? '' : ` L'assurance-emploi s'arrête à ${ei} par an.`} ${qc ? 'Le RRQ' : 'Le RPC'} passe à un taux plus bas au-delà de ${y1} et s'arrête à ${y2}. ${se ? 'Vous payez les deux parts : la baisse est donc plus forte que pour un salarié.' : 'Cela vaut pour votre part et pour celle de votre employeur.'} Au-delà de ${z.to}, une hausse ne paie presque plus que l'impôt.`,
  },
  'zone.third': { en: `3rd tax bracket`, nl: `3e belastingschijf`, fr: `3e tranche d'impôt` },
  'zoneTitle.third': {
    en: z => `Why does a raise cost more from ${z.from}?`,
    nl: z => `Waarom kost opslag meer vanaf ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus à partir de ${z.from} ?`,
  },
  'zoneBody.third': {
    en: (z, f, pv, p, sur) => `The third federal bracket starts at ${f} of net income a year${pv ? `. The rate of ${p} also goes up, from ${pv}` : ''}.${sur ? ' Around the same level you reach the second part of Ontario\'s surtax, a tax on your Ontario tax.' : ''}`,
    nl: (z, f, pv, p, sur) => `De derde federale schijf begint bij ${f} netto-inkomen per jaar${pv ? `. Ook het tarief van ${p} stijgt, vanaf ${pv}` : ''}.${sur ? ' Rond hetzelfde niveau bereik je het tweede deel van de surtax van Ontario, een belasting op je Ontario-belasting.' : ''}`,
    fr: (z, f, pv, p, sur) => `La troisième tranche fédérale commence à ${f} de revenu net par an${pv ? `. Le taux provincial (${p}) monte aussi, à partir de ${pv}` : ''}.${sur ? ' Vers le même niveau, vous atteignez la seconde partie de la surtaxe de l\'Ontario, un impôt sur votre impôt ontarien.' : ''}`,
  },
  'zone.top': { en: `Top federal brackets`, nl: `Hoogste federale schijven`, fr: `Dernières tranches fédérales` },
  'zoneTitle.top': {
    en: z => `Why does a raise cost more from ${z.from}?`,
    nl: z => `Waarom kost opslag meer vanaf ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus à partir de ${z.from} ?`,
  },
  'zoneBody.top': {
    en: (z, a, b) => `The fourth federal bracket starts at ${a} of net income a year and the last one at ${b}. In between, your tax-free basic personal amount also shrinks a little.`,
    nl: (z, a, b) => `De vierde federale schijf begint bij ${a} netto-inkomen per jaar en de laatste bij ${b}. Daartussen krimpt ook je belastingvrije persoonlijk basisbedrag een beetje.`,
    fr: (z, a, b) => `La quatrième tranche fédérale commence à ${a} de revenu net par an et la dernière à ${b}. Entre les deux, votre montant personnel de base non imposé diminue aussi un peu.`,
  },

  // Freelance
  'fl.sole': {
    en: `Sole proprietor`,
    nl: `Eenmanszaak`,
    fr: `Entreprise individuelle`,
  },
  'flHint.sole': {
    en: `Self-employed, not incorporated, no business expenses.`,
    nl: `Zelfstandig zonder vennootschap, zonder beroepskosten.`,
    fr: `À son compte, sans société ni frais professionnels.`,
  },
  'flTip.sole': {
    en: `Your profit is taxed as your own income. You pay both the employee's and the employer's share of CPP (QPP in Quebec). There is no Employment Insurance unless you sign up for it. A company (corporation) follows other rules, not shown here.`,
    nl: `Je winst wordt belast als je eigen inkomen. Je betaalt zowel het werknemers- als het werkgeversdeel van CPP (QPP in Quebec). Er is geen Employment Insurance, tenzij je er zelf voor kiest. Een vennootschap (corporation) volgt andere regels, die staan hier niet.`,
    fr: `Votre bénéfice est imposé comme votre propre revenu. Vous payez la part salariale et la part patronale du RPC (RRQ au Québec). Pas d'assurance-emploi, sauf si vous y adhérez. Une société par actions suit d'autres règles, non montrées ici.`,
  },
  'comp.sf': {
    en: `Contributions you pay yourself`,
    nl: `Bijdragen die je zelf betaalt`,
    fr: `Cotisations que vous payez vous-même`,
  },
  'tip.sf': {
    en: `You pay both shares of CPP: 11.9% of your profit between CA$3,500 and CA$74,600, then 8% (CPP2) up to CA$85,000. The employer's half and the newer extra part come off your taxable income. The other half gives a tax credit. No Employment Insurance.`,
    nl: `Je betaalt beide delen van CPP: 11,9% van je winst tussen CA$ 3.500 en CA$ 74.600, daarna 8% (CPP2) tot CA$ 85.000. De helft van de werkgever en het nieuwere extra deel gaan van je belastbaar inkomen af. De andere helft geeft een belastingkrediet. Geen Employment Insurance.`,
    fr: `Vous payez les deux parts du RPC : 11,9% de votre bénéfice entre 3 500 CA$ et 74 600 CA$, puis 8% (RPC2) jusqu'à 85 000 CA$. La moitié patronale et la partie supplémentaire, plus récente, sont déduites de votre revenu imposable. L'autre moitié donne un crédit d'impôt. Pas d'assurance-emploi.`,
  },
  'tip.sfQc': {
    en: `You pay both shares of QPP: 12.6% of your profit between CA$3,500 and CA$74,600, then 8% (QPP2) up to CA$85,000. Parental insurance (QPIP) is 0.764% up to CA$103,000. Quebec also asks the self-employed for a health contribution: 1% of income above CA$18,500, at most CA$150, then 1% again above CA$64,355, up to CA$1,000 in all. Part of QPP and QPIP comes off your taxable income.`,
    nl: `Je betaalt beide delen van QPP: 12,6% van je winst tussen CA$ 3.500 en CA$ 74.600, daarna 8% (QPP2) tot CA$ 85.000. De ouderschapsverzekering (QPIP) is 0,764% tot CA$ 103.000. Quebec vraagt zelfstandigen ook een gezondheidsbijdrage: 1% van het inkomen boven CA$ 18.500, hoogstens CA$ 150, en daarna opnieuw 1% boven CA$ 64.355, tot CA$ 1.000 in totaal. Een deel van QPP en QPIP gaat van je belastbaar inkomen af.`,
    fr: `Vous payez les deux parts du RRQ : 12,6% de votre bénéfice entre 3 500 CA$ et 74 600 CA$, puis 8% (RRQ2) jusqu'à 85 000 CA$. L'assurance parentale (RQAP) est de 0,764% jusqu'à 103 000 CA$. Le Québec demande aussi aux travailleurs autonomes une cotisation santé : 1% du revenu au-delà de 18 500 CA$, au plus 150 CA$, puis encore 1% au-delà de 64 355 CA$, jusqu'à 1 000 CA$ en tout. Une partie du RRQ et du RQAP est déduite de votre revenu imposable.`,
  },
  'bd.hsf': {
    en: `Quebec health contribution (HSF)`,
    nl: `Gezondheidsbijdrage Quebec (HSF)`,
    fr: `Cotisation santé du Québec (FSS)`,
  },
  'f.bd.cpp': {
    en: `CPP 11.9%`,
    nl: `CPP 11,9%`,
    fr: `RPC 11,9%`,
  },
  'f.bd.cpp2': {
    en: `CPP2 8%`,
    nl: `CPP2 8%`,
    fr: `RPC2 8%`,
  },
  'f.bd.qpp': {
    en: `QPP 12.6%`,
    nl: `QPP 12,6%`,
    fr: `RRQ 12,6%`,
  },
  'f.bd.qpp2': {
    en: `QPP2 8%`,
    nl: `QPP2 8%`,
    fr: `RRQ2 8%`,
  },
  'f.tip.taxable': {
    en: `Your profit minus the contributions you may deduct: the employer's half of CPP or QPP, the newer extra part, and in Quebec part of QPIP. Federal and provincial tax rates apply to this amount.`,
    nl: `Je winst min de bijdragen die je mag aftrekken: de werkgeverhelft van CPP of QPP, het nieuwere extra deel, en in Quebec een deel van QPIP. De federale en provinciale tarieven gelden op dit bedrag.`,
    fr: `Votre bénéfice moins les cotisations déductibles : la moitié patronale du RPC ou du RRQ, la partie supplémentaire plus récente, et au Québec une partie du RQAP. Les taux fédéraux et provinciaux s'appliquent à ce montant.`,
  },
  'f.tip.fedShort': {
    en: `Your net income is taxed in five slices, from 14% to 33%. Then you get 14% back on the tax-free basic personal amount and on half of your base CPP or QPP. Employees also get the Canada employment amount; you don't.`,
    nl: `Je netto-inkomen wordt belast in vijf schijven, van 14% tot 33%. Daarna krijg je 14% terug op het belastingvrije persoonlijk basisbedrag en op de helft van je basis-CPP of -QPP. Werknemers krijgen ook het Canada employment amount, jij niet.`,
    fr: `Votre revenu net est imposé en cinq tranches, de 14% à 33%. Ensuite, vous récupérez 14% du montant personnel de base non imposé et de la moitié de votre RPC ou RRQ de base. Les salariés ont aussi le montant canadien pour emploi, pas vous.`,
  },
  'f.tip.net': {
    en: calc => `What you keep over the year${calc}: your turnover, minus the contributions you pay yourself, minus federal and provincial income tax, plus the Canada Workers Benefit, minus the Canada Child Benefit your income makes you lose.`,
    nl: calc => `Wat je over het jaar overhoudt${calc}: je omzet, min de bijdragen die je zelf betaalt, min federale en provinciale inkomstenbelasting, plus de Canada Workers Benefit, min de Canada Child Benefit die je door je inkomen verliest.`,
    fr: calc => `Ce que vous gardez sur l'année${calc} : votre chiffre d'affaires, moins les cotisations que vous payez vous-même, moins les impôts fédéral et provincial, plus l'Allocation pour les travailleurs, moins l'Allocation canadienne pour enfants que votre revenu vous fait perdre.`,
  },
  'f.grossSalary': { en: `Turnover (invoiced, without sales tax)`, nl: `Omzet (gefactureerd, zonder omzetbelasting)`, fr: `Chiffre d'affaires (facturé, hors taxe de vente)` },
  'f.basisTip.gross': { en: `What you invoice your clients, before sales tax. The page assumes you have no real business expenses: take them off first if you do.`, nl: `Wat je aan klanten factureert, zonder omzetbelasting. De pagina gaat ervan uit dat je geen echte beroepskosten hebt: trek ze er eerst af als je die wel hebt.`, fr: `Ce que vous facturez à vos clients, hors taxe de vente. La page suppose que vous n'avez pas de vrais frais professionnels : retirez-les d'abord si vous en avez.` },
  'f.rowDesc.full': { en: `contributions + income tax + sales tax`, nl: `bijdragen + inkomstenbelasting + omzetbelasting`, fr: `cotisations + impôt sur le revenu + taxe de vente` },
  'f.raise': { en: o => `If you invoice <b>${o.h} a month</b> more, you keep <b>${o.net}</b> of it${o.afterVat ? `, enough to buy <b>${o.afterVat}</b> of things once sales tax is paid` : ''}. So <b>${o.taxShare}</b> goes to taxes and contributions.`, nl: o => `Factureer je <b>${o.h} per maand</b> meer, dan hou je daar <b>${o.net}</b> van over${o.afterVat ? `, goed voor <b>${o.afterVat}</b> aan aankopen als de omzetbelasting betaald is` : ''}. Er gaat dus <b>${o.taxShare}</b> naar belastingen en bijdragen.`, fr: o => `Si vous facturez <b>${o.h} par mois</b> de plus, vous en gardez <b>${o.net}</b>${o.afterVat ? `, de quoi acheter pour <b>${o.afterVat}</b> une fois la taxe de vente payée` : ''}. <b>${o.taxShare}</b> part donc en impôts et cotisations.` },
  'f.chip.full': { en: `<b>Full tax</b>: of all the money your clients pay you, the share that ends up with the state, sales tax on your shopping included.`, nl: `<b>Totale belasting</b>: van al het geld dat je klanten je betalen, het deel dat bij de staat belandt, omzetbelasting op je aankopen inbegrepen.`, fr: `<b>Taxation totale</b> : sur tout l'argent que vos clients vous versent, la part qui finit chez l'État, taxe de vente sur vos achats comprise.` },
  'f.chip.power': {
    en: vat => `<b>Buying power</b>: of all the money your clients pay you, the share you can really spend on things${vat ? ' once sales tax is paid' : ''}. Add ${vat ? 'Full' : 'Work'} tax to it and you get 100%.`,
    nl: vat => `<b>Koopkracht</b>: van al het geld dat je klanten je betalen, het deel dat je echt kunt besteden${vat ? ' als de omzetbelasting betaald is' : ''}. Tel er de ${vat ? 'totale belasting' : 'belasting op arbeid'} bij en je komt op 100%.`,
    fr: vat => `<b>Pouvoir d'achat</b> : sur tout l'argent que vos clients vous versent, la part que vous pouvez vraiment dépenser${vat ? ' une fois la taxe de vente payée' : ''}. Ajoutez-y la ${vat ? 'taxation totale' : 'taxation du travail'} et vous obtenez 100 %.`,
  },
  'f.rowTipM.full': { en: `Your contributions, your income tax and the sales tax you pay when you spend the rest, as a share of your turnover.`, nl: `Je bijdragen, je inkomstenbelasting en de omzetbelasting die je betaalt als je de rest uitgeeft, als deel van je omzet.`, fr: `Vos cotisations, votre impôt et la taxe de vente payée quand vous dépensez le reste, en part de votre chiffre d'affaires.` },





  // Tax components
  'comp.er': { en: `Employer contributions`, nl: `Werkgeversbijdragen`, fr: `Charges patronales` },
  'comp.ee': { en: `CPP/QPP, EI and QPIP`, nl: `CPP/QPP, EI en QPIP`, fr: `RPC/RRQ, AE et RQAP` },
  'comp.sp': { en: `Territorial payroll tax`, nl: `Loonbelasting van het territorium`, fr: `Taxe sur la masse salariale (territoire)` },
  'comp.fed': { en: `Federal income tax`, nl: `Federale inkomstenbelasting`, fr: `Impôt fédéral` },
  'comp.prov': { en: `Provincial income tax`, nl: `Provinciale inkomstenbelasting`, fr: `Impôt provincial` },
  'comp.cwb': { en: `Canada Workers Benefit`, nl: `Canada Workers Benefit`, fr: `Allocation canadienne pour les travailleurs` },
  'comp.ccb': { en: `Canada Child Benefit lost`, nl: `Verloren Canada Child Benefit`, fr: `Allocation canadienne pour enfants perdue` },
  cwbReceived: { en: `+ Canada Workers Benefit received`, nl: `+ Canada Workers Benefit ontvangen`, fr: `+ Allocation canadienne pour les travailleurs reçue` },
  cwbLost: { en: `Canada Workers Benefit your pay costs the household`, nl: `Canada Workers Benefit die je loon het gezin kost`, fr: `Allocation pour les travailleurs que votre salaire fait perdre au foyer` },
  cwbLostShort: { en: `Canada Workers Benefit lost`, nl: `Verloren Canada Workers Benefit`, fr: `Allocation pour les travailleurs perdue` },
  ccbReceived: { en: `+ Canada Child Benefit gained`, nl: `+ Extra Canada Child Benefit`, fr: `+ Allocation canadienne pour enfants gagnée` },
  ccbLost: { en: `Canada Child Benefit your pay takes away`, nl: `Canada Child Benefit die je loon wegneemt`, fr: `Allocation canadienne pour enfants que votre salaire retire` },
  ccbLostShort: { en: `Canada Child Benefit lost`, nl: `Verloren Canada Child Benefit`, fr: `Allocation canadienne pour enfants perdue` },
  ccbGained: { en: `Canada Child Benefit gained`, nl: `Extra Canada Child Benefit`, fr: `Allocation canadienne pour enfants gagnée` },
  'bd.cpp': { en: `CPP 5.95%`, nl: `CPP 5,95%`, fr: `RPC 5,95%` },
  'bd.cpp2': { en: `CPP2 4%`, nl: `CPP2 4%`, fr: `RPC2 4%` },
  'bd.qpp': { en: `QPP 6.3%`, nl: `QPP 6,3%`, fr: `RRQ 6,3%` },
  'bd.qpp2': { en: `QPP2 4%`, nl: `QPP2 4%`, fr: `RRQ2 4%` },
  'bd.cppAll': { en: `Canada Pension Plan (CPP + CPP2)`, nl: `Canada Pension Plan (CPP + CPP2)`, fr: `Régime de pensions du Canada (RPC + RPC2)` },
  'bd.qppAll': { en: `Quebec Pension Plan (QPP + QPP2)`, nl: `Quebec Pension Plan (QPP + QPP2)`, fr: `Régime de rentes du Québec (RRQ + RRQ2)` },
  'bd.ei': { en: `Employment Insurance`, nl: `Employment Insurance`, fr: `Assurance-emploi` },
  'bd.qpip': { en: `Quebec Parental Insurance Plan`, nl: `Quebec Parental Insurance Plan`, fr: `Régime québécois d'assurance parentale` },
  'bd.erCpp': { en: `Employer CPP + CPP2`, nl: `CPP + CPP2 werkgever`, fr: `RPC + RPC2 employeur` },
  'bd.erQpp': { en: `Employer QPP + QPP2`, nl: `QPP + QPP2 werkgever`, fr: `RRQ + RRQ2 employeur` },
  'bd.erEi': { en: `Employer EI (1.4 × employee)`, nl: `EI werkgever (1,4 × werknemer)`, fr: `AE employeur (1,4 × salarié)` },
  'bd.erQpip': { en: `Employer QPIP 0.602%`, nl: `QPIP werkgever 0,602%`, fr: `RQAP employeur 0,602%` },
  'bd.eht': { en: `Provincial payroll tax`, nl: `Provinciale loonsombelasting`, fr: `Taxe provinciale sur la masse salariale` },
  'bd.fss': { en: `Health Services Fund`, nl: `Health Services Fund`, fr: `Fonds des services de santé` },
  'bd.fssAll': { en: `Health Services Fund, CNT, training`, nl: `Health Services Fund, CNT, opleiding`, fr: `FSS, CNT et formation` },
  'bd.cnt': { en: `Labour standards (CNT) 0.06%`, nl: `Arbeidsnormen (CNT) 0,06%`, fr: `Normes du travail (CNT) 0,06%` },
  'bd.wsdrf': { en: `Training levy (WSDRF) 1%`, nl: `Opleidingsheffing (WSDRF) 1%`, fr: `Développement de la main-d'œuvre (FDRCMO) 1%` },
  'bd.taxable': { en: `Net income`, nl: `Netto-inkomen`, fr: `Revenu net` },
  'bd.surtax': { en: `Ontario surtax`, nl: `Ontario-surtax`, fr: `Surtaxe de l'Ontario` },
  'bd.otr': { en: `Ontario tax reduction`, nl: `Ontario tax reduction`, fr: `Réduction d'impôt de l'Ontario` },
  'bd.bcRed': { en: `BC tax reduction`, nl: `BC tax reduction`, fr: `Réduction d'impôt de la C.-B.` },
  'bd.low': {
    en: `Low-income tax reduction`,
    nl: `Belastingverlaging voor lage inkomens`,
    fr: `Réduction d'impôt pour faible revenu`,
  },
  'bd.lift': { en: `Ontario LIFT credit`, nl: `Ontario LIFT-krediet`, fr: `Crédit LIFT de l'Ontario` },
  'bd.ohp': { en: `Ontario Health Premium`, nl: `Ontario Health Premium`, fr: `Contribution-santé de l'Ontario` },
  'bd.ohpIncl': { en: `of which Ontario Health Premium`, nl: `waarvan Ontario Health Premium`, fr: `dont contribution-santé de l'Ontario` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries. Many Canadian employers pay every two weeks; only the total for the year matters here.`,
    nl: `12 maandlonen. Veel Canadese werkgevers betalen om de twee weken; hier telt enkel het totaal voor het jaar.`,
    fr: `12 salaires mensuels. Beaucoup d'employeurs canadiens paient aux deux semaines ; seul le total de l'année compte ici.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: `Canada taxes each person on their own, but the couple still counts. If one partner earns little, the other pays less federal and provincial tax (spousal amount). It shrinks with every dollar that partner earns, so the first dollars of a second income cost the household part of that break. In Quebec, the partner hands over the part of the basic amount they don't use. The Canada Child Benefit, the Canada Workers Benefit and some provincial breaks look at what you earn together. Here, your tax is what the household pays minus what it would pay if you earned nothing. A single parent gets a similar break for one child (eligible dependant amount), except in Quebec's own tax.`,
    nl: `Canada belast elke persoon apart, maar het koppel telt toch mee. Verdient een partner weinig, dan betaalt de andere minder federale en provinciale belasting (partnerbedrag). Dat voordeel krimpt met elke dollar die de partner verdient, dus de eerste dollars van een tweede inkomen kosten het gezin een stuk ervan. In Quebec geeft de partner het ongebruikte deel van het basisbedrag door. De Canada Child Benefit, de Canada Workers Benefit en enkele provinciale voordelen kijken naar wat jullie samen verdienen. Hier is jouw belasting wat het gezin betaalt min wat het zou betalen als jij niets verdiende. Een alleenstaande ouder krijgt een gelijkaardig voordeel voor één kind (bedrag voor een persoon ten laste), behalve in de eigen belasting van Quebec.`,
    fr: `Le Canada impose chaque personne à part, mais le couple compte quand même. Si l'un des conjoints gagne peu, l'autre paie moins d'impôt fédéral et provincial (montant pour époux). Cet avantage fond avec chaque dollar gagné par ce conjoint : les premiers dollars d'un second revenu en coûtent donc une partie au foyer. Au Québec, le conjoint transfère la part du montant de base qu'il n'utilise pas. L'Allocation canadienne pour enfants, l'Allocation pour les travailleurs et certains allègements provinciaux regardent ce que vous gagnez ensemble. Ici, votre impôt est ce que paie le foyer moins ce qu'il paierait si vous ne gagniez rien. Un parent seul a un allègement semblable pour un enfant (montant pour personne à charge admissible), sauf dans l'impôt du Québec.`,
  },

  'tip.paToggle': {
    en: `Money from the federal government for people with low pay, paid even if you owe no tax. It grows with your first earnings, reaches a maximum, then shrinks as you earn more. Worked out for a worker aged 19 or more who isn't a full-time student. Couples and parents get more. Quebec, Alberta and Nunavut have their own amounts.`,
    nl: `Geld van de federale overheid voor mensen met een laag loon, ook uitbetaald als je geen belasting verschuldigd bent. Het groeit met je eerste inkomsten, bereikt een maximum en krimpt daarna als je meer verdient. Berekend voor een werknemer van 19 jaar of ouder die geen voltijdse student is. Koppels en ouders krijgen meer. Quebec, Alberta en Nunavut hebben eigen bedragen.`,
    fr: `De l'argent du fédéral pour les bas salaires, versé même si vous ne devez pas d'impôt. Il augmente avec vos premiers revenus, atteint un maximum, puis baisse quand vous gagnez plus. Calculé pour un travailleur de 19 ans ou plus qui n'est pas étudiant à temps plein. Les couples et les parents reçoivent plus. Le Québec, l'Alberta et le Nunavut ont leurs propres montants.`,
  },

  'tip.costShort': { en: `Your gross salary plus what your employer pays on top: CPP, EI and taxes on wages.`, nl: `Je brutoloon plus wat je werkgever bovenop betaalt: CPP, EI en belastingen op lonen.`, fr: `Votre salaire brut plus ce que votre employeur paie en plus : RPC, AE et taxes sur les salaires.` },
  'tip.er': {
    en: `Your employer pays this on top of your gross: the same CPP or QPP pension amount as you, 1.4 times your EI, QPIP in Quebec, and the province's tax on wages where there is one.`,
    nl: `Je werkgever betaalt dit bovenop je bruto: hetzelfde CPP- of QPP-pensioenbedrag als jij, 1,4 keer jouw EI, QPIP in Quebec, en de provinciale belasting op lonen waar die bestaat.`,
    fr: `Votre employeur paie ceci en plus de votre brut : le même montant de retraite RPC ou RRQ que vous, 1,4 fois votre AE, le RQAP au Québec, et la taxe provinciale sur les salaires là où elle existe.`,
  },
  'tip.erM': {
    en: `Not counted: insurance for accidents at work (WSIB, WorkSafeBC, CNESST). Its price depends on the type of work and on past claims.`,
    nl: `Niet meegeteld: de verzekering voor arbeidsongevallen (WSIB, WorkSafeBC, CNESST). De prijs hangt af van het soort werk en van vroegere schadegevallen.`,
    fr: `Non comptée : l'assurance contre les accidents du travail (WSIB, WorkSafeBC, CNESST). Son prix dépend du type de travail et des accidents passés.`,
  },
  'tip.eht': {
    en: `A provincial tax on the total an employer pays in wages: 1.95% in Ontario and BC (Employer Health Tax), 2.15% in Manitoba (for health and higher education), 2% in Newfoundland and Labrador, and 4.26% in Quebec for big employers (Health Services Fund). Quebec employers also pay 0.06% for labour standards (CNT), and 1% for training if their total wages pass CA$2 million.`,
    nl: `Een provinciale belasting op het totaal dat een werkgever aan lonen betaalt: 1,95% in Ontario en BC (Employer Health Tax), 2,15% in Manitoba (voor gezondheid en hoger onderwijs), 2% in Newfoundland en Labrador, en 4,26% in Quebec voor grote werkgevers (Health Services Fund). Werkgevers in Quebec betalen ook 0,06% voor de arbeidsnormen (CNT), en 1% voor opleiding als hun loonsom boven CA$ 2 miljoen ligt.`,
    fr: `Une taxe provinciale sur le total des salaires versés par un employeur : 1,95% en Ontario et en C.-B. (impôt-santé des employeurs), 2,15% au Manitoba (pour la santé et l'enseignement postsecondaire), 2% à Terre-Neuve-et-Labrador, et 4,26% au Québec pour les grands employeurs (Fonds des services de santé). Les employeurs québécois paient aussi 0,06% pour les normes du travail (CNT), et 1% pour la formation si leur masse salariale dépasse 2 millions CA$.`,
  },
  'tip.ee': {
    en: `Taken from your pay. CPP (Canada Pension Plan): 5.95% of pay between CA$3,500 and CA$74,600, then 4% (CPP2) up to CA$85,000. EI (Employment Insurance): 1.63% up to CA$68,900. They pay for your pension and for your benefits if you lose your job, fall sick or have a child. Part of CPP (the newer extra part) is taken off your taxable income; the base part gives you a tax credit.`,
    nl: `Ingehouden op je loon. CPP (Canada Pension Plan): 5,95% van het loon tussen CA$ 3.500 en CA$ 74.600, daarna 4% (CPP2) tot CA$ 85.000. EI (Employment Insurance): 1,63% tot CA$ 68.900. Ze betalen je pensioen en je uitkering als je je job verliest, ziek wordt of een kind krijgt. Een deel van CPP (het nieuwere extra deel) gaat af van je belastbaar inkomen; het basisdeel geeft een belastingkrediet.`,
    fr: `Retenus sur votre paie. RPC (Régime de pensions du Canada) : 5,95% de la paie entre 3 500 CA$ et 74 600 CA$, puis 4% (RPC2) jusqu'à 85 000 CA$. AE (assurance-emploi) : 1,63% jusqu'à 68 900 CA$. Ils financent votre retraite et vos prestations si vous perdez votre emploi, tombez malade ou avez un enfant. Une partie du RPC (la partie supplémentaire, plus récente) est déduite de votre revenu imposable ; la partie de base donne un crédit d'impôt.`,
  },
  'tip.eeQc': {
    en: `Taken from your pay in Quebec. QPP (Quebec Pension Plan): 6.3% of pay between CA$3,500 and CA$74,600, then 4% (QPP2) up to CA$85,000. EI: a lower Quebec rate of 1.30% up to CA$68,900, because parental leave pay comes from QPIP instead. QPIP (parental insurance): 0.43% up to CA$103,000.`,
    nl: `Ingehouden op je loon in Quebec. QPP (Quebec Pension Plan): 6,3% van het loon tussen CA$ 3.500 en CA$ 74.600, daarna 4% (QPP2) tot CA$ 85.000. EI: een lager Quebec-tarief van 1,30% tot CA$ 68.900, omdat het geld bij ouderschapsverlof van QPIP komt. QPIP (ouderschapsverzekering): 0,43% tot CA$ 103.000.`,
    fr: `Retenus sur votre paie au Québec. RRQ (Régime de rentes du Québec) : 6,3% de la paie entre 3 500 CA$ et 74 600 CA$, puis 4% (RRQ2) jusqu'à 85 000 CA$. AE : un taux réduit au Québec de 1,30% jusqu'à 68 900 CA$, car les congés parentaux sont payés par le RQAP. RQAP (assurance parentale) : 0,43% jusqu'à 103 000 CA$.`,
  },
  'tip.sp': {
    en: `In the Northwest Territories and Nunavut, 2% of every employee's pay is taken as a payroll tax, on top of income tax.`,
    nl: `In de Northwest Territories en Nunavut wordt 2% van het loon van elke werknemer ingehouden als loonbelasting, bovenop de inkomstenbelasting.`,
    fr: `Dans les Territoires du Nord-Ouest et au Nunavut, 2% de la paie de chaque salarié sont prélevés comme taxe sur la paie, en plus de l'impôt.`,
  },
  'tip.taxable': {
    en: `The part of your pay that income tax is worked out on: your gross minus the newer extra CPP or QPP contributions (the first extra 1% and CPP2). Both federal and provincial tax rates apply to this amount.`,
    nl: `Het deel van je loon waarop de inkomstenbelasting wordt berekend: je bruto min de nieuwere extra CPP- of QPP-bijdragen (de eerste extra 1% en CPP2). Zowel de federale als de provinciale tarieven gelden op dit bedrag.`,
    fr: `La part de votre paie sur laquelle on calcule l'impôt : votre brut moins les cotisations RPC ou RRQ supplémentaires, plus récentes (le premier 1% supplémentaire et le RPC2). Les taux fédéraux et provinciaux s'appliquent à ce montant.`,
  },
  'tip.fedShort': {
    en: `Your net income is taxed in five slices, from 14% to 33%: the higher the slice, the higher the rate. Then you get 14% back on a few amounts: the tax-free basic personal amount, your CPP and EI, and the Canada employment amount.`,
    nl: `Je netto-inkomen wordt belast in vijf schijven, van 14% tot 33%: hoe hoger de schijf, hoe hoger het tarief. Daarna krijg je 14% terug op enkele bedragen: het belastingvrije persoonlijk basisbedrag, je CPP en EI, en het Canada employment amount.`,
    fr: `Votre revenu net est imposé en cinq tranches, de 14% à 33% : plus la tranche est haute, plus le taux l'est. Ensuite, vous récupérez 14% de quelques montants : le montant personnel de base non imposé, votre RPC et AE, et le montant canadien pour emploi.`,
  },
  'tip.bpa': { en: `basic personal amount`, nl: `persoonlijk basisbedrag`, fr: `montant personnel de base` },
  'tip.spouseAmt': { en: `spousal amount`, nl: `partnerbedrag`, fr: `montant pour époux` },
  'tip.depAmt': { en: `eligible dependant amount`, nl: `bedrag voor een persoon ten laste`, fr: `montant pour personne à charge admissible` },
  'tip.contribCred': { en: `base CPP and EI`, nl: `basis-CPP en EI`, fr: `RPC de base et AE` },
  'tip.cea': { en: `Canada employment amount`, nl: `Canada employment amount`, fr: `montant canadien pour emploi` },
  'tip.abate': { en: `Quebec abatement 16.5%`, nl: `Quebec-korting 16,5%`, fr: `abattement du Québec 16,5%` },
  'tip.fedM': {
    en: `2026 tax slices, with the lowest rate lowered to 14%. The tax-free basic personal amount of CA$16,452 shrinks to CA$14,829 for incomes between CA$181,440 and CA$258,482. People in Quebec pay 16.5% less federal tax, because Quebec runs some programs itself.`,
    nl: `Belastingschijven 2026, met het laagste tarief verlaagd tot 14%. Het belastingvrije persoonlijk basisbedrag van CA$ 16.452 daalt tot CA$ 14.829 voor inkomens tussen CA$ 181.440 en CA$ 258.482. Inwoners van Quebec betalen 16,5% minder federale belasting, omdat Quebec sommige programma's zelf regelt.`,
    fr: `Tranches 2026, avec le premier taux abaissé à 14%. Le montant personnel de base non imposé de 16 452 CA$ descend à 14 829 CA$ pour les revenus entre 181 440 CA$ et 258 482 CA$. Les Québécois paient 16,5% d'impôt fédéral en moins, car le Québec gère lui-même certains programmes.`,
  },
  'tip.provShort': {
    en: `Your province or territory taxes the same net income with its own slices and rates. You get some back on a few amounts at its lowest rate, and some provinces add extra taxes or premiums.`,
    nl: `Je provincie of territorium belast hetzelfde netto-inkomen met eigen schijven en tarieven. Je krijgt een deel terug op enkele bedragen aan het laagste tarief, en sommige provincies tellen er extra belastingen of premies bij.`,
    fr: `Votre province ou territoire impose le même revenu net avec ses propres tranches et taux. Vous récupérez une partie sur quelques montants au taux le plus bas, et certaines provinces ajoutent des surtaxes ou contributions.`,
  },
  'tip.qcEd': { en: `deduction for employment income`, nl: `aftrek voor inkomen uit arbeid`, fr: `déduction pour travailleur` },
  'tip.qcTaxable': { en: `Quebec taxable income`, nl: `Belastbaar inkomen in Quebec`, fr: `Revenu imposable du Québec` },
  'tip.provCred': { en: `personal amounts, CPP and EI`, nl: `persoonlijke bedragen, CPP en EI`, fr: `montants personnels, RPC et AE` },
  'tip.provM': {
    en: `2026 rates, with the changes voted during the year: BC's lowest rate at 5.6%, Prince Edward Island's new 20% slice above CA$200,000, and a higher tax-free amount in Newfoundland and Labrador. Tax breaks for low incomes are counted where they exist (Ontario, BC, Manitoba and the Atlantic provinces). Not counted: provincial credits paid out even if you owe no tax.`,
    nl: `Tarieven 2026, met de wijzigingen die in de loop van het jaar gestemd zijn: het laagste tarief van BC op 5,6%, de nieuwe schijf van 20% boven CA$ 200.000 op Prins Edwardeiland, en een hoger belastingvrij bedrag in Newfoundland en Labrador. Belastingverlagingen voor lage inkomens tellen mee waar ze bestaan (Ontario, BC, Manitoba en de Atlantische provincies). Niet meegeteld: provinciale kredieten die ook uitbetaald worden als je geen belasting verschuldigd bent.`,
    fr: `Taux 2026, avec les changements votés en cours d'année : le premier taux de la C.-B. à 5,6%, la nouvelle tranche de 20% au-delà de 200 000 CA$ à l'Île-du-Prince-Édouard, et un montant non imposé relevé à Terre-Neuve-et-Labrador. Les baisses d'impôt pour faible revenu sont comptées là où elles existent (Ontario, C.-B., Manitoba et provinces de l'Atlantique). Non comptés : les crédits provinciaux versés même sans impôt à payer.`,
  },

  'tip.provQcM': {
    en: `Quebec has its own tax return: 14% to 25.75%. It's worked out after taking 6% of your pay off as a deduction for workers (up to CA$1,450). The tax-free basic amount of CA$18,952 already takes QPP, EI and QPIP into account, so they get no separate credit. Not counted: the solidarity tax credit, the work premium and the credit for people living alone.`,
    nl: `Quebec heeft een eigen belastingaangifte: 14% tot 25,75%. Ze wordt berekend nadat 6% van je loon is afgetrokken als aftrek voor werknemers (tot CA$ 1.450). Het belastingvrije basisbedrag van CA$ 18.952 houdt al rekening met QPP, EI en QPIP, dus die krijgen geen apart krediet. Niet meegeteld: het solidariteitskrediet, de arbeidspremie en het krediet voor alleenwonenden.`,
    fr: `Le Québec a sa propre déclaration : 14% à 25,75%. L'impôt est calculé après avoir retiré 6% de votre paie au titre de la déduction pour travailleur (jusqu'à 1 450 CA$). Le montant de base non imposé de 18 952 CA$ tient déjà compte du RRQ, de l'AE et du RQAP, qui n'ont donc pas de crédit à part. Non comptés : le crédit pour solidarité, la prime au travail et le montant pour personne vivant seule.`,
  },
  'tip.surtax': {
    en: `Ontario adds an extra tax on its own tax: 20% of the part above CA$5,818, and another 36% of the part above CA$7,446. That turns its top rate of 13.16% into 20.53%.`,
    nl: `Ontario telt een extra belasting op zijn eigen belasting: 20% van het deel boven CA$ 5.818, en nog eens 36% van het deel boven CA$ 7.446. Zo wordt het toptarief van 13,16% eigenlijk 20,53%.`,
    fr: `L'Ontario ajoute une surtaxe sur son propre impôt : 20% de la part au-delà de 5 818 CA$, et encore 36% de la part au-delà de 7 446 CA$. Son taux le plus élevé de 13,16% devient ainsi 20,53%.`,
  },
  'tip.ohp': {
    en: `People in Ontario pay a health premium with their income tax. Nothing if taxable income is up to CA$20,000, then more in steps, up to CA$900 above CA$200,600.`,
    nl: `Inwoners van Ontario betalen een gezondheidspremie met hun inkomstenbelasting. Niets als het belastbaar inkomen tot CA$ 20.000 is, daarna in stappen meer, tot CA$ 900 boven CA$ 200.600.`,
    fr: `Les Ontariens paient une contribution-santé avec leur impôt. Rien jusqu'à 20 000 CA$ de revenu imposable, puis davantage par paliers, jusqu'à 900 CA$ au-delà de 200 600 CA$.`,
  },
  'tip.cwb': {
    en: (min, inn, max, from, out, sec) => `Money paid with your tax return (and partly in advance), even if you owe no tax. In your situation: ${inn} of what you earn above ${min}, up to ${max} a year. Then you lose ${out} of each dollar of net income above ${from}.${sec ? ` Up to ${sec} of the lower earner's income doesn't count.` : ''}`,
    nl: (min, inn, max, from, out, sec) => `Geld dat je krijgt met je belastingaangifte (en deels vooraf), ook als je geen belasting verschuldigd bent. In jouw situatie: ${inn} van wat je boven ${min} verdient, tot ${max} per jaar. Daarna verlies je ${out} van elke dollar netto-inkomen boven ${from}.${sec ? ` Tot ${sec} van het inkomen van de laagste verdiener telt niet mee.` : ''}`,
    fr: (min, inn, max, from, out, sec) => `De l'argent versé avec votre déclaration (et en partie d'avance), même si vous ne devez pas d'impôt. Dans votre situation : ${inn} de ce que vous gagnez au-delà de ${min}, jusqu'à ${max} par an. Ensuite vous perdez ${out} de chaque dollar de revenu net au-delà de ${from}.${sec ? ` Jusqu'à ${sec} du revenu du conjoint qui gagne le moins ne comptent pas.` : ''}`,
  },

  'tip.cwbHh': { en: `Household's Canada Workers Benefit`, nl: `Canada Workers Benefit van het gezin`, fr: `Allocation pour les travailleurs du foyer` },
  'tip.cwbM': {
    en: `Quebec, Alberta and Nunavut have their own amounts, agreed with Ottawa. The extra amount for people with a disability isn't counted.`,
    nl: `Quebec, Alberta en Nunavut hebben eigen bedragen, afgesproken met Ottawa. Het extra bedrag voor mensen met een handicap telt niet mee.`,
    fr: `Le Québec, l'Alberta et le Nunavut ont leurs propres montants, convenus avec Ottawa. Le supplément pour personnes handicapées n'est pas compté.`,
  },

  'tip.ccb': {
    en: `A tax-free payment each month for each child: up to CA$8,157 a year for a child under 6 and CA$6,883 from 6 to 17 (July 2026 to June 2027). It gets smaller once the family's net income passes CA$38,237, and faster above CA$82,847. What your pay makes you lose counts here as a tax.`,
    nl: `Een belastingvrije maandelijkse uitkering per kind: tot CA$ 8.157 per jaar voor een kind onder 6 en CA$ 6.883 van 6 tot 17 (juli 2026 tot juni 2027). Ze wordt kleiner zodra het netto-inkomen van het gezin boven CA$ 38.237 komt, en sneller boven CA$ 82.847. Wat je door je loon verliest, telt hier als belasting.`,
    fr: `Un versement mensuel non imposable pour chaque enfant : jusqu'à 8 157 CA$ par an pour un enfant de moins de 6 ans et 6 883 CA$ de 6 à 17 ans (juillet 2026 à juin 2027). Il diminue dès que le revenu net de la famille dépasse 38 237 CA$, et plus vite au-delà de 82 847 CA$. Ce que votre salaire vous fait perdre compte ici comme un impôt.`,
  },
  'tip.ccbWo': { en: `If you earned nothing`, nl: `Als jij niets verdiende`, fr: `Si vous ne gagniez rien` },
  'tip.ccbWith': { en: `With your pay`, nl: `Met jouw loon`, fr: `Avec votre salaire` },
  'tip.ccbM': {
    en: `In real life the benefit is based on last year's income. Here we use this year's, as if it didn't change. Provincial child benefits (Ontario, Quebec, BC, Alberta and others) aren't counted.`,
    nl: `In het echt hangt de uitkering af van het inkomen van vorig jaar. Hier gebruiken we dat van dit jaar, alsof het niet verandert. Provinciale kinderbijslagen (Ontario, Quebec, BC, Alberta en andere) tellen niet mee.`,
    fr: `En réalité, l'allocation dépend du revenu de l'année précédente. Ici, on prend celui de cette année, comme s'il ne changeait pas. Les allocations provinciales pour enfants (Ontario, Québec, C.-B., Alberta et autres) ne sont pas comptées.`,
  },
  'tip.hhWith': { en: `Household`, nl: `Gezin`, fr: `Foyer` },
  'tip.hhWithout': { en: `Household if you earned nothing`, nl: `Gezin als jij niets verdiende`, fr: `Foyer sans vos revenus` },
  'tip.yours': { en: `Your share`, nl: `Jouw deel`, fr: `Votre part` },
  'tip.net': {
    en: calc => `What lands in your bank account over the year${calc}. That's your gross, minus CPP/QPP, EI and QPIP, minus federal and provincial income tax, plus the Canada Workers Benefit, minus the Canada Child Benefit your pay makes you lose.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Dat is je bruto, min CPP/QPP, EI en QPIP, min federale en provinciale inkomstenbelasting, plus de Canada Workers Benefit, min de Canada Child Benefit die je door je loon verliest.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. C'est votre brut, moins RPC/RRQ, AE et RQAP, moins les impôts fédéral et provincial, plus l'Allocation pour les travailleurs, moins l'Allocation canadienne pour enfants que votre salaire vous fait perdre.`,
  },

  // Rules used
  refEyebrow: {
    en: `Rules used · tax year 2026 (1 January to 31 December 2026)`,
    nl: `Gebruikte regels · belastingjaar 2026 (1 januari tot 31 december 2026)`,
    fr: `Règles utilisées · année d'imposition 2026 (1er janvier au 31 décembre 2026)`,
  },
  'ref.er': {
    en: { h: `1 · Employer`, li: [
      `Pension: CPP <span class="num">5.95%</span> of pay from CA$3,500 to CA$74,600 and CPP2 <span class="num">4%</span> up to CA$85,000, the same as the employee pays. QPP 6.3% in Quebec.`,
      `Employment Insurance (EI) <span class="num">2.282%</span> up to CA$68,900 (1.82% in Quebec), Quebec parental insurance (QPIP) 0.602% up to CA$103,000.`,
      `Taxes on the total wages of big employers: Ontario and BC 1.95%, Manitoba 2.15%, Newfoundland and Labrador 2%, Quebec Health Services Fund 4.26% + training 1% + labour standards 0.06%. Insurance for accidents at work isn't counted.`,
    ] },
    nl: { h: `1 · Werkgever`, li: [
      `Pensioen: CPP <span class="num">5,95%</span> van het loon van CA$ 3.500 tot CA$ 74.600 en CPP2 <span class="num">4%</span> tot CA$ 85.000, evenveel als de werknemer betaalt. QPP 6,3% in Quebec.`,
      `Werkloosheidsverzekering (EI) <span class="num">2,282%</span> tot CA$ 68.900 (1,82% in Quebec), ouderschapsverzekering van Quebec (QPIP) 0,602% tot CA$ 103.000.`,
      `Belastingen op de totale loonsom van grote werkgevers: Ontario en BC 1,95%, Manitoba 2,15%, Newfoundland en Labrador 2%, Health Services Fund van Quebec 4,26% + opleiding 1% + arbeidsnormen 0,06%. De verzekering voor arbeidsongevallen telt niet mee.`,
    ] },
    fr: { h: `1 · Employeur`, li: [
      `Retraite : RPC <span class="num">5,95%</span> de la paie de 3 500 CA$ à 74 600 CA$ et RPC2 <span class="num">4%</span> jusqu'à 85 000 CA$, autant que le salarié. RRQ 6,3% au Québec.`,
      `Assurance-emploi (AE) <span class="num">2,282%</span> jusqu'à 68 900 CA$ (1,82% au Québec), assurance parentale du Québec (RQAP) 0,602% jusqu'à 103 000 CA$.`,
      `Taxes sur le total des salaires des grands employeurs : Ontario et C.-B. 1,95%, Manitoba 2,15%, Terre-Neuve-et-Labrador 2%, FSS du Québec 4,26% + formation 1% + normes du travail 0,06%. L'assurance contre les accidents du travail n'est pas comptée.`,
    ] },
  },
  'ref.ee': {
    en: { h: `2 · Employee contributions`, li: [
      `Pension: CPP <span class="num">5.95%</span> of pay between CA$3,500 and CA$74,600 (at most CA$4,230.45), CPP2 <span class="num">4%</span> up to CA$85,000 (at most CA$416). In Quebec, QPP 6.3% (at most CA$4,479.30).`,
      `Employment Insurance (EI) <span class="num">1.63%</span> up to CA$68,900 (at most CA$1,123.07). In Quebec 1.30%, plus 0.43% parental insurance (QPIP) up to CA$103,000.`,
      `Northwest Territories and Nunavut: payroll tax of <span class="num">2%</span> of pay.`,
    ] },
    nl: { h: `2 · Werknemersbijdragen`, li: [
      `Pensioen: CPP <span class="num">5,95%</span> van het loon tussen CA$ 3.500 en CA$ 74.600 (hoogstens CA$ 4.230,45), CPP2 <span class="num">4%</span> tot CA$ 85.000 (hoogstens CA$ 416). In Quebec QPP 6,3% (hoogstens CA$ 4.479,30).`,
      `Werkloosheidsverzekering (EI) <span class="num">1,63%</span> tot CA$ 68.900 (hoogstens CA$ 1.123,07). In Quebec 1,30%, plus 0,43% ouderschapsverzekering (QPIP) tot CA$ 103.000.`,
      `Northwest Territories en Nunavut: loonbelasting van <span class="num">2%</span> van het loon.`,
    ] },
    fr: { h: `2 · Cotisations salariales`, li: [
      `Retraite : RPC <span class="num">5,95%</span> de la paie entre 3 500 CA$ et 74 600 CA$ (au plus 4 230,45 CA$), RPC2 <span class="num">4%</span> jusqu'à 85 000 CA$ (au plus 416 CA$). Au Québec, RRQ 6,3% (au plus 4 479,30 CA$).`,
      `Assurance-emploi (AE) <span class="num">1,63%</span> jusqu'à 68 900 CA$ (au plus 1 123,07 CA$). Au Québec 1,30%, plus 0,43% d'assurance parentale (RQAP) jusqu'à 103 000 CA$.`,
      `Territoires du Nord-Ouest et Nunavut : taxe de <span class="num">2%</span> sur la paie.`,
    ] },
  },  'ref.se': {
    en: { h: `3 · Self-employed`, li: [
      `Both shares of CPP: <span class="num">11.9%</span> of profit between CA$3,500 and CA$74,600 (at most CA$8,460.90), then <span class="num">8%</span> up to CA$85,000 (at most CA$832). No EI, no territorial payroll tax.`,
      `Quebec: QPP <span class="num">12.6%</span> (at most CA$8,958.60), QPP2 8%, QPIP 0.764% up to CA$103,000, and a health contribution of 1% above CA$18,500 (at most CA$150) and above CA$64,355 (at most CA$1,000 in all).`,
      `Deducted from income: the employer's half of base CPP or QPP, all of the extra part and CPP2 or QPP2, and 43.736% of QPIP. The rest of base CPP or QPP and QPIP gives a credit. The Canada employment amount and Ontario's LIFT credit are for wages only.`,
    ] },
    nl: { h: `3 · Zelfstandigen`, li: [
      `Beide delen van CPP: <span class="num">11,9%</span> van de winst tussen CA$ 3.500 en CA$ 74.600 (hoogstens CA$ 8.460,90), daarna <span class="num">8%</span> tot CA$ 85.000 (hoogstens CA$ 832). Geen EI, geen loonbelasting van het territorium.`,
      `Quebec: QPP <span class="num">12,6%</span> (hoogstens CA$ 8.958,60), QPP2 8%, QPIP 0,764% tot CA$ 103.000, en een gezondheidsbijdrage van 1% boven CA$ 18.500 (hoogstens CA$ 150) en boven CA$ 64.355 (hoogstens CA$ 1.000 in totaal).`,
      `Afgetrokken van het inkomen: de werkgeverhelft van basis-CPP of -QPP, het hele extra deel en CPP2 of QPP2, en 43,736% van QPIP. De rest van basis-CPP of -QPP en QPIP geeft een krediet. Het Canada employment amount en het LIFT-krediet van Ontario gelden enkel voor lonen.`,
    ] },
    fr: { h: `3 · Travailleurs autonomes`, li: [
      `Les deux parts du RPC : <span class="num">11,9%</span> du bénéfice entre 3 500 CA$ et 74 600 CA$ (au plus 8 460,90 CA$), puis <span class="num">8%</span> jusqu'à 85 000 CA$ (au plus 832 CA$). Pas d'AE, pas de taxe territoriale sur la paie.`,
      `Québec : RRQ <span class="num">12,6%</span> (au plus 8 958,60 CA$), RRQ2 8%, RQAP 0,764% jusqu'à 103 000 CA$, et une cotisation santé de 1% au-delà de 18 500 CA$ (au plus 150 CA$) et au-delà de 64 355 CA$ (au plus 1 000 CA$ en tout).`,
      `Déduits du revenu : la moitié patronale du RPC ou RRQ de base, toute la partie supplémentaire et le RPC2 ou RRQ2, et 43,736% du RQAP. Le reste du RPC ou RRQ de base et du RQAP donne un crédit. Le montant canadien pour emploi et le crédit LIFT de l'Ontario ne valent que pour les salaires.`,
    ] },
  },

  'ref.fed': {
    en: br => ({ h: `4 · Federal income tax`, li: [
      `Rates by slice of net income. The first CA$16,452 (basic personal amount) is in effect tax-free:${br}`,
      `You get 14% back on: the basic personal amount, base CPP and EI, the Canada employment amount of CA$1,501, and the amount for a partner or dependant. In Quebec, federal tax is 16.5% lower (Quebec abatement).`,
    ] }),
    nl: br => ({ h: `4 · Federale inkomstenbelasting`, li: [
      `Tarieven per schijf van het netto-inkomen. De eerste CA$ 16.452 (persoonlijk basisbedrag) is in feite belastingvrij:${br}`,
      `Je krijgt 14% terug op: het persoonlijk basisbedrag, basis-CPP en EI, het Canada employment amount van CA$ 1.501, en het bedrag voor een partner of persoon ten laste. In Quebec is de federale belasting 16,5% lager (Quebec-korting).`,
    ] }),
    fr: br => ({ h: `4 · Impôt fédéral`, li: [
      `Taux par tranche de revenu net. Les premiers 16 452 CA$ (montant personnel de base) sont en pratique non imposés :${br}`,
      `Vous récupérez 14% sur : le montant personnel de base, le RPC de base et l'AE, le montant canadien pour emploi de 1 501 CA$, et le montant pour époux ou personne à charge. Au Québec, l'impôt fédéral est 16,5% plus bas (abattement du Québec).`,
    ] }),
  },
  'ref.prov': {
    en: { h: `5 · Provincial and territorial income tax`, li: [
      `Each province's and territory's 2026 tax slices and tax-free basic amount, taken from the payroll formulas of the CRA (the federal tax agency). Amounts are given back at the lowest rate. Includes the changes announced in 2026 for British Columbia, Newfoundland and Labrador and Prince Edward Island.`,
      `Ontario: extra tax (surtax) of 20% on Ontario tax above CA$5,818 and 36% above CA$7,446, Health Premium up to CA$900, Ontario tax reduction and LIFT credit for low incomes. BC tax reduction up to CA$690. Alberta's extra credit. Manitoba's tax-free amount fades out between CA$200,000 and CA$400,000.`,
      `Low-income reductions, for one person: New Brunswick CA$817, Newfoundland and Labrador CA$842, Nova Scotia CA$300, Prince Edward Island CA$350, and Manitoba's family tax benefit. They shrink as the family's net income grows.`,
      `The amount for a partner with little income is often lower than the basic amount: CA$11,029 in Ontario, CA$11,317 in BC, CA$9,134 in Manitoba.`,
    ] },
    nl: { h: `5 · Provinciale en territoriale inkomstenbelasting`, li: [
      `De belastingschijven en het belastingvrije basisbedrag 2026 van elke provincie en elk territorium, uit de loonformules van de CRA (de federale belastingdienst). Bedragen worden teruggegeven aan het laagste tarief. Met de in 2026 aangekondigde wijzigingen voor Brits-Columbia, Newfoundland en Labrador en Prins Edwardeiland.`,
      `Ontario: extra belasting (surtax) van 20% op de Ontario-belasting boven CA$ 5.818 en 36% boven CA$ 7.446, Health Premium tot CA$ 900, Ontario tax reduction en LIFT-krediet voor lage inkomens. BC tax reduction tot CA$ 690. Het extra krediet van Alberta. Het belastingvrije bedrag van Manitoba verdwijnt geleidelijk tussen CA$ 200.000 en CA$ 400.000.`,
      `Verlagingen voor lage inkomens, voor één persoon: New Brunswick CA$ 817, Newfoundland en Labrador CA$ 842, Nova Scotia CA$ 300, Prins Edwardeiland CA$ 350, en de family tax benefit van Manitoba. Ze krimpen als het netto gezinsinkomen stijgt.`,
      `Het bedrag voor een partner met weinig inkomen is vaak lager dan het basisbedrag: CA$ 11.029 in Ontario, CA$ 11.317 in BC, CA$ 9.134 in Manitoba.`,
    ] },
    fr: { h: `5 · Impôt provincial et territorial`, li: [
      `Les tranches et le montant de base non imposé 2026 de chaque province et territoire, tirés des formules de retenue de l'ARC (l'agence fédérale des impôts). Les montants sont rendus au taux le plus bas. Avec les changements annoncés en 2026 pour la Colombie-Britannique, Terre-Neuve-et-Labrador et l'Île-du-Prince-Édouard.`,
      `Ontario : surtaxe de 20% sur l'impôt de l'Ontario au-delà de 5 818 CA$ et 36% au-delà de 7 446 CA$, contribution-santé jusqu'à 900 CA$, réduction d'impôt de l'Ontario et crédit LIFT pour les bas revenus. Réduction d'impôt de la C.-B. jusqu'à 690 CA$. Le crédit supplémentaire de l'Alberta. Le montant non imposé du Manitoba disparaît peu à peu entre 200 000 CA$ et 400 000 CA$.`,
      `Réductions pour faible revenu, pour une personne : Nouveau-Brunswick 817 CA$, Terre-Neuve-et-Labrador 842 CA$, Nouvelle-Écosse 300 CA$, Île-du-Prince-Édouard 350 CA$, et la prestation fiscale familiale du Manitoba. Elles baissent quand le revenu net familial monte.`,
      `Le montant pour un conjoint qui gagne peu est souvent plus bas que le montant de base : 11 029 CA$ en Ontario, 11 317 CA$ en C.-B., 9 134 CA$ au Manitoba.`,
    ] },
  },
  'ref.qc': {
    en: { h: `6 · Quebec`, li: [
      `Quebec tax <span class="num">14% / 19% / 24% / 25.75%</span>, the rate changing at CA$54,345, CA$108,680 and CA$132,245. Tax-free basic amount CA$18,952, given back at 14%. 6% of pay taken off as a deduction for workers, up to CA$1,450.`,
      `Federal tax 16.5% lower (Quebec abatement). QPP instead of CPP, and QPIP instead of the parental leave part of EI.`,
    ] },
    nl: { h: `6 · Quebec`, li: [
      `Quebec-belasting <span class="num">14% / 19% / 24% / 25,75%</span>, het tarief verandert bij CA$ 54.345, CA$ 108.680 en CA$ 132.245. Belastingvrij basisbedrag CA$ 18.952, teruggegeven aan 14%. 6% van het loon afgetrokken als aftrek voor werknemers, tot CA$ 1.450.`,
      `Federale belasting 16,5% lager (Quebec-korting). QPP in plaats van CPP, en QPIP in plaats van het deel ouderschapsverlof van EI.`,
    ] },
    fr: { h: `6 · Québec`, li: [
      `Impôt du Québec <span class="num">14% / 19% / 24% / 25,75%</span>, le taux changeant à 54 345 CA$, 108 680 CA$ et 132 245 CA$. Montant de base non imposé 18 952 CA$, rendu à 14%. 6% de la paie retirés au titre de la déduction pour travailleur, jusqu'à 1 450 CA$.`,
      `Impôt fédéral 16,5% plus bas (abattement du Québec). RRQ au lieu du RPC, et RQAP au lieu du volet congé parental de l'AE.`,
    ] },
  },
  'ref.cr': {
    en: { h: `7 · Benefits`, li: [
      `Canada Workers Benefit: 27% of what you earn above CA$3,000, at most <span class="num">CA$1,665</span> single or <span class="num">CA$2,869</span> for a family. You lose 15 cents per dollar of net income above CA$27,392 / CA$31,251. Quebec, Alberta and Nunavut have their own scales, used here too.`,
      `Canada Child Benefit (July 2026 to June 2027): <span class="num">CA$8,157</span> per child under 6, <span class="num">CA$6,883</span> from 6 to 17. It shrinks once family net income passes CA$38,237, and faster above CA$82,847.`,
    ] },
    nl: { h: `7 · Uitkeringen`, li: [
      `Canada Workers Benefit: 27% van wat je boven CA$ 3.000 verdient, hoogstens <span class="num">CA$ 1.665</span> alleenstaand of <span class="num">CA$ 2.869</span> voor een gezin. Je verliest 15 cent per dollar netto-inkomen boven CA$ 27.392 / CA$ 31.251. Quebec, Alberta en Nunavut hebben eigen schalen, die we hier ook gebruiken.`,
      `Canada Child Benefit (juli 2026 tot juni 2027): <span class="num">CA$ 8.157</span> per kind onder 6, <span class="num">CA$ 6.883</span> van 6 tot 17. Ze daalt zodra het netto-inkomen van het gezin boven CA$ 38.237 komt, en sneller boven CA$ 82.847.`,
    ] },
    fr: { h: `7 · Prestations`, li: [
      `Allocation canadienne pour les travailleurs : 27% de ce que vous gagnez au-delà de 3 000 CA$, au plus <span class="num">1 665 CA$</span> seul ou <span class="num">2 869 CA$</span> pour une famille. Vous en perdez 15 cents par dollar de revenu net au-delà de 27 392 / 31 251 CA$. Le Québec, l'Alberta et le Nunavut ont leurs propres barèmes, utilisés ici aussi.`,
      `Allocation canadienne pour enfants (juillet 2026 à juin 2027) : <span class="num">8 157 CA$</span> par enfant de moins de 6 ans, <span class="num">6 883 CA$</span> de 6 à 17 ans. Elle baisse dès que le revenu net familial dépasse 38 237 CA$, et plus vite au-delà de 82 847 CA$.`,
    ] },
  },
  'ref.vat': {
    en: { h: `8 · Sales tax on spending`, li: [
      `GST 5% everywhere. HST (GST and provincial tax combined) 13% in Ontario, 14% in Nova Scotia, 15% in New Brunswick, Newfoundland and Labrador and PEI. GST + PST 12% in BC and Manitoba, 11% in Saskatchewan. GST + QST 14.975% in Quebec.`,
      `How much of a price is tax: price × r / (100 + r). We count it on all your take-home pay, as if you spent it all.`,
    ] },
    nl: { h: `8 · Omzetbelasting op uitgaven`, li: [
      `GST 5% overal. HST (GST en provinciale belasting samen) 13% in Ontario, 14% in Nova Scotia, 15% in New Brunswick, Newfoundland en Labrador en PEI. GST + PST 12% in BC en Manitoba, 11% in Saskatchewan. GST + QST 14,975% in Quebec.`,
      `Hoeveel van een prijs belasting is: prijs × r / (100 + r). We rekenen het op je hele nettoloon, alsof je alles uitgeeft.`,
    ] },
    fr: { h: `8 · Taxe de vente sur les dépenses`, li: [
      `TPS 5% partout. TVH (TPS et taxe provinciale réunies) 13% en Ontario, 14% en Nouvelle-Écosse, 15% au Nouveau-Brunswick, à Terre-Neuve-et-Labrador et à l'Î.-P.-É. TPS + TVP 12% en C.-B. et au Manitoba, 11% en Saskatchewan. TPS + TVQ 14,975% au Québec.`,
      `La part de taxe dans un prix : prix × r / (100 + r). On l'applique à tout votre salaire net, comme si vous dépensiez tout.`,
    ] },
  },
  'ref.minister': {
    en: { h: `9 · Parliament and Cabinet`, li: [
      `From 1 April 2026: MP <span class="num">CA$217,700</span>, Secretary of State <span class="num">CA$295,200</span>, Cabinet Minister <span class="num">CA$321,300</span>, Prime Minister <span class="num">CA$435,400</span>.`,
      `Taxed like a wage, with CPP or QPP, but no EI. The MP pension plan isn't counted.`,
    ] },
    nl: { h: `9 · Parlement en regering`, li: [
      `Vanaf 1 april 2026: parlementslid <span class="num">CA$ 217.700</span>, staatssecretaris <span class="num">CA$ 295.200</span>, minister <span class="num">CA$ 321.300</span>, premier <span class="num">CA$ 435.400</span>.`,
      `Belast als loon, met CPP of QPP, maar zonder EI. Het pensioenplan voor parlementsleden telt niet mee.`,
    ] },
    fr: { h: `9 · Parlement et Cabinet`, li: [
      `Depuis le 1er avril 2026 : député <span class="num">217 700 CA$</span>, secrétaire d'État <span class="num">295 200 CA$</span>, ministre <span class="num">321 300 CA$</span>, premier ministre <span class="num">435 400 CA$</span>.`,
      `Imposés comme un salaire, avec RPC ou RRQ, mais sans AE. Le régime de retraite des députés n'est pas compté.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Money you put in a retirement savings account (RRSP) or workplace pension, union dues, insurance for accidents at work, the GST/HST credit (Canada Groceries and Essentials Benefit), provincial child and family benefits, and Quebec's solidarity credit, work premium and credit for people living alone.`,
      `The extra Canada Workers Benefit for people with a disability; property tax and city taxes.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Geld dat je op een pensioenspaarrekening (RRSP) of in een bedrijfspensioen stort, vakbondsbijdragen, de verzekering voor arbeidsongevallen, het GST/HST-krediet (Canada Groceries and Essentials Benefit), provinciale kinder- en gezinsbijslagen, en het solidariteitskrediet, de arbeidspremie en het krediet voor alleenwonenden van Quebec.`,
      `Het extra bedrag van de Canada Workers Benefit voor mensen met een handicap; onroerendgoedbelasting en gemeentebelastingen.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `L'argent placé dans un compte d'épargne-retraite (REER) ou un régime de retraite d'entreprise, les cotisations syndicales, l'assurance contre les accidents du travail, le crédit pour TPS/TVH (Allocation canadienne pour l'épicerie et les besoins essentiels), les allocations familiales provinciales, et le crédit pour solidarité, la prime au travail et le montant pour personne vivant seule du Québec.`,
      `Le supplément de l'Allocation pour les travailleurs pour les personnes handicapées ; taxes foncières et municipales.`,
    ] },
  },

  inheritLink: {
    en: `No inheritance tax: what an estate pays at death →`,
    nl: `Geen erfbelasting: wat een nalatenschap betaalt bij overlijden →`,
    fr: `Pas de droits de succession : ce que paie une succession au décès →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your T4, your returns and the CRA (and Revenu Québec) decide.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je T4, je aangiftes en de CRA (en Revenu Québec) zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seuls vos feuillets T4 et relevés, vos déclarations et l'ARC (et Revenu Québec) font foi.`,
  },

  'src.t4127': { en: `CRA: payroll deductions formulas, January 2026`, nl: `CRA: formules voor loonheffingen, januari 2026`, fr: `ARC : formules de retenues sur la paie, janvier 2026` },
  'src.t4127jul': { en: `CRA: payroll deductions formulas, July 2026`, nl: `CRA: formules voor loonheffingen, juli 2026`, fr: `ARC : formules de retenues sur la paie, juillet 2026` },
  'src.index': { en: `CRA: 2026 indexed amounts`, nl: `CRA: geïndexeerde bedragen 2026`, fr: `ARC : montants indexés 2026` },
  'src.ccb': { en: `CRA: how the CCB is calculated`, nl: `CRA: berekening van de CCB`, fr: `ARC : calcul de l'ACE` },
  'src.cwb': { en: `CRA: Canada Workers Benefit`, nl: `CRA: Canada Workers Benefit`, fr: `ARC : Allocation canadienne pour les travailleurs` },
  'src.pwc': { en: `PwC: Canada personal income tax`, nl: `PwC: Canadese personenbelasting`, fr: `PwC : impôt des particuliers au Canada` },
  'src.pwcOther': { en: `PwC: Canada payroll and sales taxes`, nl: `PwC: Canadese loonsom- en omzetbelastingen`, fr: `PwC : taxes sur la masse salariale et de vente au Canada` },
  'src.credits': { en: `KPMG: federal and provincial tax credits 2026`, nl: `KPMG: federale en provinciale belastingkredieten 2026`, fr: `KPMG : crédits d'impôt fédéraux et provinciaux 2026` },
  'src.qcParam': { en: `Quebec Finance: income tax parameters 2026`, nl: `Quebec Financiën: parameters inkomstenbelasting 2026`, fr: `Finances Québec : paramètres de l'impôt 2026` },
  'src.cwbProv': { en: `TaxTips: Workers Benefit in Alberta and Nunavut, 2025`, nl: `TaxTips: Workers Benefit in Alberta en Nunavut, 2025`, fr: `TaxTips : Allocation pour les travailleurs, Alberta et Nunavut, 2025` },
  'src.line22200': { en: `CRA: deduction for CPP on self-employment income`, nl: `CRA: aftrek voor CPP op zelfstandig inkomen`, fr: `ARC : déduction du RPC sur un revenu de travail autonome` },
  'src.pay': { en: `House of Commons: allowance and salaries 2026`, nl: `Lagerhuis: vergoeding en lonen 2026`, fr: `Chambre des communes : indemnité et traitements 2026` },
  'src.minWage': { en: `Government of Canada: federal minimum wage`, nl: `Canadese overheid: federaal minimumloon`, fr: `Gouvernement du Canada : salaire minimum fédéral` },
  'src.lfs': { en: `Statistics Canada: Labour Force Survey, November 2026`, nl: `Statistics Canada: Labour Force Survey, november 2026`, fr: `Statistique Canada : Enquête sur la population active, novembre 2026` },

  // Known gaps and caveats
  'gap.noCheck': {
    en: `We checked rates and credits against CRA, Quebec and KPMG tables for 2026, but we didn't compare any take-home amount with the CRA's online payroll calculator.`,
    nl: `We hebben tarieven en kredieten nagekeken met de tabellen 2026 van de CRA, Quebec en KPMG, maar geen enkel nettobedrag vergeleken met de online loonrekentool van de CRA.`,
    fr: `Nous avons vérifié les taux et crédits avec les tables 2026 de l'ARC, du Québec et de KPMG, mais sans comparer de net au calculateur de retenues en ligne de l'ARC.`,
  },

  'gap.payrollTax': {
    en: `The employer taxes on wages come from published 2026 guides, not from each province's own notice. In real life the rate depends on the employer's total wages, with a tax-free part and rising rates; the small/large switch is a simple stand-in.`,
    nl: `De werkgeversbelastingen op lonen komen uit gepubliceerde gidsen voor 2026, niet uit de bekendmaking van elke provincie zelf. In het echt hangt het tarief af van de totale loonsom, met een vrijgesteld deel en stijgende tarieven; de keuze klein/groot is een eenvoudige benadering.`,
    fr: `Les taxes patronales sur les salaires viennent de guides publiés pour 2026, pas des avis de chaque province. En réalité, le taux dépend de la masse salariale, avec une part exonérée et des taux qui montent ; le choix petite/grande est une simplification.`,
  },  'gap.freelance': {
    en: `Freelancer: no business expenses, no company (corporation), no sales tax gain from simplified methods, and no optional Employment Insurance. For Quebec's health contribution we use the whole profit, without the small deductions the form may allow.`,
    nl: `Zelfstandige: geen beroepskosten, geen vennootschap (corporation), geen winst op omzetbelasting door vereenvoudigde methodes, en geen vrijwillige Employment Insurance. Voor de gezondheidsbijdrage van Quebec nemen we de hele winst, zonder de kleine aftrekken die het formulier misschien toelaat.`,
    fr: `Travailleur autonome : pas de frais professionnels, pas de société par actions, pas de gain de taxe de vente par les méthodes simplifiées, et pas d'assurance-emploi facultative. Pour la cotisation santé du Québec, on prend tout le bénéfice, sans les petites déductions que le formulaire permet peut-être.`,
  },
  'gap.cwbProv': {
    en: `The Canada Workers Benefit of Quebec, Alberta and Nunavut for 2026 is our estimate: the 2025 amounts raised with inflation, or with Quebec's new work premium limits. We found no official 2026 table.`,
    nl: `De Canada Workers Benefit van Quebec, Alberta en Nunavut voor 2026 is onze schatting: de bedragen van 2025 verhoogd met de inflatie, of met de nieuwe grenzen van de arbeidspremie in Quebec. We vonden geen officiële tabel voor 2026.`,
    fr: `L'Allocation pour les travailleurs du Québec, de l'Alberta et du Nunavut pour 2026 est notre estimation : les montants 2025 relevés selon l'inflation, ou selon les nouveaux seuils de la prime au travail au Québec. Nous n'avons pas trouvé de barème officiel 2026.`,
  },
  'gap.lowRed': {
    en: `The low-income tax reductions of New Brunswick, Nova Scotia and Prince Edward Island for 2026 come from published income limits, not from the final tax forms.`,
    nl: `De belastingverlagingen voor lage inkomens van New Brunswick, Nova Scotia en Prins Edwardeiland voor 2026 komen uit gepubliceerde inkomensgrenzen, niet uit de definitieve formulieren.`,
    fr: `Les réductions d'impôt pour faible revenu du Nouveau-Brunswick, de la Nouvelle-Écosse et de l'Île-du-Prince-Édouard pour 2026 viennent de seuils publiés, pas des formulaires définitifs.`,
  },


  'gap.nunavut': {
    en: `We assume Nunavut's 2% tax on employees' pay works like the one in the Northwest Territories. We couldn't confirm it.`,
    nl: `We gaan ervan uit dat de belasting van 2% op het loon van werknemers in Nunavut werkt zoals die in de Northwest Territories. We konden dat niet bevestigen.`,
    fr: `Nous supposons que la taxe de 2% sur la paie des salariés au Nunavut fonctionne comme celle des Territoires du Nord-Ouest. Nous n'avons pas pu le confirmer.`,
  },

  'gap.ccbYear': {
    en: `We show the Canada Child Benefit as if this year's pay decided it. In real life it's based on the family's net income from last year, so a raise only lowers it from the next July.`,
    nl: `We tonen de Canada Child Benefit alsof het loon van dit jaar hem bepaalt. In het echt hangt hij af van het netto gezinsinkomen van vorig jaar, dus een loonsverhoging verlaagt hem pas vanaf juli van het jaar erna.`,
    fr: `Nous montrons l'Allocation canadienne pour enfants comme si le salaire de cette année la fixait. En réalité, elle dépend du revenu net familial de l'année précédente : une hausse de salaire ne la réduit donc qu'à partir du mois de juillet suivant.`,
  },  'gap.next': {
    en: `Not counted, because it starts in 2027: the CPP rate drops to 5.75%, and federal amounts rise by 2.6%. A bigger Workers Benefit is planned but not voted yet.`,
    nl: `Niet meegeteld, want pas vanaf 2027: het CPP-tarief daalt naar 5,75% en de federale bedragen stijgen met 2,6%. Een hogere Workers Benefit is gepland maar nog niet gestemd.`,
    fr: `Non compté, car à partir de 2027 : le taux du RPC baisse à 5,75% et les montants fédéraux montent de 2,6%. Une Allocation pour les travailleurs plus élevée est prévue mais pas encore votée.`,
  },

  'gap.minWage': {
    en: `The minimum wage line is the federal CA$18.15 an hour, at 40 hours a week. Most workers fall under their own province's minimum wage, which is different.`,
    nl: `De lijn van het minimumloon is het federale CA$ 18,15 per uur, bij 40 uur per week. De meeste werknemers vallen onder het minimumloon van hun eigen provincie, dat anders is.`,
    fr: `La ligne du salaire minimum est le minimum fédéral de 18,15 CA$ de l'heure, à 40 heures par semaine. La plupart des salariés relèvent du salaire minimum de leur province, qui est différent.`,
  },
  'gap.avgWage': {
    en: `The average wage is the average hourly pay from the Labour Force Survey for November 2026, at 37.5 hours a week. There is no median line (the pay that half of workers earn more than).`,
    nl: `Het gemiddelde loon is het gemiddelde uurloon uit de Labour Force Survey voor november 2026, bij 37,5 uur per week. Er is geen lijn voor de mediaan (het loon waarboven de helft van de werknemers verdient).`,
    fr: `Le salaire moyen est la paie horaire moyenne de l'Enquête sur la population active de novembre 2026, à 37,5 heures par semaine. Il n'y a pas de ligne pour la médiane (le salaire au-dessus duquel gagne la moitié des salariés).`,
  },
  'gap.mpPension': {
    en: `MPs and ministers pay into the MP pension plan. We don't take that off, so their take-home pay here is higher than on their real pay slip.`,
    nl: `Parlementsleden en ministers betalen aan het pensioenplan voor parlementsleden. Dat trekken we niet af, dus hun nettoloon ligt hier hoger dan op hun echte loonstrook.`,
    fr: `Les députés et ministres cotisent au régime de retraite des parlementaires. Nous ne le retirons pas : leur net est donc ici plus élevé que sur leur vrai bulletin de paie.`,
  },
  'gap.notIncl': {
    en: `Left out: retirement savings (RRSP), union dues, and provincial benefits and credits. See "What's not included".`,
    nl: `Niet meegerekend: pensioensparen (RRSP), vakbondsbijdragen, en provinciale uitkeringen en kredieten. Zie "Wat niet is meegerekend".`,
    fr: `Non comptés : l'épargne-retraite (REER), les cotisations syndicales, et les prestations et crédits provinciaux. Voir « Ce qui n'est pas inclus ».`,
  },

};
