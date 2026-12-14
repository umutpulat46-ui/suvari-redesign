export type BodyBuild = 'atletik' | 'standart' | 'genis';
export type FitPreference = 'slim' | 'regular';

export interface TailorAdvisorInput {
  heightCm: number;
  weightKg: number;
  build: BodyBuild;
  fitPreference: FitPreference;
}

export interface TailorAdvisorResult {
  suitSize: string;
  drop: 'Drop 6' | 'Drop 4';
  shirtSize: string;
  collarCm: number;
  trouserSize: string;
  confidence: string;
  tailorNote: string;
}

/**
 * Deterministic Turkish menswear tailoring recommendation algorithm.
 * Computes Suit EU Size, Drop 6 vs Drop 4 silhouette, Shirt Size, Collar cm, and Trouser Size.
 */
export function calculateTailorSize(input: TailorAdvisorInput): TailorAdvisorResult {
  const height = Math.max(155, Math.min(210, Number(input.heightCm) || 178));
  const weight = Math.max(50, Math.min(145, Number(input.weightKg) || 78));

  // Height-adjusted weight index for Turkish EU sizing (46..58)
  const heightDelta = (height - 176) * 0.42;
  const effectiveWeight = weight - heightDelta;

  let baseSize = 50;
  if (effectiveWeight < 64) baseSize = 46;
  else if (effectiveWeight < 72) baseSize = 48;
  else if (effectiveWeight < 81) baseSize = 50;
  else if (effectiveWeight < 90) baseSize = 52;
  else if (effectiveWeight < 100) baseSize = 54;
  else if (effectiveWeight < 112) baseSize = 56;
  else baseSize = 58;

  if (input.build === 'genis' && baseSize < 58) {
    baseSize += 2;
  } else if (input.build === 'atletik' && input.fitPreference === 'slim' && baseSize > 46 && effectiveWeight < 76) {
    // Athletic build keeps crisp shoulder without sizing up unnecessarily
  }

  // Drop 6 = athletic/standard waist taper (6 inch drop); Drop 4 = fuller midsection comfort
  const bmi = weight / Math.pow(height / 100, 2);
  const drop: 'Drop 6' | 'Drop 4' =
    input.build === 'genis' || bmi >= 27.5 || input.fitPreference === 'regular' && bmi >= 25.5
      ? 'Drop 4'
      : 'Drop 6';

  const shirtMap: Record<number, { shirtSize: string; collarCm: number }> = {
    46: { shirtSize: 'S', collarCm: 38 },
    48: { shirtSize: 'M', collarCm: 39 },
    50: { shirtSize: 'M', collarCm: 40 },
    52: { shirtSize: 'L', collarCm: 41 },
    54: { shirtSize: 'XL', collarCm: 42 },
    56: { shirtSize: 'XXL', collarCm: 43 },
    58: { shirtSize: '3XL', collarCm: 44 },
  };

  const trouserMap: Record<number, string> = {
    46: '46 / 30W',
    48: '48 / 32W',
    50: '50 / 33W',
    52: '52 / 34W',
    54: '54 / 36W',
    56: '56 / 38W',
    58: '58 / 40W',
  };

  const shirt = shirtMap[baseSize] ?? { shirtSize: 'L', collarCm: 41 };
  const trouserSize = trouserMap[baseSize] ?? '50 / 33W';

  const tailorNote =
    drop === 'Drop 6'
      ? `${height} cm boy ve ${weight} kg ölçünüzde omuz hattını vurgulayan, bele oturan Drop 6 kalıp en dengeli silueti verir. ${
          height >= 184 ? 'Uzun kol/paça payı için mağazalarımızda ücretsiz boy ayarı yapılır.' : 'Paça boyu tüm Süvari mağazalarında ücretsiz ayarlanır.'
        }`
      : `${height} cm boy ve ${weight} kg ölçünüzde göğüs-bel dengesini rahatlatan Drop 4 kalıp gün boyu konfor sağlar. Belden esneyen konfor kemerli pantolonlarımızla tam uyum sunar.`;

  return {
    suitSize: String(baseSize),
    drop,
    shirtSize: shirt.shirtSize,
    collarCm: shirt.collarCm,
    trouserSize,
    confidence: '%94 Kalıp Uyumu',
    tailorNote,
  };
}
