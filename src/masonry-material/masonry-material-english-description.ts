export const masonryMaterialEnglishDescriptions = {
  ceramicBlock: 'Large red terracotta masonry block with many vertical rectangular holes.',
  ceramicBrick: 'Red orange clay brick with rough ribbed sides and small rectangular holes.',
  cinderBlock: 'Gray cinder block with a coarse surface and large rectangular cavities.',
  silicateBrick: 'White sand lime brick with straight edges and small round perforations.',
  aeratedBlock: 'Light gray aerated concrete block with fine pores and flat rectangular faces.',
  clinkerBrick: 'Dark brown clinker facing brick with a rough textured surface for facades.',
  concreteBlock: 'Gray concrete masonry block with a granular surface and sharp rectangular edges.',
  foamBlock: 'Pale gray foamed concrete block with a smooth porous surface for partitions.',
  solidBrick: 'Solid fired clay brick with flat rectangular faces and a reddish surface.',
  refractoryBrick: 'Light yellow refractory firebrick with a dense surface and rectangular shape.',
  generic: 'Rectangular masonry unit for building walls, partitions and other structures.',
};

const materialsByName = [
  [/клинкер/i, masonryMaterialEnglishDescriptions.clinkerBrick],
  [/шамот|огнеупор/i, masonryMaterialEnglishDescriptions.refractoryBrick],
  [/газобетон|газосиликат|газоблок/i, masonryMaterialEnglishDescriptions.aeratedBlock],
  [/пенобетон|пеноблок/i, masonryMaterialEnglishDescriptions.foamBlock],
  [/шлакоблок|шлаковый блок/i, masonryMaterialEnglishDescriptions.cinderBlock],
  [/силикатн/i, masonryMaterialEnglishDescriptions.silicateBrick],
  [/полнотел\S*\s+(?:керамическ\S*\s+)?кирпич/i, masonryMaterialEnglishDescriptions.solidBrick],
  [/керамическ\S*\s+блок|поризован/i, masonryMaterialEnglishDescriptions.ceramicBlock],
  [/керамическ\S*\s+кирпич|глинян\S*\s+кирпич/i, masonryMaterialEnglishDescriptions.ceramicBrick],
  [/бетонн\S*\s+(?:кладочн\S*\s+)?блок/i, masonryMaterialEnglishDescriptions.concreteBlock],
] as const;

export const MASONRY_MATERIAL_ENGLISH_PATTERN = /^(?=.*[A-Za-z])[A-Za-z0-9 ,.;:()'/\-]+$/;

export function describeMasonryMaterialInEnglish(name: string, shortDescription: string | null): string {
  const match = (text: string) => materialsByName.find(([pattern]) => pattern.test(text))?.[1];
  return match(name) ?? match(shortDescription ?? '') ?? masonryMaterialEnglishDescriptions.generic;
}
