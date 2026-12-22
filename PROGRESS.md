# Portfolio — מעקב למידה ופיתוח

**שלב נוכחי:** 05 — CSS & UI Design

## תוכנית הלמידה

| שלב | נושא | תוצר | מצב |
|---|---|---|---|
| 01 | Environment Setup | סביבת React + TypeScript מקומית עובדת | הושלם |
| 02 | Project Architecture | מבנה תיקיות והפרדת אחריות | הושלם |
| 03 | React Fundamentals | קומפוננטות, Props, State ועמוד בית | הושלם |
| 04 | TypeScript | טיפוסים ומודל לפרויקטים | הושלם |
| 05 | CSS & UI Design | עיצוב Walnut & Eucalyptus והתאמה למסכים | ממתין |
| 06 | REST API & GitHub Integration | חיבור למידע נבחר מ־GitHub | ממתין |
| 07 | TanStack Query | טעינה, מטמון וטיפול בשגיאות | ממתין |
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
- אתר באנגלית עם קישורי GitHub ו־LinkedIn וכרטיסי פרויקטים נבחרים.
- קובייה תלת־ממדית אינטראקטיבית בשלב מתקדם.
- עבודה משותפת בשיחות לפי נושאים, עם הסברים ותרגול.
- ניקח מהמערכת של Studio70 עקרונות ארכיטקטורה, הפרדת אחריות, ניהול מידע, מטמון ואמינות לפי הצורך.
- נשתמש ב־Feature Branch Workflow: ליצור ענף פיתוח מ־`main`, לבדוק את התוצר, לבצע commit ולמזג ל־`main` בסיום השלב.
- ניצור תיקיות לפי צורך ממשי: `components` לרכיבים לשימוש חוזר, `sections` לאזורי העמוד, `assets` למשאבים ו־`styles` לעיצוב גלובלי.

## מצב נוכחי והצעד הבא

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

**הצעד הבא:** לפתוח ענף פיתוח לשלב 05 — CSS & UI Design, ולהתחיל לעצב את הפורטפוליו לפי הכיוון Walnut & Eucalyptus.

## יומן למידה

יש לעדכן בסיום כל שלב או שיחה מה נלמד, מה שונה, מה נבדק ומה נשאר פתוח.

- תכנון ראשוני — נבחר עיצוב Walnut & Eucalyptus והוגדרו נושאי הלמידה. הותקנו חבילות ההקמה ונפתחה התיקייה ב־Cursor.

- שלב 01 — Alexey יצר והגדיר בעצמו את האפליקציה הראשונה תוך למידה של Node.js, npm, תלויות, JSX, קובצי תצורה ו־Git. אומתו npm run dev, npx tsc --noEmit, npm run build, npm run preview וה־commit הראשון. אין שאלות פתוחות בשלב ההקמה.

- שלב 02 — הוחלט לעבוד בשיטת Feature Branch Workflow. אומתו יצירת ענף פיתוח והבסיס המשותף עם `main`. הופרדו `main.tsx`, `App.tsx` ו־`sections/Hero.tsx`. נלמד המבנה המתוכנן של התיקיות; בדיקות הטיפוסים והבנייה עברו. אומתו ה־commit, המיזוג ל־`main` ומחיקת ענף הפיתוח. אין שאלות פתוחות.

- שלב 03 — Alexey תרגל Components, React Fragment, Props, Destructuring, רשימות עם `map` ו־`key`, State באמצעות `useState` ותצוגה מותנית. נוצרו `Header` ו־`SocialLink`, ונוסף לחצן היכרות נגיש ל־`Hero`. בדיקות הטיפוסים והבנייה עברו, ובדיקת התצוגה דווחה על ידי Alexey. אומתו המיזוג ומחיקת ענף הפיתוח. אין שאלות פתוחות.

- שלב 04 — Alexey תרגל Type Inference, הגדרת טיפוסים מפורשת, `type` ו־`interface`, ייבוא טיפוסים, מערכים מטופסים, Union Types, שדות אופציונליים ו־Type Narrowing. נוצרו טיפוס משותף לקישורים, מודל `Project`, קובץ נתונים, `ProjectCard` ואזור `Projects`. בדיקות הטיפוסים, הבנייה והתצוגה בדפדפן עברו. אומתו המיזוג ומחיקת ענף הפיתוח. אין שאלות פתוחות.
