// TODO: Update BIRTH_YEAR and FIRST_WORK_YEAR to match your actual info
const BIRTH_YEAR = 1995;
const FIRST_WORK_YEAR = 2018;

const now = new Date();
const currentYear = now.getFullYear();

export const currentAge = currentYear - BIRTH_YEAR;
export const currentExperienceYears = currentYear - FIRST_WORK_YEAR;
