// Nội dung câu hỏi, đáp án và ghi chú. Sửa chữ trong dấu ngoặc kép là được.
const QUIZ = {
 "review": {
  "Process": "Processes worksheet (Unit 13)",
  "Format": "phần format bài thi IELTS Writing",
  "Dynamic 01": "Dynamic 01 worksheet",
  "Dynamic 02": "Dynamic 02 worksheet",
  "Cause–Effect": "Cause–Effect worksheet",
  "Cause–Solution": "Cause–Problem worksheet (Unit 20: Tourism)"
 },
 "title": "Writing Midterm Revision",
 "charts": {
  "c1": {
   "title": "Chart 1. Visitors to the Mind Space library, 2015–2027",
   "unit": "",
   "x": [
    2015,
    2017,
    2019,
    2021,
    2023,
    2025,
    2027
   ],
   "forecastFrom": 2023,
   "max": 240,
   "step": 50,
   "series": [
    {
     "name": "Visitors",
     "v": [
      100,
      120,
      200,
      80,
      110,
      130,
      160
     ]
    }
   ]
  },
  "c2": {
   "title": "Chart 2. How people in Zeeland travel to work (%), 2020–2024",
   "unit": "%",
   "x": [
    2020,
    2021,
    2022,
    2023,
    2024
   ],
   "max": 60,
   "step": 10,
   "series": [
    {
     "name": "Bus",
     "v": [
      40,
      42,
      45,
      48,
      50
     ]
    },
    {
     "name": "Bike",
     "v": [
      12,
      15,
      19,
      22,
      25
     ]
    },
    {
     "name": "Car",
     "v": [
      30,
      26,
      22,
      18,
      15
     ]
    },
    {
     "name": "Walking",
     "v": [
      18,
      17,
      14,
      12,
      10
     ]
    }
   ]
  },
  "c3": {
   "title": "Chart 3. Number of students in three Mind Space clubs, 2020–2024",
   "unit": "",
   "x": [
    2020,
    2021,
    2022,
    2023,
    2024
   ],
   "max": 60,
   "step": 10,
   "series": [
    {
     "name": "Writing",
     "v": [
      30,
      36,
      38,
      48,
      55
     ]
    },
    {
     "name": "Speaking",
     "v": [
      22,
      30,
      42,
      44,
      49
     ]
    },
    {
     "name": "Reading",
     "v": [
      10,
      14,
      18,
      22,
      28
     ]
    }
   ]
  },
  "c4": {
   "title": "Chart 4. Sources of electricity in Zeeland (%), 2018–2024",
   "unit": "%",
   "x": [
    2018,
    2020,
    2022,
    2024
   ],
   "max": 50,
   "step": 10,
   "series": [
    {
     "name": "Coal",
     "v": [
      40,
      40,
      40,
      40
     ]
    },
    {
     "name": "Solar",
     "v": [
      10,
      16,
      24,
      30
     ]
    },
    {
     "name": "Gas",
     "v": [
      35,
      30,
      24,
      20
     ]
    },
    {
     "name": "Wind",
     "v": [
      15,
      14,
      12,
      10
     ]
    }
   ]
  }
 },
 "parts": [
  {
   "title": "Dynamic 1",
   "qs": [
    {
     "n": 1,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "The number of visitors ______ from 120 in 2017 to 200 in 2019.",
     "o": [
      "rose sharply",
      "rose sharp",
      "sharp rose",
      "was rise sharply"
     ],
     "a": 0,
     "why": "Động từ + trạng từ (verb + adverb): rose sharply.",
     "no": {
      "1": "“sharp” là tính từ. Sau động từ phải dùng trạng từ: sharply.",
      "2": "Tính từ không đứng trước động từ để bổ nghĩa cho nó.",
      "3": "Không dùng “was” với rise. Quá khứ của rise là rose."
     },
     "fix": false,
     "old": 9
    },
    {
     "n": 2,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "From 2015 to 2017, there was a ______ in the number of visitors.",
     "o": [
      "slightly rise",
      "slight rose",
      "slightly rose",
      "slight rise"
     ],
     "a": 3,
     "why": "a + tính từ + danh từ: a slight rise.",
     "no": {
      "0": "“slightly” là trạng từ. Trước danh từ phải dùng tính từ: slight.",
      "1": "“rose” là động từ. Sau “a” cần danh từ: rise.",
      "2": "Sau “there was a” không dùng trạng từ + động từ."
     },
     "fix": false,
     "old": 11
    },
    {
     "n": 3,
     "k": "W",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Write ONE word (4 letters).\nThe number of visitors reached a p _ _ _ of 200 in 2019.",
     "acc": [
      "peak"
     ],
     "why": "reach a peak of + số = đạt mức cao nhất.",
     "tip": "Mức thấp nhất là “a low”.",
     "comma": false,
     "old": 10
    },
    {
     "n": 4,
     "k": "W",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Write ONE word (3 letters).\nIn 2021, the number of visitors hit a l _ _ of 80.",
     "acc": [
      "low"
     ],
     "why": "hit a low of + số = chạm mức thấp nhất.",
     "tip": "Mức cao nhất là “a peak”.",
     "comma": false,
     "old": 12
    },
    {
     "n": 5,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "There was a big increase to 200 in 2019, followed by ______ to 80 in 2021.",
     "o": [
      "dropped sharply",
      "a sharp drop",
      "it dropped sharply",
      "sharply dropping"
     ],
     "a": 1,
     "why": "followed by + cụm danh từ: a sharp drop.",
     "no": {
      "0": "“dropped” là động từ, ở đây cần danh từ.",
      "2": "“it dropped” là một mệnh đề, ở đây cần danh từ.",
      "3": "Cần tính từ + danh từ: a sharp drop."
     },
     "fix": false,
     "old": 14
    },
    {
     "n": 6,
     "k": "W",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Write the correct form of the verb.\nAfter ______ (rise) to 200 in 2019, the number of visitors dropped to 80 in 2021.",
     "acc": [
      "rising"
     ],
     "why": "After + V-ing: After rising.",
     "tip": "Không viết “After rose” hay “After rise”.",
     "comma": false,
     "old": 13
    },
    {
     "n": 7,
     "k": "S",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Correct ONE mistake. Rewrite the whole sentence.\nThe number of visitors rose to 200 in 2019 before dropped to 80 in 2021.",
     "acc": [
      "The number of visitors rose to 200 in 2019 before dropping to 80 in 2021.",
      "The number of visitors rose to 200 in 2019 before falling to 80 in 2021.",
      "The number of visitors rose to 200 in 2019 before it dropped to 80 in 2021.",
      "The number of visitors rose to 200 in 2019 before it fell to 80 in 2021."
     ],
     "why": "before + V-ing (before dropping) hoặc before + S + V (before it dropped). Viết theo thứ tự thời gian: 2019 trước, 2021 sau.",
     "tip": "Không viết “before dropped” vì động từ này không có chủ ngữ.",
     "comma": false,
     "old": 15
    },
    {
     "n": 8,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Question: The line graph shows the number of visitors to the Mind Space library from 2015 to 2023, with predictions to 2027.\nWhich is the best introduction?",
     "o": [
      "The line graph shows the number of visitors to the Mind Space library from 2015 to 2023, with predictions to 2027.",
      "The given graph illustrate how many people visited the Mind Space library between 2015 to 2023, with forecasts to 2027.",
      "The given graph illustrates how many people visited the Mind Space library between 2015 and 2023, with future forecasts to 2027.",
      "The given graph illustrates how much people visited the Mind Space library between 2015 and 2023, with future forecasts to 2027."
     ],
     "a": 2,
     "why": "Phải paraphrase đề bài: shows → illustrates; the number of visitors → how many people visited; from … to → between … and.",
     "no": {
      "0": "Câu này chép nguyên đề bài.",
      "1": "Phải là The graph illustrates (có -s), và between 2015 and 2023.",
      "3": "People đếm được nên dùng “how many”."
     },
     "fix": false,
     "old": 16
    },
    {
     "n": 9,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "It is forecast that the number of visitors ______ 160 by 2027.",
     "o": [
      "will reach",
      "will reaches",
      "to reach",
      "reached"
     ],
     "a": 0,
     "why": "It is forecast that + S + will + V nguyên mẫu.",
     "no": {
      "1": "Sau “will” dùng động từ nguyên mẫu: reach.",
      "2": "“to reach” đi với cấu trúc khác: S + is forecast + to reach.",
      "3": "2027 là dự đoán nên không dùng quá khứ."
     },
     "fix": false,
     "old": 18
    },
    {
     "n": 10,
     "k": "S",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Write a full sentence. Use all the words. Begin with: The number of visitors is …\nthe number of visitors / predict / rise / 160 / 2027",
     "acc": [
      "The number of visitors is predicted to rise to 160 by 2027.",
      "The number of visitors is predicted to rise to 160 in 2027."
     ],
     "why": "Dự đoán tương lai: S + is predicted + to + V. Trước số liệu cuối dùng “rise to”.",
     "tip": "Không viết “is predicted rise” hay “rise 160”.",
     "comma": false,
     "old": 17
    }
   ]
  },
  {
   "title": "Dynamic 2",
   "qs": [
    {
     "n": 11,
     "k": "M",
     "src": "Dynamic 02",
     "chart": null,
     "q": "Which phrase is correct?",
     "o": [
      "the amount of students",
      "the amount of paper",
      "the number of money",
      "the percent of students"
     ],
     "a": 1,
     "why": "the amount of + danh từ không đếm được: paper.",
     "no": {
      "0": "Students đếm được: the number of students.",
      "2": "Money không đếm được: the amount of money.",
      "3": "Phải viết: the percentage of students."
     },
     "fix": false,
     "old": 19
    },
    {
     "n": 12,
     "k": "W",
     "src": "Dynamic 01",
     "chart": null,
     "q": "Write ONE word (10 letters).\nTicket sales went up, down, up and down all year. They f _ _ _ _ _ _ _ _ _ between 20 and 60.",
     "acc": [
      "fluctuated"
     ],
     "why": "fluctuate = dao động, lên xuống nhiều lần. Số liệu quá khứ nên viết fluctuated.",
     "tip": "Đừng quên -ed khi viết về quá khứ.",
     "comma": false,
     "old": 20
    },
    {
     "n": 13,
     "k": "M",
     "src": "Dynamic 02",
     "chart": null,
     "q": "Foreign tourists, ______ made up 45% of all visitors, came mainly in summer.",
     "o": [
      "who",
      "which",
      "that",
      "they"
     ],
     "a": 0,
     "why": "Tourists là người nên dùng who.",
     "no": {
      "1": "“which” dùng cho vật.",
      "2": "Sau dấu phẩy không dùng “that”.",
      "3": "“they” tạo thêm một mệnh đề chính. Ở đây cần đại từ quan hệ."
     },
     "fix": false,
     "old": 22
    },
    {
     "n": 14,
     "k": "M",
     "src": "Dynamic 02",
     "chart": "c2",
     "q": "Which sentence is correct?",
     "o": [
      "The percentage of car users fell steadily reached 15% in 2024.",
      "The percentage of car users, that fell steadily, reached 15% in 2024.",
      "The percentage of car users, which it fell steadily, reached 15% in 2024.",
      "The percentage of car users, which fell steadily, reached 15% in 2024."
     ],
     "a": 3,
     "why": "Cụm danh từ + , which + V, … Mỗi mệnh đề chỉ có một động từ chính.",
     "no": {
      "0": "Lỗi Double Verb: fell … reached (S V V).",
      "1": "Sau dấu phẩy không dùng “that”, phải dùng “which”.",
      "2": "“which” đã là chủ ngữ rồi nên phải bỏ “it”."
     },
     "fix": false,
     "old": 21
    },
    {
     "n": 15,
     "k": "S",
     "src": "Dynamic 02",
     "chart": "c2",
     "q": "Correct ONE mistake. Rewrite the whole sentence.\nThe percentage of car users fall from 30% in 2020 to 15% in 2024.",
     "acc": [
      "The percentage of car users fell from 30% in 2020 to 15% in 2024.",
      "The percentage of car users dropped from 30% in 2020 to 15% in 2024.",
      "The percentage of car users decreased from 30% in 2020 to 15% in 2024.",
      "The percentage of car users declined from 30% in 2020 to 15% in 2024."
     ],
     "why": "2020–2024 là quá khứ nên dùng thì quá khứ đơn: fall → fell.",
     "tip": "Không có từ “falled”.",
     "comma": false,
     "old": 23
    },
    {
     "n": 16,
     "k": "S",
     "src": "Dynamic 02",
     "chart": "c2",
     "q": "Join the two sentences. Use “, which”.\nThe percentage of bus users rose steadily. It was always the highest.",
     "acc": [
      "The percentage of bus users, which rose steadily, was always the highest.",
      "The percentage of bus users, which was always the highest, rose steadily."
     ],
     "why": "Đặt “, which + V” ngay sau cụm danh từ mà nó thay thế. Cần 2 dấu phẩy và phải bỏ “It”.",
     "tip": "Không đặt “which” sau động từ: “rose steadily, which …” là sai ở đây.",
     "comma": true,
     "old": 24
    },
    {
     "n": 17,
     "k": "M",
     "src": "Dynamic 02",
     "chart": "c2",
     "q": "Look at Chart 2. Which overview is the best?",
     "o": [
      "Overall, the percentage of bus users rose from 40% to 50%, while the percentage of car users fell from 30% to 15%.",
      "In conclusion, there was an increase in the percentage of bus and bike users, while the opposite was true for car users and walkers.",
      "Overall, there was an increase in the percentage of bus and bike users, while the opposite was true for car users and walkers.",
      "Overall, there was an increase in the percentage of people using all four types of transport."
     ],
     "a": 2,
     "why": "Pattern 2: có nhóm tăng, có nhóm giảm. Dùng “while the opposite was true for …”.",
     "no": {
      "0": "Overview không ghi số liệu chi tiết.",
      "1": "Overview mở đầu bằng “Overall”, không dùng “In conclusion”.",
      "3": "Chỉ có bus và bike tăng. Car và walking giảm."
     },
     "fix": false,
     "old": 25
    },
    {
     "n": 18,
     "k": "M",
     "src": "Dynamic 02",
     "chart": "c3",
     "q": "Look at Chart 3. Complete the overview:\nIn addition, the figure for the Writing Club was ______ the highest over the period.",
     "o": [
      "generally",
      "always",
      "never",
      "remaining"
     ],
     "a": 0,
     "why": "Năm 2022, đường Speaking nằm trên đường Writing, nên dùng generally (nhìn chung).",
     "no": {
      "1": "Chỉ dùng “always” khi không có đường nào cắt qua nó.",
      "2": "Writing cao nhất ở 4 trong 5 năm, nên không dùng “never”.",
      "3": "“remaining” nghĩa là “còn lại”: the remaining clubs."
     },
     "fix": false,
     "old": 26
    },
    {
     "n": 19,
     "k": "S",
     "src": "Dynamic 02",
     "chart": "c3",
     "q": "Look at Chart 3. Write the first sentence of the overview. Use all the words.\nOverall / there / be / an increase / the number of students / all three clubs",
     "acc": [
      "Overall, there was an increase in the number of students in all three clubs."
     ],
     "why": "Pattern 1: tất cả các nhóm có cùng xu hướng. Viết: Overall, there was an increase in …",
     "tip": "Số liệu quá khứ dùng “was”, và sau “an increase” dùng “in”.",
     "comma": false,
     "old": 27
    },
    {
     "n": 20,
     "k": "M",
     "src": "Dynamic 02",
     "chart": "c4",
     "q": "Look at Chart 4. Which overview is the best?",
     "o": [
      "Overall, there was an increase in the percentage of electricity from all four sources.",
      "Overall, except the figure for coal, which remained stable, the remaining sources changed considerably.",
      "Overall, the figure for coal was 40% every year, and solar power rose from 10% to 30%.",
      "Overall, there was a decrease in the figure for coal, while the opposite was true for the remaining sources."
     ],
     "a": 1,
     "why": "Pattern 3: một nhóm giữ nguyên, các nhóm còn lại thay đổi. Dùng “except …, which remained stable, …”.",
     "no": {
      "0": "Chỉ có solar tăng.",
      "2": "Overview không ghi số liệu chi tiết.",
      "3": "Coal không giảm, vẫn giữ ở mức 40%."
     },
     "fix": false,
     "old": 28
    }
   ]
  },
  {
   "title": "Cause–Effect",
   "qs": [
    {
     "n": 21,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "How long is the whole IELTS Writing test?",
     "o": [
      "40 minutes",
      "50 minutes",
      "60 minutes",
      "90 minutes"
     ],
     "a": 2,
     "why": "Em có tổng cộng 60 phút cho cả 2 task.",
     "no": {
      "0": "40 phút chỉ là thời gian nên dành cho Task 2.",
      "1": "Tổng thời gian là 60 phút.",
      "3": "Tổng thời gian là 60 phút."
     },
     "fix": true,
     "old": 2
    },
    {
     "n": 22,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "How should you divide your time?",
     "o": [
      "Task 1: 20 minutes – Task 2: 40 minutes",
      "Task 1: 30 minutes – Task 2: 30 minutes",
      "Task 1: 40 minutes – Task 2: 20 minutes",
      "Task 1: 15 minutes – Task 2: 45 minutes"
     ],
     "a": 0,
     "why": "Task 2 dài hơn và nhiều điểm hơn nên cần nhiều thời gian hơn: 20 + 40 = 60 phút.",
     "no": {
      "1": "Task 2 cần nhiều thời gian hơn Task 1.",
      "2": "Bị ngược: 40 phút là cho Task 2.",
      "3": "15 phút là quá ít cho Task 1."
     },
     "fix": false,
     "old": 3
    },
    {
     "n": 23,
     "k": "W",
     "src": "Format",
     "chart": null,
     "q": "Write a number.\nYou should write at least ______ words for Task 2.",
     "acc": [
      "250",
      "250 words"
     ],
     "why": "Task 2 cần viết tối thiểu 250 từ.",
     "tip": "150 từ là của Task 1.",
     "comma": false,
     "old": 5
    },
    {
     "n": 24,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "Which Task 2 structure is common and easy to follow?",
     "o": [
      "Introduction – Overview – Body 1 – Body 2",
      "Introduction – Body 1 – Conclusion – Body 2",
      "Introduction – Body 1 – Body 2 – Conclusion",
      "Overview – Body 1 – Body 2 – Conclusion"
     ],
     "a": 2,
     "why": "Task 2 gồm Introduction, Body 1, Body 2, Conclusion.",
     "no": {
      "0": "Đây là bố cục của Task 1.",
      "1": "Conclusion phải là đoạn cuối cùng.",
      "3": "Task 2 mở đầu bằng Introduction, không có Overview."
     },
     "fix": false,
     "old": 8
    },
    {
     "n": 25,
     "k": "M",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Homework is part of high school students’ life. Some people think that students get too much homework nowadays. Why do you think students get more homework now than before, and what are the possible results of this?\nWhat type of essay is this?",
     "o": [
      "Agree or Disagree",
      "Discuss both views",
      "Cause and Solution",
      "Cause and Effect"
     ],
     "a": 3,
     "why": "“Why …?” hỏi nguyên nhân (causes). “What are the possible results?” hỏi kết quả (effects).",
     "no": {
      "0": "Đề không hỏi em đồng ý hay không đồng ý.",
      "1": "Đề không yêu cầu bàn luận hai quan điểm.",
      "2": "Đề hỏi kết quả, không hỏi giải pháp."
     },
     "fix": false,
     "old": 29
    },
    {
     "n": 26,
     "k": "M",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Topic: exam pressure. Which sentence is the thesis statement?",
     "o": [
      "Exam pressure is a common problem for teenagers today.",
      "There are two main reasons why students feel so worried.",
      "This essay will explain the causes of exam pressure and its effects on students.",
      "In conclusion, exam pressure can damage students’ health."
     ],
     "a": 2,
     "why": "Thesis statement cho biết cả bài viết sẽ nói về điều gì.",
     "no": {
      "0": "Đây là câu dẫn vào chủ đề (background).",
      "1": "Đây là topic sentence của Body 1.",
      "3": "Đây là câu của phần Conclusion."
     },
     "fix": false,
     "old": 30
    },
    {
     "n": 27,
     "k": "M",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Many students are ______ a lot of pressure from their parents.",
     "o": [
      "under",
      "in",
      "on",
      "with"
     ],
     "a": 0,
     "why": "Học thuộc cụm: be under pressure = chịu áp lực.",
     "no": {
      "1": "Không dùng “in pressure”.",
      "2": "Không dùng “on pressure”.",
      "3": "Không dùng “with pressure”."
     },
     "fix": false,
     "old": 31
    },
    {
     "n": 28,
     "k": "W",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Write ONE word (8 letters).\nLan cannot sleep well at night. She has i _ _ _ _ _ _ _ .",
     "acc": [
      "insomnia"
     ],
     "why": "insomnia = chứng mất ngủ.",
     "tip": "Kiểm tra lại chính tả: in-som-ni-a.",
     "comma": false,
     "old": 32
    },
    {
     "n": 29,
     "k": "S",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Correct ONE mistake. Rewrite the whole sentence.\nMany teenagers feel anxious because of they have too many exams.",
     "acc": [
      "Many teenagers feel anxious because they have too many exams.",
      "Many teenagers feel anxious because of having too many exams.",
      "Many teenagers feel anxious because of too many exams."
     ],
     "why": "because + S + V. because of + danh từ / V-ing.",
     "tip": "“they have” là S + V nên không dùng “because of”.",
     "comma": false,
     "old": 33
    },
    {
     "n": 30,
     "k": "S",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Write a full sentence in the present simple. Use “lead to”.\na heavy workload / stress",
     "acc": [
      "A heavy workload leads to stress.",
      "A heavy workload can lead to stress.",
      "A heavy workload may lead to stress."
     ],
     "why": "Nguyên nhân + lead to + kết quả. “A heavy workload” là số ít nên viết leads.",
     "tip": "Không viết “is lead to”, và đừng quên “to”.",
     "comma": false,
     "old": 34
    }
   ]
  },
  {
   "title": "Cause–Problem",
   "qs": [
    {
     "n": 31,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "How many tasks are there in the IELTS Writing test?",
     "o": [
      "1",
      "2",
      "3",
      "4"
     ],
     "a": 1,
     "why": "IELTS Writing có 2 task: Task 1 và Task 2. Em phải làm cả hai.",
     "no": {
      "0": "Bài thi có 2 task, không phải 1.",
      "2": "Bài thi chỉ có 2 task.",
      "3": "Bài thi chỉ có 2 task."
     },
     "fix": true,
     "old": 1
    },
    {
     "n": 32,
     "k": "W",
     "src": "Format",
     "chart": null,
     "q": "Write a number.\nYou should write at least ______ words for Task 1.",
     "acc": [
      "150",
      "150 words"
     ],
     "why": "Task 1 cần viết tối thiểu 150 từ.",
     "tip": "250 từ là của Task 2.",
     "comma": false,
     "old": 4
    },
    {
     "n": 33,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "Which sentence is correct for IELTS Writing?",
     "o": [
      "It’s clear that sales increased.",
      "The figure didn’t change.",
      "There wasn’t a big difference.",
      "The figure did not change."
     ],
     "a": 3,
     "why": "Không viết tắt trong IELTS Writing. Phải viết đầy đủ: did not.",
     "no": {
      "0": "It’s → It is",
      "1": "didn’t → did not",
      "2": "wasn’t → was not"
     },
     "fix": false,
     "old": 6
    },
    {
     "n": 34,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "Which Task 1 structure is common and easy to follow?",
     "o": [
      "Introduction – Body 1 – Body 2 – Conclusion",
      "Introduction – Overview – Body 1 – Body 2",
      "Overview – Introduction – Body 1 – Conclusion",
      "Introduction – Overview – Body 1 – Conclusion"
     ],
     "a": 1,
     "why": "Task 1 gồm Introduction, Overview, Body 1, Body 2. Overview nêu các xu hướng chính.",
     "no": {
      "0": "Đây là bố cục của Task 2.",
      "2": "Introduction phải đứng đầu, và Task 1 không cần Conclusion.",
      "3": "Task 1 cần Body 2, không cần Conclusion."
     },
     "fix": false,
     "old": 7
    },
    {
     "n": 35,
     "k": "M",
     "src": "Cause–Solution",
     "chart": null,
     "q": "In a Cause–Solution essay, Body 1 gives the causes. What should Body 2 give?",
     "o": [
      "a summary of the whole essay",
      "more causes of the problem",
      "the background of the topic",
      "solutions to those causes"
     ],
     "a": 3,
     "why": "Body 1 = nguyên nhân, Body 2 = giải pháp. Mỗi giải pháp nên giải quyết một nguyên nhân.",
     "no": {
      "0": "Phần tóm tắt nằm ở Conclusion.",
      "1": "Các nguyên nhân nằm hết ở Body 1.",
      "2": "Câu dẫn vào chủ đề nằm ở Introduction."
     },
     "fix": false,
     "old": 35
    },
    {
     "n": 36,
     "k": "M",
     "src": "Cause–Solution",
     "chart": null,
     "q": "Every summer, an ______ of tourists comes to Hoi An, and the streets are too crowded.",
     "o": [
      "erosion",
      "influx",
      "effect",
      "expectation"
     ],
     "a": 1,
     "why": "an influx of tourists = lượng lớn khách du lịch đến cùng một lúc.",
     "no": {
      "0": "erosion = sự xói mòn đất đá.",
      "2": "effect = ảnh hưởng, kết quả.",
      "3": "expectation = sự kỳ vọng."
     },
     "fix": false,
     "old": 36
    },
    {
     "n": 37,
     "k": "W",
     "src": "Cause–Solution",
     "chart": null,
     "q": "Write ONE word (7 letters).\nParks should e _ _ _ _ _ _ strict rules about rubbish. (= make people follow the rules)",
     "acc": [
      "enforce"
     ],
     "why": "enforce rules = bắt mọi người tuân theo quy định.",
     "tip": "Sau “should” dùng động từ nguyên mẫu, không thêm -s.",
     "comma": false,
     "old": 37
    },
    {
     "n": 38,
     "k": "M",
     "src": "Cause–Solution",
     "chart": null,
     "q": "The damage to the beach is ______ rubbish from tourists.",
     "o": [
      "cause by",
      "because",
      "caused by",
      "causes"
     ],
     "a": 2,
     "why": "Kết quả + is caused by + nguyên nhân.",
     "no": {
      "0": "Câu bị động cần V3: caused.",
      "1": "because + S + V, nhưng “rubbish from tourists” là cụm danh từ.",
      "3": "“is causes” có hai động từ."
     },
     "fix": false,
     "old": 38
    },
    {
     "n": 39,
     "k": "W",
     "src": "Cause–Solution",
     "chart": null,
     "q": "Write the correct form of the verb.\nSpecial paths can be ______ (build) to protect the ground.",
     "acc": [
      "built"
     ],
     "why": "can be + V3/ed: can be built.",
     "tip": "Không viết “can be build”.",
     "comma": false,
     "old": 39
    },
    {
     "n": 40,
     "k": "S",
     "src": "Cause–Solution",
     "chart": null,
     "q": "Write a full sentence. Use “is to”.\none solution / limit / the number of visitors each day",
     "acc": [
      "One solution is to limit the number of visitors each day."
     ],
     "why": "One solution is to + V nguyên mẫu.",
     "tip": "Không viết “One solution is limit”.",
     "comma": false,
     "old": 40
    }
   ]
  },
  {
   "title": "Process",
   "qs": [
    {
     "n": 41,
     "k": "M",
     "src": "Process",
     "chart": null,
     "q": "Which process is natural, not man-made?",
     "o": [
      "making bread",
      "recycling cans",
      "making clothes from plastic bottles",
      "the life cycle of a salmon"
     ],
     "a": 3,
     "why": "Vòng đời cá hồi là quy trình tự nhiên. Quy trình này thường dùng câu chủ động (hatch, grow).",
     "no": {
      "0": "Con người làm bánh mì, nên đây là man-made.",
      "1": "Con người và máy móc tái chế lon, nên đây là man-made.",
      "2": "Con người và máy móc làm quần áo, nên đây là man-made."
     },
     "fix": false,
     "old": 46
    },
    {
     "n": 42,
     "k": "M",
     "src": "Process",
     "chart": null,
     "q": "In the first stage, sugar, cream and milk ______ together in a big vat.",
     "o": [
      "mix",
      "is mixed",
      "are mixed",
      "were mixed"
     ],
     "a": 2,
     "why": "Process do con người làm: dùng bị động hiện tại đơn, is/are + V3. “Sugar, cream and milk” là số nhiều nên dùng are.",
     "no": {
      "0": "Nguyên liệu không tự trộn được, nên cần câu bị động.",
      "1": "Chủ ngữ số nhiều nên dùng “are”, không dùng “is”.",
      "3": "Tả quy trình thì dùng thì hiện tại, không dùng quá khứ."
     },
     "fix": false,
     "old": 42
    },
    {
     "n": 43,
     "k": "W",
     "src": "Process",
     "chart": null,
     "q": "Write the correct form of the verb.\nAfter being ______ (freeze), the ice cream is packed into boxes.",
     "acc": [
      "frozen"
     ],
     "why": "After being + V3: After being frozen. freeze → froze → frozen.",
     "tip": "Không có từ “freezed”. “froze” là quá khứ đơn, không phải V3.",
     "comma": false,
     "old": 43
    },
    {
     "n": 44,
     "k": "S",
     "src": "Process",
     "chart": null,
     "q": "Rewrite the sentence in the passive. Start with “The mix”.\nThey heat the mix to kill bacteria.",
     "acc": [
      "The mix is heated to kill bacteria.",
      "The mix is heated to kill any bacteria.",
      "The mix is heated to kill the bacteria.",
      "The mix is heated in order to kill bacteria."
     ],
     "why": "Câu bị động: the mix (số ít) + is + V3 (heated). to + V chỉ mục đích: to kill bacteria.",
     "tip": "Bỏ “They”, và đừng quên “is”.",
     "comma": false,
     "old": 44
    },
    {
     "n": 45,
     "k": "M",
     "src": "Process",
     "chart": null,
     "q": "“The diagram shows the process of making bread.”\nWhich introduction is the best?",
     "o": [
      "The diagram illustrates how bread is made.",
      "The diagram illustrates how is bread made.",
      "The diagram illustrate how bread is made.",
      "The diagram illustrates how bread makes."
     ],
     "a": 0,
     "why": "Paraphrase đề bài: shows → illustrates; the process of making bread → how bread is made.",
     "no": {
      "1": "Sau “how” ở giữa câu không đảo ngữ: how bread is made.",
      "2": "“The diagram” là số ít nên viết illustrates (có -s).",
      "3": "Bánh mì không tự làm ra được, nên cần bị động: is made."
     },
     "fix": false,
     "old": 45
    },
    {
     "n": 46,
     "k": "M",
     "src": "Process",
     "chart": null,
     "q": "The dough ______ twice before it is baked.",
     "o": [
      "kneads",
      "is kneaded",
      "is knead",
      "is kneading"
     ],
     "a": 1,
     "why": "Bột được người nhào nên dùng bị động: is + V3 (kneaded).",
     "no": {
      "0": "Bột không tự nhào được, nên cần câu bị động.",
      "2": "Thiếu -ed. V3 của knead là kneaded.",
      "3": "“is kneading” là chủ động: bột đang nhào một thứ khác."
     },
     "fix": false,
     "old": 48
    },
    {
     "n": 47,
     "k": "W",
     "src": "Process",
     "chart": null,
     "q": "Write ONE word (7 letters).\nThe mix is whipped to p _ _ _ _ _ _ ice crystals from forming. (= stop something from happening)",
     "acc": [
      "prevent"
     ],
     "why": "prevent + something + from + V-ing = ngăn điều gì xảy ra. Sau “to” dùng động từ nguyên mẫu.",
     "tip": "Kiểm tra lại chính tả: pre-vent.",
     "comma": false,
     "old": 47
    },
    {
     "n": 48,
     "k": "S",
     "src": "Process",
     "chart": null,
     "q": "Correct ONE mistake. Rewrite the whole sentence.\nFinally, the boxes is stored in a freezer.",
     "acc": [
      "Finally, the boxes are stored in a freezer."
     ],
     "why": "“The boxes” là số nhiều nên dùng are stored.",
     "tip": "Đừng quên -d ở “stored”.",
     "comma": false,
     "old": 49
    },
    {
     "n": 49,
     "k": "M",
     "src": "Process",
     "chart": null,
     "q": "This is the LAST stage of making bread.\n______, the loaves are baked in an oven at 200°C.",
     "o": [
      "Finally",
      "First of all",
      "In the second stage",
      "At the same time"
     ],
     "a": 0,
     "why": "Finally dùng cho bước cuối cùng.",
     "no": {
      "1": "“First of all” dùng cho bước đầu tiên.",
      "2": "“In the second stage” dùng cho bước thứ hai.",
      "3": "“At the same time” dùng khi hai việc xảy ra cùng lúc."
     },
     "fix": false,
     "old": 50
    },
    {
     "n": 50,
     "k": "M",
     "src": "Process",
     "chart": null,
     "q": "The stages of making ice cream: mix → pasteurise → add flavour → freeze and whip → pack → store\nWhich overview is the best?",
     "o": [
      "Overall, the process has six key stages, begins with mixing the ingredients and ends with storing the ice cream.",
      "Overall, the process has six key stages, beginning with mixing the ingredients and ending with storing the ice cream.",
      "Overall, the ingredients are mixed, and the mix is heated to 70°C for 20 seconds.",
      "Overall, there was an increase in the amount of ice cream."
     ],
     "a": 1,
     "why": "Overview của process: số bước + bước đầu + bước cuối. Dùng beginning with + V-ing … and ending with + V-ing.",
     "no": {
      "0": "Lỗi nhiều động từ chính: has … begins … ends. Phải đổi thành beginning, ending.",
      "2": "Overview không ghi số liệu chi tiết (70°C, 20 seconds).",
      "3": "Câu này tả xu hướng của biểu đồ, không tả một quy trình."
     },
     "fix": false,
     "old": 41
    }
   ]
  }
 ]
};
