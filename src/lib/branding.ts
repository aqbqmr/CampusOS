export const COLLEGE_NAME = 'DGI Greater Noida';
export const COLLEGE_SHORT_NAME = 'DGI GN';
export const COLLEGE_EMAIL_DOMAIN = 'gnindia.dronacharya.info';

export function buildCollegeEmail(localPart: string): string {
  return `${localPart}@${COLLEGE_EMAIL_DOMAIN}`;
}
