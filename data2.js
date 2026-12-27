LESSONS.push(
{id:6,title:'UPDATE — ဒေတာပြင်ဆင်ခြင်း',sub:'SET နှင့် WHERE ကို သတိထားပါ',body:'<p class="lead">UPDATE က ရှိပြီးသား အတန်းတွေရဲ့ တန်ဖိုးတွေကို ပြောင်းလဲဖို့ အသုံးပြုပါတယ်။</p><h2>အခြေခံပုံစံ</h2><pre><code>UPDATE students SET score = 90 WHERE id = 1;</code></pre><h2>ကော်လံများစွာ</h2><pre><code>UPDATE students SET city = \'နေပြည်တော်\', score = 85 WHERE name = \'အောင်မျိုးမင်း\';</code></pre><div class="note warn">⚠️ WHERE မပါရင် ဇယားထဲက အတန်းအားလုံး ပြောင်းသွားပါမယ်။ သတိထားပါ။</div>'},
{id:7,title:'DELETE — ဒေတာဖျက်ခြင်း',sub:'WHERE ၏ အရေးပါမှု',body:'<p class="lead">DELETE FROM က ဇယားထဲက အတန်းတွေကို ဖျက်ဖို့ အသုံးပြုပါတယ်။</p><h2>အခြေခံပုံစံ</h2><pre><code>DELETE FROM students WHERE id = 5;</code></pre><div class="note warn">⚠️ WHERE မပါရင် အတန်းအားလုံး ဖျက်သွားပါမယ်။</div><h2>DELETE နှင့် TRUNCATE</h2><ul><li>DELETE — WHERE သုံးနိုင်သည်</li><li>TRUNCATE — အားလုံးဖျက်သည်၊ ပိုမြန်သည်</li></ul>'},
{id:8,title:'JOIN — ဇယားများ ချိတ်ဆက်ခြင်း',sub:'INNER JOIN၊ LEFT JOIN၊ RIGHT JOIN',body:'<p class="lead">JOIN က ဇယားနှစ်ခု (သို့) ပိုများတဲ့ဇယားတွေကို ဆက်စပ်ကော်လံဖြင့် ချိတ်ဆက်ပေးပါတယ်။</p><h2>INNER JOIN</h2><pre><code>SELECT s.name, c.title FROM students s INNER JOIN enrollments e ON s.id = e.student_id INNER JOIN courses c ON c.id = e.course_id;</code></pre><h2>LEFT JOIN</h2><pre><code>SELECT s.name, e.course_id FROM students s LEFT JOIN enrollments e ON s.id = e.student_id;</code></pre><div class="note">📌 JOIN လုပ်တဲ့အခါ ON နောက်မှာ ချိတ်ဆက်မယ့် ကော်လံနှစ်ခုကို ရေးရပါတယ်။</div>'},
{id:9,title:'GROUP BY နှင့် Aggregate Functions',sub:'COUNT၊ SUM၊ AVG၊ MIN၊ MAX၊ HAVING',body:'<p class="lead">Aggregate Function ဆိုတာ အတန်းများစွာရဲ့ တန်ဖိုးတွေကို ပေါင်းစပ်တွက်ချက်ပေးတဲ့ function ဖြစ်ပါတယ်။</p><h2>Functions များ</h2><ul><li>COUNT() — အရေအတွက်</li><li>SUM() — စုစုပေါင်း</li><li>AVG() — ပျမ်းမျှ</li><li>MIN() / MAX()</li></ul><pre><code>SELECT COUNT(*) AS total FROM students; SELECT AVG(score) AS avg_score FROM students;</code></pre><h2>GROUP BY</h2><pre><code>SELECT city, COUNT(*) AS students FROM students GROUP BY city;</code></pre><h2>HAVING</h2><pre><code>SELECT city, AVG(score) AS avg_score FROM students GROUP BY city HAVING AVG(score) &gt; 80;</code></pre>'},
{id:10,title:'CREATE TABLE နှင့် Database',sub:'ဇယားဖန်တီးခြင်း၊ Data Types၊ ALTER/DROP',body:'<p class="lead">ဒီသင်ခန်းစာမှာ ဇယားတွေကို ဖန်တီးခြင်း၊ ပြင်ဆင်ခြင်း၊ ဖျက်ခြင်းတို့ကို လေ့လာပါမယ်။</p><h2>Database ဖန်တီးခြင်း</h2><pre><code>CREATE DATABASE school_db; USE school_db;</code></pre><h2>Table ဖန်တီးခြင်း</h2><pre><code>CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, age INTEGER, city TEXT, score INTEGER DEFAULT 0);</code></pre><h2>Data Types</h2><ul><li>INTEGER — ကိန်းပြည့်</li><li>TEXT / VARCHAR — စာသား</li><li>REAL / DECIMAL — ဒသမ</li><li>DATE / DATETIME — ရက်စွဲ</li></ul><h2>ALTER / DROP</h2><pre><code>ALTER TABLE students ADD email TEXT; DROP TABLE students;</code></pre>'}
);
var WEBSITES=[
{icon:'🏛',name:'DB-Engines Ranking',url:'https://db-engines.com/en/ranking',desc:'Database အဆင့်သတ်မှတ်ချက်'},
{icon:'🪶',name:'SQLite',url:'https://www.sqlite.org/',desc:'အပေါ့ပါးဆုံး Database'},
{icon:'🐬',name:'MySQL',url:'https://www.mysql.com/',desc:'အသုံးအများဆုံး Open Source'},
{icon:'🐘',name:'PostgreSQL',url:'https://www.postgresql.org/',desc:'အင်္ဂါရပ်ပြည့်စုံ RDBMS'},
{icon:'📚',name:'W3Schools SQL',url:'https://www.w3schools.com/sql/',desc:'SQL သင်ခန်းစာများ'},
{icon:'🎓',name:'SQLBolt',url:'https://sqlbolt.com/',desc:'Interactive SQL သင်ခန်းစာ'},
{icon:'🧪',name:'DB Fiddle',url:'https://www.db-fiddle.com/',desc:'SQL အွန်လိုင်းစမ်းရန်'}
];
var EXAMPLES=[
{cat:'အခြေခံ SELECT',items:[
{q:'ဇယားတစ်ခုလုံး',sql:'SELECT * FROM students;'},
{q:'ကော်လံတစ်ချို့',sql:'SELECT name, age FROM students;'},
{q:'DISTINCT',sql:'SELECT DISTINCT city FROM students;'}]},
{cat:'WHERE',items:[
{q:'ရမှတ် ၈၀ အထက်',sql:'SELECT * FROM students WHERE score >= 80;'},
{q:'IN',sql:"SELECT * FROM students WHERE city IN ('ရန်ကုန်','မန္တလေး');"},
{q:'LIKE',sql:"SELECT * FROM students WHERE name LIKE 'အ%';"}]},
{cat:'ORDER BY',items:[
{q:'ကြီးစဉ်ငယ်လိုက်',sql:'SELECT name, score FROM students ORDER BY score DESC;'},
{q:'ထိပ်ဆုံး ၅',sql:'SELECT name, score FROM students ORDER BY score DESC LIMIT 5;'}]},
{cat:'Aggregate',items:[
{q:'COUNT',sql:'SELECT COUNT(*) AS total FROM students;'},
{q:'AVG',sql:'SELECT AVG(score) AS avg_score FROM students;'},
{q:'GROUP BY',sql:'SELECT city, COUNT(*) FROM students GROUP BY city;'},
{q:'HAVING',sql:'SELECT city, AVG(score) FROM students GROUP BY city HAVING AVG(score) > 80;'}]},
{cat:'JOIN',items:[
{q:'INNER JOIN',sql:'SELECT s.name, c.title FROM students s JOIN enrollments e ON s.id = e.student_id JOIN courses c ON c.id = e.course_id;'},
{q:'LEFT JOIN',sql:'SELECT s.name, e.course_id FROM students s LEFT JOIN enrollments e ON s.id = e.student_id;'}]}
];
