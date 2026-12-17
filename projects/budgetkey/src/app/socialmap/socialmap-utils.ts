// What the social map's pages share

// The tabs of the main page: where organizations are active, in which fields, and the government's money they got
export type SocialmapTab = 'flag' | 'hadash' | 'coins';

export const ACTIVE_ORG_TOOLTIP = 'ארגון מוגדר כפעיל אם הוצג עבורו דיווח שנתי באתר ״גיידסטאר״ באחת משלוש השנים האחרונות';

// The districts that have a report of their own (/i/reports/ngo-district-report/<name>), as the data names them.
// The data has a few more (״ארצי״, ״לא מוגדר״ and duplicates without the definite article), which have none.
export const DISTRICTS_WITH_REPORTS = ['הצפון', 'חיפה', 'המרכז', 'תל אביב', 'ירושלים', 'הדרום'];

export function activityReportPath(field: string) {
  return '/i/reports/ngo-activity-report/' + field;
}

export function districtReportPath(district: string) {
  return '/i/reports/ngo-district-report/' + district;
}

export const MORE_FIELDS_QUERY = {dd: 'field-of-activity-reports', q: 'ארגונים הפעילים בתחום'};
