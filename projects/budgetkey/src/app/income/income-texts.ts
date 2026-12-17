// The income page's texts are in Hebrew, and some of them also in Arabic (?lang=ar): its title and opening,
// here; its categories' names and amounts' units are in the main page's translations (main-page-translations.ts)
export const INCOME_TEXTS: {[lang: string]: {title: string, text: string}} = {
  he: {
    title: 'מקור הכסף',
    text: 'ברוכים הבאים למקור הכסף - מטרת האתר היא להנגיש את הכנסות המדינה לציבור הרחב. אנחנו מנסים להציג לכם את כלל ' +
      'הנתונים אשר בידנו. מפילוח ההכנסות בצורה הכללית ביותר עד לאפשרות להגיע לכל רכיב ספציפי ככל שיהיה בהכנסות תקציב המדינה. ' +
      'אז יאללה תתחילו לגלול.',
  },
  ar: {
    title: 'مصدر المال',
    text: 'مرحبًا بكم في مصدر الأموال ، والغرض من الموقع هو جعل إيرادات الدولة في متناول عامة الناس. نحاول أن نظهر لك كل ' +
      'البيانات التي لدينا. من تجزئة الإيرادات بشكل عام إلى إمكانية الوصول إلى كل عنصر محدد فيما يتعلق بإيرادات الموازنة العامة ' +
      'للدولة ، لذلك هيا ابدأ التمرير.',
  },
};
