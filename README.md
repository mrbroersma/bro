# bro
Mr. Broersma's homepage and classes: https://bro.dmcsemail.org

| Folder | Class | Edit |
|---|---|---|
| `cs/` | 6th, 7th and 8th Grade CS | lessons in `cs/grades/g<N>.js` |
| `cfda/` | CFDA (high school) | lessons in `cfda/units/u<N>.js`; settings in `cfda/course.js` |
| `science/` | 8th Grade Science | `science/units/unit-<N>/materials.js` |
| `shared/` | header and toolbar on every page | |

Guide buttons go to the "All My Classes" Apps Script (CFDA, Grades 7–8) or the older scripts (most of Grade 6, Science).
Quizzes and tests are Google Forms posted in Google Classroom, not on this site.

The toolbar menus (units and lessons) come from `menu.js`. Rebuild it after adding lessons:
`node tools/build-menu.js menu.js`
