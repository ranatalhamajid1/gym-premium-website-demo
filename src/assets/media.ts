import heroImg from './images/hero.webp';
import heroAthleteImg from './images/heroAthlete.webp';
import galleryInteriorImg from './images/galleryInterior.webp';
import strengthImg from './images/strength.webp';
import bodybuildingImg from './images/bodybuilding.webp';
import personalImg from './images/personal.webp';
import functionalImg from './images/functional.webp';
import hiitImg from './images/hiit.webp';
import transformationImg from './images/transformation.webp';
import coach1Img from './images/coach1.webp';
import coach2Img from './images/coach2.webp';
import coach3Img from './images/coach3.webp';

export interface MediaAsset {
  src: string;
  width: number;
  height: number;
}

export const MEDIA_ASSETS = {
  hero: { src: heroImg, width: 1376, height: 768 },
  heroAthlete: { src: heroAthleteImg, width: 1000, height: 1080 },
  galleryInterior: { src: galleryInteriorImg, width: 1376, height: 768 },
  strength: { src: strengthImg, width: 1100, height: 821 },
  bodybuilding: { src: bodybuildingImg, width: 1100, height: 821 },
  personal: { src: personalImg, width: 1100, height: 821 },
  functional: { src: functionalImg, width: 1100, height: 821 },
  hiit: { src: hiitImg, width: 1100, height: 821 },
  transformation: { src: transformationImg, width: 1100, height: 821 },
  coach1: { src: coach1Img, width: 840, height: 1125 },
  coach2: { src: coach2Img, width: 840, height: 1125 },
  coach3: { src: coach3Img, width: 840, height: 1125 }
} as const satisfies Record<string, MediaAsset>;

export type MediaAssetKey = keyof typeof MEDIA_ASSETS;
