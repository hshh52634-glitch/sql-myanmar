var SCHEMA=`
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT, score INTEGER);
INSERT INTO students VALUES
 (1,'အောင်မျိုးမင်း',20,'ရန်ကုန်',85),
 (2,'ဆုမြတ်နိုး',22,'မန္တလေး',92),
 (3,'ကျော်ဇင်လတ်',19,'ရန်ကုန်',67),
 (4,'ဇင်မျိုးထွဋ်',21,'နေပြည်တော်',78),
 (5,'သူဇာထွန်း',23,'မန္တလေး',88),
 (6,'မျိုးထက်အောင်',20,'ရန်ကုန်',55),
 (7,'နန်းဆုလွင်',22,'နေပြည်တော်',95);
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT, teacher TEXT, credit INTEGER);
INSERT INTO courses VALUES
 (1,'SQL အခြေခံ','ဦးမောင်မောင်',3),
 (2,'Web Development','ဒေါ်ခင်',4),
 (3,'Python Programming','ဦးသန်း',3),
 (4,'Database Design','ဒေါ်မြင့်',2);
CREATE TABLE enrollments (student_id INTEGER, course_id INTEGER, grade TEXT);
INSERT INTO enrollments VALUES
 (1,1,'A'),(1,2,'B'),(2,1,'A'),(2,3,'A'),(3,1,'C'),
 (4,2,'B'),(5,1,'A'),(5,4,'A'),(6,1,'D'),(7,3,'A'),(7,4,'B');
`;
var TASKS=[
{id:1,title:'ဒေတာအားလုံး ရွေးထုတ်ပါ',prompt:'students ဇယားမှ ကော်လံအားလုံးကို ရွေးထုတ်ပါ။',solution:'SELECT * FROM students;'},
{id:2,title:'အခြေအနေဖြင့် ရွေးပါ',prompt:"ရန်ကုန်မြို့က ကျောင်းသားများ၏ အမည်နှင့် ရမှတ်ကို ရွေးထုတ်ပါ။",solution:"SELECT name, score FROM students WHERE city = 'ရန်ကုန်';"},
{id:3,title:'စီစဉ်ပါ',prompt:'ရမှတ် 80 နှင့်အထက် ကျောင်းသားများကို ရမှတ်ကြီးစဉ်ငယ်လိုက် စီပြပါ။',solution:'SELECT name, score FROM students WHERE score >= 80 ORDER BY score DESC;',orderMatters:true},
{id:4,title:'ရေတွက်ပါ',prompt:'ကျောင်းသား စုစုပေါင်းဦးရေကို တွက်ပါ။',solution:'SELECT COUNT(*) FROM students;'},
{id:5,title:'ပျမ်းမျှ တွက်ပါ',prompt:'ကျောင်းသားများ၏ ပျမ်းမျှအသက်ကို တွက်ပါ။',solution:'SELECT AVG(age) FROM students;'},
{id:6,title:'အုပ်စုဖွဲ့ ရေတွက်ပါ',prompt:'မြို့အလိုက် ကျောင်းသားဦးရေကို ပြပါ။',solution:'SELECT city, COUNT(*) FROM students GROUP BY city;'},
{id:7,title:'HAVING သုံးပါ',prompt:'ပျမ်းမျှရမှတ် 80 ကျော်သော မြို့များကို ပြပါ။',solution:'SELECT city, AVG(score) FROM students GROUP BY city HAVING AVG(score) > 80;'},
{id:8,title:'LIKE သုံးပါ',prompt:"အမည် 'အ' ဖြင့် စသော ကျောင်းသားများ၏ အမည်ကို ရွေးပါ။",solution:"SELECT name FROM students WHERE name LIKE 'အ%';"},
{id:9,title:'JOIN ချိတ်ပါ',prompt:'ကျောင်းသားအမည်နှင့် သူတို့တက်ရောက်သော သင်တန်းအမည်များကို ပြပါ။',solution:'SELECT s.name, c.title FROM students s JOIN enrollments e ON s.id = e.student_id JOIN courses c ON c.id = e.course_id;'},
{id:10,title:'LEFT JOIN + GROUP BY',prompt:'သင်တန်းတစ်ခုစီ၏ ကျောင်းသားဦးရေကို ပြပါ (ကျောင်းသားမရှိသော သင်တန်းလည်း ပါရမည်)။',solution:'SELECT c.title, COUNT(e.student_id) FROM courses c LEFT JOIN enrollments e ON c.id = e.course_id GROUP BY c.id;'}
];
