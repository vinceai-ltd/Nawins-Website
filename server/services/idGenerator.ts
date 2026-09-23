import { countStudentsForYear, getStudentByCode, countAgencies, getAgencyByCode } from "../db";

/**
 * Generates an individual, human-readable, collision-proof Student ID
 * Format: NAW-STU-{YEAR}-{0001}
 * Example: NAW-STU-2026-0001
 */
export async function generateStudentId(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const currentCount = await countStudentsForYear(currentYear);
  let nextSeq = currentCount + 1;

  while (true) {
    const paddedSeq = String(nextSeq).padStart(4, "0");
    const candidateCode = `NAW-STU-${currentYear}-${paddedSeq}`;
    const existing = await getStudentByCode(candidateCode);
    if (!existing) {
      return candidateCode;
    }
    nextSeq++;
  }
}

/**
 * Generates an individual, human-readable Partner Agency Code
 * Format: NAW-AGN-{001}
 * Example: NAW-AGN-001
 */
export async function generateAgencyId(): Promise<string> {
  const currentCount = await countAgencies();
  let nextSeq = currentCount + 1;

  while (true) {
    const paddedSeq = String(nextSeq).padStart(3, "0");
    const candidateCode = `NAW-AGN-${paddedSeq}`;
    const existing = await getAgencyByCode(candidateCode);
    if (!existing) {
      return candidateCode;
    }
    nextSeq++;
  }
}
