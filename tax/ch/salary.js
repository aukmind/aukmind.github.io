// Swiss salary rules for income year 2026. Loaded by ../index.html?country=ch.
// Income tax follows the ESTV tax calculator: its exported scales and deductions (DATA, rebuilt by update_communes.py ch)
// plus the cantonal rules it applies that the exports don't carry (DATA.cantons[*].x).
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const DATA = {"fed":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"BUND","s":0,"r":[[0,0,0],[15200,0.77,0],[33200,0.88,138.6],[43500,2.64,229.2],[58000,2.97,612],[76200,5.94,1152.5],[82100,6.6,1502.95],[108900,8.8,3271.75],[141500,11,6140.55],[185100,13.2,10936.55],[793900,13.2,91298.15],[794000,11.5,91310]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"BUND","s":0,"r":[[0,0,0],[29700,1,0],[53400,2,237],[61300,3,395],[79100,4,929],[94900,5,1561],[108700,6,2251],[120600,7,2965],[130500,8,3658],[138400,9,4290],[144300,10,4821],[148300,11,5221],[150400,12,5452],[152400,13,5692],[941300,13,108249],[941400,11.5,108261]]}],"fedDed":{"Fahrkosten":["MAXIMUM",0,0,0,3300],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,3700],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,5550],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,1800],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,2700],"KKSparProKind":["MAXIMUM",0,0,0,700],"ZweitVerdiener":["PERCENT,MINIMUM,MAXIMUM",0,50,8600,14100],"FremdBetr":["MAXIMUM",0,0,0,25800],"SozKind":["STANDARDIZED",6800,0,0,0],"SozVerheiratet":["STANDARDIZED",2800,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"fedKid":263,"cantons":{"AG":{"k":[{"g":"ALLE","t":"ZUERICH","s":2,"r":[[4300,0,0],[3800,1,0],[3900,2,0],[4200,3,0],[4300,4,0],[5200,5,0],[7400,6,0],[8600,7,0],[9600,8,0],[11800,8.5,0],[11700,9,0],[35300,9.5,0],[66300,10,0],[176300,10.5,0],[9999999999,11,0]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,7000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,7600],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,7600],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,3800],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3800],"ZweitVerdiener":["MAXIMUM",0,0,0,600],"FremdBetr":["MAXIMUM",0,0,0,25000],"SozKinderAlterUnter14":["STANDARDIZED",9300,0,0,0],"SozKinderAlterZwischen14und17":["STANDARDIZED",10300,0,0,0],"SozvolljKinder":["STANDARDIZED",12400,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"stepBase":"all","steps":{"single":[[0,12000],[15000,7500],[20000,3000],[25000,2000],[30000,1000],[35000,0]],"family":[[0,12000],[15000,7500],[20000,3000],[25000,2000],[30000,1000],[35000,0]]}},"rate":103,"fz":[225,225],"fak":[1.45,0]},"AI":{"k":[{"g":"ALLE","t":"ZUERICH","s":2,"r":[[3000,0,0],[3000,1,0],[3000,2,0],[3000,3,0],[3000,4,0],[3000,5,0],[4000,6,0],[4000,7,0],[4000,7.5,0],[10000,8,0],[34000,8.5,0],[66000,9,0],[60000,8.5,0],[99999999,8,0]]}],"gem":[],"ded":{"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["STANDARDIZED,PERCENT,MAXIMUM",1000,5,0,5000],"AbzEigenmietwert":["PERCENT",0,30,0,0],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,20,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,5800],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,6800],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2900],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3400],"KKSparProKind":["MAXIMUM",0,0,0,600],"ZweitVerdiener":["MAXIMUM",0,0,0,500],"FremdBetr":["MAXIMUM",0,0,0,18000],"SozKinderAuswAusbildung":["MAXIMUM",0,0,0,8000],"SozKinderAnzahl1Oder2":["STANDARDIZED",6000,0,0,0],"SozKinderAnzahlUeber2":["STANDARDIZED",8000,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{},"rate":96,"fz":[245,245],"fak":[1.6,0]},"AR":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"ZUERICH","s":0,"r":[[8300,0,0],[1600,0.6,0],[1600,1,0],[4200,1.5,0],[11500,1.8,0],[14600,2.2,0],[12500,2.4,0],[19800,2.6,0],[14600,2.7,0],[36500,2.8,0],[135600,2.9,0],[999999999,2.6,0]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"ZUERICH","s":0,"r":[[16700,0,0],[2100,0.5,0],[3100,0.9,0],[5200,1.4,0],[9400,1.7,0],[15600,1.9,0],[15600,2.2,0],[20900,2.5,0],[26100,2.7,0],[62600,2.8,0],[239900,2.9,0],[999999999,2.6,0]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,6000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["STANDARDIZED,PERCENT,MAXIMUM",700,10,0,2400],"AbzEigenmietwert":["PERCENT",0,20,0,0],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,5400],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,5400],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2700],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,2700],"KKSparProKind":["MAXIMUM",0,0,0,1000],"ZweitVerdiener":["PERCENT,MINIMUM,MAXIMUM",0,10,2500,5200],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.3,0,6000],"FremdBetr":["MAXIMUM",0,0,0,25000],"SozvolljKinder":["STANDARDIZED",11600,0,0,0],"SozKinderAlterUnter5":["STANDARDIZED",5300,0,0,0],"SozKinderAlterZwischen5und15":["STANDARDIZED",7400,0,0,0],"SozKinderAlterUeber15":["STANDARDIZED",11600,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{},"rate":330,"fz":[230,230],"fak":[1.6,0]},"BE":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"ZUERICH","s":0,"r":[[3300,1.95,0],[3300,2.9,0],[9800,3.6,0],[16100,4.15,0],[26900,4.45,0],[26900,5,0],[26900,5.6,0],[26900,5.75,0],[26900,5.9,0],[26900,6.05,0],[37700,6.15,0],[86900,6.3,0],[152100,6.4,0],[999999999,6.5,0]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"ZUERICH","s":0,"r":[[3300,1.55,0],[3300,1.65,0],[9800,2.85,0],[16100,3.65,0],[26900,3.8,0],[26900,4.3,0],[26900,4.85,0],[26900,5.2,0],[41700,5.7,0],[54300,5.85,0],[54300,5.95,0],[54300,6.2,0],[141300,6.4,0],[999999999,6.5,0]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,7000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,4900],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,7200],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2450],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3600],"KKSparProKind":["MAXIMUM",0,0,0,700],"ZweitVerdiener":["PERCENT,MAXIMUM",0,2,0,9500],"FremdBetr":["MAXIMUM",0,0,0,16000],"SozKinderAuswAusbildung":["MAXIMUM",0,0,0,6400],"SozKind":["STANDARDIZED",8300,0,0,0],"SozKindAlleinerzieher":["STANDARDIZED",1300,0,0,0],"SozVerheiratet":["STANDARDIZED",5300,0,0,0],"SozLedig":["STANDARDIZED",5300,0,0,0],"SozZusAbzug":["STANDARDIZED",5300,0,0,0],"SozAlleinEigenemHaushalt":["STANDARDIZED",2400,0,0,0],"SozBeschEKledig":["STANDARDIZED",1100,0,0,0],"SozBeschEKverheiratet":["STANDARDIZED",2200,0,0,0],"SozBeschEKKind":["STANDARDIZED",600,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"zusMarried":true,"zvSum":true,"parentSingle":true,"relief":{"step":2000,"full":{"single":1100,"married":2200,"kid":600},"cut":{"single":150,"married":300},"T":{"single":16700,"married":22300}},"parentPerKid":true},"rate":297.5,"fz":[250,250],"fak":[1.5,0]},"BL":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"FORMEL","s":0,"r":[[0,0,0],[16731,0,0,[-0.827548,0.089722,830.223746]],[44615,0,0,[-0.328507,0.043108,-1249.444454]],[111538,0,0,[0.051153,0.010441,-4893.077017]],[1282692,0,0,[0.1862,0,-3149.7094]]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"FORMEL","s":2,"r":[[0,0,0],[8366,0,0,[0.0049,0,0]],[16731,0,0,[-0.827548,0.089722,830.223746]],[44615,0,0,[-0.328507,0.043108,-1249.444454]],[111538,0,0,[0.051153,0.010441,-4893.077017]],[1282692,0,0,[0.1862,0,-3149.7094]]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,6000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["MAXIMUM",0,0,0,500],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,20,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,25,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,4000],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,4000],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2000],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,2000],"KKSparProKind":["MAXIMUM",0,0,0,450],"ZweitVerdiener":["MAXIMUM",0,0,0,1000],"FremdBetr":["MAXIMUM",0,0,0,10000],"SozvolljKinderAusserHaus":["STANDARDIZED",2000,0,0,0],"SozAHVIVRentnerOhneKinder":["PERCENT",0,40,0,0],"SozAHVIVRentner":["PERCENT",0,60,0,0],"StErmässigungProKind":["STANDARDIZED",750,0,0,0],"SozAHVIVRentnerOhneKinderSchwellwert":["STANDARDIZED",32760,0,0,0],"SozAHVIVRentnerSchwellwert":["STANDARDIZED",49140,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"simpleKid":750},"rate":100,"fz":[215,215],"fak":[1.3,0]},"BS":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"BUND","s":0,"r":[[0,21,0],[212500,27.25,44625],[316300,28.25,72910.5]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"BUND","s":0,"r":[[0,21,0],[424900,27.25,89229],[632500,28.25,145800]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,3200],"NebenErw":["MAXIMUM",0,0,0,800],"HauptErw":["MAXIMUM",0,0,0,4200],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,8400],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,8400],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,4200],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,4200],"ZweitVerdiener":["MAXIMUM",0,0,0,1100],"FremdBetr":["MAXIMUM",0,0,0,26000],"SozKind":["STANDARDIZED",9000,0,0,0],"SozvolljKinderAusserHaus":["STANDARDIZED",5800,0,0,0],"SozVerheiratet":["STANDARDIZED",38000,0,0,0],"SozAlleinerzieher":["STANDARDIZED",32600,0,0,0],"SozLedig":["STANDARDIZED",19500,0,0,0],"SozAHVIVRentnerOhneKinder":["STANDARDIZED",3500,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{},"rate":50,"fz":[275,275],"fak":[1.65,0]},"FR":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"FREIBURG","s":2,"r":[[0,0,0],[5199,0,0],[5200,1,0],[17500,4.1745,0],[31400,6.2139,0],[48300,8.0352,0],[63800,9.1042,0],[77600,9.9846,0],[102100,10.8662,0],[128700,11.7172,0],[156000,12.5355,0],[181000,13.1097,0],[207100,13.5,0]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"FREIBURG","s":0,"r":[[0,0,0],[5199,0,0],[5200,1,0],[10500,1,0],[35000,4.1745,0],[62800,6.2139,0],[96600,8.0352,0],[127600,9.1042,0],[155200,9.9846,0],[204200,10.8662,0],[257400,11.7172,0],[312000,12.5355,0],[362000,13.1097,0],[414200,13.5,0]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,12000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKVerheiratet":["MAXIMUM",0,0,0,9620],"KKLedig":["MAXIMUM",0,0,0,4810],"KKProMinderjKind":["MAXIMUM",0,0,0,1140],"KKProVolljKind":["MAXIMUM",0,0,0,4210],"SparzinsenVerheiratet":["MAXIMUM",0,0,0,300],"SparzinsenLedig":["MAXIMUM",0,0,0,150],"PrivVersVerheiratet":["MAXIMUM",0,0,0,1500],"PrivVersLedig":["MAXIMUM",0,0,0,750],"ZweitVerdiener":["MAXIMUM",0,0,0,500],"FremdBetr":["MAXIMUM",0,0,0,12000],"SozKinderAnzahl1Oder2":["MINIMUM,MAXIMUM",0,0,7100,8600],"SozKinderAnzahlUeber2":["MINIMUM,MAXIMUM",0,0,8100,9600],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"kidPhase":{"from":52000,"perKid":10000,"step":1000,"cut":100},"steps":{"single":[[0,4100],[20301,3900],[21301,3700],[22301,3500],[23301,3300],[24301,3100],[25301,2900],[26301,2700],[27301,2500],[28301,2300],[29301,2100],[30301,1900],[31301,1700],[32301,1500],[33301,1300],[34301,1100],[35301,900],[36301,700],[37301,500],[38301,300],[39301,100],[40301,0]],"family":[[0,5100],[24301,4900],[25301,4700],[26301,4500],[27301,4300],[28301,4100],[29301,3900],[30301,3700],[31301,3500],[32301,3300],[33301,3100],[34301,2900],[35301,2700],[36301,2500],[37301,2300],[38301,2100],[39301,1900],[40301,1700],[41301,1500],[42301,1300],[43301,1100],[44301,900],[45301,700],[46301,500],[47301,300],[48301,100],[49301,0]]}},"rate":96,"fz":[265,285],"fak":[2.35,0]},"GE":{"k":[{"g":"ALLE","t":"BUND","s":2,"r":[[0,0,0],[18700,7.3,0],[22530,8.2,279.6],[24784,9.1,464.4],[27036,10,669.35],[29290,10.9,894.75],[34922,11.3,1508.65],[39428,12.3,2017.8],[43935,12.8,2572.2],[48441,13.2,3148.95],[77730,14.2,7015.1],[127297,15,14053.6],[171231,15.6,20643.7],[193762,15.8,24158.55],[277125,16,37329.9],[295150,16.8,40213.9],[415688,17.6,60464.3],[651131,18,101902.25]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,536],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,810,2429],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,641,1817],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,15,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,25,0,0],"PrivVersSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,3528],"PrivVersSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2352],"PrivVersSparProKind":["MAXIMUM",0,0,0,962],"FaktPrivVersSparzVerhBeideOhneBVGS3a":["STANDARDIZED",2,0,0,0],"FaktPrivVersSparzVerhEineOhneBVGS3a":["STANDARDIZED",1.5,0,0,0],"FaktPrivVersSparzLedigOhneBVGS3a":["STANDARDIZED",2,0,0,0],"ZweitVerdiener":["MAXIMUM",0,0,0,1054],"FremdBetr":["MAXIMUM",0,0,0,26392],"SozKind":["STANDARDIZED",13698,0,0,0],"KKDurchschnittsprämieMindjhrg":["MAXIMUM",0,0,0,4147],"KKDurchschnittsprämieJungErw":["MAXIMUM",0,0,0,13063],"KKDurchschnittsprämieErw":["MAXIMUM",0,0,0,17520],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[25,0],"canMul":0.88,"canAdd":0.01},"rate":147.5,"fz":[311,411],"fak":[2.372,0]},"GL":{"k":[{"g":"ALLE","t":"BUND","s":1.7,"r":[[0,0,0],[10300,8,0],[20600,11,824],[30900,13,1957],[51600,15,4648],[103200,16,12388],[154700,17.5,20628],[257900,19,38688],[412600,21,68081],[464200,17,78917]]}],"gem":[],"ded":{"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,6200],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,9300],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,3100],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,4650],"KKSparProKind":["MAXIMUM",0,0,0,1000],"ZweitVerdiener":["PERCENT,MINIMUM,MAXIMUM",0,10,3600,10300],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.2,0,6000],"FremdBetr":["MAXIMUM",0,0,0,25800],"SozKinderAuswAusbildung":["STANDARDIZED",7200,0,0,0],"SozKind":["STANDARDIZED",7200,0,0,0],"SozAHVIVRentner":["STANDARDIZED",2100,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{},"rate":59.7,"fz":[215,215],"fak":[1.4,0]},"GR":{"k":[{"g":"ALLE","t":"BUND","s":1.9,"r":[[0,0,0],[16895,2.5,0],[17985,4,27.25],[19075,5,70.85],[20165,6,125.35],[21255,6.5,190.75],[22345,7,261.6],[24525,8,414.2],[31065,8.5,937.4],[35425,9,1308],[39785,9.5,1700.4],[44145,10.3,2114.6],[65945,10.6,4360],[87745,10.7,6670.8],[109545,11.2,9003.4],[218545,11.3,21211.4],[327545,11.4,33528.4],[436545,11.6,45954.4],[780440,11,85846.22],[780441,11,85848.51]]}],"gem":[],"ded":{"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,10,1400,3300],"AbzEigenmietwert":["PERCENT",0,30,0,0],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,9200],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,11600],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,4600],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,5800],"KKSparProKind":["MAXIMUM",0,0,0,1000],"ZweitVerdiener":["MAXIMUM",0,0,0,2200],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.25,0,9000],"FremdBetr":["MAXIMUM",0,0,0,27300],"SozKinderAuswAusbildung":["STANDARDIZED",24600,0,0,0],"SozKinderAlterUnter7":["STANDARDIZED",9900,0,0,0],"SozKinderAlterUeber6":["STANDARDIZED",13700,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{},"rate":92,"fz":[240,240],"fak":[1.5,0]},"JU":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"ZUERICH","s":0,"r":[[6900,0,0],[7800,1.66702,0],[14000,3.14902,0],[21800,4.02902,0],[42200,4.90902,0],[112500,5.558,0],[9999999999,5.78902,0]]},{"g":"LEDIG_ALLEINE,VERHEIRATET,LEDIG_MIT_KINDER","t":"ZUERICH","s":0,"r":[[12600,0,0],[6200,0.88,0],[9300,2.26902,0],[20300,3.242,0],[42200,4.122,0],[112500,4.77102,0],[234500,5.69702,0],[9999999999,5.78902,0]]},{"g":"LEDIG_KONKUBINAT,LEDIG_MIT_KINDER","t":"ZUERICH","s":0,"r":[[6900,0,0],[7800,1.66702,0],[14000,3.14902,0],[21800,4.02902,0],[42200,4.90902,0],[112500,5.558,0],[9999999999,5.78902,0]]}],"gem":[],"ded":{"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MAXIMUM",0,20,0,4100],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,3400],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,4190],"KKSparProminderjKind":["MAXIMUM",0,0,0,1020],"KKSparProvolljKind":["MAXIMUM",0,0,0,3400],"ZweitVerdiener":["MAXIMUM",0,0,0,2700],"FremdBetr":["MAXIMUM",0,0,0,10600],"SozKinderAuswAusbildung":["STANDARDIZED",10600,0,0,0],"SozKinderAnzahl1Oder2":["STANDARDIZED",5700,0,0,0],"SozKinderAnzahlUeber2":["STANDARDIZED",6400,0,0,0],"SozvolljKinderAusserHaus":["STANDARDIZED",2400,0,0,0],"SozVerheiratet":["STANDARDIZED",3700,0,0,0],"SozAlleinerzieher":["STANDARDIZED",2700,0,0,0],"SozLedig":["STANDARDIZED",1800,0,0,0],"KKSparzVerhBeideMitBVGS3a":["MAXIMUM",0,0,0,6800],"KKSparzVerhBeideOhneBVGS3a":["MAXIMUM",0,0,0,8380],"KKSparzVerhEineOhneBVGS3a":["MAXIMUM",0,0,0,7590],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"churchOnCanton":true},"rate":285,"fz":[275,275],"fak":[2.85,0]},"LU":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"BUND","s":0,"r":[[0,0,0],[9900,0.5,0],[12300,1,12],[15500,2,44],[16700,3,68],[17900,4,104],[20800,4.5,220],[25100,5,413.5],[110100,5.25,4663.5],[163900,5.5,7488],[190100,5.8,8929],[2096800,5.7,119517.6]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"BUND","s":0,"r":[[0,0,0],[19900,0.5,0],[24000,1.5,20.5],[25000,2.5,35.5],[26200,3,65.5],[28300,3.5,128.5],[32500,4.5,275.5],[99200,5,3277],[138100,5.5,5222],[159200,5.8,6382.5],[1425500,5.6,79827.9]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,6500],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"AbzEigenmietwert":["PERCENT",0,30,0,0],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,5200],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,6700],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2600],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3300],"KKSparProKind":["MAXIMUM",0,0,0,700],"ZweitVerdiener":["MAXIMUM",0,0,0,5000],"FremdBetr":["MAXIMUM",0,0,0,18200],"EigenBetr":["STANDARDIZED",2000,0,0,0],"SozKinderAuswAusbildung":["STANDARDIZED",13200,0,0,0],"SozKind":["STANDARDIZED",8100,0,0,0],"EntlAlleinstehendeSchwellwert":["STANDARDIZED",50400,0,0,0],"EntlVerheirateteSchwellwert":["STANDARDIZED",80700,0,0,0],"SozBeschEK":["PERCENT",0,14,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[50,0],"relief":{"rate":0.14,"T":{"single":50400,"married":80700}}},"rate":145,"fz":[215,215],"fak":[1.355,0]},"NE":{"k":[{"g":"ALLE","t":"BUND","s":1.923077,"r":[[0,0,0],[7700,1.98,0],[10300,3.96,51],[15500,7.92,257],[20600,11.484,661],[30900,11.781,1844],[41200,12.177,3058],[51500,12.672,4312],[61800,13.167,5617],[72100,13.662,6973],[82400,14.058,8380],[92700,14.355,9828],[103000,14.652,11307],[113300,14.949,12816],[123600,15.246,14356],[133900,15.345,15926],[144200,15.444,17507],[154500,15.543,19097],[164800,15.741,20698],[175100,15.939,22320],[185400,16.038,23961],[195700,16.038,25613],[206000,13.365,27265],[309000,13.6125,41031],[412000,13.86,55052]]}],"gem":[],"ded":{"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT,MAXIMUM",0,10,0,7200],"ImmoUnterhaltUeber10Jahre":["PERCENT,MAXIMUM",0,20,0,12000],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,4900],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,6125],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2500],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3125],"KKSparProKind":["MAXIMUM",0,0,0,800],"ZweitVerdiener":["PERCENT,MAXIMUM",0,25,0,1200],"FremdBetr":["MAXIMUM",0,0,0,20400],"SozKinderAlterUeber14":["STANDARDIZED",8200,0,0,0],"SozKinderAlterUnter4":["STANDARDIZED",6200,0,0,0],"SozKinderAlterZwischen4und13":["STANDARDIZED",6700,0,0,0],"SozvolljKinderAusserHaus":["STANDARDIZED",3100,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"cantonKid":200,"stepBase":"netProf","stepsParentSingle":true,"steps":{"single":[[0,2100],[26001,2000],[27001,1900],[28001,1800],[29001,1700],[30001,1600],[31001,1500],[32001,1400],[33001,1300],[34001,1200],[35001,1100],[36001,1000],[37001,900],[38001,800],[39001,700],[40001,600],[41001,500],[42001,400],[43001,300],[44001,200],[45001,100],[46001,0]],"family":[[0,3800],[48001,3600],[49001,3400],[50001,3200],[51001,3000],[52001,2800],[53001,2600],[54001,2400],[55001,2200],[56001,2000],[57001,1800],[58001,1600],[59001,1400],[60001,1200],[61001,1000],[62001,800],[63001,600],[64001,400],[65001,200],[66001,0]]}},"rate":124,"fz":[240,270],"fak":[2.487,0]},"NW":{"k":[{"g":"ALLE","t":"ZUERICH","s":1.85,"r":[[11600,0,0],[2400,0.5,0],[1200,1,0],[1200,1.2,0],[1200,1.4,0],[1200,1.6,0],[1200,1.8,0],[1200,2,0],[1200,2.2,0],[1200,2.4,0],[1200,2.6,0],[8000,2.8,0],[17300,2.9,0],[31200,3,0],[34700,3.1,0],[32800,3.2,0],[17200,3.3,0],[999999999,2.75,0]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,6000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MAXIMUM",0,5,0,7000],"AbzEigenmietwert":["PERCENT",0,40,0,0],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,3700],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,5550],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,1800],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,2700],"KKSparProKind":["MAXIMUM",0,0,0,700],"ZweitVerdiener":["MAXIMUM",0,0,0,1200],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.3,0,9000],"FremdBetr":["MAXIMUM",0,0,0,8400],"EigenBetr":["STANDARDIZED",3200,0,0,0],"SozKinderAuswAusbMitWochenaufenthAnzahl1":["STANDARDIZED",5800,0,0,0],"SozKinderAuswAusbMitWochenaufenthAnzahlUeber1":["STANDARDIZED",8000,0,0,0],"SozKinderAuswAusbOhneWochenaufentausKt":["STANDARDIZED",1800,0,0,0],"SozKind":["STANDARDIZED",6400,0,0,0],"AbzAlleinstUeber65Jahre":["MAXIMUM",0,0,0,4000],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[50,0]},"rate":261,"fz":[258,258],"fak":[1.5,0]},"OW":{"k":[{"g":"ALLE","t":"FLATTAX","s":0,"r":[[0,1.8,1]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,10000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,3300],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,4950],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,1700],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,2550],"KKSparProKind":["MAXIMUM",0,0,0,700],"ZweitVerdiener":["MAXIMUM",0,0,0,3400],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.3,0,6000],"FremdBetr":["MAXIMUM",0,0,0,10000],"SozKinderAuswAusbildung":["STANDARDIZED",5100,0,0,0],"SozKind":["STANDARDIZED",6200,0,0,0],"SozvolljUnterstpflKinderImHaus":["STANDARDIZED",2400,0,0,0],"SozVerheiratet":["PERCENT,MINIMUM,MAXIMUM",0,20,4300,10000],"SozAlleinerzieher":["PERCENT,MINIMUM,MAXIMUM",0,20,4300,10000],"SozZusAbzug":["STANDARDIZED",10000,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"relief":{"rate":0.1,"T":{"single":50000,"married":75000,"marriedKids":100000,"parent":100000}}},"rate":325,"fz":[220,220],"fak":[1.4,0]},"SG":{"k":[{"g":"ALLE","t":"ZUERICH","s":2,"r":[[11600,0,0],[4200,4,0],[18000,6,0],[26500,8,0],[38100,9.2,0],[166100,9.4,0],[999999999,8.5,0]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,8000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["STANDARDIZED,PERCENT,MAXIMUM",700,10,0,2400],"AbzEigenmietwert":["PERCENT",0,30,0,0],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,20,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,6800],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,7900],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,3400],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3900],"KKSparProKind":["MAXIMUM",0,0,0,1100],"ZweitVerdiener":["MAXIMUM",0,0,0,500],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.2,0,6000],"FremdBetr":["MAXIMUM",0,0,0,26800],"SozKinderZusAusbEigenbeitrag":["STANDARDIZED",3200,0,0,0],"SozKinderZusAusb":["MAXIMUM",0,0,0,13800],"SozKinderAlterUnter7":["STANDARDIZED",7600,0,0,0],"SozKinderAlterUeber6":["STANDARDIZED",10800,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{},"rate":105,"fz":[245,245],"fak":[1.8,0]},"SH":{"k":[{"g":"ALLE","t":"BUND","s":1.9,"r":[[0,0,0],[6300,1,0],[6600,2,3],[8300,3,37],[10400,4,100],[12700,5,192],[20600,6,587],[28500,7,1061],[36400,8,1614],[44300,9,2246],[56900,10,3380],[69500,11,4640],[141000,12,12505],[210100,9.9,20797],[210200,9.9,20806.9]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,6000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,15,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,25,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,7500],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,7500],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,3750],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3750],"KKSparProKind":["MAXIMUM",0,0,0,1000],"ZweitVerdiener":["MAXIMUM",0,0,0,800],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.25,0,3000],"FremdBetr":["MAXIMUM",0,0,0,9400],"SozKind":["STANDARDIZED",8400,0,0,0],"SozKinderAlterUnter5":["STANDARDIZED",3000,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[60,0],"creditKid":320,"steps":{"single":[[0,3525],[16801,3375],[17601,3225],[18401,3075],[19201,2925],[20001,2775],[20801,2625],[21601,2475],[22401,2325],[23201,2175],[24001,2025],[24801,1875],[25601,1725],[26401,1575],[27201,1425],[28001,1275],[28801,1125],[29601,975],[30401,825],[31201,675],[32001,525],[32801,375],[33601,225],[34401,75],[35201,0]],"family":[[0,7050],[25201,6900],[26001,6750],[26801,6600],[27601,6450],[28401,6300],[29201,6150],[30001,6000],[30801,5850],[31601,5700],[32401,5550],[33201,5400],[34001,5250],[34801,5100],[35601,4950],[36401,4800],[37201,4650],[38001,4500],[38801,4350],[39601,4200],[40401,4050],[41201,3900],[42001,3750],[42801,3600],[43601,3450],[44401,3300],[45201,3150],[46001,3000],[46801,2850],[47601,2700],[48401,2550],[49201,2400],[50001,2250],[50801,2100],[51601,1950],[52401,1800],[53201,1650],[54001,1500],[54801,1350],[55601,1200],[56401,1050],[57201,900],[58001,750],[58801,600],[59601,450],[60401,300],[61201,150],[62001,0]]}},"rate":76,"fz":[230,230],"fak":[1.38,0.04]},"SO":{"k":[{"g":"ALLE","t":"BUND","s":1.9,"r":[[0,0,0],[12400,4.5,0],[16500,5,184.5],[20600,6.5,389.5],[23700,8,591],[25800,9,759],[28900,9.5,1038],[40200,10,2111.5],[55700,10.5,3661.5],[101100,11.5,8428.5],[319900,10.5,33590.5]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,7200],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,5200],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,7800],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2600],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3900],"KKSparProKindMitBVGS3a":["MAXIMUM",0,0,0,700],"KKSparProKindOhneBVGS3a":["MAXIMUM",0,0,0,1050],"ZweitVerdiener":["MAXIMUM",0,0,0,1000],"FremdBetr":["MAXIMUM",0,0,0,25800],"SozKind":["STANDARDIZED",9300,0,0,0],"SozAHVIVRentner":["STANDARDIZED",5200,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[50,50]},"rate":104,"fz":[215,215],"fak":[1.25,0]},"SZ":{"k":[{"g":"VERHEIRATET","t":"ZUERICH","s":1.9,"r":[[1500,0.25,0],[1300,0.5,0],[1100,0.75,0],[1000,1,0],[1000,1.25,0],[1100,1.5,0],[1300,1.75,0],[1800,2,0],[2400,2.25,0],[3600,2.5,0],[5900,2.75,0],[8200,3,0],[10500,3.25,0],[11600,3.5,0],[9300,3.65,0],[197200,3.9,0],[174700,7,0],[999999999,5,0]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT","t":"ZUERICH","s":0,"r":[[1500,0.25,0],[1300,0.5,0],[1100,0.75,0],[1000,1,0],[1000,1.25,0],[1100,1.5,0],[1300,1.75,0],[1800,2,0],[2400,2.25,0],[3600,2.5,0],[5900,2.75,0],[8200,3,0],[10500,3.25,0],[11600,3.5,0],[9300,3.65,0],[197200,3.9,0],[174700,7,0],[999999999,5,0]]}],"gem":[{"g":"VERHEIRATET","t":"ZUERICH","s":1.9,"r":[[1500,0.25,0],[1300,0.5,0],[1100,0.75,0],[1000,1,0],[1000,1.25,0],[1100,1.5,0],[1300,1.75,0],[1800,2,0],[2400,2.25,0],[3600,2.5,0],[5900,2.75,0],[8200,3,0],[10500,3.25,0],[11600,3.5,0],[9300,3.65,0],[197200,3.9,0],[999999999,3.65,0]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT","t":"ZUERICH","s":0,"r":[[1500,0.25,0],[1300,0.5,0],[1100,0.75,0],[1000,1,0],[1000,1.25,0],[1100,1.5,0],[1300,1.75,0],[1800,2,0],[2400,2.25,0],[3600,2.5,0],[5900,2.75,0],[8200,3,0],[10500,3.25,0],[11600,3.5,0],[9300,3.65,0],[197200,3.9,0],[999999999,3.65,0]]}],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,8000],"HauptErw":["PERCENT,MAXIMUM",0,20,0,6900],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,8400],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,12600],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,4200],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,6300],"KKSparProKind":["MAXIMUM",0,0,0,500],"ZweitVerdiener":["MAXIMUM",0,0,0,2100],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.3,0,6000],"FremdBetr":["MAXIMUM",0,0,0,8000],"SozminderjKinder":["STANDARDIZED",10000,0,0,0],"SozvolljKinder":["STANDARDIZED",12000,0,0,0],"SozVerheiratet":["STANDARDIZED",8400,0,0,0],"SozAlleinerzieher":["STANDARDIZED",7800,0,0,0],"SozLedig":["STANDARDIZED",4200,0,0,0],"SozAHVIVRentner":["STANDARDIZED",4000,0,0,0],"EntlAlleinstehendeSchwellwert":["STANDARDIZED",35000,0,0,0],"EntlVerheirateteSchwellwert":["STANDARDIZED",70000,0,0,0],"EntlKindSchwellwert":["STANDARDIZED",25000,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"parentSingle":true,"relief":{"rate":0.3,"T":{"single":35000,"married":70000,"parent":35000},"kid":25000}},"rate":110,"fz":[230,230],"fak":[1.3,0]},"TG":{"k":[{"g":"ALLE","t":"BUND","s":2,"r":[[0,0,0],[12200,2,0],[14600,3,48],[16800,4,114],[18900,5,198],[21000,6,303],[36800,7,1251],[84400,7.5,4583],[158400,8,10133]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,6000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"AbzEigenmietwert":["PERCENT",0,40,0,0],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,7000],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,7000],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,3500],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3500],"KKSparProKind":["MAXIMUM",0,0,0,1000],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.2,0,6000],"FremdBetr":["PERCENT,MAXIMUM",0,75,0,10100],"SozKinderAlter18oder19":["STANDARDIZED",8500,0,0,0],"SozKinderAlterUeber19":["STANDARDIZED",10600,0,0,0],"SozminderjKinder":["STANDARDIZED",7400,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"creditKid":100},"rate":109,"fz":[215,215],"fak":[1.4,0]},"TI":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"BUND","s":0,"r":[[0,0,0],[12500,0.16,0],[12600,5.232,20],[17500,5.949,276.4],[20900,3.923,478.65],[26100,7.499,682.65],[30200,9.461,990.1],[40000,10.377,1917.25],[52800,10.988,3245.5],[58200,11.8,3838.85],[73100,11.597,5597.05],[91500,12.47,7730.95],[114000,13.08,10536.6],[227900,14.04,25435],[380700,14,46888.1]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"BUND","s":0,"r":[[0,0,0],[20400,0.145,0],[20500,3.923,29.6],[24900,4.36,202.25],[28300,2.616,350.5],[33200,3.923,478.65],[42400,6.54,839.6],[47900,7.848,1199.3],[60700,10.116,2203.85],[79900,11.074,4146.05],[90500,12.645,5319.9],[122700,12.034,9391.45],[141100,12.906,11605.7],[183300,13.777,17052.1],[227900,14.302,23196.85],[304000,14.65,34080.35],[761500,14,101102.5]]}],"gem":[],"ded":{"NebenErw":["MAXIMUM",0,0,0,800],"HauptErw":["MAXIMUM",0,0,0,3500],"AbzEigenmietwert":["PERCENT",0,10,0,0],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,10900],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,15400],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,5500],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,7800],"KKSparProKind":["MAXIMUM",0,0,0,1200],"ZweitVerdiener":["MAXIMUM",0,0,0,8100],"FremdBetr":["MAXIMUM",0,0,0,26200],"SozKinderAuswAusbMitWochenaufentausKt":["STANDARDIZED",13900,0,0,0],"SozKinderAuswAusbOhneWochenaufentausKt":["STANDARDIZED",6600,0,0,0],"SozKinderAuswAusbMitWochenaufentimKt":["STANDARDIZED",4800,0,0,0],"SozKinderAuswAusbOhneWochenaufent":["STANDARDIZED",2000,0,0,0],"SozKind":["STANDARDIZED",11500,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[40,40]},"rate":100,"fz":[215,215],"fak":[1.9,0]},"UR":{"k":[{"g":"ALLE","t":"FLATTAX","s":0,"r":[[0,7.1,0]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,13000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"AbzEigenmietwert":["PERCENT,MAXIMUM",0,25,0,7900],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,3700],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,5550],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,1800],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,2700],"KKSparProKind":["MAXIMUM",0,0,0,700],"ZweitVerdiener":["MAXIMUM",0,0,0,3700],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.3,0,5000],"FremdBetr":["MAXIMUM",0,0,0,25800],"SozKinderAuswAusbMitWochenaufenth":["MAXIMUM",0,0,0,13500],"SozKinderAuswAusbOhneWochenaufent":["MAXIMUM",0,0,0,4600],"SozKind":["STANDARDIZED",8500,0,0,0],"SozvolljKinder":["STANDARDIZED",3200,0,0,0],"SozVerheiratet":["STANDARDIZED",26900,0,0,0],"SozAlleinerzieher":["STANDARDIZED",21200,0,0,0],"SozLedig":["STANDARDIZED",15300,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[70,0]},"rate":100,"fz":[240,240],"fak":[1.7,0]},"VD":{"k":[{"g":"VERHEIRATET","t":"BUND","s":1.8,"r":[[100,1,1],[1600,2,16],[3400,3,52],[5100,4,103],[8300,5,231],[11900,6,411],[15100,7,603],[23600,8,1198],[40500,9,2550],[57200,10,4053],[74400,11,5773],[91200,12,7621],[108100,12.5,9649],[135000,13,13011.5],[162000,13.5,16521.5],[192500,14,20639],[223000,14.5,24909],[256000,15,29694],[291700,15.5,35049]]},{"g":"LEDIG_ALLEINE,LEDIG_MIT_KINDER","t":"BUND","s":1.3,"r":[[100,1,1],[1600,2,16],[3400,3,52],[5100,4,103],[8300,5,231],[11900,6,411],[15100,7,603],[23600,8,1198],[40500,9,2550],[57200,10,4053],[74400,11,5773],[91200,12,7621],[108100,12.5,9649],[135000,13,13011.5],[162000,13.5,16521.5],[192500,14,20639],[223000,14.5,24909],[256000,15,29694],[291700,15.5,35049]]},{"g":"LEDIG_KONKUBINAT,LEDIG_MIT_KINDER","t":"BUND","s":1,"r":[[100,1,1],[1600,2,16],[3400,3,52],[5100,4,103],[8300,5,231],[11900,6,411],[15100,7,603],[23600,8,1198],[40500,9,2550],[57200,10,4053],[74400,11,5773],[91200,12,7621],[108100,12.5,9649],[135000,13,13011.5],[162000,13.5,16521.5],[192500,14,20639],[223000,14.5,24909],[256000,15,29694],[291700,15.5,35049]]}],"gem":[],"ded":{"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"AbzEigenmietwert":["PERCENT",0,35,0,0],"SparzinsenVerheiratet":["MAXIMUM",0,0,0,3300],"SparzinsenLedig":["MAXIMUM",0,0,0,1600],"SparzinsenProKind":["MAXIMUM",0,0,0,300],"KKPrivVersVerheiratet":["MAXIMUM",0,0,0,9900],"KKPrivVersLedig":["MAXIMUM",0,0,0,5000],"KKPrivVersProKind":["MAXIMUM",0,0,0,1300],"ZweitVerdiener":["MAXIMUM",0,0,0,1700],"FremdBetr":["MAXIMUM",0,0,0,15200],"SozKindAlleinerzieher":["MAXIMUM",0,0,0,2800],"SozminderjKinder":["MAXIMUM",0,0,0,1000],"SozVerheiratet":["MAXIMUM",0,0,0,1300],"ImmoUnterhaltSelbsbewUeber20Jahre":["PERCENT",0,30,0,0],"ImmoUnterhaltVermietetUeber20Jahre":["MAXIMUM",0,0,0,30000],"SozBeschEKledig":["STANDARDIZED",17000,0,0,0],"SozBeschEKverheiratet":["STANDARDIZED",22700,0,0,0],"SozBeschEKKind":["STANDARDIZED",3500,0,0,0],"AbzMietePauschalVerheiratet":["MAXIMUM",0,0,0,13700],"AbzMietePauschalLedig":["MAXIMUM",0,0,0,11100],"AbzMietePauschalKind":["MAXIMUM",0,0,0,3700],"MaxAbzMiete":["MAXIMUM",0,0,0,6800],"ImmoUnterhaltSelbsbewBIS20Jahre":["PERCENT",0,20,0,0],"ImmoUnterhaltVermietetBIS20Jahre":["MAXIMUM",0,0,0,15000],"SozBeschEKAlleinerzMitK":["STANDARDIZED",23700,0,0,0],"SozFamAbzugSchwellwertAus1":["STANDARDIZED",126400,0,0,0],"SozFamAbzugSchwellwertAus2":["STANDARDIZED",164200,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"canMul":0.95,"simpleCap":0.13289,"quot":{"single":1,"married":1.8,"parent":1.3,"kid":0.5,"from":178500,"perKid":22290},"relief":{"rate":0.5,"full":{"single":17000,"married":22700,"parent":23700,"kid":3500}},"rent":{"share":0.25,"pct":1,"minus":0.2,"max":6800,"flat":{"single":11100,"family":13700,"kid":3700}},"famPhase":{"from":126400,"to":164200,"step":2000,"cut":100}},"rate":155,"fz":[322,365],"fak":[2.71,0.09]},"VS":{"k":[{"g":"ALLE","t":"FREIBURG","s":0,"r":[[0,2,0],[5000,2,0],[10000,2.8,0],[20000,4.6,0],[30000,6,0],[40000,7.4,0],[50000,8.7,0],[60000,10.2,0],[70000,11.5,0],[80000,13,0],[90000,13.3,0],[100000,13.5,0],[200000,14,0]]}],"gem":[{"g":"ALLE","t":"FREIBURG","s":0,"r":[[0,2,0],[5000,2,0],[10000,2.7,0],[15000,3.6,0],[20000,4.4,0],[30000,5.8,0],[40000,6.8,0],[50000,7.5,0],[60000,8,0],[80000,8.8,0],[90000,9,0],[180000,9.9,0],[200000,10,0]]}],"ded":{"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,7600],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,7600],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,3800],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,3800],"KKSparProKind":["MAXIMUM",0,0,0,1130],"ZweitVerdiener":["MAXIMUM",0,0,0,7000],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.1,0,1000],"FremdBetr":["MAXIMUM",0,0,0,10000],"EigenBetr":["STANDARDIZED",3130,0,0,0],"SozKinderAuswAusbildung":["STANDARDIZED",10000,0,0,0],"SozKinderAltervon17Jahren":["STANDARDIZED",11930,0,0,0],"SozKinderAlterUnter7":["STANDARDIZED",7860,0,0,0],"SozvolljKinder":["STANDARDIZED",11930,0,0,0],"SozZusKinderabzugAbAnzahl3":["STANDARDIZED",1240,0,0,0],"SozKinderAlterZwischen7und16":["STANDARDIZED",8940,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[24,0],"churchOnCanton":true,"idx":2.0071,"idxGem":2.0657,"rebate":{"rate":0.35,"min":680,"max":4900},"cantonKid":300,"cantonMin":10,"steps":{"single":[[0,21250],[21251,19125],[22831,17000],[24411,14875],[25991,12750],[27571,10625],[29151,8500],[30731,6375],[32311,4250],[33891,2125],[35471,0]]}},"rate":100,"fz":[327,435],"fak":[2.78,0.131]},"ZG":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"BUND","s":0,"r":[[0,0.5,0],[1100,1,5.5],[3300,2,27.5],[6100,3,83.5],[10100,3.25,203.5],[15300,3.5,372.5],[21100,4,575.5],[26900,4.5,807.5],[34900,5.5,1167.5],[46400,5.5,1800],[59700,6.5,2531.5],[74700,8,3506.5],[94800,10,5114.5],[120100,9,7644.5],[149900,8,10326.5]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"BUND","s":0,"r":[[0,0.5,0],[2200,1,11],[6600,2,55],[12200,3,167],[20200,3.25,407],[30600,3.5,745],[42200,4,1151],[53800,4.5,1615],[69800,5.5,2335],[92800,5.5,3600],[119400,6.5,5063],[149400,8,7013],[189600,10,10229],[240200,9,15289],[299800,8,20653]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,6000],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,10,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,9200],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,13800],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,4600],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,6900],"KKSparProKind":["MAXIMUM",0,0,0,1600],"ZweitVerdiener":["MAXIMUM",0,0,0,4600],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.3,0,9000],"FremdBetr":["MAXIMUM",0,0,0,25400],"EigenBetr":["STANDARDIZED",12200,0,0,0],"SozKinderAlterUnter15":["STANDARDIZED",12600,0,0,0],"SozKinderAlterUeber14":["STANDARDIZED",24800,0,0,0],"SozVerheiratet":["STANDARDIZED",24000,0,0,0],"SozAlleinerzieher":["STANDARDIZED",24000,0,0,0],"SozLedig":["STANDARDIZED",12000,0,0,0],"SozAHVIVRentner":["STANDARDIZED",6000,0,0,0],"MaxAbzMiete":["MAXIMUM",0,0,0,10800],"SozAHVIVRentnerOhneKinderSchwellwert":["STANDARDIZED",60000,0,0,0],"SozAHVIVRentnerSchwellwert":["STANDARDIZED",120000,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"rent":{"share":0.25,"pct":0.3,"minus":0,"max":10800}},"rate":78,"fz":[330,330],"fak":[1.35,0]},"ZH":{"k":[{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,LEDIG_OHNE_KINDER","t":"ZUERICH","s":0,"r":[[7000,0,0],[5000,2,0],[4800,3,0],[8000,4,0],[9700,5,0],[11200,6,0],[13100,7,0],[17600,8,0],[34000,9,0],[33700,10,0],[53300,11,0],[69300,12,0],[99999999,13,0]]},{"g":"LEDIG_ALLEINE,LEDIG_KONKUBINAT,VERHEIRATET,LEDIG_MIT_KINDER","t":"ZUERICH","s":0,"r":[[14100,0,0],[6400,2,0],[8100,3,0],[9800,4,0],[11200,5,0],[14500,6,0],[32200,7,0],[32400,8,0],[48500,9,0],[57900,10,0],[62900,11,0],[72600,12,0],[99999999,13,0]]}],"gem":[],"ded":{"Fahrkosten":["MAXIMUM",0,0,0,5200],"NebenErw":["PERCENT,MINIMUM,MAXIMUM",0,20,800,2400],"HauptErw":["PERCENT,MINIMUM,MAXIMUM",0,3,2000,4000],"ImmoUnterhaltUnter11Jahre":["PERCENT",0,20,0,0],"ImmoUnterhaltUeber10Jahre":["PERCENT",0,20,0,0],"KKSparzVerhMitBVGS3a":["MAXIMUM",0,0,0,5800],"KKSparVerhOhneBVGS3a":["MAXIMUM",0,0,0,8700],"KKSparLedigMitBVGS3a":["MAXIMUM",0,0,0,2900],"KKSparLedigOhneBVGS3a":["MAXIMUM",0,0,0,4350],"KKSparProKind":["MAXIMUM",0,0,0,1300],"ZweitVerdiener":["MAXIMUM",0,0,0,6200],"VMVerwaltungsKosten":["PERCENT,MAXIMUM",0,0.3,0,6000],"FremdBetr":["MAXIMUM",0,0,0,25300],"SozKind":["STANDARDIZED",9400,0,0,0],"S3aMax_mitVorsorge":["MAXIMUM",0,0,0,7258],"S3aMax_ohneVorsorge":["MAXIMUM",0,0,0,36288],"MaxTechnZinssatzEE_CHF_FINMA1000":["PERCENT",0,350,0,0],"VerpflOhneVerb":["MAXIMUM",0,0,0,3200],"VerpflMitVerb":["MAXIMUM",0,0,0,1600]},"x":{"personal":[24,24]},"rate":95,"fz":[215,215],"fak":[1.125,0]}}};


  // Tax on x for one ESTV scale. ZUERICH rows are [width, %]; BUND rows are [from, %, tax at from];
  // FREIBURG rows are [from, average %] interpolated; FORMEL rows carry [a, b, c] for a·x + b·x·(ln x − 1) + c.
  function scaleTax(sc, x) {
    const r = sc.r;
    if (x <= 0) return 0;
    if (sc.t === 'FLATTAX') return x * r[0][1] / 100;
    if (sc.t === 'ZUERICH') {
      let tot = 0, lo = 0;
      for (const [w, p] of r) { if (x > lo) tot += (Math.min(x, lo + w) - lo) * p / 100; lo += w; }
      return tot;
    }
    let i = r.length - 1;
    while (i > 0 && r[i][0] > x) i--;
    const row = r[i];
    if (sc.t === 'BUND') return row[2] + (x - row[0]) * row[1] / 100;
    if (sc.t === 'FREIBURG') {
      const nx = r[i + 1];
      const p = nx ? row[1] + (nx[1] - row[1]) * (x - row[0]) / (nx[0] - row[0]) : row[1];
      return x * p / 100;
    }
    const [a, b, c] = row[3] || [0, 0, 0];
    return a * x + b * x * (Math.log(x) - 1) + c;
  }

  const pickScale = (list, st) => {
    const want = st === 'married' ? 'VERHEIRATET' : st === 'parent' ? 'LEDIG_MIT_KINDER' : 'LEDIG_OHNE_KINDER';
    return list.find(sc => sc.g === 'ALLE' || sc.g.split(',').includes(want)) || list.find(sc => sc.g.includes('LEDIG_ALLEINE'));
  };
  // Simple tax ("einfache Steuer", 100%) for a cantonal or communal scale, with the canton's splitting or quotient.
  function simpleTax(list, x, st, kids, idx, quot) {
    if (x <= 0) return 0;
    const sc = pickScale(list, st);
    let div = st !== 'single' && sc.s > 0 ? sc.s : 1;
    let y;
    if (quot) {
      const base = quot[st];
// Children stop lowering the rate above an income that rises with their number.
      const lim = Math.min(x, quot.from + quot.perKid * kids);
      y = lim / (base + quot.kid * kids) + (x - lim) / base;
    } else y = x / div / (idx || 1);
    return y > 0 ? x * scaleTax(sc, y) / y : 0;
  }

  const stepVal = (rows, x) => { let v = 0; for (const [from, val] of rows) if (x >= from) v = val; return v; };
  // One ESTV deduction entry against a base amount.
  function dedVal(e, base) {
    if (!e) return 0;
    const [fmt, amt, p, mn, mx] = e;
    const f = fmt.split(',');
    let v = f.includes('STANDARDIZED') ? amt : 0;
    if (f.includes('PERCENT')) v += base * p / 100;
    if (f.includes('MINIMUM')) v = Math.max(v, mn);
    if (f.includes('MAXIMUM')) v = f.length === 1 ? mx : Math.min(v, mx);
    return v;
  }

  const KID_KEYS = ['SozKind', 'SozKinderAlterUnter14', 'SozKinderAlterZwischen5und15', 'SozKinderAlterUeber6', 'SozKinderAlterZwischen4und13',
    'SozKinderAlterZwischen7und16', 'SozKinderAlterUnter15', 'SozminderjKinder', 'SozKinderAnzahl1Oder2'];
  const INS_KID = ['KKSparProKind', 'KKSparProKindMitBVGS3a', 'KKSparProminderjKind', 'KKProMinderjKind', 'KKDurchschnittsprämieMindjhrg'];
  const PREMIUM = { adult: 4560, kid: 1200 };
  const mx = e => e ? e[4] : 0;

  // Insurance premiums actually paid, capped by the canton's flat maximum (ESTV assumes 4 560 a year per adult, 1 200 per child).
  function insurance(d, st, kids, ers) {
    const married = st === 'married', withBvg = ers.some(e => e.bvg > 0);
    let cap;
    if (d.KKLedig) cap = married ? mx(d.KKVerheiratet) + mx(d.SparzinsenVerheiratet) + mx(d.PrivVersVerheiratet) : mx(d.KKLedig) + mx(d.SparzinsenLedig) + mx(d.PrivVersLedig);
    else if (d.KKPrivVersLedig) cap = married ? mx(d.KKPrivVersVerheiratet) + mx(d.SparzinsenVerheiratet) : mx(d.KKPrivVersLedig) + mx(d.SparzinsenLedig);
    else if (d.KKDurchschnittsprämieErw) cap = mx(d.KKDurchschnittsprämieErw) * (married ? 2 : 1);
    else if (married && d.KKSparzVerhBeideMitBVGS3a) {
      const n = ers.filter(e => e.bvg > 0).length;
      cap = mx(n >= 2 ? d.KKSparzVerhBeideMitBVGS3a : n === 1 ? d.KKSparzVerhEineOhneBVGS3a : d.KKSparzVerhBeideOhneBVGS3a);
    } else if (married) cap = mx(withBvg ? d.KKSparzVerhMitBVGS3a : d.KKSparVerhOhneBVGS3a);
    else cap = mx(withBvg ? d.KKSparLedigMitBVGS3a : d.KKSparLedigOhneBVGS3a);
    const kidKey = !withBvg && d.KKSparProKindOhneBVGS3a ? 'KKSparProKindOhneBVGS3a' : INS_KID.find(k => d[k]);
    if (kidKey) cap += kids * mx(d[kidKey]);
    else if (d.KKPrivVersProKind) cap += kids * (mx(d.KKPrivVersProKind) + mx(d.SparzinsenProKind));
    return Math.min(cap, PREMIUM.adult * (married ? 2 : 1) + PREMIUM.kid * kids);
  }

  // Taxable income at one level (federal when x is null), with every line kept for the tooltips.
  function taxable(d, x, st, kids, ers) {
    const L = [], add = (k, v) => { if (v > 0) L.push([k, v]); return v; };
    const married = st === 'married', net = ers.reduce((s, e) => s + e.net + (e.other || 0), 0);
    const prof = ers.map(e => e.self ? 0 : Math.min(e.net, dedVal(d.HauptErw, e.net)));
    const profSum = add('prof', prof.reduce((s, v) => s + v, 0));
    const ins = add('ins', insurance(d, st, kids, ers));
    const b0 = net - L.reduce((s, [, v]) => s + v, 0);
    if (married && ers.length > 1 && ers[1].net > 0 && ers[0].net > 0 && d.ZweitVerdiener) {
      const lower = Math.min(...ers.map((e, i) => e.net - prof[i]));
      add('second', Math.min(lower, dedVal(d.ZweitVerdiener, x && x.zvSum ? net : lower)));
    }
    const pre = () => net - L.reduce((s, [, v]) => s + v, 0);
    // Relief for modest incomes: rate × (threshold − income), or a full amount phased out above itself (VD).
    const r = x && x.relief;
    if (r) {
      const b = pre();
      const pick = o => married ? (kids && o.marriedKids) || o.married : kids ? o.parent ?? o.married : o.single;
      if (r.step) add('relief', 0); // worked out on the taxable income, at the end
      else if (r.full) {
        const D = pick(r.full) + (r.full.kid || 0) * Math.max(0, kids - (married ? 0 : 1));
        add('relief', Math.min(D, Math.max(0, D - r.rate * (b - (r.start ? pick(r.start) : D)))));
      } else add('relief', Math.max(0, r.rate * (pick(r.T) + (r.kid || 0) * kids - b)));
    }
    // ESTV assumes you rent, paying a quarter of your net pay (VD caps it at a flat rent per household).
    const rent = x && x.rent;
    if (rent) {
      const R = Math.min(rent.flat ? (married || kids ? rent.flat.family : rent.flat.single) + rent.flat.kid * kids : Infinity, rent.share * net);
      add('rent', Math.min(rent.max, Math.max(0, rent.pct * R - rent.minus * b0)));
    }
    const famStart = L.length;
    const kidKey = KID_KEYS.find(k => d[k]);
    if (kids && kidKey) {
      const first = d.SozKinderAnzahlUeber2 ? Math.min(kids, 2) : kids;
      let v = first * dedVal(d[kidKey], net) + (kids - first) * dedVal(d.SozKinderAnzahlUeber2, net);
      if (d.SozZusKinderabzugAbAnzahl3) v += Math.max(0, kids - 2) * dedVal(d.SozZusKinderabzugAbAnzahl3, net);
      if (x && x.kidPhase) v = Math.max(kids * mx(d[kidKey]) - kids * x.kidPhase.cut * Math.floor(Math.max(0, b0 - x.kidPhase.from - x.kidPhase.perKid * kids) / x.kidPhase.step), kids * d[kidKey][3]);
      add('kids', v);
    }
    if (kids && d.EigenBetr) add('care', kids * dedVal(d.EigenBetr, net));
    if (married) add('pers', dedVal(d.SozVerheiratet, b0) + (x && x.zusMarried ? dedVal(d.SozZusAbzug, net) : 0));
    else if (kids && d.SozAlleinerzieher) add('pers', dedVal(d.SozAlleinerzieher, b0) + (x && x.parentSingle ? dedVal(d.SozLedig, net) : 0));
    else add('pers', dedVal(d.SozLedig, net));
    if (!married) add('pers2', dedVal(d.SozAlleinEigenemHaushalt, net) + (kids ? dedVal(d.SozKindAlleinerzieher, net) * (x && x.parentPerKid ? kids : 1) : 0));
    if (x && x.famPhase) {
      const f = x.famPhase, cut = b0 > f.to ? Infinity : f.cut * Math.floor(Math.max(0, b0 - f.from) / f.step);
      let left = cut;
      for (const l of L.slice(famStart)) { const c = Math.min(l[1], left); l[1] -= c; left -= c; }
    }
    if (x && !x.zusMarried) add('zus', dedVal(d.SozZusAbzug, net));
    if (x && x.steps) {
      const rows = married || (kids && !x.stepsParentSingle) ? x.steps.family : x.steps.single;
      if (rows) add('modest', stepVal(rows, x.stepBase === 'netProf' ? net - profSum : x.stepBase === 'all' ? pre() : net - profSum - ins));
    }
    if (r && r.step) {
      const who = married ? 'married' : 'single';
      add('relief', r.full[who] + r.full.kid * kids - r.cut[who] * Math.floor(Math.max(0, pre() - r.T[who]) / r.step));
    }
    return { ti: Math.max(0, pre()), lines: L };
  }

  // Federal, cantonal, communal and church tax of one household. ers: each earner's net pay and BVG contribution.
  function householdTax(D, can, loc, st, kids, ers, church) {
    const C = D.cantons[can], x = C.x || {};
    const fedT = taxable(D.fedDed, null, st, kids, ers);
    const fedBase = Math.floor(fedT.ti / 100) * 100;
    const fedScale = pickScale(D.fed, st === 'single' ? 'single' : 'married');
    let fed = Math.max(0, scaleTax(fedScale, fedBase) - D.fedKid * kids);
    if (fed < 25) fed = 0;

    const canT = taxable(C.ded, x, st, kids, ers);
    const ti = canT.ti;
    let simple = simpleTax(C.k, ti, st, kids, x.idx, x.quot);
    if (x.simpleKid) simple = Math.max(0, simple - x.simpleKid * kids);
    let simpleCity = C.gem.length ? simpleTax(C.gem, ti, st, kids, x.idxGem, x.quot) : simple;
    if (x.simpleCap) { simple = Math.min(simple, x.simpleCap * ti); simpleCity = Math.min(simpleCity, x.simpleCap * ti); }
    let canton = simple * (loc.canton / 100 * (x.canMul ?? 1) + (x.canAdd ?? 0));
    let city = simpleCity * loc.city / 100;
    if (x.rebate && st !== 'single') {
      const rb = v => Math.min(x.rebate.max, Math.max(x.rebate.min, x.rebate.rate * v));
      canton = Math.max(0, canton - rb(canton));
      city = Math.max(0, city - rb(city));
    }
    if (x.cantonKid) canton = Math.max(0, canton - x.cantonKid * kids);
    if (x.cantonMin) canton = Math.max(x.cantonMin, canton);
    const chu = church ? (x.churchOnCanton ? canton : simple) * loc.church / 100 : 0;
    const persons = st === 'married' ? 2 : 1;
    const personal = x.personal ? x.personal[0] + (persons - 1) * x.personal[1] : 0;
    const due = fed + canton + city + chu + personal, credit = Math.min(due, (x.creditKid || 0) * kids);
    return { fed, fedTi: fedT.ti, fedLines: fedT.lines, ti, lines: canT.lines, simple, simpleCity, canton, city, church: chu, personal, credit,
      total: due - credit };
  }

  const CANTONS = Object.keys(DATA.cantons).sort();
  const AGES = ['25', '35', '45', '55'];
  const RENTS = ['low', 'mid', 'high'];
  const MIN_ROLES = ['minister', 'pm'];

  const P = {
    ahv: .053, alv: .011, alvCap: 148200, nbu: .004,
    // Mandatory BVG minimum: savings credit by age on the coordinated salary, split evenly with the employer.
    bvg: { entry: 22680, coord: 26460, max: 90720, minCoord: 3780, rate: { 25: .07, 35: .10, 45: .15, 55: .18 } },
    fzMin: 7560,
    // Self-employed AHV/IV/EO: [income from, rate on the whole income], a flat minimum below the first row.
    self: { min: 530, scale: [[10100, .05371], [17600, .05494], [23000, .05617], [25500, .05741], [28000, .05864], [30500, .05987], [33000, .06235],
      [35500, .06481], [38000, .06728], [40500, .06976], [43000, .07222], [45500, .07469], [48000, .0784], [50500, .08209], [53000, .0858],
      [55500, .08951], [58000, .09321], [60500, .1]] },
    // Self-employed rate of the cantonal family allowance fund, % of income up to alvCap, other levies included (FR, TI, VD, VS).
    selfFak: { ZH: 1.025, BE: 1.5, LU: 1.35, UR: 1.3, SZ: 1.3, OW: 1.4, NW: 1.5, GL: 1.4, ZG: 1.35, FR: 2.35, SO: 1.25, BS: 1.65, BL: 1.3, SH: 1.6,
      AR: 1.6, AI: 1.6, SG: 1.6, GR: 1.5, AG: 1.45, TG: 1.4, TI: 1, VD: 3.04, VS: 1.8, NE: 1.8, GE: 2.22, JU: 2.75 },
    brackets: [],
    // Vaud's 2026 rent limits for assistance in its cheap, middle and dear towns (zones E, D and B), for 1 to 5 people, plus charges.
    rent: { charges: 1.1, low: [925, 1100, 1475, 1475, 1950, 0], mid: [1015, 1300, 1800, 1800, 2400, 0], high: [1200, 1600, 2300, 2300, 2600, 0] },
    // Pay counted as a full-time job: Geneva's minimum wage.
    fullTime: 24.59 * 40 * 52 / 12,
  };
  const INF = Infinity;

  // Average health premium a month, adult and child, in the canton's first premium region.
  const PREM = { AG: [570.8, 133.5], AI: [441.4, 103.5], AR: [534.3, 124.8], BE: [666.6, 156], BL: [672.7, 161.1], BS: [693.5, 171.9], FR: [611.3, 146.2], GE: [730, 172.8], GL: [533.9, 124.5],
    GR: [547.4, 130], JU: [668.9, 152.4], LU: [558.9, 130], NE: [687.3, 157.2], NW: [494.1, 115.2], OW: [491.6, 114.9], SG: [574.2, 137.1], SH: [583.4, 136], SO: [602.3, 139.1], SZ: [517, 118.9],
    TG: [544.8, 128.7], TI: [748.3, 173.7], UR: [487.5, 111.4], VD: [698.9, 170], VS: [590.7, 139.6], ZG: [417.9, 98.8], ZH: [640.1, 154.1] };

  // Premium reduction (IPV): the yearly amount for a household h without savings.
  // h: ad adults, k children, all: pay after social insurance plus child allowance, net: the same after work costs, premiums and the
  // two-earner deduction, ti: the canton's taxable income, low: its deductions for modest incomes.
  const upTo = (rows, x) => (rows.find(([to]) => x <= to) || [0, 0])[1];
  const pick = (list, n) => list[Math.min(n, list.length - 1)];
  // The reference premiums above a share of income. Children get a minimum while income is under lim.
  const above = (h, [a, c], own, lim = -1, x = 0, min = .8) => Math.max(0, a * h.ad + c * h.k - own, x <= lim ? min * c * h.k : 0);
  const BS_ADULT = [5328, 4980, 4620, 4224, 3900, 3552, 3192, 2844, 2520, 2148, 1776, 1416, 1092, 732, 516, 444, 396, 360, 312, 276, 240, 204], BS_KID = [1884, 1752, 1644, 1548];
  const JU_ADULT = [225, 215, 205, 195, 185, 175, 165, 155, 145, 125, 110, 100, 95, 90, 85, 75, 70, 65, 60, 55, 45, 40, 35, 30, 25, 20, 15];
  const JU_WORK = [300, 300, 300, 300, 285, 265, 235, 205, 175, 145, 115, 105, 95, 85, 70, 55, 25, 15];
  const IPV = {
    AG: h => {
      const v = 5830 * h.ad + 1380 * h.k - .175 * Math.max(0, h.ti + h.low - (h.k ? h.ad > 1 ? 8000 : 12200 : h.ad > 1 ? 0 : 8500) - 2500 * h.k);
      return v > 0 ? Math.max(v, .8 * 1380 * h.k) : 0;
    },
    AI: h => above(h, [4640, 1034], h.ti * Math.min(.12, Math.max(.07, .07 + .00125 * (h.ti - 45000) / 1000)), 75000, h.ti),
    AR: h => {
      const lim = h.ad > 1 ? [55000, 68200, 75900, 76000, 77000, 81000] : [35000, 46200, 47000, 50400, 56700, 63000];
      return h.ti > pick(lim, h.k) ? 0 : above(h, [6025.2, 1114.8], .46 * Math.max(0, h.ti - (h.ad > 1 ? 31005 : 20670) - 2000 * h.k), INF);
    },
    BE: h => {
      const x = h.net + h.second - (h.ad > 1 ? 13000 : h.k ? 9750 : 2200) - (h.k ? 15000 : 0) - (h.k > 1 ? 12500 : 0) - 10000 * Math.max(0, h.k - 2);
      const a = upTo([[9000, 2652], [17000, 1764], [25000, 1284], [35000, 804], ...(h.k ? [[45000, 402]] : [])], x);
      return a ? a * h.ad + 1431.6 * h.k : 0;
    },
    BL: h => {
      const x = h.all - 5000 * h.k, lim = h.ad > 1 ? [51000, 72000, 88000] : [31000, 52000, 68000];
      return x > pick(lim, h.k) + 11000 * Math.max(0, h.k - 2) ? 0 : above(h, [4596, 1968], .0775 * x, INF);
    },
    BS: h => {
      const n = h.ad + h.k, from = [23125, 37000, 47000, 55000, 61000][Math.min(n, 5) - 1] + 4000 * Math.max(0, n - 5);
      const i = Math.max(0, Math.ceil((h.all - from) / (n > 1 ? 2000 : 1250)));
      return i < BS_ADULT.length ? BS_ADULT[i] * h.ad + (BS_KID[i] || 1488) * h.k : 0;
    },
    FR: h => {
      const lim = (h.ad > 1 ? 65000 : h.k ? 43400 : 37000) + 14000 * h.k, d = 100 * (1 - (h.net + h.ins) / lim);
      const r = d <= 0 ? 0 : d > 60 ? .65 : .01 * (1 + 1.0847 * Math.max(0, Math.ceil(d / 1.0169) - 1));
      return r ? 6828 * h.ad * r + 1632 * h.k * Math.max(.8, r) : 0;
    },
    GE: h => {
      const x = h.net + h.ins + h.second, more = 6000 * h.k;
      const lim = h.ad > 1 || h.k ? [45, 55, 65, 75, 85, 95, 105, 115] : [30, 35, 37.5, 40, 42.5, 45, 47.5, 50], i = lim.findIndex(l => x <= 1000 * l + more);
      return 12 * (i >= 0 ? [348, 294, 240, 196, 164, 120, 87, 55][i] * h.ad + 132 * h.k : h.k && x <= 151000 + 6000 * (h.k - 1) ? 67 * h.k : 0);
    },
    GL: h => { const x = h.all - 5000 * h.k; return above(h, [5447, 1500], x * upTo([[40000, .09], [50000, .1], [60000, .11], [70000, .12], [80000, .13], [INF, .14]], x), 85000, x, .5); },
    GR: h => {
      const x = h.ti + h.bvg;
      return Math.max(above(h, [5916, 1404], x * upTo([[10000, .05], [20000, .065], [30000, .08], [40000, .09], [INF, .1]], x)), 1404 * h.k * upTo([[65000, 1], [70000, .75], [75000, .5], [80000, .25]], x));
    },
    JU: h => {
      const x = h.ti - (h.k ? 10000 + 4000 * Math.min(h.k, 2) + 6000 * Math.max(0, h.k - 2) : h.ad > 1 ? 5000 : 0), i = Math.max(0, Math.floor(x / 1000));
      return 12 * (h.ad * ((JU_ADULT[i] || 0) + (h.k ? JU_WORK[i] || 0 : 0)) + (x < 53000 ? 100 * h.k : 0));
    },
    LU: h => { const x = Math.max(0, h.net + h.second - 9000 * h.k); return above(h, [5628, 1308], x * (.1 + 6e-7 * x), h.ad > 1 ? 96392 : 77114, x); },
    NW: h => above(h, [5400, 1260], .1 * h.net, 100000, h.net),
    OW: h => {
      const x = h.net + h.second - (h.ad > 1 ? 7000 : 0) - 7000 * h.k;
      return x >= (h.k ? 75000 : 50000) ? 0 : above(h, [5018.4, 1380], x * (.095 + 1e-6 * Math.max(0, x - 35000)), 49999, x);
    },
    SG: h => {
      const x = Math.max(0, h.net - 4000 * h.k), from = (h.ad > 1 ? 28050 : 18700) + 5610 * h.k;
      const rise = h.ad > 1 ? h.k ? Math.min(3.5e-6, 2.5e-6 + 3e-7 * h.k) : 3e-6 : Math.min(3e-6, 2e-6 + 3e-7 * h.k);
      const lim = h.ad > 1 ? [62600, 86500, 86500, 91500, 96500, 101500] : [41700, 65700, 65700, 70700, 75700, 80700];
      return above(h, [6285.6, 1462.8], x * ((h.k ? h.ad > 1 ? .1241 : .1096 : .1216) + rise * Math.max(0, x - from)), pick(lim, h.k), h.net);
    },
    SH: h => {
      const pair = h.ad > 1 || h.k, relief = Math.max(0, (pair ? 14100 : 7050) - 300 * Math.ceil(Math.max(0, h.net - (pair ? 25200 : 16800)) / 800));
      const ref = 12 * .85 * (PREM.SH[0] * h.ad + PREM.SH[1] * h.k), v = Math.min(.65 * ref, ref - .15 * Math.max(0, h.net - (h.k ? 9000 : 4500) - relief));
      return v >= 100 ? Math.max(v, 12 * .8 * .85 * PREM.SH[1] * h.k) : 0;
    },
    SO: h => {
      const v = h.ti > 74000 ? 0 : above(h, [5064, 1176], h.ti * (.1 + .06 * h.ti / 74000), INF);
      return v < 240 * h.ad ? 0 : v;
    },
    SZ: h => {
      const lim = h.ad > 1 ? [63573, 74631, 84184, 90882, 96700] : [43554, 56052, 65845, 74343, 80161];
      return h.fed > pick(lim, h.k) ? 0 : above(h, [5583.6, 1285.2], .11 * h.fed, INF);
    },
    TG: h => upTo([[400, 3408], [600, 2556], [800, 1704]], h.simple) * h.ad + (h.simple <= 1600 ? 1236 * h.k : 0),
    TI: h => {
      const ref = 8016 * h.ad + 1827 * h.k, x = Math.max(0, h.all - ref - Math.min(4000, h.all)), max = pick(h.ad > 1 ? [53056, 97420, 110126, 122253, 133857, 144937] : [35547, 78187, 95681, 108124, 119989, 131331], h.k);
      const v = x < max ? .765 * ref * (1 - (x / max) ** 2) : 0;
      return v < 120 * (h.ad + h.k) ? 0 : v;
    },
    UR: h => { const x = h.net + h.ins + h.second; return above(h, [4368, 1104], .085 * x, 90000, x); },
    // An ordinary subsidy on a falling curve, then a second one for premiums still above 10% of income.
    VD: h => {
      const rdu = Math.max(0, h.net + h.ins - (h.ad > 1 ? 4400 : 2200) - 1300 * h.k), x = Math.max(0, rdu - (h.k ? 7000 * h.k - 1000 : 0)), alone = h.ad < 2 && !h.k;
      const [min, mid, max, c, a, p, end] = alone ? [30, 331, 331, 17000, 40000, 2.5, 50000] : h.k ? [20, 300, 336, 24200, 55000, 2.3, 69000] : [20, 300, 336, 24200, 70000, 3, 72500];
      const adult = x > end ? 0 : x >= a ? min : x > c ? min + (mid - min) * ((a - x) / (a - c)) ** p : max - (max - mid) * x / c;
      const first = 12 * (adult * h.ad + (x <= 76000 ? 114 * h.k : 0)), ref = upTo(alone ? [[62500, 563], [70000, 538], [INF, 488]] : [[86300, 563], [96600, 538], [INF, 488]], rdu);
      return first + Math.max(0, 12 * (ref * h.ad + 161 * h.k) - first - .1 * rdu);
    },
    VS: h => {
      const more = h.k > 1 ? 11000 + (h.k > 2 ? 9500 : 0) + 8000 * Math.max(0, h.k - 3) : 0, [from, step] = h.k ? h.ad > 1 ? [49250, 4375] : [38250, 3645.833] : h.ad > 1 ? [36750, 5104.167] : [21000, 2916.667];
      const i = Math.max(0, Math.ceil((h.net - from - more) / step - 1e-6)), r = [.7, .5, .4, .3, .2, .1, .05][i] || 0, kids = h.net <= Math.max(h.ad > 1 ? 114000 : 61000, from + more + 6 * step);
      return .95 * 12 * (PREM.VS[0] * h.ad * r + (kids ? .8 * PREM.VS[1] * h.k : 0));
    },
    ZG: h => {
      const x = Math.max(0, h.net - 8500 * h.k);
      return above(h, [4984.8, 1224], .08 * x, 70000, x) * Math.max(0, 1 - .005 * Math.ceil(Math.max(0, x - 70000) / 100));
    },
    ZH: h => Math.max(0, .7 * 12 * (PREM.ZH[0] * h.ad + PREM.ZH[1] * h.k) - (h.ad > 1 ? .11 : .088) * h.ti, .8 * .84 * 12 * PREM.ZH[1] * h.k - .6 * Math.max(0, h.ti - 70500)),
  };

  // Social assistance a month: basic need for 1 to 5 people then per extra one, and the part of each pay that isn't counted,
  // by share of a full-time job (free) or of net pay (share, max), up to cap per household.
  // stop: once pay alone covers the need, that part goes too.
  const SKOS = [1061, 1624, 1974, 2271, 2568, 216], pro = v => [[0, 0], [1, v]];
  const AID = {
    AG: { need: SKOS, free: pro(400), cap: 550 },
    BE: { need: [1006, 1539, 1871, 2153, 2435, 204], free: [[.2, 200], [1, 600]], lone: 100, cap: 850 },
    BL: { need: SKOS, free: [[.25, 100], [1, 400]], cap: INF },
    BS: { need: SKOS, share: 1 / 3, max: 400, cap: INF },
    FR: { need: [1031, 1577, 1918, 2206, 2495, 209], free: [[.5, 200], [1, 400]], cap: 850 },
    // Free: 300, then 15%. The need includes amounts for integration, paperwork and each child's activities.
    GE: { need: [1031, 1578, 1918, 2258, 2599, 289], base: 300, share: .15, max: INF, cap: 1200, adult: [215, 190], kid: [60, 40], rent: (ad, k) => (k ? 1750 + 175 * Math.min(k, 2) + 150 * Math.max(0, k - 2) : ad > 1 ? 1735 : 1465) },
    GR: { need: SKOS, free: [[.1, 100], [.2, 200], [.8, 500]], cap: 650, stop: true },
    JU: { need: SKOS, free: [[0, 400]], cap: 850 },
    LU: { need: SKOS, free: [[.1, 100], [.4, 280], [.5, 330], [.7, 410], [1, 500]], cap: 850 },
    SG: { need: [1031, 1577, 1918, 2206, 2495, 209], free: pro(400), cap: 850 },
    SH: { need: SKOS, free: pro(500), cap: 850 },
    TG: { need: SKOS, free: pro(400), cap: 850, stop: true },
    TI: { need: SKOS, share: .2, max: 500, cap: INF, rent: (ad, k) => [1525, 1810, 2172][Math.min(ad + k, 3) - 1] },
    UR: { need: SKOS, free: pro(500), cap: 850 },
    VD: { need: [1138, 1743, 2122, 2434, 2727, 256], share: .5, max: 200, cap: INF, adult: [52, 15], prem: [557, 157] },
    ZG: { need: SKOS, free: [[.1, 120], [.4, 336], [.5, 396], [.7, 492], [1, 600]], cap: 850 },
    ZH: { need: SKOS, free: [[.25, 100], [1, 400]], cap: 850 },
  };
  // What a canton lacks here because its rule couldn't be read.
  const missing = c => !IPV[c] && !AID[c] ? 'both' : AID[c] ? '' : 'aid';
  // Family benefits for working parents. GE: need by household size, rent limit by children. VD: only the children's part of the need is paid when none is under 6.
  const FAM = {
    GE: { base: 27497, scale: [1, 1.53, 1.86, 2.19, 2.52, .28], rent: [23100, 25200, 27000, 1800], work: [.4, .9], max: 75600 },
    VD: { need: [[29905, 36414, 41780, 46793, 51191, 4398], [35664, 40919, 45830, 50137, 54444, 4307]], own: [19526, 29289], rent: [1485, 1870], least: [12700, 24370] },
  };

  // Monthly gross, full-time: Geneva's minimum wage (CHF 24.59 an hour, 40 h a week) and the BFS median.
  const REF_WAGES = [
    { key: 'min', m: 24.59 * 40 * 52 / 12, year: 2026, color: '--w-min' },
    { key: 'med', m: 7024, year: 2024, color: '--w-med' },
  ];

  // Federal Council pay from 1 Jan 2026; its 30 000 representation allowance and the President's 12 000 are tax-free.
  // Federal Assembly: 2023 averages from the Parliamentary Services, taxable pay and tax-free expense allowances.
  const GOV = { salary: 478166, expenses: 30000, president: 12000, nr: { pay: 76138, free: 61782 }, sr: { pay: 89023, free: 66584 }, parlBvg: 14516 };
  const DOC_GOV = 'https://www.admin.ch/de/bundesrat-einkommen-dienstfahrzeuge-reisen';
  const DOC_CORP = 'https://www.admin.ch/de/newnsb/nWtVtqvqB3BK858i4eEGJ';
  const DOC_SWISSCOM = 'https://reports.swisscom.ch/download/2025/en/swisscom_geschaeftsbericht_gesamt_2025_en.pdf';
  const DOC_SNB = 'https://www.cash.ch/news/top-news/snb-prasident-schlegel-verdient-2025-etwas-mehr-919358';
  const DOC_PARL = 'https://de.wikipedia.org/wiki/Abgeordnetenentsch%C3%A4digung';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.salary, hi: GOV.salary, url: DOC_GOV },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: GOV.salary, hi: GOV.salary, url: DOC_GOV },
    { kind: 'stat', key: 'senator', icon: '🎩', regime: 'senator', lo: GOV.sr.pay, hi: GOV.sr.pay, url: DOC_PARL },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.nr.pay, hi: GOV.nr.pay, url: DOC_PARL },
    { kind: 'corp', name: 'Christoph Aeschlimann', role: 'swisscom', lo: 1936000, hi: 1936000, url: DOC_SWISSCOM },
    { kind: 'corp', name: 'Martin Schlegel', role: 'snb', lo: 986200, hi: 986200, url: DOC_SNB },
    { kind: 'corp', name: 'Beat Röthlisberger', role: 'postfinance', lo: 818240, hi: 818240, url: DOC_CORP },
    { kind: 'corp', name: 'Vincent Ducrot', role: 'sbb', lo: 788057, hi: 788057, url: DOC_CORP },
    { kind: 'corp', name: 'Felix Weber', role: 'suva', lo: 663995, hi: 663995, url: DOC_CORP },
    { kind: 'corp', name: 'Stefan Walter', role: 'finma', lo: 599348, hi: 599348, url: DOC_CORP },
    { kind: 'corp', name: 'Susanne Wille', role: 'srg', lo: 513647, hi: 513647, url: DOC_CORP },
  ];

  const SRC = {
    estv: 'https://swisstaxcalculator.estv.admin.ch/',
    ipv: 'https://www.gdk-cds.ch/fileadmin/docs/public/gdk/themen/krankenversicherung/praemienverbilligung/TB_IPV_Synopsis_2026.pdf',
    ipvZh: 'https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2026/980/RRB-2026-0980.pdf',
    aidZh: 'https://www.zh.ch/de/soziales/sozialhilfe/sozialhilfehandbuch/flexdata-definition/9-einkommen--vermoegen-wsh/9-1-einkommen/9-1-02-einkommensfreibetrag-efb.html',
    ipvAg: 'https://www.ag.ch/media/kanton-aargau/dgs/dokumente/gesellschaft/soziales/handbuch-soziales/kapitel-7/richtpr-mien-2026.pdf',
    skos: 'https://rl.skos.ch/',
    ri: 'https://www.lexfind.ch/tolv/259361/fr',
    famVd: 'https://www.vd.ch/fileadmin/user_upload/themes/vie_privee/famille/fichiers_pdf/NOT_-_PC_Familles_CRD_012026_vf.pdf',
    aidGe: 'https://silgeneve.ch/legis/data/rsg_j4_04p01.htm',
    famGe: 'https://silgeneve.ch/legis/data/rsg_j4_25p04.htm',
    ahv: 'https://www.ahv-iv.ch/p/2.01.e',
    ahvSelf: 'https://www.ahv-iv.ch/p/2.02.d',
    reform: 'https://www.estv.admin.ch/de/individualbesteuerung',
    minWage: 'https://www.ge.ch/actualite/salaire-minimum-genevois-2026-etablira-2459-fr-heure-1-10-2025',
    fz: 'https://www.bsv.admin.ch/dam/de/sd-web/acU7RgJgeisY/Arten%20und%20Ans%C3%A4tze%20der%20Familienzulagen_2026.pdf',
    fzMemo: 'https://www.ahv-iv.ch/p/6.08.d',
    bvv2: 'https://www.fedlex.admin.ch/eli/cc/1984/543_543_543/de',
    vat: 'https://www.estv.admin.ch/estv/de/home/mehrwertsteuer/mwst-steuersaetze.html',
    wages: 'https://www.bfs.admin.ch/bfs/de/home/statistiken/arbeit-erwerb/loehne-erwerbseinkommen-arbeitskosten.html',
    govPay: DOC_GOV,
    parlPay: 'https://www.fedlex.admin.ch/eli/cc/1988/1872_1872_1872/de',
    parlAvg: DOC_PARL,
    corpPay: DOC_CORP,
    snbPay: DOC_SNB,
    swisscomPay: DOC_SWISSCOM,
  };

  // Commune rows by name, for the church rate (filled when communes.js loads).
  const COMMUNE = {};
  const cantonOf = s => DATA.cantons[s.region] ? s.region : 'ZH';

  // One earner's social contributions. FAK levies are the canton's family allowance fund and its other payroll levies.
  function social(G, can, age) {
    const c = DATA.cantons[can], b = P.bvg;
    const ahv = P.ahv * G, alv = P.alv * Math.min(G, P.alvCap), nbu = P.nbu * Math.min(G, P.alvCap);
    const coord = G < b.entry ? 0 : Math.max(b.minCoord, Math.min(G, b.max) - b.coord);
    const bvg = coord * (b.rate[age] || b.rate[35]) / 2;
    const fakEe = c.fak[1] / 100 * G, fakEr = c.fak[0] / 100 * G;
    return { G, ahv, alv, nbu, fakEe, fakEr, coord, bvg, bvgEr: bvg, ee: ahv + alv + nbu + fakEe, er: ahv + alv + fakEr, net: G - ahv - alv - nbu - fakEe - bvg };
  }

  // Sole proprietor: AHV/IV/EO on the whole profit, the family allowance fund up to a ceiling, no ALV, accident cover or BVG.
  function selfSocial(G, can) {
    const row = P.self.scale.findLast(([from]) => G >= from), rate = row ? row[1] : 0;
    const ahv = row ? rate * G : Math.min(G, P.self.min), fakSe = P.selfFak[can] / 100 * Math.min(G, P.alvCap);
    return { G, m: G / 12, self: true, rate, ahv, fakSe, bvg: 0, net: Math.max(0, G - ahv - fakSe) };
  }

  const allowance = (can, kids) => { const [a, b] = DATA.cantons[can].fz; return 12 * (Math.min(kids, 2) * a + Math.max(0, kids - 2) * b); };
  const status = s => s.household === 'joint' ? 'married' : s.children ? 'parent' : 'single';
  const churchRate = s => { const c = COMMUNE[s.commune]; return c && c.region === cantonOf(s) ? c.rom : 0; };
  const location = s => ({ canton: DATA.cantons[cantonOf(s)].rate, city: s.local, church: churchRate(s) });

  // Your share = the household with your pay minus the household without it, so per-head taxes owed anyway drop out.
  // The family allowance goes to whoever earns enough to claim it: it's yours only when your partner can't claim it.
  function incomeTaxes(u, s, env) {
    const can = cantonOf(s), st = status(s), kids = s.children, p = st === 'married' ? env.partner : null;
    const loc = location(s), fz = allowance(can, kids);
    const run = me => {
      const ers = [{ G: me ? me.G : 0, net: me ? me.net : 0, bvg: me ? me.bvg : 0, self: me && me.self }];
      if (p) ers.push({ G: p.G, net: p.net, bvg: p.bvg });
      const claimer = ers.find(e => e.G >= P.fzMin);
      const kz = kids && claimer ? fz : 0;
      if (kz) claimer.other = kz;
      return { ...householdTax(DATA, can, loc, st, kids, ers, s.cadre), kz, all: ers.reduce((v, e) => v + e.net, 0) + kz, bvg: ers.reduce((v, e) => v + e.bvg, 0) };
    };
    const w = run(u), wo = run(null);
    const d = k => w[k] - wo[k];
    return {
      w, wo, st, loc, fz,
      fed: d('fed'), can: d('canton') + d('personal') - d('credit'), com: d('city'), church: d('church'), kz: d('kz'),
      total: d('total'),
    };
  }

  // A list for 1 to n people whose last number is the amount per extra one.
  const bySize = (list, n) => { const m = list.length - 1; return list[Math.min(n, m) - 1] + Math.max(0, n - m) * list[m]; };
  const rentOf = (s, n) => P.rent.charges * bySize(P.rent[s.rent], n);
  const lineSum = (lines, keys) => lines.reduce((v, [k, x]) => v + (keys.includes(k) ? x : 0), 0);
  function between(points, p) {
    const i = points.findIndex(([q]) => p <= q);
    if (i < 1) return points[i < 0 ? points.length - 1 : 0][1];
    const [a, v] = points[i - 1], [b, w] = points[i];
    return v + (w - v) * (p - a) / (b - a);
  }

  // Yearly benefits of a household with this pay and no savings. people: the earners, w: its tax.
  function benefits(people, w, s) {
    const can = cantonOf(s), ad = s.household === 'joint' ? 2 : 1, k = s.children, n = ad + k, a = AID[can], f = k && FAM[can], prem = PREM[can];
    const cost = ['prof', 'ins', 'second'], ipv = IPV[can] ? IPV[can]({
      ad, k, all: w.all, bvg: w.bvg, ti: w.ti, simple: w.simple, ins: lineSum(w.lines, ['ins']), second: lineSum(w.lines, ['second']), low: lineSum(w.lines, ['relief', 'modest']),
      net: Math.max(0, w.all - lineSum(w.lines, cost)), fed: Math.max(0, w.all - lineSum(w.fedLines, cost)),
    }) : 0;
    const job = people.map(e => Math.min(1, e.G / 12 / P.fullTime)), pay = people.reduce((v, e) => v + e.net, 0), out = { ipv, aid: 0, fam: 0, total: ipv };
    let fam = 0;
    if (can === 'GE' && f && people.reduce((v, e, i) => v + (e.self ? 0 : job[i]), 0) >= f.work[ad - 1] - 1e-9) {
      // A parent who works part-time or not at all counts for half of what they could earn on top.
      const could = people.reduce((v, e, i) => v + .5 * e.net * (1 / job[i] - 1), 0) + (ad > people.length ? .5 * f.base * f.scale[1] : 0);
      const need = f.base * bySize(f.scale, n) + Math.min(12 * rentOf(s, n), bySize(f.rent, k)) + 12 * (prem[0] * ad + prem[1] * k);
      fam = Math.min(f.max, Math.max(0, need - w.all - could));
      if (fam > ipv) Object.assign(out, { ipv: 0, fam, need: need / 12, counted: (w.all + could) / 12, total: fam });
    }
    if (can === 'VD' && f && pay > 0) {
      const least = f.least[ad - 1], over = Math.max(0, pay - least), counted = Math.max(least, pay) - .5 * Math.min(over, 4800) - .12 * Math.max(0, over - 4800);
      const live = bySize(f.need[ad - 1], k), need = live + 12 * Math.min(rentOf(s, n), P.rent.charges * f.rent[k > 2 ? 1 : 0]);
      fam = Math.min(live - f.own[ad - 1], Math.max(0, need - counted - w.kz));
      if (fam) Object.assign(out, { fam, total: ipv + fam, need: need / 12, counted: (counted + w.kz) / 12 });
    }
    if (!a) return out;

    const lone = ad === 1 && k > 0, max = can === 'VD' && lone && k > 1 ? 400 : a.max;
    const free = Math.min(a.cap, people.reduce((v, e, i) => {
      const net = e.net / 12, base = a.base || 0;
      return v + Math.min(net, a.free ? between(a.free, job[i]) + (lone && a.lone || 0) : base + Math.min(max, a.share * Math.max(0, net - base)));
    }, 0));
    const [adult, child] = a.prem || prem, health = adult * ad + child * k, extra = (a.adult ? a.adult[0] + (ad - 1) * a.adult[1] : 0) + (a.kid && k ? a.kid[0] + (k - 1) * a.kid[1] : 0);
    const need = bySize(a.need, n) + extra + Math.min(rentOf(s, n), a.rent ? a.rent(ad, k) : INF) + (a.prem ? 0 : health), counted = w.all / 12 - free, gap = 12 * (need - counted);
    if (a.stop && w.all / 12 >= need) return out;
    // Vaud pays the whole premium on top, but only while assistance pays for something else.
    if (a.prem && gap > fam) return { ipv: 0, fam, aid: gap - fam + 12 * health, need: need + health, counted, total: gap + 12 * health };
    return !a.prem && gap > out.total ? { ipv: 0, fam: out.fam, aid: gap - out.fam, need, counted, total: gap } : out;
  }

  // As for Germany and France, help for a household without any pay isn't counted as something your job takes away.
  function benefitShare(u, tax, s, env) {
    if (!s.pa || s.regime === 'minister') return { v: 0, w: null, wo: null };
    const p = tax.st === 'married' && env.partner.G > 0 ? env.partner : null, me = u.G > 0 ? [u] : [];
    const w = benefits(p ? [...me, p] : me, tax.w, s), wo = p ? benefits([p], tax.wo, s) : null;
    return { v: w.total - (wo ? wo.total : 0), w, wo };
  }

  const vatOf = (net, s) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;
  const partsOf = (u, tax, vat, ben = 0) => ({ er: u.er || 0, bvgEr: u.bvgEr || 0, sf: u.self ? u.G - u.net : 0, ee: u.ee || 0, bvg: u.bvg, fed: tax.fed, can: tax.can, com: tax.com, church: tax.church, kz: -tax.kz, ben: -ben, vat });

  // Federal Council: AHV/IV/EO and ALV like an employee, no BVG (their pension is paid by the Confederation), taxed as a salary.
  function computeMinister(G, s, env, role = s.minRole) {
    const ahv = P.ahv * G, alv = P.alv * Math.min(G, P.alvCap);
    const u = { G, m: G / 12, ahv, alv, nbu: 0, fakEe: 0, fakEr: 0, coord: 0, bvg: 0, bvgEr: 0, ee: ahv + alv, er: ahv + alv, net: G - ahv - alv, role };
    const tax = incomeTaxes(u, s, env);
    const allow = G > 0 ? GOV.expenses + (role === 'pm' ? GOV.president : 0) : 0;
    const cost = G + u.er + allow;
    const net = G - u.ee - tax.total + tax.kz + allow;
    const vat = vatOf(net, s);
    return { G, cost, net, u, tax, allow, regime: 'minister', parts: partsOf(u, tax, vat) };
  }

  // Federal Assembly: AHV/IV/EO on the allowances, a quarter of the federal BVG contribution paid by the member,
  // the federal BVG contribution taxed as income; expense allowances are tax-free.
  function computeParl(kind, s, env) {
    const g = GOV[kind], ahv = P.ahv * (g.pay - GOV.parlBvg), own = GOV.parlBvg / 4;
    const u = { G: g.pay, net: g.pay - ahv - own, bvg: own };
    const tax = incomeTaxes(u, { ...s, cadre: false }, env);
    return { net: g.pay - GOV.parlBvg - ahv - tax.total + tax.kz + g.free, allow: g.free };
  }

  function computeFreelance(G, s, env) {
    const u = selfSocial(G, cantonOf(s)), tax = incomeTaxes(u, s, env);
    const ben = benefitShare(u, tax, s, env), net = u.net - tax.total + tax.kz + ben.v;
    return { G, cost: G, net, u, tax, ben, regime: 'freelance', parts: partsOf(u, tax, vatOf(net, s), ben.v) };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const u = social(G, cantonOf(s), s.size);
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const cost = G + u.er + u.bvgEr;
    const ben = benefitShare(u, tax, s, env), net = G - u.ee - u.bvg - tax.total + tax.kz + ben.v;
    return { G, cost, net, u, tax, ben, parts: partsOf(u, tax, vatOf(net, s), ben.v) };
  }

  const COMP_KEYS = ['er', 'bvgEr', 'sf', 'ee', 'bvg', 'fed', 'can', 'com', 'church', 'kz', 'ben', 'vat'];
  const COMP_COLORS = {
    er: 'var(--k-er)', bvgEr: 'var(--k-vm)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', bvg: 'var(--k-vm)', fed: 'var(--k-fed)', can: 'var(--k-reg)',
    com: 'var(--k-com)', church: 'var(--k-bbsz)', kz: 'var(--k-csg)', ben: 'var(--k-pa)', vat: 'var(--k-vat)',
  };
  const TAXES = ['fed', 'can', 'com', 'church', 'kz', 'ben'];
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'bvgEr', 'sf', 'ee', 'bvg', ...TAXES, 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'bvgEr', 'sf', 'ee', 'bvg', ...TAXES], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'bvg', ...TAXES], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const n0 = v => num(v, v % 1 ? 2 : 0);
  const LINE_KEYS = { prof: 'ded.prof', ins: 'ded.ins', second: 'ded.second', relief: 'ded.relief', rent: 'ded.rent', kids: 'ded.kids', care: 'ded.care', pers: 'ded.pers', pers2: 'ded.pers2', zus: 'ded.zus', modest: 'ded.modest' };
  const dedRows = lines => lines.map(([k, v]) => `<tr><td>− ${t(LINE_KEYS[k])}</td><td>−${eur(v)}</td></tr>`).join('');

  function tips(x) {
    const s = x.s;
    const canName = () => t('canton.' + cantonOf(s));
    const hh = r => r && r.tax.w;
    const canNote = () => (k => k ? `<p><b>${t('noBen.' + k, canName())}</b></p>` : '')(missing(cantonOf(s)));
    const benSrc = () => sources('ipv', 'skos', ...({ GE: ['aidGe', 'famGe'], VD: ['ri', 'famVd'], ZH: ['ipvZh', 'aidZh'], AG: ['ipvAg'] }[cantonOf(s)] || []));
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('govPay')}`,
      cost: r => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>${r ? `<table>
        <tr><td>${t('bd.minGross')}</td><td>${eur(r.G)}</td></tr>
        <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
        <tr><td>${t('bd.allow')}</td><td>${eur(r.allow)}</td></tr>
        <tr class="t"><td>${t('total')}</td><td>${eur(r.cost)}</td></tr></table>` : ''}`,
      allow: r => `<h4>${t('bd.allow')}</h4><p>${t('tip.allow')}</p>${sources('govPay')}`,
      bvg: () => `<h4>${t('comp.bvg')}</h4><p>${t('tip.minBvg')}</p>`,
      bvgEr: () => `<h4>${t('comp.bvgEr')}</h4><p>${t('tip.minBvg')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('govPay', 'parlPay', 'parlAvg')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>`,
      cadre: () => `<h4>${t('cadre')}</h4><p>${t('tip.church')}</p>${sources('estv')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('estv', 'reform')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${canNote()}${sources('estv')}`,
      localRule: () => `<h4>${t('localLabel')}</h4><p>${t('tip.local', canName())}</p>${sources('estv')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size', eur(P.bvg.entry), eur(P.bvg.coord), eur(P.bvg.max), eur(P.bvg.minCoord))}</p>${sources('bvv2', 'estv')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr><td>${t('comp.bvgEr')}</td><td>${eur(r.parts.bvgEr)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const c = DATA.cantons[cantonOf(s)];
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>
          <tr><td>AHV/IV/EO ${pct(P.ahv, 1)}</td><td>${eur(r.u.ahv)}</td></tr>
          <tr><td>${t('tip.alv', eur(P.alvCap))}</td><td>${eur(r.u.alv)}</td></tr>
          <tr><td>${t('tip.fak', canName())} ${pct(c.fak[0] / 100, 2)}</td><td>${eur(r.u.fakEr)}</td></tr>
          <tr class="t"><td>${t('total')}</td><td>${eur(r.parts.er)}</td></tr></table>` : ''}
          <p class="m">${t('tip.erM')}</p>${sources('ahv', 'fz')}`;
      },
      bvgEr: r => `<h4>${t('comp.bvgEr')}</h4><p>${t('tip.bvgEr')}</p>${r ? `<p>${pct(P.bvg.rate[s.size] / 2, 1)} × ${eur(r.u.coord)} = <b>${eur(r.parts.bvgEr)}</b></p>` : ''}${sources('bvv2')}`,
      ee: r => {
        const c = DATA.cantons[cantonOf(s)];
        return `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<table>
          <tr><td>AHV/IV/EO ${pct(P.ahv, 1)}</td><td>${eur(r.u.ahv)}</td></tr>
          <tr><td>${t('tip.alv', eur(P.alvCap))}</td><td>${eur(r.u.alv)}</td></tr>
          ${r.u.nbu ? `<tr><td>${t('tip.nbu')} ${pct(P.nbu, 1)}</td><td>${eur(r.u.nbu)}</td></tr>` : ''}
          ${r.u.fakEe ? `<tr><td>${t('tip.fak', canName())} ${pct(c.fak[1] / 100, 3)}</td><td>${eur(r.u.fakEe)}</td></tr>` : ''}
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.parts.ee)}</td></tr></table>` : ''}
          <p class="m">${t('tip.eeM')}</p>${sources('ahv', 'estv')}`;
      },
      bvg: r => `<h4>${t('comp.bvg')}</h4><p>${t('tip.bvg', eur(P.bvg.entry), eur(P.bvg.coord), eur(P.bvg.max))}</p>
        ${r && r.u.coord ? `<p>${t('tip.bvgCalc', eur(r.u.coord), pct(P.bvg.rate[s.size] || .1, 0), eur(r.parts.bvg))}</p>` : ''}<p class="m">${t('tip.bvgM')}</p>${sources('bvv2', 'estv')}`,
      netSalary: r => `<h4>${t('bd.netSalary')}</h4><p>${t('tip.netSalary', r ? ` <b>${eur(r.u.net)}</b>, ${eur(r.u.net / s.factor)} × ${s.factor}` : '')}</p>`,
      taxable: r => {
        const h = hh(r);
        return `<h4>${t('bd.taxableCan')}</h4><p>${t('tip.taxable', canName())}</p>${h ? `<table>
          <tr><td>${t('tip.hhNet')}</td><td>${eur(h.lines.reduce((a, [, v]) => a + v, h.ti))}</td></tr>
          ${dedRows(h.lines)}
          <tr class="t"><td>${t('bd.taxableCan')}</td><td>${eur(h.ti)}</td></tr></table>` : ''}<p class="m">${t('tip.taxableM')}</p>${sources('estv')}`;
      },
      fedTaxable: r => {
        const h = hh(r);
        return `<h4>${t('bd.taxableFed')}</h4><p>${t('tip.taxableFed')}</p>${h ? `<table>
          <tr><td>${t('tip.hhNet')}</td><td>${eur(h.fedLines.reduce((a, [, v]) => a + v, h.fedTi))}</td></tr>
          ${dedRows(h.fedLines)}
          <tr class="t"><td>${t('bd.taxableFed')}</td><td>${eur(h.fedTi)}</td></tr></table>` : ''}${sources('estv')}`;
      },
      fed: r => {
        const T = r && r.tax;
        return `<h4>${t('comp.fed')}</h4><p>${t('tip.fed', eur(DATA.fedKid))}</p>${T ? `<table>
          <tr><td>${t('tip.taxOn', eur(T.w.fedTi))}</td><td>${eur(T.w.fed)}</td></tr>
          ${T.wo.fed ? `<tr><td>− ${t('tip.without')}</td><td>−${eur(T.wo.fed)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.yours')}</td><td>${eur(r.parts.fed)}</td></tr></table>` : ''}<p class="m">${t('tip.fedM')}</p>${sources('estv')}`;
      },
      can: r => {
        const T = r && r.tax, w = T && T.w;
        return `<h4>${t('comp.can')}</h4><p>${t('tip.can', canName(), n0(DATA.cantons[cantonOf(s)].rate))}</p>${w ? `<table>
          <tr><td>${t('tip.simple', eur(w.ti))}</td><td>${eur(w.simple)}</td></tr>
          <tr><td>${t('tip.canTax')}</td><td>${eur(w.canton)}</td></tr>
          ${w.personal ? `<tr><td>+ ${t('tip.personal')}</td><td>${eur(w.personal)}</td></tr>` : ''}
          ${w.credit ? `<tr><td>− ${t('tip.credit')}</td><td>−${eur(w.credit)}</td></tr>` : ''}
          ${T.wo.canton || T.wo.personal ? `<tr><td>− ${t('tip.without')}</td><td>−${eur(T.wo.canton + T.wo.personal - T.wo.credit)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.yours')}</td><td>${eur(r.parts.can)}</td></tr></table>` : ''}<p class="m">${t('tip.canM')}</p>${sources('estv')}`;
      },
      com: r => {
        const T = r && r.tax, c = x.commune();
        return `<h4>${t('comp.com')}</h4><p>${t('tip.com', c ? esc(c.name) : canName(), n0(s.local), num(x.localRange()[0], 0) + '%', num(x.localRange()[1], 0) + '%')}</p>
          ${T ? `<p>${eur(T.w.simpleCity)} × ${n0(s.local)}% = <b>${eur(T.w.city)}</b>${T.wo.city ? ` − ${eur(T.wo.city)} ${t('tip.withoutShort')} = <b>${eur(r.parts.com)}</b>` : ''}</p>` : ''}${sources('estv')}`;
      },
      church: r => `<h4>${t('comp.church')}</h4><p>${t('tip.church')}</p>${r && s.cadre ? `<p>${n0(r.tax.loc.church)}% → <b>${eur(r.parts.church)}</b></p>` : ''}${sources('estv')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${canNote()}${benSrc()}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(rentOf(s, (s.household === 'joint' ? 2 : 1) + s.children)))}</p>${sources('ri')}`,
      ben: r => {
        const d = r && r.ben && r.ben.w, o = d && r.ben.wo, row = (l, v, c = '') => `<tr${c}><td>${l}</td><td>${eur(v)}</td></tr>`;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${d.need && d.aid + d.fam ? row(t('tip.benNeed'), d.need) + row('− ' + t('tip.benCounted'), -d.counted) : ''}
          ${['aid', 'fam', 'ipv'].filter(k => d[k] > .5).map(k => row('+ ' + t('ben.' + k), d[k] / 12)).join('')}
          ${row(t('tip.benMonth'), d.total / 12, ' class="t"')}
          ${o && o.total ? row('− ' + t('tip.benWithout'), -o.total / 12) : ''}
          ${row(t('tip.benYear'), r.ben.v, ' class="t"')}</table>` : ''}${canNote()}<p class="m">${t('tip.benM')}</p>${benSrc()}`;
      },
      kz: r => {
        const c = DATA.cantons[cantonOf(s)];
        return `<h4>${t('comp.kz')}</h4><p>${t('tip.kz', canName(), eur(c.fz[0]), eur(c.fz[1]), eur(P.fzMin))}</p>
          ${r && r.tax.w.kz ? `<p>${t('tip.kzCalc', eur(r.tax.w.kz), eur(-r.parts.kz))}</p>` : ''}${sources('fz', 'fzMemo')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const perM = v => v ? ` = <b>${eur(v)}</b>` : '';
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: r => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}${r ? ` ${eur(r.u.m)} × 12${perM(r.G)}` : ''}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.self.scale.at(-1)[0]), eur(P.self.min))}</p>${r ? `<table>
        <tr><td>AHV/IV/EO ${r.u.rate ? pct(r.u.rate, 3) : ''}</td><td>${eur(r.u.ahv)}</td></tr>
        <tr><td>${t('tip.fak', canName())} ${pct(P.selfFak[cantonOf(s)] / 100, 2)}</td><td>${eur(r.u.fakSe)}</td></tr>
        <tr class="t"><td>${t('youPay')}</td><td>${eur(r.parts.sf)}</td></tr></table>` : ''}
        <p class="m">${t('tip.sfM', eur(P.alvCap))}</p>${sources('ahvSelf', 'fz')}`,
      netSalary: r => `<h4>${t('f.bd.netSalary')}</h4><p>${t('tip.selfNet')}${r ? perM(r.u.net) : ''}</p>`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.selfKeep', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetSalary')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const s = x.s, p = r.parts, u = r.u, T = r.tax, c = x.commune(), min = r.regime === 'minister', fl = r.regime === 'freelance';
    const L = [{ op: '', k: 'gross', label: t(fl ? 'f.basis.gross' : min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (fl) L.push({ op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf });
    else {
      L.push({ op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' });
      if (p.bvgEr) L.push({ op: '+', k: 'bvgEr', label: t('comp.bvgEr'), v: p.bvgEr, tax: p.bvgEr, cls: 'sub' });
      if (min) L.push({ op: '+', k: 'allow', label: t('bd.allow'), v: r.allow, cls: 'sub' });
      L.push(
        { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
        { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
        { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      );
      if (p.bvg) L.push({ op: '−', k: 'bvg', label: t('comp.bvg'), v: p.bvg, tax: p.bvg });
    }
    L.push({ op: '=', k: 'netSalary', label: t(fl ? 'f.bd.netSalary' : 'bd.netSalary'), v: u.net, cls: 'tot' });
    if (Math.abs(p.kz) > .5) L.push({ op: '+', k: 'kz', label: t('comp.kz'), v: -p.kz, tax: p.kz });
    L.push(
      { op: '', k: 'taxable', label: t('bd.taxableCan'), v: T.w.ti, cls: 'sub' },
      { op: '', k: 'fedTaxable', label: t('bd.taxableFed'), v: T.w.fedTi, cls: 'sub' },
      { op: '−', k: 'fed', label: t('comp.fed'), v: p.fed, tax: p.fed },
      { op: '−', k: 'can', label: `${t('comp.can')} (${cantonOf(s)})`, v: p.can, tax: p.can },
      { op: '−', k: 'com', label: `${t('comp.com')} (${n0(s.local)}%${c ? ', ' + c.name : ''})`, v: p.com, tax: p.com },
    );
    if (s.cadre) L.push({ op: '−', k: 'church', label: t('comp.church'), v: p.church, tax: p.church });
    if (min) L.push({ op: '+', k: 'allow', label: t('bd.allow'), v: r.allow, cls: 'sub' });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'comp.ben' : 'benLost'), v: Math.abs(p.ben), tax: p.ben });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Pay range in which some of the canton's deductions shrink, searched on the model once there is tax to pay.
  function fadeBand(x, keys) {
    const s = x.s, env = x.env(), M = x.months();
    const val = m => { const w = compute(m * M, s, env).tax.w; return { v: w.lines.reduce((a, [k, v]) => a + (keys.includes(k) ? v : 0), 0), taxed: w.simple > 0 }; };
    let from = null, to = null, last = val(0).v, top = 0;
    for (let m = 100; m <= 25000; m += 100) {
      const { v, taxed } = val(m);
      if (taxed) {
        if (v < last - .5) { from ??= m - 100; to = m; }
        top = Math.max(top, v);
      }
      last = v;
    }
    return from == null ? null : { band: [from, to], top };
  }

  function zones(x) {
    const s = x.s, M = x.months(), b = P.bvg, fl = s.regime === 'freelance', can = cantonOf(s), rate = b.rate[s.size] || b.rate[35];
    const at = v => [v / M, v / M], sc = P.self.scale, first = sc[0], last = sc.at(-1);
    const env = x.env(), relief = fadeBand(x, ['relief', 'modest']), family = s.children ? fadeBand(x, ['kids', 'care', 'pers', 'pers2']) : null;
    // Work tax on the next 100 a month, to leave out thresholds too small to see.
    const next = m => { const a = compute(m * M, s, env), c = compute((m + 100) * M, s, env); return 1 - (c.net - a.net) / (c.cost - a.cost); };
    const seen = (z, min) => Math.abs(next(z.band[1] + 15) - next(z.band[0] - 150)) >= min && z;
    const taxAt = m => { const f = q => compute(q * M, s, env).tax.total; return (f(m + 100) - f(m)) / (100 * M); };
    const start = x.firstMonthly(m => compute(m * M, s, env).tax.w.simple > 0, 0, 20000);
    // Canton scales with a visible break of their own: the Valais rebate limit and flattening rate, the second Basel-Stadt bracket.
    const reach = f => { const m = x.firstMonthly(q => f(compute(q * M, s, env).tax.w), 0, 60000); return m && [m, m]; };
    const X = DATA.cantons[can].x, st = status(s), name = t('canton.' + can), scale = pickScale(DATA.cantons[can].k, st).r;
    const capAt = can === 'VS' && st !== 'single' && reach(w => w.canton >= X.rebate.max / X.rebate.rate - X.rebate.max - X.cantonKid * s.children);
    const flatAt = can === 'VS' && reach(w => w.ti >= 80000 * X.idx), upAt = can === 'BS' && reach(w => w.ti >= scale[1][0]);
    // Where each benefit ends for the household, scanned every 50 a month, and what is lost at that exact point.
    const ben = m => compute(m * M, s, env).ben.w, scan = s.pa ? Array.from({ length: 400 }, (_, i) => ben(50 * (i + 1))) : [];
    const exact = (lo, test) => { let a = lo, b = lo + 50; for (let i = 0; i < 24; i++) { const mid = (a + b) / 2; if (test(ben(mid))) a = mid; else b = mid; } return b; };
    const endOf = test => { const m = 50 * (scan.findLastIndex(test) + 1); return m && m < 20000 ? exact(m, test) : m; };
    const aidEnd = endOf(d => d.aid > 0), famEnd = endOf(d => d.fam > 0), ipvEnd = endOf(d => d.ipv > 0);
    const drop = m => m > 1 && m < 20000 ? (v => v >= 600 ? v : 0)(ben(m - .5).total - ben(m + .5).total) : 0;
    const bens = [], low = Math.max(aidEnd, famEnd);
    if (aidEnd > 300) bens.push({ k: 'aid', kind: 'trap', band: [100, aidEnd], args: [name, !!AID[can].free] });
    if (drop(aidEnd)) bens.push({ k: 'aidEnd', kind: 'cliff', band: [aidEnd, aidEnd], args: [name, eur(drop(aidEnd)), can === 'VD'] });
    if (famEnd > aidEnd + 100) bens.push({ k: 'fam', kind: 'trap', band: [Math.max(100, aidEnd), famEnd], args: [name, can === 'GE'] });
    if (famEnd > aidEnd + 100 && drop(famEnd)) bens.push({ k: 'famEnd', kind: 'cliff', band: [famEnd, famEnd], args: [name, eur(drop(famEnd))] });
    if (ipvEnd > low + 200) bens.push({ k: 'ipv', kind: 'trap', band: [Math.max(100, low), ipvEnd], args: [name, ['BE', 'BS', 'GE', 'JU', 'TG', 'VS'].includes(can), !!s.children] });
    if (ipvEnd > low + 50 && drop(ipvEnd)) bens.push({ k: 'ipvEnd', kind: 'cliff', band: [ipvEnd, ipvEnd], args: [name, eur(drop(ipvEnd))] });
    // While assistance shrinks by the whole raise, nothing else shows.
    const shown = z => z && (!s.pa || z.band[1] > low + 150 || z.band[0] < 100 ? z : seen(z, .03));
    const claim = s.children && !(s.household === 'joint' && s.partnerGross >= P.fzMin);
    return [...bens, ...[
      claim && { k: 'kids', kind: 'relief', band: [P.fzMin / M - 100, P.fzMin / M], args: [eur(P.fzMin), eur(allowance(can, s.children))] },
      ...(fl ? [
        { k: 'selfMin', kind: 'step', band: at(first[0]), args: [eur(P.self.min), eur(first[0]), pct(first[1], 1)] },
        { k: 'selfScale', kind: 'trap', band: [sc[1][0] / M, last[0] / M], args: [pct(first[1], 1), pct(last[1], 0), eur(last[0]), eur((last[1] - sc.at(-2)[1]) * last[0])] },
        seen({ k: 'fakCap', kind: 'relief', band: at(P.alvCap), args: [eur(P.alvCap), pct(P.selfFak[can] / 100, 1)] }, .015),
      ] : [
        { k: 'bvgIn', kind: 'cliff', band: at(b.entry), args: [eur(b.entry), eur(b.minCoord), eur(b.minCoord * rate / 2)] },
        { k: 'bvgGrow', kind: 'step', band: at(b.coord + b.minCoord), args: [eur(b.coord + b.minCoord), pct(rate, 0)] },
        { k: 'bvgMax', kind: 'relief', band: at(b.max), args: [eur(b.max), pct(rate, 0)] },
        seen({ k: 'alvCap', kind: 'relief', band: at(P.alvCap), args: [eur(P.alvCap), pct(P.alv, 1)] }, .015),
      ]),
      start > 200 && taxAt(start + 15) - taxAt(start - 150) >= .06 && seen({ k: 'taxStart', kind: 'step', band: [start, start], args: [name] }, .05),
      capAt && seen({ k: 'rebateCap', kind: 'step', band: capAt, args: [name, pct(X.rebate.rate, 0), eur(X.rebate.max)] }, .03),
      flatAt && seen({ k: 'flatter', kind: 'relief', band: flatAt, args: [name] }, .03),
      upAt && seen({ k: 'upper', kind: 'step', band: upAt, args: [name, eur(scale[1][0]), pct(scale[0][1] / 100, 0), pct(scale[1][1] / 100, 2)] }, .03),
      family && { k: 'family', kind: 'trap', band: family.band, args: [name, eur(family.top)] },
      relief && { k: 'modest', kind: 'trap', band: relief.band, args: [name, eur(relief.top)] },
    ].map(shown)];
  }

  const localRange = (list, s) => {
    const own = s ? list.filter(c => c.region === cantonOf(s)) : list;
    const rates = (own.length ? own : list).map(c => c.rate);
    return rates.length ? [Math.min(...rates), Math.max(...rates)] : [0, 200];
  };

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Sozialhilfe', single: 1078, couple: 1650, couple2: 2307, housing: 'separate', housingSingle: 1400, from: '2027-01', src: ['https://www.ag.ch/de/themen/soziales-gesellschaft/soziale-sicherheit/handbuch-soziales/7-materielle-grundsicherung/7-1-grundbedarf/7-1-1-grundbedarf', 'https://www.zh.ch/content/dam/zhweb/newsletter/regierungskommunikation/2025/10/851.11_27.8.25_Aenderung.pdf', 'https://www.zh.ch/de/soziales/sozialhilfe/sozialhilfehandbuch/flexdata-definition/7-materielle-grundsicherung-wsh/7-1-grundbedarf-gbl/7-1-05-betraege-fuer-den-grundbedarf-fuer-den-lebensunterhalt.html', 'https://wipkinger-zeitung.ch/hoehere-maximalbeitraege-fuer-wohnkosten-in-der-sozialhilfe/'] },
    unemployment: { name: 'Arbeitslosenentschädigung', rate: 70, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 8645, atMedian: 4916.8, months: 18, needMonths: 12, needWithin: 24, from: '2026-01', src: ['https://www.fr.ch/de/arbeit-und-unternehmen/arbeitslosigkeit/arbeitslosenentschaedigung', 'https://sozialberatung-zuerich.heilsarmee.ch/wp-content/uploads/sites/151/2026/03/1.-Arbeitslosenversicherung.pdf'] },
    child: { name: 'Kinderzulage', one: 215, two: 430, tested: false, until: 16, from: '2026-01', src: ['https://www.zh.ch/de/soziales/familienzulagen.html'] },
    leave: { motherWeeks: 14, motherPay: 80, fatherWeeks: 2, fatherPay: 80, sharedWeeks: 0, sharedPay: 0, from: '2026-01', src: ['https://www.ahv-iv.ch/p/6.02.e', 'https://www.ahv-iv.ch/p/6.04.e'], fatherReserved: 2 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 11, maxWeeks: 11, from: '2026-01', src: ['https://www.gerichte-zh.ch/themen/arbeit/waehrend-arbeitsverhaeltnis/arbeitsverhinderung/krankheit-und-unfall.html', 'https://law.ch/lawinfo/arbeitsverhinderung-lohnfortzahlung/rechtsfolge/lohnfortzahlungsskalen/zuercher-skala/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65, ageWomen: 64.5, floor: 1750, minFull: 1280, from: '2027-01', src: ['https://www.ahv-iv.ch/p/3.01.e', 'https://www.ahv-iv.ch/p/5.01.d', 'https://www.ahv-iv.ch/p/5.02.d', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.admin.ch/de/newnsb/BqB41FVYi5FB'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['minIncome.housingSingle', 'sick.pay'],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    benParts: r => ({ ben: r.ben && r.ben.w && [r.ben.w, r.ben.wo, 1, { aid: t('ben.aid'), fam: t('ben.fam'), ipv: t('ben.ipv') }] }),
    GAPS: ['president', 'fcPension', 'parl', 'companies', 'genevaMin', 'nbu', 'fak', 'estvFit', 'premiums', 'rent', 'benSimple', 'benIncome', 'benRegion', 'benRent', 'benAid', 'benOut', 'benNone', 'benLeft', 'perHead', 'church', 'flBase', 'flScale', 'flLeft', 'reform', 'y2027', 'notIncl'],
    currency: 'CHF', nextStep: 100,
    regions: CANTONS, sizes: AGES, minRoles: MIN_ROLES, factors: [12, 13], factorDigits: 0, vatStandard: 8.1,
    benefits: ['ben'], rents: RENTS,
    features: { cadre: true, pa: true },
    state: { salary: 6500, factor: 13, minRole: 'minister', cadre: false, pa: true, rent: 'mid', commune: 'Zürich', region: 'ZH', local: 119, vatRate: 8.1, size: '35' },
    urlFields: {
      months: ['factor', 'num', [12, 13]], church: ['cadre', 'bool'], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS],
      commune: ['commune', 'str'], canton: ['region', 'str', CANTONS], communal: ['local', 'num'],
      age: ['size', 'str', AGES], role: ['minRole', 'str', MIN_ROLES],
    },
    local: { label: 'localLabel', tip: 'localRule', digits: 1, step: 1, range: localRange, notDue: () => false, hideInMinister: false },
    parseCommunes: list => list.map(([name, region, rate, rom, ref]) => (COMMUNE[name] = { name, rate, region, sub: region, id: name, rom, ref })),
    communeLabel: c => `${c.name} (${c.region})`,
    communeTag: c => `${n0(c.rate)}%`,
    communeHint: c => t('communeHint', t('canton.' + c.region), n0(c.rate) + '%') + (k => k ? ' · ' + t('noBenShort.' + k) : '')(missing(c.region)),
    minSalary: () => GOV.salary,
    env: s => ({ partner: social(Math.max(0, s.partnerGross || 0), cantonOf(s), s.size) }),
    compute,
    own: (p, plain, env) => p.regime === 'mp' ? computeParl('nr', plain, env) : p.regime === 'senator' ? computeParl('sr', plain, env)
      : (r => ({ net: r.net, allow: r.allow }))(computeMinister(p.lo, { ...plain, regime: 'minister' }, env, p.regime)),
    segLabels: { kz: 'kzLost', ben: 'benLost' }, recvLabels: { kz: 'kzReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + (p.kind === 'corp' ? p.role === 'snb' ? 'snb' : 'corp' : p.key),
    polSrc: p => t(p.kind === 'corp' ? { snb: 'src.snbPay', swisscom: 'src.swisscomPay' }[p.role] || 'src.corpPay' : 'src.pol.' + p.key),
    polNoteLink: 'parlAvg',
    refKeys: ['social', 'bvg', 'self', 'fed', 'canton', 'deductions', 'family', 'ben', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['ahvSelf', 'fz', 'estv'] } },
  };
};
