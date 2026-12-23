export type Tema = 'konger' | 'slag' | 'kirke' | 'ettertid';
export const temanavn: Record<Tema, string> = { konger: 'Konger', slag: 'Slag', kirke: 'Kirke og forlik', ettertid: 'Ettertiden' };
export interface Hendelse { aar: string; tittel: string; tekst: string; tema: Tema; lenke?: string; viktig?: boolean }

export const hendelser: Hendelse[] = [
  { aar: '1130', tittel: 'Sigurd Jorsalfare dør', tekst: 'To menn blir utropt til konge, og borgerkrigene begynner.', tema: 'konger', lenke: '/borgerkrigstiden/' },
  { aar: '1163', tittel: 'Magnus Erlingsson krones', tekst: 'Den første kongekroningen i Norden, enten i 1163 eller 1164.', tema: 'konger', lenke: '/borgerkrigstiden/#magnus' },
  { aar: '1174', tittel: 'Flokken samler seg', tekst: 'Øystein Møyla reiser opprør. Tilhengerne får økenavnet birkebeinere.', tema: 'konger', lenke: '/opprinnelsen/', viktig: true },
  { aar: '1177', tittel: 'Nederlaget på Re', tekst: 'Øystein Møyla blir drept. De som er igjen, gjør Sverre til sin konge.', tema: 'slag', lenke: '/slagene/#re' },
  { aar: '1179', tittel: 'Slaget på Kalvskinnet', tekst: 'Erling Skakke faller utenfor Nidaros.', tema: 'slag', lenke: '/slagene/#kalvskinnet' },
  { aar: '1180', tittel: 'Slaget på Ilevollene', tekst: 'Magnus Erlingsson taper igjen ved Nidaros.', tema: 'slag', lenke: '/slagene/#ilevollene' },
  { aar: '1184', tittel: 'Slaget ved Fimreite', tekst: 'Kong Magnus faller i Sognefjorden, og Sverre er enekonge.', tema: 'slag', lenke: '/slagene/#fimreite', viktig: true },
  { aar: '1194', tittel: 'Sverre krones og bannlyses', tekst: 'Biskopene blir tvunget til å krone ham. Erkebiskopen svarer med bann.', tema: 'kirke', lenke: '/kong-sverre/#kirken' },
  { aar: '1196', tittel: 'Baglerne samler seg', tekst: 'Biskop Nikolas samler Sverres fiender på et marked i Skåne.', tema: 'kirke', lenke: '/baglerne/' },
  { aar: '1202', tittel: 'Kong Sverre dør', tekst: 'Han dør i Bergen i mars etter en lang vinter ved Tønsberg.', tema: 'konger', lenke: '/kong-sverre/#doden' },
  { aar: '1204', tittel: 'Håkon Håkonsson blir født', tekst: 'Faren, kong Håkon Sverresson, døde et halvt år tidligere.', tema: 'konger', lenke: '/kongsbarnet/' },
  { aar: '1206', tittel: 'Ferden over fjellet', tekst: 'To skiløpere bærer kongsbarnet fra Lillehammer til Østerdalen midtvinters.', tema: 'konger', lenke: '/kongsbarnet/', viktig: true },
  { aar: '1208', tittel: 'Forliket på Kvitsøy', tekst: 'Birkebeinere og baglere deler landet mellom seg.', tema: 'kirke', lenke: '/baglerne/#kvitsoy' },
  { aar: '1217', tittel: 'Håkon hylles som konge', tekst: 'Gamle birkebeinere får tenåringen valgt på Øyrating.', tema: 'konger', lenke: '/hakon-hakonsson/', viktig: true },
  { aar: '1218', tittel: 'Baglerne legger ned flokken', tekst: 'De sverger troskap til Håkon og Skule.', tema: 'kirke', lenke: '/baglerne/#slutten' },
  { aar: '1240', tittel: 'Skule Bårdsson blir drept', tekst: 'Det siste store opprøret er over, og borgerkrigstiden med det.', tema: 'slag', lenke: '/hakon-hakonsson/#skule' },
  { aar: '1247', tittel: 'Håkon krones i Bergen', tekst: 'Pavens egen utsending, kardinal Vilhelm av Sabina, setter kronen på ham.', tema: 'kirke', lenke: '/hakon-hakonsson/#kroningen' },
  { aar: '1263', tittel: 'Kong Håkon dør', tekst: 'Han dør på Orknøyene mens Sverres saga blir lest for ham.', tema: 'konger', lenke: '/hakon-hakonsson/#doden' },
  { aar: '1869', tittel: 'Bergslien maler ferden', tekst: 'Bildet av de to skiløperne blir et nasjonalt symbol.', tema: 'ettertid', lenke: '/arven/' },
  { aar: '1932', tittel: 'Det første Birkebeinerrennet', tekst: 'Fra Rena til Lillehammer med sekk på ryggen.', tema: 'ettertid', lenke: '/arven/#rennet' },
  { aar: '2016', tittel: 'Birkebeinerne på kino', tekst: 'Nils Gaups film gjør fortellingen kjent for en ny generasjon.', tema: 'ettertid', lenke: '/arven/#film' },
];
