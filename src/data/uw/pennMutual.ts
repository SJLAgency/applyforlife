// Penn Mutual build chart (maximum weight by height and rate class).
// Source: Penn Mutual Financial Professional Underwriting Guide, "Height and Weight Table",
// T3598 05/25 (guide dated 05/01/2025), published publicly by Windsor Insurance.
// INTERNAL USE ONLY. Carrier material, not for publication. Verify against current Gateway guide.
// Guide notes: intentional weight loss in past year -> add back half the loss;
// under 4 ft 8 in or over 6 ft 6 in -> consult underwriting.

export type BuildRow = {
  heightIn: number;
  preferredPlus: number;
  preferred: number;
  select: number;
  standard: number;
};

export const pennMutualBuildChart: BuildRow[] = [
  { heightIn: 56, preferredPlus: 125, preferred: 136, select: 141, standard: 162 },
  { heightIn: 57, preferredPlus: 129, preferred: 139, select: 146, standard: 168 },
  { heightIn: 58, preferredPlus: 134, preferred: 143, select: 151, standard: 174 },
  { heightIn: 59, preferredPlus: 138, preferred: 148, select: 156, standard: 180 },
  { heightIn: 60, preferredPlus: 143, preferred: 153, select: 161, standard: 188 },
  { heightIn: 61, preferredPlus: 148, preferred: 158, select: 167, standard: 193 },
  { heightIn: 62, preferredPlus: 153, preferred: 164, select: 172, standard: 199 },
  { heightIn: 63, preferredPlus: 158, preferred: 169, select: 178, standard: 208 },
  { heightIn: 64, preferredPlus: 163, preferred: 174, select: 184, standard: 212 },
  { heightIn: 65, preferredPlus: 168, preferred: 180, select: 189, standard: 219 },
  { heightIn: 66, preferredPlus: 173, preferred: 186, select: 195, standard: 228 },
  { heightIn: 67, preferredPlus: 178, preferred: 191, select: 201, standard: 233 },
  { heightIn: 68, preferredPlus: 184, preferred: 197, select: 207, standard: 240 },
  { heightIn: 69, preferredPlus: 189, preferred: 203, select: 213, standard: 247 },
  { heightIn: 70, preferredPlus: 195, preferred: 209, select: 220, standard: 254 },
  { heightIn: 71, preferredPlus: 200, preferred: 215, select: 226, standard: 261 },
  { heightIn: 72, preferredPlus: 206, preferred: 221, select: 232, standard: 269 },
  { heightIn: 73, preferredPlus: 212, preferred: 227, select: 239, standard: 278 },
  { heightIn: 74, preferredPlus: 218, preferred: 233, select: 245, standard: 284 },
  { heightIn: 75, preferredPlus: 224, preferred: 240, select: 252, standard: 292 },
  { heightIn: 76, preferredPlus: 230, preferred: 246, select: 259, standard: 299 },
  { heightIn: 77, preferredPlus: 235, preferred: 253, select: 266, standard: 307 },
  { heightIn: 78, preferredPlus: 241, preferred: 259, select: 273, standard: 316 },
];
