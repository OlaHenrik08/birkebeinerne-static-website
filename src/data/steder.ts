/** Koordinater er lengdegrad, breddegrad. dx/dy flytter navnet på kartet. */
export interface Sted { navn: string; lon: number; lat: number; tekst?: string; lenke?: string; venstre?: boolean; dy?: number }

export const slagsteder: Sted[] = [
  { navn: 'Nidaros', tekst: '1177, 1179, 1180', lon: 10.4, lat: 63.43, lenke: '#kalvskinnet' },
  { navn: 'Fimreite', tekst: '1184', lon: 6.97, lat: 61.15, lenke: '#fimreite' },
  { navn: 'Bergen', tekst: '1183, 1194', lon: 5.32, lat: 60.39, lenke: '#florvag' },
  { navn: 'Oslo', tekst: '1200, 1240', lon: 10.75, lat: 59.91, lenke: '#oslo' },
  { navn: 'Re', tekst: '1177', lon: 10.24, lat: 59.37, lenke: '#re', venstre: true },
  { navn: 'Tønsberg', tekst: '1201–1202', lon: 10.41, lat: 59.27, lenke: '#tunsberg', dy: 14 },
];

export const ferden: Sted[] = [
  { navn: 'Folkenborg', tekst: 'Født 1204', lon: 11.35, lat: 59.55, venstre: true },
  { navn: 'Hamar', tekst: 'Før jul 1205', lon: 11.07, lat: 60.8 },
  { navn: 'Lillehammer', tekst: 'Julen 1205', lon: 10.47, lat: 61.115, venstre: true },
  { navn: 'Østerdalen', tekst: 'Over fjellet', lon: 11.2, lat: 61.5 },
  { navn: 'Nidaros', tekst: 'I sikkerhet', lon: 10.4, lat: 63.43 },
];
