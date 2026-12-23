/**
 * Alle bildene på siden. Rekkefølgen som brukes når et bilde vises:
 *   1. public/bilder/<nøkkel>.jpg|png|webp  (ditt eget eller nedlastet med `npm run bilder`)
 *   2. `url` fra Wikimedia Commons
 *   3. En plassholder med beskrivelsen i `alt`
 */
export interface Bilde {
  alt: string;
  tekst: string;
  bredde: number;
  hoyde: number;
  url?: string;
  kilde?: string;
  skaper?: string;
  lisens?: string;
  lisensUrl?: string;
}

const C = 'https://commons.wikimedia.org/wiki/File:';
const T = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const U = 'https://upload.wikimedia.org/wikipedia/commons/';
const fri = 'Falt i det fri';

export const bilder = {
  kongsbarnet: {
    alt: 'Maleri av to bevæpnede menn på ski i snøvær. Den ene holder et lite barn tett inntil brystet.',
    tekst: 'Torstein Skevla og Skjervald Skrukka med kongsbarnet, slik Knud Bergslien så det for seg i 1869.',
    bredde: 1280, hoyde: 974,
    url: T + '1/18/Birkebeinerne_p%C3%A5_Ski_over_Fjeldet_med_Kongsbarnet_%28cropped%29.jpg/1280px-Birkebeinerne_p%C3%A5_Ski_over_Fjeldet_med_Kongsbarnet_%28cropped%29.jpg',
    kilde: C + 'Birkebeinerne_p%C3%A5_Ski_over_Fjeldet_med_Kongsbarnet_(cropped).jpg',
    skaper: 'Knud Bergslien, 1869', lisens: fri,
  },
  'sverre-voss': {
    alt: 'Maleri av utslitte krigere i snøstorm. Kong Sverre står i rød kappe midt iblant dem.',
    tekst: 'Kong Sverres tog over Vossefjellene, malt av Peter Nicolai Arbo på 1800-tallet.',
    bredde: 1280, hoyde: 894,
    url: T + '3/37/Sverrir_by_Arbo.jpg/1280px-Sverrir_by_Arbo.jpg',
    kilde: C + 'Sverrir_by_Arbo.jpg', skaper: 'Peter Nicolai Arbo', lisens: fri,
  },
  beleiring: {
    alt: 'Strektegning av krigere som stormer et langt trehus med skjoldene over hodet mens folk kaster stein fra svalgangen.',
    tekst: 'Birkebeinere omringer en gård. Erik Werenskiolds tegning til Magnus Erlingssons saga, 1899.',
    bredde: 1280, hoyde: 1147,
    url: T + '2/25/Magnus_Erlingssons_saga-Birkebeinarane-Werenskiold.jpg/1280px-Magnus_Erlingssons_saga-Birkebeinarane-Werenskiold.jpg',
    kilde: C + 'Magnus_Erlingssons_saga-Birkebeinarane-Werenskiold.jpg', skaper: 'Erik Werenskiold', lisens: fri,
  },
  'magnus-hylles': {
    alt: 'Strektegning av den unge kong Magnus Erlingsson som tar imot hyllest.',
    tekst: 'Magnus Erlingsson tar imot hyllest. Tegning av Erik Werenskiold.',
    bredde: 1280, hoyde: 993,
    url: T + 'a/a3/Magnus_Erlingssons_saga-Kongen_tek_hyllest-Werenskiold.jpg/1280px-Magnus_Erlingssons_saga-Kongen_tek_hyllest-Werenskiold.jpg',
    kilde: C + 'Magnus_Erlingssons_saga-Kongen_tek_hyllest-Werenskiold.jpg', skaper: 'Erik Werenskiold', lisens: fri,
  },
  minne: {
    alt: 'Strektegning av kampen mellom to hærer ved Minne i 1137.',
    tekst: 'Slaget ved Minne i 1137, fra den første fasen av borgerkrigene. Tegning av Wilhelm Wetlesen.',
    bredde: 800, hoyde: 588,
    url: U + '1/1a/Haraldsonnenes_saga-Slaget_ved_Minne-W._Wetlesen.jpg',
    kilde: C + 'Haraldsonnenes_saga-Slaget_ved_Minne-W._Wetlesen.jpg', skaper: 'Wilhelm Wetlesen', lisens: fri,
  },
  'sverre-og-flokken': {
    alt: 'Tresnitt av fillete krigere med øks og hjelm som står foran en mann i en enkel stue.',
    tekst: 'Birkebeinerne hos Sverre. Tresnitt fra 1867.',
    bredde: 1280, hoyde: 1620,
    url: T + 'c/cf/Danmarks%2C_Norges_og_Sverigs_historie_-_Birkebeiners_with_Sverre_of_Norway.jpg/1280px-Danmarks%2C_Norges_og_Sverigs_historie_-_Birkebeiners_with_Sverre_of_Norway.jpg',
    kilde: C + 'Danmarks,_Norges_og_Sverigs_historie_-_Birkebeiners_with_Sverre_of_Norway.jpg', skaper: 'Signert V. R.', lisens: fri,
  },
  troskap: {
    alt: 'Tresnitt av krigere med øks og sverd som strides rundt en død mann på et leie.',
    tekst: '«Birkebeinernes troskap». Tresnitt fra 1867.',
    bredde: 1280, hoyde: 1601,
    url: T + 'c/c5/Danmarks%2C_Norges_og_Sverigs_historie_-_The_fidelity_of_the_Birkebeiners.jpg/1280px-Danmarks%2C_Norges_og_Sverigs_historie_-_The_fidelity_of_the_Birkebeiners.jpg',
    kilde: C + 'Danmarks,_Norges_og_Sverigs_historie_-_The_fidelity_of_the_Birkebeiners.jpg', skaper: 'Signert V. R.', lisens: fri,
  },
  mynt: {
    alt: 'Tegning av for- og baksiden av en mynt fra kong Sverres tid.',
    tekst: 'Mynt slått under kong Sverre.',
    bredde: 544, hoyde: 284,
    url: U + 'f/fc/Sverre_01.png', kilde: C + 'Sverre_01.png', skaper: 'C. I. Schive', lisens: fri,
  },
  fimreite: {
    alt: 'Gammelt fotografi av Fimreite og fjorden med bratte fjell bak.',
    tekst: 'Fimreite ved Sogndalsfjorden, stedet for sjøslaget i 1184.',
    bredde: 1280, hoyde: 892,
    url: T + 'a/a2/Fimreite_ved_Sogndalsfjorden_-_no-nb_digifoto_20160329_00051_bldsa_NGU0504.jpg/1280px-Fimreite_ved_Sogndalsfjorden_-_no-nb_digifoto_20160329_00051_bldsa_NGU0504.jpg',
    kilde: C + 'Fimreite_ved_Sogndalsfjorden_-_no-nb_digifoto_20160329_00051_bldsa_NGU0504.jpg', skaper: 'Ukjent / Nasjonalbiblioteket', lisens: fri,
  },
  tunsberghus: {
    alt: 'Flyfoto av borgruinene på Slottsfjellet i Tønsberg.',
    tekst: 'Restene av Tunsberghus på Slottsfjellet i Tønsberg.',
    bredde: 1280, hoyde: 720,
    url: T + '1/13/Tunsberghus_festning_aerial_photo1.JPG/1280px-Tunsberghus_festning_aerial_photo1.JPG',
    kilde: C + 'Tunsberghus_festning_aerial_photo1.JPG', skaper: 'Lars Åge Kamfjord', lisens: 'CC BY-SA 4.0', lisensUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'tunsberghus-modell': {
    alt: 'Modell av middelalderborgen Tunsberghus med ringmur, tårn og hus.',
    tekst: 'Modell av hvordan Tunsberghus kan ha sett ut.',
    bredde: 1280, hoyde: 403,
    url: T + '4/4d/Tunsberghus_modell.jpg/1280px-Tunsberghus_modell.jpg',
    kilde: C + 'Tunsberghus_modell.jpg', skaper: 'Foto: se bildesiden', lisens: 'CC BY-SA 3.0', lisensUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'hakon-og-skule': {
    alt: 'Middelalderminiatyr med to kronede eller høytstående menn side om side.',
    tekst: 'Håkon Håkonsson og Skule Bårdsson i det islandske håndskriftet Flateyjarbók.',
    bredde: 782, hoyde: 584,
    url: U + '9/9e/HakonTheOldAndSkule-Flateyjarbok.jpg', kilde: C + 'HakonTheOldAndSkule-Flateyjarbok.jpg', skaper: 'Flateyjarbók', lisens: fri,
  },
  haakonshallen: {
    alt: 'Håkonshallen i Bergen, en høy steinbygning med trappegavl.',
    tekst: 'Håkonshallen på Bergenhus, bygd av kong Håkon.',
    bredde: 1280, hoyde: 1758,
    url: T + '7/72/H%C3%A5konshallen_1.jpg/1280px-H%C3%A5konshallen_1.jpg',
    kilde: C + 'H%C3%A5konshallen_1.jpg', skaper: 'Nina Aldin Thune', lisens: 'CC BY-SA 2.5', lisensUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'st-magnus': {
    alt: 'St. Magnus-katedralen i Kirkwall på Orknøyene.',
    tekst: 'St. Magnus-katedralen i Kirkwall. Her lå kong Håkon til skipet kunne føre ham hjem.',
    bredde: 1280, hoyde: 850,
    url: T + 'd/d3/St_Magnus_Cathedral%2C_Kirkwall%2C_viewed_from_the_Bishop%27s_Palace.jpg/1280px-St_Magnus_Cathedral%2C_Kirkwall%2C_viewed_from_the_Bishop%27s_Palace.jpg',
    kilde: C + 'St_Magnus_Cathedral,_Kirkwall,_viewed_from_the_Bishop%27s_Palace.jpg', skaper: 'Stevekeiretsu', lisens: 'CC BY-SA 3.0', lisensUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  handskrift: {
    alt: 'Blad fra et middelalderhåndskrift på pergament, tettskrevet med mørkt blekk.',
    tekst: 'Et blad av Sverres saga i håndskriftet AM 81 a fol. fra 1400-tallet.',
    bredde: 450, hoyde: 600,
    url: U + '5/5b/Saga_de_Sverre_AM_81_a_fol.jpg', kilde: C + 'Saga_de_Sverre_AM_81_a_fol.jpg', skaper: 'Foto: Gilwellian', lisens: fri,
  },
  sagafrise: {
    alt: 'Tegning av en rytter med skjold i fjellandskap under tittelen Sverres saga i rødt.',
    tekst: 'Gerhard Munthes tittelfrise til Sverres saga, 1914.',
    bredde: 800, hoyde: 408,
    url: U + '6/61/Titelfrise_Sverres_saga.jpg', kilde: C + 'Titelfrise_Sverres_saga.jpg', skaper: 'Gerhard Munthe', lisens: fri,
  },
  birken: {
    alt: 'Skiløpere i motbakke mellom bjørk og gran under Birkebeinerrennet.',
    tekst: 'Skiløpere med sekk på ryggen i Birkebeinerrennet.',
    bredde: 1280, hoyde: 857,
    url: T + '5/5e/Birken02.jpg/1280px-Birken02.jpg', kilde: C + 'Birken02.jpg', skaper: 'Torstein Frogner', lisens: 'CC BY-SA 3.0', lisensUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  lillehammer: {
    alt: 'Lillehammers kommunevåpen: en birkebeiner på ski med spyd og skjold.',
    tekst: 'Lillehammers byvåpen, godkjent i 1898.',
    bredde: 1280, hoyde: 1718,
    url: T + '2/2e/Lillehammer_komm.svg/1280px-Lillehammer_komm.svg.png', kilde: C + 'Lillehammer_komm.svg', skaper: 'Wikimedia Commons', lisens: fri,
  },

  // ── Disse mangler: legg fila i public/bilder med samme navn som nøkkelen ──
  'never-legger': {
    alt: 'Nærbilde av legger surret med bjørkenever og lær- eller hampesnor, gjerne i snø. Et bilde fra en rekonstruksjon eller et historisk spel passer best.',
    tekst: 'Slik kan bjørkenever rundt leggene ha sett ut.',
    bredde: 1200, hoyde: 900,
  },
  statue: {
    alt: 'Statuen «Birkebeinere» (Sivert Donali, 1992) i Lillehammer sentrum, helst om vinteren og sett litt nedenfra.',
    tekst: 'Statuen «Birkebeinere» av Sivert Donali i Lillehammer.',
    bredde: 1200, hoyde: 900,
  },
} satisfies Record<string, Bilde>;

export type BildeId = keyof typeof bilder;
