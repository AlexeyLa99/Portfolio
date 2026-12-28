# Portfolio — מעקב למידה ופיתוח

**השלב הבא:** 08 — Animations & Interactivity

**מצב נוכחי** — שלבים 01–07 הושלמו. הקוד נמצא בענף `main` במאגר הציבורי [AlexeyLa99/Portfolio](https://github.com/AlexeyLa99/Portfolio). בגרסה המקומית אומתו שמונה כרטיסי פרויקטים, כולל Portfolio. פרסום האתר ותזמון סנכרון המאגרים עדיין ממתינים לשלב הפרסום.

## תוכנית הלמידה

| שלב | נושא | תוצר | מצב |
|---|---|---|---|
| 01 | Environment Setup | סביבת React + TypeScript מקומית עובדת | הושלם |
| 02 | Project Architecture | מבנה תיקיות והפרדת אחריות | הושלם |
| 03 | React Fundamentals | קומפוננטות, Props, State ועמוד בית | הושלם |
| 04 | TypeScript | טיפוסים ומודל לפרויקטים | הושלם |
| 05 | CSS & UI Design | עיצוב Walnut & Eucalyptus והתאמה למסכים | הושלם |
| 06 | REST API & GitHub Integration | חיבור למידע נבחר מ־GitHub | הושלם |
| 07 | TanStack Query | טעינה, מטמון וטיפול בשגיאות | הושלם |
| 08 | Animations & Interactivity | מעברים ותגובות לפעולות משתמש | ממתין |
| 09 | Three.js | קובייה תלת־ממדית אינטראקטיבית | ממתין |
| 10 | Testing | בדיקות רכיבים ותהליכי משתמש | ממתין |
| 11 | Performance | אופטימיזציה ובדיקת נגישות | ממתין |
| 12 | Deployment | פרסום האתר וכתובת אישית | ממתין |

## שלב 01 — Environment Setup

- [x] תיקיית Portfolio ומאגר Git מקומי נוצרו.
- [x] Node.js ו־npm זמינים.
- [x] Vite, React, React DOM, TypeScript וטיפוסי React הותקנו.
- [x] התוסף @vitejs/plugin-react הותקן.
- [x] תיקיית הפרויקט נפתחה ב־Cursor.
- [x] להבין את Node.js, npm ואת ההבדל בין dependencies ל־devDependencies.
- [x] להבין את package.json, package-lock.json, node_modules ו־.gitignore.
- [x] להגדיר Vite ו־TypeScript.
- [x] ליצור אפליקציית React ראשונה ולעבור יחד על כל קובץ.
- [x] להריץ את סביבת הפיתוח ולוודא שהאפליקציה עובדת.
- [x] לבצע build ובדיקת טיפוסים.
- [x] ליצור Git commit ראשון.

## החלטות שכבר התקבלו

- עיצוב בהיר ומודרני בגוני בז׳, עץ אגוז וירוק אקליפטוס.
- אתר באנגלית עם קישורי GitHub ו־LinkedIn וכרטיסים לכל המאגרים הציבוריים של `AlexeyLa99` לפי הסנכרון האחרון.
- קובייה תלת־ממדית אינטראקטיבית בשלב מתקדם.
- עבודה משותפת בשיחות לפי נושאים, עם הסברים ותרגול.
- ניקח מהמערכת של Studio70 עקרונות ארכיטקטורה, הפרדת אחריות, ניהול מידע, מטמון ואמינות לפי הצורך.
- נשתמש ב־Feature Branch Workflow: ליצור ענף פיתוח מ־`main`, לבדוק את התוצר, לבצע commit ולמזג ל־`main` בסיום השלב.
- ניצור תיקיות לפי צורך ממשי: `components` לרכיבים לשימוש חוזר, `sections` לאזורי העמוד, `assets` למשאבים ו־`styles` לעיצוב גלובלי.

## היסטוריית הפיתוח — שלבים 01–05

שלב 01 הושלם. האפליקציה הראשונית מציגה תוכן React באמצעות `index.html` ו־`src/main.tsx`. הוגדרו `vite.config.ts` ו־`tsconfig.json`, ו־Vite הועבר ל־devDependencies. בדיקות הפיתוח, הטיפוסים, הבנייה והתצוגה המקומית של גרסת ההפצה עברו לפי דיווח של Alexey. נוצר commit ראשון, ומיד לאחריו Git דיווח על עץ עבודה נקי.

שלב 02 החל. Alexey תיעד את סיום שלב 01 ב־commit נוסף, שינה את שם הענף הראשי ל־`main` ויצר ענף פיתוח לשלב הארכיטקטורה. אומת ששני הענפים מצביעים על אותו commit ושעץ העבודה היה נקי בתחילת השלב.

שם ענף הפיתוח תוקן ל־`feature/project-architecture`. Alexey יצר את `src/App.tsx` ועדכן את `src/main.tsx` כך שיציג את הקומפוננטה הראשית. התצוגה המקומית עבדה לפי דיווחו, ובדיקת TypeScript והבנייה אומתו באמצעות `npx.cmd tsc --noEmit` ו־`npm.cmd run build`.

Alexey יצר את `src/sections/Hero.tsx`. כעת `main.tsx` מאתחל את React, `App.tsx` מרכיב את העמוד ו־`Hero.tsx` מציג את אזור ההיכרות. בדיקת הטיפוסים והבנייה עברו שוב. אין שאלות פתוחות בארכיטקטורה הבסיסית.

שלב 02 נסגר בהצלחה: אומת commit הפיתוח `5889fa4`, מיזוג מפורש ל־`main` ב־commit `4353880`, מחיקת ענף הפיתוח ועץ עבודה נקי מיד לאחר המיזוג. Alexey תרגל גם אישור הודעת המיזוג ב־Vim.

שלב 03 החל. Alexey תיעד את סיום שלב 02 ב־commit `659c09c` ויצר את הענף `feature/react-fundamentals`. אומת שהענף פעיל ושעץ העבודה היה נקי.

Alexey יצר את `src/components/Header.tsx`, הרכיב אותו ב־`App.tsx` באמצעות React Fragment ותרגל החזרת JSX מתוך פונקציית קומפוננטה. כתובות GitHub ו־LinkedIn אומתו בקוד לאחר תיקון הכתובת. בדיקת הטיפוסים והבנייה עברו. Alexey דיווח שסיים גם את תיקון הכתובת ובדיקת העמוד.

Alexey יצר את `SocialLink.tsx` עם `SocialLinkProps`, תרגל Destructuring וערכים דינמיים ב־JSX, והחליף את שני הקישורים ב־`Header` במופעים של הקומפוננטה. שני המופעים מעבירים מאפייני `label` ו־`href` מתאימים. בדיקת TypeScript והבנייה עברו.

Alexey המיר את הקישורים למערך `socialLinks` והשתמש ב־`map` עם `key={link.href}` להצגת `SocialLink` באופן דינמי. פריטי ה־`li` נעטפו ב־`ul` עבור HTML סמנטי תקין. בדיקת הטיפוסים והבנייה עברו.

Alexey הוסיף ל־`Hero` את `useState`, לחצן עם עדכון המבוסס על הערך הקודם, תצוגה מותנית של פסקת היכרות ותווית לחצן משתנה. בדיקות TypeScript והבנייה עברו, ו־Alexey דיווח על סיום המימוש ובדיקת הלחצן בדפדפן.

Alexey הוסיף `aria-expanded={showAbout}` ללחצן כדי לחשוף את מצב התוכן לטכנולוגיות מסייעות. בדיקת הטיפוסים ובניית הפרויקט עברו שוב.

שלב 03 נסגר בהצלחה: אומת commit הפיתוח `8b64baf`, מיזוג ל־`main` ב־commit `cedcd08`, מחיקת ענף הפיתוח ועץ עבודה נקי מיד לאחר המיזוג. אין שאלות פתוחות בשלב זה.

שלב 04 החל. Alexey תיעד את סיום שלב 03 ב־commit `9dea526` ויצר את הענף `feature/typescript`. אומת שהענף פעיל, מבוסס על `main` ושעץ העבודה היה נקי בתחילת השלב.

Alexey תרגל Type Inference במערך `socialLinks`, זיהה מדוע מספר אינו מתאים לשדה `href` מסוג `string`, ויצר את הטיפוס המיוצא `SocialLinkData` בקובץ `src/types/socialLink.ts`. אומת שקובץ הטיפוס קיים וששורת הניסוי הוסרה. בדיקת TypeScript עברה.

Alexey הוסיף טיפוס מפורש `SocialLinkData[]` למערך ב־`Header`. בדיקות TypeScript והבנייה עברו. שימוש בטיפוס המשותף בקומפוננטת `SocialLink` עדיין ממתין.

Alexey החליף את `SocialLinkProps` ב־`SocialLinkData` באמצעות `import type` בקומפוננטת `SocialLink`. שני הרכיבים משתמשים כעת בטיפוס משותף. בדיקות TypeScript והבנייה עברו. ב־`Header` הייבוא הרגיל עדיין תקין, וניתן להבהיר אותו באמצעות `import type`.

Alexey יצר את `src/types/project.ts` עם `interface Project`, כולל מזהה, כותרת, תיאור, מערך טכנולוגיות וקישור GitHub. הוסבר ההבדל הבסיסי בין `type` ל־`interface`. בדיקת TypeScript עברה.

Alexey הוסיף `ProjectStatus` כ־Union Type עם הערכים `completed` ו־`in-progress`, את השדה `status` ואת `demoUrl` האופציונלי. בדיקת TypeScript עברה. אותר מאגר `web-crawler-java` ציבורי ב־GitHub ונבדק ה־README שלו כדוגמה ראשונה לנתונים אמיתיים.

Alexey יצר את `src/data/projects.ts` עם מערך `Project[]` ובו פרויקט Web Crawler, כולל טכנולוגיות, קישור ציבורי ומצב `completed`. השדה האופציונלי `demoUrl` הושמט. בדיקת TypeScript עברה.

Alexey יצר את `ProjectCard` עם prop מסוג `Project` בתוך `ProjectCardProps`, להצגת הכותרת, התיאור וקישור GitHub. בדיקת TypeScript עברה.

Alexey הוסיף את רשימת הטכנולוגיות באמצעות `map`, את מצב הפרויקט וקישור Demo. בדיקת TypeScript עברה. קישור Demo עדיין צריך תנאי להצגתו רק כאשר `demoUrl` קיים.

Alexey הוסיף תצוגה מותנית באמצעות `project.demoUrl && ...`, כדי להציג קישור Demo כשקיימת כתובת. הוסבר Type Narrowing ובדיקת TypeScript עברה.

Alexey החל לכתוב את `Projects` בתוך `App.tsx`. בבדיקה התגלה שהקומפוננטה טרם הועברה לקובץ נפרד ושחסרה סגירת הפונקציה. בדיקות TypeScript והבנייה נכשלו כרגע בשגיאת תחביר.

לבקשת Alexey, הקומפוננטה `Projects` הועברה ל־`src/sections/Projects.tsx`, הייבואים תוקנו ו־`App` מציג אותה מתחת ל־`Hero`. אומתו בדיקת TypeScript, בניית Vite ו־`git diff --check` בהצלחה.

הוסרו ייבואים מיותרים מ־`App`. אומת בדפדפן Chrome באמצעות Playwright שכרטיס Web Crawler מוצג עם קישור GitHub הנכון, הטכנולוגיות Java ו־Maven והמצב `completed`, ושקישור Demo אינו מוצג בהיעדר `demoUrl`. בדיקות TypeScript והבנייה עברו. אין שאלות פתוחות במימוש של שלב 04.

שלב 04 נסגר בהצלחה. לבקשת Alexey נוצר commit הפיתוח `f1d6267`, בוצע מיזוג ל־`main` ב־commit `2bbc471`, ואומתו עץ עבודה נקי לאחר המיזוג ומחיקת ענף הפיתוח.

שלב 05 החל. אומת שהענף הפעיל הוא `main` ושעץ העבודה היה נקי לפני עדכון היומן. נבדק מבנה הקומפוננטות הקיים, וטרם נוסף קובץ CSS לפרויקט.

Alexey יצר את הענף `feature/css-ui-design` ואת `src/styles/global.css`. אומתו הענף הפעיל וחמשת משתני הצבע התואמים לפלטה שנבחרה. הקובץ עדיין אינו מיובא בנקודת הכניסה של האפליקציה ולכן בדיקת העיצוב בדפדפן ממתינה.

Alexey ייבא את `global.css` ב־`main.tsx` והגדיר `box-sizing`, איפוס שוליים וצבעי גוף העמוד. בניית Vite עברה. בבדיקת Chrome באמצעות Playwright בכתובת `http://localhost:5173` אומתו הרקע `rgb(243, 239, 233)`, צבע הטקסט `rgb(41, 45, 50)`, שוליים בגודל `0px` ו־`border-box`. Alexey דיווח שהשינוי עדיין אינו נראה אצלו; סיבת הפער בדפדפן שלו טרם אומתה. בדיקת TypeScript הרגילה נכשלה ב־TS2882 בגלל היעדר הצהרה לייבוא CSS. הבדיקה `npx.cmd tsc --noEmit --types vite/client` עברה.

Alexey דיווח שנראה כי צבע הרקע השתנה. אומת שיצר את `src/vite-env.d.ts` עם הפניה לטיפוסי `vite/client`, וכעת `npx.cmd tsc --noEmit` עובר ללא שגיאות.

Alexey ייבא את DM Sans Variable ב־`main.tsx` והגדיר `font-family` ו־`line-height: 1.6` ב־`body`. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומת שהגופן נטען בפועל ושגובה השורה הוא `25.6px` עבור טקסט בסיסי בגודל `16px`.

Alexey הוסיף `className="site-header"` ל־`Header` ויצר את `src/components/Header.css`, עם `display: flex`, `align-items: center`, `justify-content: space-between` ו־`padding`. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומתו פריסת Flexbox, יישור אנכי אחד של השם והניווט והמרווחים משני צדי הכותרת במסך ברוחב 1280px.

Alexey הוסיף `social-links` לרשימה והגדיר Flexbox, `gap: 1.5rem` ואיפוס של רשימת ברירת המחדל. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומת ששני הקישורים באותה שורה וביניהם מרווח של `24px`, עם שוליים וריווח פנימי מאופסים.

Alexey הוסיף עיצוב לקישורים באמצעות `.social-links a`, `:hover` ו־`:focus-visible`. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומתו צבע ומשקל הגופן, הסרת הקו התחתון במצב רגיל, והופעתו במעבר עכבר ובניווט באמצעות Tab. בדיקה ראשונית ברוחב 320px לא גילתה גלילה אופקית.

Alexey הוסיף איפוס שוליים לכותרת ו־Media Query של `max-width: 560px` ל־Header. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומתה פריסה אופקית ברוחבי 1280 ו־561 פיקסלים ופריסה אנכית ברוחבי 560 ו־320 פיקסלים, עם מרווח 12 פיקסלים וללא גלילה אופקית.

Alexey הוסיף את המחלקה `container` ל־Header ול־main והסיר את ה־padding מתוך ה־Media Query של Header. ההגדרה `.container` עדיין לא נשמרה ב־`global.css` וה־padding הראשי ב־Header עדיין מוגדר באמצעות `padding: 1rem 2rem`. בדיקות TypeScript ובניית Vite עברו, אך ב־Chrome אומת שרוחב Header ו־main עדיין 1280px במסך ברוחב 1280px, ו־main עדיין ללא ריווח פנימי.

לבקשת Alexey, הושלמה הגדרת `.container` ב־`global.css` והוחלף ה־padding של Header ב־`padding-block: 1rem`. בדיקות TypeScript, בניית Vite ו־`git diff --check` עברו. ב־Chrome אומתו רוחב ומיקום זהים ל־Header ול־main בכל רוחבי המסך שנבדקו (1440, 1120, 561, 560 ו־320 פיקסלים), רוחב מרבי 1120px, ריווח אופקי של 32px במחשב ו־16px במובייל, וללא גלילה אופקית.

Alexey יצר את `src/sections/Hero.css`, ייבא אותו ב־`Hero.tsx` והגדיר מחלקת `hero`, מרווחים וגודל כותרת באמצעות `clamp()`. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומתו גודל כותרת של 72px ברוחב 1440px, 48px ברוחב 800px ו־40px ברוחב 320px, ללא גלילה אופקית. אומת שכפתור Read more עדיין פותח את טקסט ההיכרות ומעדכן `aria-expanded`.

Alexey עיצב את כפתור ה־Hero בצבע Eucalyptus, עם גופן יורש, פינות מעוגלות וריווח פנימי. בדיקות TypeScript ובניית Vite עברו. ב־Chrome ברוחב 320px אומתו רקע ירוק, טקסט לבן במשקל 600 ובגופן DM Sans Variable, גובה 50px ועיצוב הפינות. אומתה פתיחה וסגירה של תוכן ההיכרות עם עדכון `aria-expanded`.

Alexey עטף את `projects.map` ב־`div` עם המחלקה `projects-grid` ויצר את `src/sections/Projects.css`, אך הקובץ עדיין ריק ולא מיובא. בדיקות TypeScript ובניית Vite עברו, וה־Grid עדיין לא הוחל.

Alexey השלים את כללי ה־Grid ב־`Projects.css` ואת הייבוא ב־`Projects.tsx`. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומתו `display: grid` ומרווח 24px, ובבדיקת פריסה זמנית באמצעות שלושה כרטיסים בדפדפן בלבד אומתו שלוש עמודות ברוחב 1440px, שתיים ברוחב 800px ואחת ברוחב 320px, ללא גלילה אופקית.

Alexey הוסיף את המחלקה `project-card` ל־`article` ויצר את `src/components/ProjectCard.css` עם רקע שקוף חלקית, מסגרת, פינות, ריווח וצל. בדיקות TypeScript ובניית Vite עברו, אך הקובץ עדיין לא מיובא ולכן העיצוב עדיין לא נטען.

Alexey הוסיף את הייבוא של `ProjectCard.css`. בדיקות TypeScript ובניית Vite עברו. ב־Chrome ברוחב 320px אומתו רקע לבן בשקיפות 60%, מסגרת בצבע הפלטה, פינות בגודל 16px, ריווח פנימי של 24px וצל עדין, ללא גלילה אופקית.

Alexey הוסיף כללי עיצוב לתגיות ב־`ProjectCard.css`, אך המחלקה בקוד JSX היא `technologies-list` בעוד הסלקטור ב־CSS הוא `.technology-list`. בדיקות TypeScript ובניית Vite עברו, אך ב־Chrome אומת שהרשימה עדיין מוצגת כ־`block` עם נקודות ולא כתגיות. כתובת GitHub של הכרטיס תקינה בקוד ובתצוגה.

Alexey תיקן את שם המחלקה ל־`technology-list`. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומתו תגיות Java ו־Maven עם Flexbox, `flex-wrap: wrap`, מרווח 8px, רקע ופינות מעוגלות. בבדיקת תגיות נוספות זמניות בדפדפן ברוחב 320px אומתה גלישה לשתי שורות ללא גלילה אופקית.

Alexey הוסיף את עיצוב הכותרת והקישורים ואת תווית הסטטוס `Completed`/`In progress` ב־JSX. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומתו סטטוס `Completed`, כותרת בגודל 20px וקישור בצבע הטקסט, ללא גלילה אופקית ברוחב 320px. עיצוב `.project-status` עדיין חסר ב־CSS, ו־`git diff --check` זיהה רווחים מיותרים בסוף שורת `</p>`.

Alexey השלים את `.project-status`. הוסרו הרווחים המיותרים בקוד, ו־`git diff --check` עבר. בדיקות TypeScript ובניית Vite עברו. ב־Chrome אומתו גודל גופן 14px ומשקל 600 לסטטוס, תצוגת Hero והפרויקט, ללא גלילה אופקית ברוחבי 1440, 768, 375 ו־320 פיקסלים. אומתו כתובות GitHub ו־LinkedIn ושל כרטיס הפרויקט, ופתיחה וסגירה של תוכן ההיכרות.

לבקשת Alexey, הושלם ליטוש העיצוב: `min-height: 100vh` ורקע `radial-gradient` ב־body, `backdrop-filter: blur(12px)` בכרטיס הפרויקט וריווח של 48px בתחתית התוכן. בדיקות TypeScript, בניית Vite ו־`git diff --check` עברו. בבדיקה סופית ב־Chrome ברוחבי 1440, 1280, 800, 768, 561, 560, 375 ו־320 פיקסלים אומתו הרקע, הטשטוש, המרווח התחתון, יישור ה־Header וה־main, פריסת Header מותאמת למסך וללא גלילה אופקית. אומתו גם כפתור ההיכרות, סטטוס הפרויקט וקישור GitHub, ללא שגיאות דפדפן. מימוש שלב 05 הושלם ונבדק בענף הפיתוח.

שלב 05 נסגר בהצלחה. לבקשת Alexey נוצר commit הפיתוח `368e97c`, בוצע מיזוג מפורש ל־`main` ב־commit `93a8d95`, וענף הפיתוח `feature/css-ui-design` נמחק לאחר שאומת שהוא מוזג. עץ העבודה היה נקי לאחר המיזוג והמחיקה. בדיקות TypeScript ובניית Vite עברו שוב ב־`main`. אין שאלות פתוחות במימוש שלב 05.

## שלב 06 — REST API & GitHub Integration

נפתח הענף `feature/github-integration` מ־`main`. אומתה בקשת GET ל־`https://api.github.com/repos/AlexeyLa99/web-crawler-java` באמצעות PowerShell. בתגובה התקבלו שם המאגר המלא, שפת Java ואפס כוכבים. טרם שונה קוד האתר.

Alexey תרגל בדפדפן בקשת GET באמצעות `fetch` ו־`await`. לאחר שגיאת `ReferenceError` הוא הריץ את הפקודות יחד בבלוק אחד ואימת בקונסול את קוד התגובה `200`. הוא קרא את גוף התגובה באמצעות `response.json()` וקיבל `Java` בשדה `repository.language`.

Alexey כתב את `fetchRepository` ב־`src/api/github.ts` עם בדיקת `response.ok` וזריקת שגיאה הכוללת את קוד התגובה. בדיקת TypeScript עברה. בקובץ הצהרות זמני אומת שטיפוס ההחזרה המוסק הוא `Promise<any>`. הפונקציה טרם נבדקה בזמן ריצה.

Alexey הגדיר את `GitHubRepository` עם `language: string | null` ואת טיפוס ההחזרה `Promise<GitHubRepository>`. בדיקת TypeScript עברה. בהרצה ישירה ב־Node מול GitHub התקבל `Java` עבור `web-crawler-java` ו־`GitHub request failed: 404` עבור מאגר חסר.

Alexey בחר להציג את כל המאגרים הציבוריים של `AlexeyLa99` ולשמור את הרשימה כחלק מהאתר המפורסם. בסנכרון מוצלח נחליף את הרשימה כולה כדי להסיר מאגרים שהפכו לפרטיים. בכשל נשמור את הגרסה הקודמת. בבדיקת GET לרשימת המאגרים התקבלו שבעה מאגרים, שניים עם שפה ריקה. טרם מומש סנכרון.

Alexey תרגל בדפדפן קריאת מערך מאגרים באמצעות `fetch`, בחירת השדות `name`, `language` ו־`html_url` באמצעות `map` והצגתם ב־`console.table`. אומתו שבע שורות וערכי `null` בשדה השפה עבור `AlexeyLa99` ו־`cafe_finder`.

Alexey בדק בדפדפן את כותרת `Link` עם `per_page=3`. בעמוד הראשון הופיעו `rel="next"` לעמוד 2 ו־`rel="last"` לעמוד 3. בעמוד האחרון זיהה את `rel="first"`.

Alexey כתב את `getNextPageUrl` ב־`src/api/github.ts`. בדיקת TypeScript עברה. בשלוש בדיקות זמניות אומתו חילוץ כתובת עמוד 2 מכותרת עם `next` ו־`last`, והחזרת `null` עבור כותרת חסרה ועבור כותרת עם `first` ו־`prev` בלבד.

Alexey הרחיב את `GitHubRepository` עם `name` ו־`html_url` וכתב את `fetchUserRepositories`. בדיקת TypeScript עברה. בהרצה מול GitHub עם `perPage=3` בוצעו שלוש בקשות והתקבלו שבעה מאגרים ללא כפילויות. הכתובות והסדר תאמו לתוצאה עם ברירת המחדל.

הוחלט להשתמש בתיאור מ־GitHub כשהוא קיים ולהציג סטטוס רק אם הוגדר ידנית. אומת ש־Node.js בגרסה 24.12.0 זמין להרצת סקריפט הייצוא.

Alexey יצר את `scripts/sync-repositories.mjs`. Codex הוסיף את `description: string | null` לטיפוס המאגר והריץ את הסקריפט. אומתו שבע רשומות עם ארבעת השדות ב־`src/data/repositories.json`. לכל המאגרים חסר תיאור ולשניים חסרה שפה. בדיקת TypeScript עברה.

בבדיקת הכרטיס בקבצים השמורים השדות `description` ו־`status` עדיין חובה. רינדור זמני ללא שני השדות הציג פסקה ריקה ו־`In progress`. עם הנתונים המלאים הוצגו התיאור ו־`Completed`.

Alexey הפך את `description` ו־`status` לאופציונליים ב־`Project`. Codex הוסיף תצוגה מותנית ב־`ProjectCard`. רינדור חוזר אישר שהכרטיס ללא השדות אינו מכיל פסקאות, והכרטיס המלא מציג את התיאור ואת `Completed`. בדיקות TypeScript ו־`git diff --check` עברו.

Alexey חיבר את `src/data/projects.ts` ל־`repositories.json` באמצעות `map` ו־`Record<string, Partial<Project>>`. בדיקות TypeScript, בניית Vite ו־`git diff --check` עברו. ב־Chrome מול גרסת הבנייה אומתו שבעה כרטיסים וכתובות GitHub התואמות לקובץ, תגיות השפה והיעדר תגיות בשני המאגרים ללא שפה. הכרטיס של `web-crawler-java` הציג את הכותרת והתיאור הידניים, Java, Maven ו־Completed. לא נמצאה גלילה אופקית בעמוד או בכרטיסים ברוחבי 1440, 375 ו־320 פיקסלים.

בבדיקה עם תגובות דמה בעותק זמני, מאגר חדש הגדיל את הרשימה לשמונה. הסרת `web-crawler-java` מרשימת המאגרים הציבוריים השאירה שישה פרויקטים, למרות הפרטים הידניים. שגיאת HTTP 503 בעמוד השני עצרה את הסנכרון והקובץ הקודם נשמר בשלמותו. שלב 06 הושלם.

מימוש שלב 06 נשמר ב־`3a8c099` ומוזג ל־`main` ב־`5dc785a`. סנכרון המאגרים מתבצע ידנית באמצעות `node scripts/sync-repositories.mjs` לפני הבנייה. תזמון אוטומטי נשאר לשלב הפרסום.

## שלב 07 — TanStack Query

Alexey הוסיף את `stargazers_count: number` לטיפוס `GitHubRepository`. בדיקת TypeScript עברה. בהרצה של `fetchRepository` מול GitHub התקבל הערך המספרי 0 עבור `web-crawler-java`. בחרנו לתרגל טעינה בזמן הריצה בעזרת מספר הכוכבים. הצעד הבא הוא התקנת `@tanstack/react-query` וחיבור המטמון לאפליקציה.

Alexey התקין את `@tanstack/react-query` בגרסה 5.109.0. אומתו ההתקנה והרישום ב־`package.json` וב־`package-lock.json`. בדיקת TypeScript עברה. הצעד הבא הוא יצירת `QueryClient` ועטיפת `App` ב־`QueryClientProvider` ב־`src/main.tsx`.

Alexey יצר מופע משותף של `QueryClient` ועטף את `App` ב־`QueryClientProvider` ב־`src/main.tsx`. Codex הסיר קריאת `root.render` כפולה שעקפה את העטיפה. אומתה קריאה אחת ובדיקות TypeScript ובניית Vite עברו. הצעד הבא הוא טעינת הכוכבים באמצעות `useQuery` בכרטיס הפרויקט. התצוגה והמטמון טרם נבדקו בדפדפן.

לבקשת Alexey, Codex חיבר את `ProjectCard` ל־`useQuery` עם מפתח לפי בעל המאגר ושמו והוסיף את מצבי התצוגה אחרי קישור GitHub. בדיקות TypeScript, בניית Vite ו־`git diff --check` עברו. ב־Chrome עם תגובות דמה הופיעה טעינה בשבעה כרטיסים, `Stars: 0` בכרטיס אחד והודעת שגיאה בשישה כרטיסים לאחר תגובות 503. הצעד הבא הוא לבדוק שימוש חוזר במטמון ולתרגל `staleTime`.

ב־Chrome עם תגובות דמה ומעבר מדומה מלשונית מוסתרת לגלויה, ברירת המחדל של `staleTime` הובילה לשבע בקשות נוספות אחרי שבע הבקשות הראשונות. עם הגדרה זמנית של 300000 מילישניות נשארו שבע בקשות בסך הכול. הצעד הבא הוא להוסיף את ההגדרה ל־`ProjectCard` ולבדוק אותה בקוד השמור.

Alexey הגדיר `staleTime: 5 * 60 * 1000` ב־`ProjectCard`. Codex החזיר את שלושת תנאי התצוגה שהיו חסרים בקובץ השמור. בדיקות TypeScript, בניית Vite ו־`git diff --check` עברו. ב־Chrome מול גרסת הבנייה עם תגובות דמה הופיעו שבעה ערכי כוכבים. אחרי חזרה מדומה ללשונית מספר הבקשות נשאר שבע. הצעד הבא הוא לבדוק את התצוגה מול GitHub ולסכם את שלב 07.

בבדיקת Chrome מול GitHub התקבלו שבע תגובות HTTP 200. בכל כרטיס הוצג `Stars: 0` בהתאם לערך `stargazers_count` של המאגר שלו. שלב 07 הושלם. אין שאלות פתוחות. בשלב 08 נתרגל מעברים ותגובות לפעולות משתמש.

שלב 07 נשמר ישירות בענף `main` ב־`e06a12d`. לבקשת Alexey נוצר המאגר הציבורי `AlexeyLa99/Portfolio` וחובר בשם `origin`. סנכרון נוסף הוסיף את Portfolio כפרויקט השמיני ב־`088ce2e`. בדיקות TypeScript ובניית Vite עברו שוב.

בדחיפה הראשונה ל־GitHub הועברו 18 קומיטים. אומתה התאמה בין `main` המקומי ל־`origin/main` ב־`088ce2e`. ב־Chrome מול גרסת הבנייה המקומית אומתו שמונה כרטיסים, כולל הקישור למאגר Portfolio. כל ערכי הכוכבים תאמו לתשובות GitHub. בשלב 08 נתרגל אנימציות ותגובות לפעולות משתמש.

## יומן למידה

יש לעדכן בסיום כל שלב או שיחה מה נלמד, מה שונה, מה נבדק ומה נשאר פתוח.

- תכנון ראשוני — נבחר עיצוב Walnut & Eucalyptus והוגדרו נושאי הלמידה. הותקנו חבילות ההקמה ונפתחה התיקייה ב־Cursor.

- שלב 01 — Alexey יצר והגדיר בעצמו את האפליקציה הראשונה תוך למידה של Node.js, npm, תלויות, JSX, קובצי תצורה ו־Git. אומתו npm run dev, npx tsc --noEmit, npm run build, npm run preview וה־commit הראשון. אין שאלות פתוחות בשלב ההקמה.

- שלב 02 — הוחלט לעבוד בשיטת Feature Branch Workflow. אומתו יצירת ענף פיתוח והבסיס המשותף עם `main`. הופרדו `main.tsx`, `App.tsx` ו־`sections/Hero.tsx`. נלמד המבנה המתוכנן של התיקיות; בדיקות הטיפוסים והבנייה עברו. אומתו ה־commit, המיזוג ל־`main` ומחיקת ענף הפיתוח. אין שאלות פתוחות.

- שלב 03 — Alexey תרגל Components, React Fragment, Props, Destructuring, רשימות עם `map` ו־`key`, State באמצעות `useState` ותצוגה מותנית. נוצרו `Header` ו־`SocialLink`, ונוסף לחצן היכרות נגיש ל־`Hero`. בדיקות הטיפוסים והבנייה עברו, ובדיקת התצוגה דווחה על ידי Alexey. אומתו המיזוג ומחיקת ענף הפיתוח. אין שאלות פתוחות.

- שלב 04 — Alexey תרגל Type Inference, הגדרת טיפוסים מפורשת, `type` ו־`interface`, ייבוא טיפוסים, מערכים מטופסים, Union Types, שדות אופציונליים ו־Type Narrowing. נוצרו טיפוס משותף לקישורים, מודל `Project`, קובץ נתונים, `ProjectCard` ואזור `Projects`. בדיקות הטיפוסים, הבנייה והתצוגה בדפדפן עברו. אומתו המיזוג ומחיקת ענף הפיתוח. אין שאלות פתוחות.

- שלב 05 — Alexey תרגל CSS Custom Properties, ייבוא CSS ב־Vite, טיפוגרפיה, Flexbox, פסאודו־מחלקות, Media Queries, מחלקות לשימוש חוזר, `clamp()`, CSS Grid, `flex-wrap`, שקיפות, צל ו־Frosted Glass. הושלמו עיצוב גלובלי, Header, Hero, Projects ו־ProjectCard בהתאם לפלטת Walnut & Eucalyptus. בדיקות TypeScript, בניית Vite ותצוגת הדפדפן במחשב ובמובייל עברו. אומתו ה־commit, המיזוג ל־`main` ומחיקת ענף הפיתוח. אין שאלות פתוחות.

- שלב 06 — Alexey תרגל REST API, fetch, async/await, בדיקת תגובות, JSON, טיפוסים, חלוקה לעמודים ומיפוי מאגרים לכרטיסי פרויקט. מימוש הסנכרון הידני נבדק מול GitHub, ב־Chrome ובשלושה תרחישי דמה. נותר לתזמן את הסנכרון בשלב הפרסום.

- שלב 07 — Alexey תרגל חיבור מטמון משותף באמצעות `QueryClientProvider` והגדרת `staleTime`. חיברנו את הכרטיסים ל־`useQuery` עם מפתח לכל מאגר. בדיקות הטיפוסים והבנייה עברו. ב־Chrome אומתו טעינה, שגיאה, שימוש חוזר במטמון והתאמה לנתוני GitHub.
