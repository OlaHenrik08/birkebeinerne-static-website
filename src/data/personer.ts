export type Side = 'birkebeiner' | 'motstander' | 'andre';
export interface Person { id: string; navn: string; aar: string; rolle: string; side: Side; tekst: string; lenke: string; lenketekst: string }

export const sidenavn: Record<Side, string> = {
  birkebeiner: 'Birkebeinerne',
  motstander: 'Motstanderne',
  andre: 'Kirken og sagaskriverne',
};

export const personer: Person[] = [
  { id: 'oystein-moyla', navn: 'Øystein Møyla', aar: 'død 1177', rolle: 'Den første lederen', side: 'birkebeiner', tekst: 'Hevdet å være sønn av kong Øystein Haraldsson. Samlet flokken fra 1174 og ble drept av en bonde etter slaget på Re.', lenke: '/opprinnelsen/', lenketekst: 'Opprinnelsen' },
  { id: 'sverre-sigurdsson', navn: 'Sverre Sigurdsson', aar: 'ca. 1150–1202', rolle: 'Konge 1177–1202', side: 'birkebeiner', tekst: 'Presten fra Færøyene som gjorde en slagen flokk til en hær og ble enekonge i 1184.', lenke: '/kong-sverre/', lenketekst: 'Kong Sverre' },
  { id: 'hakon-sverresson', navn: 'Håkon Sverresson', aar: 'død 1. januar 1204', rolle: 'Konge 1202–1204', side: 'birkebeiner', tekst: 'Sverres sønn. Sluttet fred med kirken, men døde etter knapt to år. Far til Håkon Håkonsson.', lenke: '/baglerne/', lenketekst: 'Baglerne' },
  { id: 'guttorm-sigurdsson', navn: 'Guttorm Sigurdsson', aar: 'død 1204', rolle: 'Barnekonge 1204', side: 'birkebeiner', tekst: 'Ble valgt til konge som fireåring og døde samme sommer.', lenke: '/baglerne/', lenketekst: 'Baglerne' },
  { id: 'inge-bardsson', navn: 'Inge Bårdsson', aar: 'død 1217', rolle: 'Konge 1204–1217', side: 'birkebeiner', tekst: 'Birkebeinerkongen som tok imot det lille kongsbarnet i Nidaros.', lenke: '/kongsbarnet/', lenketekst: 'Kongsbarnet' },
  { id: 'hakon-hakonsson', navn: 'Håkon Håkonsson', aar: '1204–1263', rolle: 'Konge 1217–1263', side: 'birkebeiner', tekst: 'Barnet på ski som ble konge, avsluttet borgerkrigene og styrte et rike som nådde til Grønland.', lenke: '/hakon-hakonsson/', lenketekst: 'Håkon Håkonsson' },
  { id: 'torstein-skevla', navn: 'Torstein Skevla og Skjervald Skrukka', aar: 'tidlig 1200-tall', rolle: 'Skiløpere', side: 'birkebeiner', tekst: 'De to som gikk foran over fjellet med kongsbarnet. Utover dette ene oppdraget vet vi nesten ingenting om dem.', lenke: '/kongsbarnet/', lenketekst: 'Kongsbarnet' },
  { id: 'inga-fra-varteig', navn: 'Inga fra Varteig', aar: 'død 1234', rolle: 'Håkon Håkonssons mor', side: 'birkebeiner', tekst: 'Var med på flukten nordover. Bar ifølge tradisjonen jernbyrd i Bergen i 1218 for å bevise hvem som var faren til sønnen.', lenke: '/kongsbarnet/#inga', lenketekst: 'Kongsbarnet' },
  { id: 'magnus-erlingsson', navn: 'Magnus Erlingsson', aar: '1156–1184', rolle: 'Konge 1161–1184', side: 'motstander', tekst: 'Den første kronede kongen i Norge. Hadde kirken og stormennene på sin side og falt ved Fimreite.', lenke: '/slagene/#fimreite', lenketekst: 'Slaget ved Fimreite' },
  { id: 'erling-skakke', navn: 'Erling Skakke', aar: 'død 1179', rolle: 'Jarl og kongefar', side: 'motstander', tekst: 'Den egentlige makten bak sønnen Magnus. Falt på Kalvskinnet utenfor Nidaros.', lenke: '/slagene/#kalvskinnet', lenketekst: 'Slaget på Kalvskinnet' },
  { id: 'nikolas-arnesson', navn: 'Nikolas Arnesson', aar: 'levde rundt 1200', rolle: 'Biskop i Oslo', side: 'motstander', tekst: 'Biskopen som samlet baglerne i Skåne i 1196.', lenke: '/baglerne/', lenketekst: 'Baglerne' },
  { id: 'reidar-sendemann', navn: 'Reidar Sendemann', aar: 'levde rundt 1200', rolle: 'Baglerhøvding', side: 'motstander', tekst: 'Holdt borgen i Tønsberg gjennom en lang beleiring høsten 1201, før han måtte overgi seg.', lenke: '/slagene/#tunsberg', lenketekst: 'Beleiringen av Tønsberg' },
  { id: 'filippus-simonsson', navn: 'Filippus Simonsson', aar: 'død 1217', rolle: 'Baglerkonge 1207–1217', side: 'motstander', tekst: 'Fikk Viken og Opplandene i forliket på Kvitsøy i 1208, og giftet seg med Sverres datter Kristin.', lenke: '/baglerne/#kvitsoy', lenketekst: 'Forliket på Kvitsøy' },
  { id: 'skule-bardsson', navn: 'Skule Bårdsson', aar: 'død 1240', rolle: 'Jarl, hertug og opprører', side: 'motstander', tekst: 'Halvbror av kong Inge og Håkons svigerfar. Tok kongsnavn i 1239 og ble drept ved Elgeseter kloster året etter.', lenke: '/hakon-hakonsson/#skule', lenketekst: 'Skules opprør' },
  { id: 'oystein-erlendsson', navn: 'Øystein Erlendsson', aar: 'død 1188', rolle: 'Erkebiskop i Nidaros', side: 'andre', tekst: 'Kronet Magnus Erlingsson og knyttet kirken til kongemakten. Forlikte seg med Sverre i 1183.', lenke: '/borgerkrigstiden/', lenketekst: 'Borgerkrigstiden' },
  { id: 'eirik-ivarsson', navn: 'Eirik Ivarsson', aar: 'erkebiskop fra 1188/89', rolle: 'Erkebiskop i eksil', side: 'andre', tekst: 'Nektet å krone Sverre, dro i landflyktighet og lyste kongen i bann.', lenke: '/kong-sverre/#kirken', lenketekst: 'Striden med kirken' },
  { id: 'karl-jonsson', navn: 'Karl Jónsson', aar: 'død 1213', rolle: 'Abbed og sagaskriver', side: 'andre', tekst: 'Islendingen som skrev den første delen av Sverres saga mens kongen selv bestemte hva som skulle stå der.', lenke: '/sverres-saga/', lenketekst: 'Sverres saga' },
  { id: 'sturla-tordsson', navn: 'Sturla Tordsson', aar: '1200-tallet', rolle: 'Sagaskriver', side: 'andre', tekst: 'Nevø av Snorre. Skrev sagaen om Håkon Håkonsson, der vi får høre om ferden over fjellet.', lenke: '/sverres-saga/#hakons-saga', lenketekst: 'Håkons saga' },
];
