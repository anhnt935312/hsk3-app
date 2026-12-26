/* BÀI TẬP (chấm đúng/sai + chữa). Đáp án do máy soạn, có thể sai. */
const EX={};
/* trợ giúp soạn đề */
const M=(q,o,a,w)=>({type:"mc",q,o,a,w}),F=(q,a,w)=>({type:"fill",q,a,w}),T=(q,key,model,w)=>({type:"sent",q,key,model,w});
const MA=["A 不好意思，我的没电了。","B 我要去旅游，你呢？","C 这里不好看，我们去那边吧。","D 不好意思，我在听音乐，没听见。","E 当然。我们先坐公交车，然后换地铁。","F 除了爬山以外，别的我都不喜欢。"];
const MB=["A 总是","B 兴趣","C 锻炼","D 照相","E 鞋","F 难过"];

EX[4]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
{type:"mc",q:"飞机票我（ ）经买好了。 Chọn chữ đúng:",o:["已","己"],a:0,w:"“已经” (yǐjīng) = đã, rồi. Chữ 已 có nét cuối khép kín ở trên. Còn 己 (jǐ) hở phía trên và chỉ gặp trong 自己 (tự mình)."},
{type:"mc",q:"我自（ ）去旅游。 Chọn chữ đúng:",o:["己","已"],a:0,w:"“自己” (zìjǐ) = tự mình. Chữ cuối là 己 (hở trên). 已 chỉ dùng trong 已经."},
{type:"mc",q:"“还” trong 还有 (除了这个行李箱以外，还有别的东西吗？) đọc là gì?",o:["hái","huán"],a:0,w:"Ở đây 还 nghĩa là “còn, vẫn còn” → đọc hái. 还有 = còn có."},
{type:"mc",q:"“还” trong 还书 (我下午去学校还书。) đọc là gì?",o:["hái","huán"],a:1,w:"还书 = trả sách. 还 mang nghĩa “trả lại” → đọc huán (giống 还钱 = trả tiền)."},
{type:"mc",q:"“还” trong 还是我送你吧 đọc là gì?",o:["hái","huán"],a:0,w:"还是 (háishi) = vẫn là / hay là, nên 还 đọc hái. Câu này: “Hay là để tôi tiễn bạn.”"}
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 假期、旅游、海、草原、骑、马、羊、牛、草、地、月亮、起飞、晚点、司机、机场、接、送、宾馆、主意、干净、满意、安全、特别、一样、久。Gõ chữ Hán vào ô.",items:[
{type:"fill",q:"我喜欢（___），假期的时候我想跟朋友一起去海边。",a:["旅游"],w:"“喜欢旅游” = thích đi du lịch. Câu sau nói kỳ nghỉ muốn đi biển nên điền 旅游. (假期 là danh từ, không đứng sau 喜欢 hợp nghĩa.)"},
{type:"fill",q:"因为天气不好，飞机（___）了两个小时。",a:["晚点"],w:"飞机晚点 = máy bay bị trễ. “晚点了两个小时” = trễ hai tiếng."},
{type:"fill",q:"今天的月亮跟照片上的（___）漂亮。",a:["一样"],w:"A 跟 B 一样 + tính từ = A giống B (cùng mức) . Mặt trăng hôm nay đẹp như trong ảnh."},
{type:"fill",q:"我也想去草原上（___）马，一定非常有意思。",a:["骑"],w:"Đi ngựa là 骑马 (qí mǎ). Dùng 骑 cho các thứ cưỡi: 骑马, 骑自行车."},
{type:"fill",q:"你觉得这家（___）怎么样？",a:["宾馆"],w:"“这家” là lượng từ cho cửa hàng/khách sạn → 这家宾馆 = khách sạn này."}
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",note:"Chọn câu trả lời phù hợp nhất cho mỗi câu hỏi/câu nói.",items:[
{type:"mc",q:"11. 你的相机在哪儿？",o:["A 我还在选宾馆呢，你先休息吧。","B 您好，不好意思，让您久等了。","C 别着急，过几个月，你就什么都会了。","D 我也特别喜欢这里，下次假期我还要来。","E 当然。我们先坐公交车，然后换地铁。","F 我没带出来，一直在宾馆的房间里。"],a:5,w:"Hỏi “máy ảnh của bạn ở đâu?” → trả lời vị trí: “Mình không mang ra, cứ ở trong phòng khách sạn.”"},
{type:"mc",q:"12. 你为什么还不睡觉？",o:["A 我还在选宾馆呢，你先休息吧。","B 您好，不好意思，让您久等了。","C 别着急，过几个月，你就什么都会了。","D 我也特别喜欢这里，下次假期我还要来。","E 当然。我们先坐公交车，然后换地铁。","F 我没带出来，一直在宾馆的房间里。"],a:0,w:"Hỏi “sao chưa ngủ?” → lý do: “Mình còn đang chọn khách sạn, bạn nghỉ trước đi.” Câu này có 还 (hái) = vẫn còn."},
{type:"mc",q:"13. 欢迎您来北京，我是您的司机小王。",o:["A 我还在选宾馆呢，你先休息吧。","B 您好，不好意思，让您久等了。","C 别着急，过几个月，你就什么都会了。","D 我也特别喜欢这里，下次假期我还要来。","E 当然。我们先坐公交车，然后换地铁。","F 我没带出来，一直在宾馆的房间里。"],a:1,w:"Tài xế đón khách ở sân bay. Khách đáp lại chào và xin lỗi vì để họ chờ lâu: “让您久等了”."},
{type:"mc",q:"14. 这里真是太好玩儿了。",o:["A 我还在选宾馆呢，你先休息吧。","B 您好，不好意思，让您久等了。","C 别着急，过几个月，你就什么都会了。","D 我也特别喜欢这里，下次假期我还要来。","E 当然。我们先坐公交车，然后换地铁。","F 我没带出来，一直在宾馆的房间里。"],a:3,w:"“Ở đây vui quá!” → người kia đồng tình: “Mình cũng đặc biệt thích nơi này, kỳ nghỉ sau mình còn đến nữa.” (我也…= mình cũng…)"},
{type:"mc",q:"15. 除了“谢谢”以外，别的我一点儿都不会说。",o:["A 我还在选宾馆呢，你先休息吧。","B 您好，不好意思，让您久等了。","C 别着急，过几个月，你就什么都会了。","D 我也特别喜欢这里，下次假期我还要来。","E 当然。我们先坐公交车，然后换地铁。","F 我没带出来，一直在宾馆的房间里。"],a:2,w:"Người nói lo vì chẳng biết nói gì ngoài “谢谢”. Câu an ủi hợp nhất: “Đừng vội, vài tháng nữa bạn sẽ biết hết.”"}
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 别的 · B 一样 · C 一直 · D 一定 · E 鞋 · F 特别 (mỗi từ dùng một lần).",items:[
{type:"mc",q:"16. 小丽想去草原看月亮、吃羊肉，但是（ ）没有时间去。",o:["A 别的","B 一样","C 一直","D 一定","E 鞋","F 特别"],a:2,w:"“一直没有时间” = từ trước tới giờ vẫn luôn không có thời gian. 一直 đứng trước 没有 diễn tả suốt một khoảng thời gian."},
{type:"mc",q:"17. 我和姐姐都喜欢大海，但是妹妹跟我们不（ ），她喜欢草原。",o:["A 别的","B 一样","C 一直","D 一定","E 鞋","F 特别"],a:1,w:"“A 跟 B 不一样” = A không giống B. Em gái thích thảo nguyên, khác với hai chị em."},
{type:"mc",q:"18. 我今天不舒服，不想吃这个，还有（ ）吗？",o:["A 别的","B 一样","C 一直","D 一定","E 鞋","F 特别"],a:0,w:"“还有别的吗?” = còn cái khác không? 别的 = cái khác. Mẫu 还有……吗? hỏi còn gì nữa."},
{type:"mc",q:"19. A：你要一个人开车去旅游吗？ B：对，我一个人去，这次（ ）没问题。",o:["A 别的","B 一样","C 一直","D 一定","E 鞋","F 特别"],a:3,w:"一定 = nhất định, chắc chắn. “这次一定没问题” = lần này chắc chắn không sao."},
{type:"mc",q:"20. A：昨天住的那家宾馆很（ ），服务也很好，你觉得呢？ B：我也觉得不错。",o:["A 别的","B 一样","C 一直","D 一定","E 鞋","F 特别"],a:5,w:"很特别 = rất đặc biệt (khách sạn khác với mọi nơi, đúng tựa bài). 特别 là tính từ nên đứng sau 很."}
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
{type:"mc",q:"21. 小王要去国外旅游，但是飞机晚点了，他在机场等了六个小时，飞机才起飞。——关于小王，可以知道什么？",o:["A 要回中国","B 坐了六小时飞机","C 在机场等了六小时"],a:2,w:"Câu gốc: “他在机场等了六个小时，飞机才起飞” = anh ấy chờ ở sân bay sáu tiếng máy bay mới cất cánh. Không nói bay sáu tiếng."},
{type:"mc",q:"22. 这个假期我们去中国旅游了，除了北京以外，还去了上海和西安。——他们假期：",o:["A 去了上海","B 只去了北京","C 哪儿都没去"],a:0,w:"“除了北京以外，还去了上海和西安” = ngoài Bắc Kinh còn đi Thượng Hải và Tây An. Vậy A đúng; B sai vì không chỉ Bắc Kinh."},
{type:"mc",q:"23. （我们一家人一起旅游的时候，最大的问题就是选宾馆。我觉得住的宾馆一定要去哪儿都方便。我妻子希望房间和床都大一些，休息的时候舒服点儿。儿子和女儿说：“最重要的是宾馆的早饭要好吃。”）谁希望选一个房间大的宾馆？",o:["A 妻子","B 女儿","C 儿子"],a:0,w:"“我妻子希望房间和床都大一些” → vợ muốn phòng lớn. Con trai và con gái quan tâm bữa sáng."},
{type:"mc",q:"24. （同一段文章）儿子和女儿觉得宾馆最重要的是什么？",o:["A 舒服的床","B 大的房间","C 好吃的早饭"],a:2,w:"“最重要的是宾馆的早饭要好吃” = quan trọng nhất là bữa sáng ngon."}
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
{type:"fill",q:"25. 今天的天气太热了，咱们下午去（___）边玩吧。  (hǎi)",a:["海"],w:"海边 (hǎibiān) = bờ biển. Trời nóng nên đi biển chơi."},
{type:"fill",q:"26. 这个假期我一（___）要去草原骑马。  (dìng)",a:["定"],w:"一定 (yídìng) = nhất định. Chữ 定 có bộ 宀 (mái nhà) phía trên."},
{type:"fill",q:"27. 昨天住的那家宾馆很特（___），服务也很好。  (bié)",a:["别"],w:"特别 (tèbié) = đặc biệt. Chữ 别 gồm 另 + 刂 (dao)."}
]},
{t:"7. Đặt câu với từ cho sẵn",note:"Tự viết một câu có chứa từ yêu cầu. App chỉ kiểm tra bạn có dùng đúng từ đó không; đọc câu mẫu để so sánh. Đây là câu mẫu máy soạn, không phải đáp án duy nhất.",items:[
{type:"sent",q:"28. (Hình: ông bà và em bé chơi thả diều trên bãi cỏ) Dùng 特别 đặt câu.",key:"特别",model:"公园里的风景特别漂亮，他们玩得特别开心。",w:"特别 đứng trước tính từ/động từ tâm lý: 特别 + 漂亮/开心/喜欢."},
{type:"sent",q:"29. (Hình: một người ngủ trên máy bay) Dùng 一直 đặt câu.",key:"一直",model:"他在飞机上一直在睡觉。",w:"一直 + động từ: làm liên tục suốt. Ví dụ 一直睡觉 = ngủ suốt."},
{type:"sent",q:"30. (Hình: hai người xem bản đồ) Dùng 先 đặt câu.",key:"先",model:"我们先看看地图，再决定去哪儿。",w:"先……，再/然后…… = trước làm…, sau đó làm…. 先 đứng trước động từ."}
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 先 · B 久 · C 刻 · D 满意 · E 特别. Nhóm 2 (6-10): A 一直 · B 一样 · C 一定 · D 欢迎 · E 别的.",items:[
{type:"mc",q:"1. 已经八点一（ ）了，快起床吧。",o:["A 先","B 久","C 刻","D 满意","E 特别"],a:2,w:"一刻 = 15 phút. 八点一刻 = 8 giờ 15."},
{type:"mc",q:"2. 飞机晚点了，小李在机场等了很（ ）。",o:["A 先","B 久","C 刻","D 满意","E 特别"],a:1,w:"等了很久 = chờ rất lâu. 久 (jiǔ) = lâu."},
{type:"mc",q:"3. 我（ ）打车过去，你们可以慢慢走过去。",o:["A 先","B 久","C 刻","D 满意","E 特别"],a:0,w:"我先打车过去 = tôi đi taxi tới trước. 先 đứng trước động từ, hợp với “các bạn cứ từ từ đi sau”."},
{type:"mc",q:"4. 我对这里的服务非常（ ），下次还会再来。",o:["A 先","B 久","C 刻","D 满意","E 特别"],a:3,w:"对……满意 = hài lòng với…. Có 对 phía trước nên dùng 满意."},
{type:"mc",q:"5. 我们这次在草原上住的宾馆很（ ），跟别的都不一样。",o:["A 先","B 久","C 刻","D 满意","E 特别"],a:4,w:"很特别 = rất đặc biệt, hợp với vế sau “khác hẳn những nơi khác”."},
{type:"mc",q:"6. A：草原真是太漂亮了，跟我想的（ ）。 B：我觉得草原比我想的更漂亮。",o:["A 一直","B 一样","C 一定","D 欢迎","E 别的"],a:1,w:"跟我想的一样 = giống như tôi nghĩ. Người B nói “còn đẹp hơn tôi nghĩ”."},
{type:"mc",q:"7. A：我们搬家了，（ ）你来我们的新家玩。 B：好啊，有时间我一定去。",o:["A 一直","B 一样","C 一定","D 欢迎","E 别的"],a:3,w:"欢迎你来……玩 = hoan nghênh bạn đến chơi. Dùng mời khách đến nhà."},
{type:"mc",q:"8. A：除了要买几个纸箱，还买（ ）东西吗？ B：没有了，谢谢你帮我买。",o:["A 一直","B 一样","C 一定","D 欢迎","E 别的"],a:4,w:"还买别的东西吗 = còn mua đồ khác nữa không. 别的 + 东西."},
{type:"mc",q:"9. A：喂，小李，这边天气不好，我们还没起飞呢。 B：没关系，我会（ ）在机场等您。",o:["A 一直","B 一样","C 一定","D 欢迎","E 别的"],a:0,w:"一直在机场等您 = cứ chờ ở sân bay suốt (cho tới khi anh đến)."},
{type:"mc",q:"10. A：行李准备好了，你看看还需要带什么东西？ B：（ ）别忘了带护照。",o:["A 一直","B 一样","C 一定","D 欢迎","E 别的"],a:2,w:"一定别忘了 = nhất định đừng quên. 一定 nhấn mạnh lời dặn."}
]}
];

EX[5]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("今天是一个大（ ）天。 Chọn chữ đúng:",["晴","情"],0,"“晴天” = trời nắng. 晴 có bộ 日 (mặt trời) bên trái. 情 có bộ 忄 (tâm) bên trái, nghĩa là tình cảm."),
M("这个服务员很热（ ）。 Chọn chữ đúng:",["情","晴"],0,"“热情” = nhiệt tình. 情 có bộ 忄 (tâm/lòng): chuyện của tình cảm. Nhớ: 日 → 晴天, 忄 → 热情."),
M("“乐”trong 快乐 đọc là gì?",["lè","yuè"],0,"快乐 (kuàilè) = vui vẻ, 乐 đọc lè. Câu: 她看起来快乐得很。"),
M("“乐”trong 音乐 đọc là gì?",["lè","yuè"],1,"音乐 (yīnyuè) = âm nhạc, 乐 đọc yuè. Tương tự 音乐会 (yīnyuèhuì) = buổi hòa nhạc.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 爬、山、锻炼、运动、音乐、音乐会、电视、电影、照、照片、拍照、照相、相机、信、邮件、电话、写、收到、打、封。Gõ chữ Hán vào ô.",items:[
F("（___）没电了，只能用手机拍照了。",["相机"],"Không có điện nên chỉ dùng điện thoại chụp ảnh → thứ hết pin ở đây là 相机 (máy ảnh)."),
F("今天天气好，我们一起去（___）山吧。",["爬"],"Leo núi là 爬山 (pá shān). 爬 = leo, trèo."),
F("外面出太阳了，我出去（___）几张照片。",["拍"],"拍照片 = chụp ảnh (拍 + 照片). 拍 là động từ “chụp, vỗ”. Cũng nói 拍张照."),
F("你喜欢听音乐吗？我有两张（___）的票。",["音乐会"],"Vé thì là vé của buổi hòa nhạc: 音乐会的票. Hỏi “thích nghe nhạc không?” rồi mời đi nghe hòa nhạc."),
F("我收到了两（___）邮件——公司的和银行的。",["封"],"Lượng từ của thư/email là 封: 一封信, 一封邮件.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 你对什么运动感兴趣？",MA,5,"Hỏi “bạn hứng thú với môn thể thao nào?” → “Ngoài leo núi ra, các môn khác tôi đều không thích.” (除了…以外 = ngoài … ra)"),
M("12. 你站在树前面，我给你拍张照。",MA,2,"Người chụp ảnh bảo đứng trước cây. Đáp lại: “Chỗ này không đẹp, mình qua bên kia đi.” (đang bàn chuyện chọn chỗ chụp)"),
M("13. 我能用你的手机打个电话吗？",MA,0,"Mượn điện thoại gọi → “Xin lỗi, điện thoại của tôi hết pin rồi.” (没电了 = hết điện/pin)"),
M("14. 终于考完了，你假期要做什么？",MA,1,"Hỏi kế hoạch kỳ nghỉ → “Tôi sẽ đi du lịch, còn bạn?”"),
M("15. 你在房间里干什么呢？我叫你好几次了。",MA,3,"Gọi nhiều lần không nghe → “Xin lỗi, mình đang nghe nhạc nên không nghe thấy.” (没听见 = không nghe thấy)")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 总是 · B 兴趣 · C 锻炼 · D 照相 · E 鞋 · F 难过 (mỗi từ dùng một lần, E 鞋 không dùng).",items:[
M("16. 假期我们要去海边玩，你有没有（ ）一起去？",MB,1,"“有没有兴趣” = có hứng thú không? 兴趣 (xìngqù) là danh từ nên đứng sau 有."),
M("17. 很久没有（ ）身体了，今天我要出去运动运动。",MB,2,"锻炼身体 (duànliàn shēntǐ) = rèn luyện thân thể. Vế sau nói đi vận động, hợp nghĩa."),
M("18. 前面走过来几个人，我去问问他们能不能帮我们（ ）。",MB,3,"帮我们照相 = giúp chúng tôi chụp ảnh. 照相 = chụp ảnh (động từ + tân ngữ), sau 帮我们 để ở cuối câu."),
M("19. A：你怎么了？看起来有点儿（ ）。 B：今天的考试我考得不太好。",MB,5,"Thi không tốt nên buồn → 难过 (nánguò) = buồn, khó chịu trong lòng."),
M("20. A：你怎么（ ）吃外卖？ B：我这几天忙得很，没有时间自己做饭。",MB,0,"总是 = luôn luôn, lúc nào cũng. “Sao bạn lúc nào cũng ăn đồ giao?” – vì bận không có thời gian nấu.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 这些大衣件件都非常好看，我都想买，但一看多少钱，就一件也不想买了。——他为什么不想买大衣？",["A 很难看","B 太贵了","C 不需要"],1,"“一看多少钱，就一件也不想买了” = vừa xem giá là chẳng muốn mua cái nào → vì đắt. Áo thì “非常好看” nên không phải A."),
M("22. 我送给小白一张音乐会的票，她收到票特别高兴。她告诉我，她对音乐非常感兴趣，明年读大学时要学音乐。——关于小白，可以知道什么？",["A 喜欢音乐","B 正在学习音乐","C 买了音乐会的票"],0,"“对音乐非常感兴趣” = rất hứng thú với âm nhạc → thích nhạc. B sai vì “明年…要学” (năm sau mới học). C sai vì vé là người kể tặng."),
M("23. （上个星期六，我和姐姐一起去爬山，还照了很多照片，有站在树下的，还有坐在地上的。我们想比较一下拍照水平，所以回到家就让妈妈在电脑上看我们的照片，妈妈觉得我照的照片比姐姐的好看，姐姐听了有点儿难过。）他和姐姐没有做什么？",["A 爬山","B 拍照","C 玩电脑"],2,"Hai chị em có leo núi (A), có chụp ảnh (B). Máy tính chỉ để mẹ xem ảnh, họ không chơi máy tính → C."),
M("24. （同一段文章）妈妈：",["A 也去爬山了","B 照了很多照片","C 觉得他照的照片好"],2,"“妈妈觉得我照的照片比姐姐的好看” = mẹ thấy ảnh của em chụp đẹp hơn → C. Người đi leo núi và chụp là hai chị em, không phải mẹ.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 你看，太（___）出来了，天气很好，咱们出去走走吧。  (yáng)",["阳"],"太阳 (tàiyáng) = mặt trời. 阳 có bộ 阝 (phụ) bên trái + 日 bên phải."),
F("26. 在这里，你可以爬（___），也可以去海里游泳。  (shān)",["山"],"爬山 = leo núi. 山 là hình ba ngọn núi."),
F("27. 今天我（___）到了姐姐的邮件，她告诉了我很多大学里的事情。  (shōu)",["收"],"收到 (shōudào) = nhận được. 收到邮件 = nhận được email.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: hai người chạy bộ trong công viên mùa thu) Dùng 锻炼 đặt câu.","锻炼","他们每天早上在公园里锻炼身体。","锻炼身体 = rèn luyện sức khỏe. Thường đi với 身体."),
T("29. (Hình: đám đông xem hòa nhạc, vỗ tay) Dùng 结束 đặt câu.","结束","音乐会结束了，大家都很开心。","结束 = kết thúc. Mẫu: 会/课/电影 + 结束了."),
T("30. (Hình: cô gái chụp ảnh tháp Eiffel) Dùng 拍照 đặt câu.","拍照","她在铁塔前面拍照。","拍照 = chụp ảnh. Có thể tách: 拍张照.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 照 · B 干 · C 水平 · D 难看 · E 收到. Nhóm 2 (6-10): A 结束 · B 总是 · C 终于 · D 感兴趣 · E 比较.",items:[
M("1. 他的拍照（ ）比我高多了。",["A 照","B 干","C 水平","D 难看","E 收到"],2,"拍照水平 = trình độ chụp ảnh. “水平比我高” = trình độ cao hơn tôi."),
M("2. 我（ ）了一封学校的邮件。",["A 照","B 干","C 水平","D 难看","E 收到"],4,"收到了一封邮件 = nhận được một email. Có 一封 + 邮件 nên dùng 收到."),
M("3. 明天又是星期天，我不知道应该（ ）什么。",["A 照","B 干","C 水平","D 难看","E 收到"],1,"干什么 = làm gì. 干 (gàn) = làm. “不知道应该干什么” = không biết nên làm gì."),
M("4. 我还没准备好呢，我看着你的时候你再（ ）。",["A 照","B 干","C 水平","D 难看","E 收到"],0,"Khi tôi nhìn bạn rồi bạn hãy chụp → 再照 (rồi hãy chụp). 照 = chụp, cùng nghĩa 照相."),
M("5. 我觉得前两张照片好看，第三张有点儿（ ），你选前两张吧。",["A 照","B 干","C 水平","D 难看","E 收到"],3,"Hai tấm đầu đẹp, tấm thứ ba thì 难看 (xấu). 有点儿 + từ chê, nên chọn 难看."),
M("6. A：他们的飞机到了吗？ B：（ ）到了，晚点了五个小时。",["A 结束","B 总是","C 终于","D 感兴趣","E 比较"],2,"终于 = cuối cùng thì (sau chờ đợi lâu). Máy bay trễ 5 tiếng, “cuối cùng cũng tới”."),
M("7. A：为什么我照的照片（ ）不好看？ B：我姐姐会拍照，我让她教教你。",["A 结束","B 总是","C 终于","D 感兴趣","E 比较"],1,"总是不好看 = lúc nào cũng không đẹp. 总是 diễn tả thói quen lặp lại."),
M("8. A：喂，你在哪儿？怎么没接电话？ B：我在看电影呢，还有十分钟就（ ）了。",["A 结束","B 总是","C 终于","D 感兴趣","E 比较"],0,"还有十分钟就结束了 = còn mười phút nữa là hết (phim). 结束 = kết thúc."),
M("9. A：假期我想去北京，也想去上海，不知道怎么选。 B：我帮你（ ）一下。",["A 结束","B 总是","C 终于","D 感兴趣","E 比较"],4,"比较一下 = so sánh một chút. Hai nơi cần chọn nên nhờ so sánh. 动词 + 一下."),
M("10. A：我有两张音乐会的票，咱们一起去吧。 B：我对音乐不（ ）。家月喜欢，你问问她。",["A 结束","B 总是","C 终于","D 感兴趣","E 比较"],3,"对……感兴趣 = hứng thú với …. “对音乐不感兴趣” = không hứng thú với âm nhạc, nên bảo hỏi người thích.")
]}
];

const MA6=["A 好的，我会慢慢开的。","B 妈妈说她要带我去海边。","C 不会，从这儿走过去只要十分钟。","D 爸爸让我晚上九点以前必须回家。","E 当然。我们先坐公交车，然后换地铁。","F 从这儿往前走，到了第一个路口，往右走就是。"];
const MB6=["A 选择","B 高铁","C 小心","D 电梯","E 鞋","F 检票"];
EX[6]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("小（ ），前面有车！ Chọn chữ đúng:",["心","必"],0,"“小心” (xiǎoxīn) = cẩn thận. 心 là trái tim, chỉ có một chấm và nét móc. 必 có thêm nét xiên gạt ở trên, chỉ gặp trong 必须."),
M("这个工作今天（ ）须做完。 Chọn chữ đúng:",["必","心"],0,"“必须” (bìxū) = nhất định phải. Chữ 必 có nét gạt xiên cắt ngang qua giữa. Phân biệt: 小心 (心) khác 必须 (必)."),
M("“过”trong 去过 (如果你去过北京) đọc là gì?",["guo (âm nhẹ)","guò"],0,"Sau động từ, 过 chỉ “đã từng” và đọc nhẹ guo: 去过 (qùguo) = đã từng đi."),
M("“过”trong 难过 đọc là gì?",["guo (âm nhẹ)","guò"],1,"难过 (nánguò) = buồn, khó chịu. Ở đây 过 là một phần của từ, đọc đủ thanh 4: guò.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 飞机、高铁、火车、地铁、汽车、出租车、公交车、自行车、走路、车站、机场、机票、起飞、晚点、检票、路上、路、路口、红绿灯、等、刷、东、南、西、北。Gõ chữ Hán vào ô.",items:[
F("他们的火车（___）了，咱们还要再等两个小时。",["晚点"],"火车晚点 = tàu trễ giờ, nên “phải đợi thêm hai tiếng”."),
F("现在都晚上十点多了，路上的（___）还这么多。",["汽车","车"],"路上的汽车 = xe ô tô trên đường. 汽车 (qìchē) dùng cho xe hơi; lượng từ là 辆."),
F("如果你不想坐飞机，咱们就坐（___），也很快就能到。",["高铁"],"Thay cho máy bay mà vẫn nhanh → 高铁 (gāotiě) = tàu cao tốc. Tựa bài: 高铁上还可以点外卖."),
F("我已经到机场了，还有一个多小时，飞机就（___）了。",["起飞"],"飞机起飞 = máy bay cất cánh. 就…了 = sắp …"),
F("请您往前开，我们在路口等（___），马上就能过去了。",["红绿灯"],"等红绿灯 = đợi đèn giao thông. 红绿灯 (hónglǜdēng) = đèn đỏ xanh.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 就要放假了，你打算做什么？",MA6,1,"Hỏi dự định kỳ nghỉ → “Mẹ nói sẽ đưa mình đi biển.” 打算 = dự định."),
M("12. 下雪了，你路上一定要小心。",MA6,0,"Dặn đi đường cẩn thận → đáp “Được, tôi sẽ lái chậm thôi.” (慢慢开 = lái từ từ)"),
M("13. 不好意思，请问地铁站怎么走？",MA6,5,"Hỏi đường → chỉ đường: “Từ đây đi thẳng, đến ngã tư đầu tiên thì rẽ phải là tới.” 往 + hướng + 走 = đi về phía…"),
M("14. 你一直看手表，有什么急事吗？",MA6,3,"Hỏi sao cứ xem đồng hồ → đáp lý do: “Bố bảo mình phải về nhà trước 9 giờ tối.” 必须 = phải."),
M("15. 还有30分钟电影就开始了，咱们会迟到吗？",MA6,2,"Hỏi “có bị muộn không?” → “Không đâu, đi bộ từ đây chỉ mất 10 phút.” 不会 trả lời cho 会…吗.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 选择 · B 高铁 · C 小心 · D 电梯 · E 鞋 · F 检票 (E 鞋 không dùng).",items:[
M("16. 该（ ）了。拿好票，我们现在就过去吧。",MB6,5,"该检票了 = đến giờ soát vé rồi. Cầm vé, đi qua cổng soát vé."),
M("17. 路上（ ）点儿，到了那儿就给我打电话。",MB6,2,"路上小心点儿 = đi đường cẩn thận nhé. 小心 + 点儿 là câu dặn dò quen thuộc."),
M("18. 你可以（ ）这家宾馆，就在火车站旁边，方便得很。",MB6,0,"选择这家宾馆 = chọn khách sạn này. 选择 (xuǎnzé) = chọn, lựa chọn."),
M("19. A：你怎么还没到？大家都在等你。 B：不好意思，我已经到楼下了，马上就坐（ ）上去。",MB6,3,"Đã ở dưới tòa nhà, “ngồi … đi lên” → 坐电梯 (đi thang máy) lên."),
M("20. A：我们这次旅游还坐（ ），怎么样？ B：行，又快又舒服，也比坐飞机方便。",MB6,1,"“Vừa nhanh vừa thoải mái, tiện hơn máy bay” → 高铁. Quen thuộc với bài này.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 我爱人对现在住的房子比较满意。房子虽然不大，但很干净，也很安静，住着很舒服。——他现在的房子怎么样？",["A 很大","B 很舒服","C 不太安静"],1,"“房子虽然不大” → không lớn (A sai); “也很安静” → yên tĩnh (C sai); “住着很舒服” → ở rất thoải mái → B."),
M("22. 乐乐，你从酒店出来后往西走，到第一个红绿灯再往北走，就能看到咖啡馆了，我就在那儿等你。——他在哪儿等乐乐？",["A 酒店","B 咖啡馆","C 红绿灯路口"],1,"Câu cuối: “我就在那儿等你” (“那儿” = quán cà phê). Khách sạn và đèn giao thông chỉ là mốc chỉ đường."),
M("23. （明天我是这么打算的：如果天气好，咱们就去爬山，在外面拍拍照、吃吃东西。这几天天气越来越热了，咱们早点儿去，下午就回来。如果明天下雨，咱们就在家里看电影吧。）如果明天不下雨，他打算做什么？",["A 去外面爬山","B 在家看电影","C 去超市买东西"],0,"Không mưa nghĩa là trời tốt → “咱们就去爬山，在外面拍拍照、吃吃东西”. Ở nhà xem phim là kế hoạch khi mưa."),
M("24. （同一段文章）他为什么想下午回来？",["A 天气热","B 下午会下雨","C 想看个电影"],0,"“这几天天气越来越热了，咱们早点儿去，下午就回来” = thời tiết ngày càng nóng nên đi sớm, chiều về. 越来越 = càng ngày càng.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 你用（___）机听音乐吧，我要学习了。  (ěr)",["耳"],"耳机 (ěrjī) = tai nghe. 耳 = tai."),
F("26. （___）果您想换本书，就告诉我，我帮您拿。  (rú)",["如"],"如果 (rúguǒ) = nếu. 如果……就…… = nếu … thì …"),
F("27. 你再检（___）一下，护照和机票都带好了吗？  (chá)",["查"],"检查 (jiǎnchá) = kiểm tra. 查 có bộ 木 ở trên và 日…一 ở dưới.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: mọi người chen chúc trong thang máy) Dùng 电梯 đặt câu.","电梯","电梯里人太多了，我们坐下一个吧。","坐电梯 = đi thang máy. 电梯里 = trong thang máy."),
T("29. (Hình: người đàn ông uống cà phê, dùng laptop trong quán yên tĩnh) Dùng 安静 đặt câu.","安静","这家咖啡馆很安静，我喜欢在这儿工作。","安静 = yên tĩnh. 很安静 / 不安静."),
T("30. (Hình: bác sĩ khám mắt cho một cô gái) Dùng 检查 đặt câu.","检查","医生正在检查她的眼睛。","检查 = kiểm tra, khám. 检查身体 = khám sức khỏe, 检查护照 = kiểm tra hộ chiếu.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 该 · B 刷 · C 急 · D 后来 · E 以前. Nhóm 2 (6-10): A 选择 · B 检查 · C 小心 · D 必须 · E 打算.",items:[
M("1. 我没带钱，可以（ ）信用卡吗？",["A 该","B 刷","C 急","D 后来","E 以前"],1,"刷信用卡 = quẹt thẻ tín dụng. 刷 (shuā) = quẹt, cọ, cũng dùng cho 刷护照."),
M("2. 不用太早，星期五（ ）买票就可以。",["A 该","B 刷","C 急","D 后来","E 以前"],4,"星期五以前 = trước thứ Sáu. 以前 đứng sau mốc thời gian nghĩa là “trước …”."),
M("3. 飞机马上就要起飞了，你的手机（ ）关机了。",["A 该","B 刷","C 急","D 后来","E 以前"],0,"该……了 = đến lúc phải … rồi. 该关机了 = đến lúc tắt máy rồi."),
M("4. 前面的路口人很多，你开慢一点儿，别（ ）。",["A 该","B 刷","C 急","D 后来","E 以前"],2,"别急 = đừng vội. Ngã tư đông người nên lái chậm, đừng vội."),
M("5. 她开始的时候说要来，（ ）打电话说不来了。",["A 该","B 刷","C 急","D 后来","E 以前"],3,"后来 = sau đó (kể lại chuyện đã xảy ra): lúc đầu nói đến, sau đó gọi báo không đến."),
M("6. A：你一个人开车，路上要（ ）。 B：好的，谢谢。",["A 选择","B 检查","C 小心","D 必须","E 打算"],2,"路上要小心 = đi đường phải cẩn thận. Lời dặn quen thuộc."),
M("7. A：马上就要出门了，你再（ ）一下，护照什么的都带了吧？ B：都带了，放在包里了。",["A 选择","B 检查","C 小心","D 必须","E 打算"],1,"再检查一下 = kiểm tra lại một chút. 动词 + 一下 = làm thử/qua một chút."),
M("8. A：明天晚上六点的火车，你几点出门？ B：我（ ）四点半出门，晚一点儿也没关系。",["A 选择","B 检查","C 小心","D 必须","E 打算"],4,"我打算四点半出门 = tôi dự định 4 rưỡi ra khỏi nhà. 打算 + động từ."),
M("9. A：坐高铁四个多小时，坐飞机两个小时，你想坐什么？ B：高铁站比机场近多了，我还是想（ ）高铁。",["A 选择","B 检查","C 小心","D 必须","E 打算"],0,"选择高铁 = chọn tàu cao tốc, vì ga gần hơn sân bay nhiều."),
M("10. A：我能坐在你旁边吗？ B：不行，咱们的票是分开的，你（ ）坐在前面。",["A 选择","B 检查","C 小心","D 必须","E 打算"],3,"Vé tách nhau nên “bạn phải ngồi ở phía trước” → 必须 = bắt buộc phải.")
]}
];
const MA7=["A 咱们下午去看看吧。","B 没问题，我先写完这些题。","C 看起来不错，西瓜怎么卖？","D 对，他要准备很多东西，忙极了。","E 当然。我们先坐公交车，然后换地铁。","F 你应该试试，有时候看起来不合适，穿上才好看。"];
const MB7=["A 决定","B 新鲜","C 更","D 合适","E 鞋","F 不但"];
EX[7]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("请你帮我（ ）一条黄色的裙子。 Chọn chữ đúng:",["找","我"],0,"“找” (zhǎo) = tìm. Có bộ 扌 (tay) bên trái vì tìm bằng tay. 我 (wǒ) là “tôi”, không có bộ 扌. Nhớ: 找人, 找东西."),
M("（ ）们多看看再决定吧。 Chọn chữ đúng:",["我","找"],0,"“我们” (wǒmen) = chúng tôi/chúng ta. 我 không có bộ 扌 mà có nét phẩy bên trái."),
M("“干”trong 干什么 đọc là gì?",["gàn","gān"],0,"干什么 (gàn shénme) = làm gì. Ở đây 干 là động từ “làm”, đọc thanh 4: gàn."),
M("“干”trong 干净 đọc là gì?",["gàn","gān"],1,"干净 (gānjìng) = sạch sẽ. 干 đọc thanh 1: gān. Cũng dùng trong 干杯.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 大衣、衬衫、短裤、裙子、鞋、西瓜、香蕉、辆、旧、矮、黄色、大小、合适、新鲜、甜、冰、贵、便宜、试、买、卖、决定、一共、元、块、角、毛、分、斤、公斤。Gõ chữ Hán vào ô.",items:[
F("我还没（___）买哪个。",["决定"],"决定 (juédìng) = quyết định. “还没决定买哪个” = chưa quyết định mua cái nào."),
F("请问，一（___）苹果多少钱？",["斤"],"斤 (jīn) là đơn vị cân của Trung Quốc (500 g). Hỏi giá: 一斤苹果多少钱?"),
F("这些水果很（___），你要不要买一点儿？",["新鲜"],"新鲜 (xīnxiān) = tươi. Người bán hàng khen trái cây tươi để mời mua."),
F("我觉得这件衣服不太（___），你再看看别的吧。",["合适"],"不太合适 = không hợp lắm (kích cỡ/kiểu dáng). 合适 (héshì) = vừa vặn, thích hợp."),
F("这些（___）书你还要吗？我想送给旁边学校的孩子。",["旧"],"旧书 = sách cũ. 旧 (jiù) ≠ 新. Sách cũ mới đem tặng.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 你走的时候叫我一声。",MA7,1,"Dặn “lúc đi gọi tớ một tiếng” → đáp “Không vấn đề, mình viết xong mấy bài này trước.” 叫我一声 = gọi tôi một tiếng."),
M("12. 这些衣服我都不喜欢。",MA7,5,"Nói không thích mấy bộ này → khuyên “Bạn nên thử, có khi nhìn không hợp nhưng mặc lên mới đẹp.” 试 = mặc thử."),
M("13. 商场里新开了一家书店。",MA7,0,"Tin trung tâm thương mại mới mở hiệu sách → rủ “Chiều nay mình đi xem thử đi.”"),
M("14. 尝一尝，看一看，不甜不要钱。",MA7,2,"Người bán mời nếm thử, “không ngọt không lấy tiền” → khách đáp “Trông ổn đấy, dưa hấu bán thế nào?” 西瓜怎么卖 = dưa hấu bán sao."),
M("15. 听说你哥哥下个月就要结婚了。",MA7,3,"Nghe nói anh sắp cưới → xác nhận: “Đúng, anh ấy phải chuẩn bị rất nhiều thứ, bận lắm.” 忙极了 = bận cực kỳ.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 决定 · B 新鲜 · C 更 · D 合适 · E 鞋 · F 不但 (E 鞋 không dùng).",items:[
M("16. 别买香蕉了，看起来都不太（ ）。",MB7,1,"Chuối “nhìn không tươi” → 新鲜. 不太新鲜 = không tươi lắm."),
M("17. 我觉得那件衬衫比这件（ ）漂亮。",MB7,2,"A 比 B 更 + tính từ = A … hơn B. 更漂亮 = đẹp hơn. Dùng 更 sau 比."),
M("18. 这两个都很好吃，又甜又新鲜，我还不能（ ）买哪个。",MB7,0,"不能决定买哪个 = chưa thể quyết định mua cái nào (vì cả hai đều tốt)."),
M("19. A：妈妈，这张床大小（ ）吗？ B：有点儿小。前面那个大一些，我们去看看。",MB7,3,"“大小合适吗?” = kích cỡ có vừa không? Đáp “hơi nhỏ”, vậy là không vừa."),
M("20. A：这是最新的手机。 B：好极了！（ ）好看，而且大小合适，拿着也方便。",MB7,5,"不但……，而且…… = không những … mà còn …. Vế sau có 而且 nên vế đầu cần 不但.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 这些是您选的水果吗？两斤苹果、一个西瓜，一共二十一块五毛，您给我二十吧。——买这些水果要花多少钱？",["A 二十块","B 二十一块","C 二十块五毛"],0,"Tổng là 21,5 tệ nhưng người bán nói “您给我二十吧” (bạn đưa tôi 20 là được) → thực trả 20 tệ. (Câu này hơi mập mờ; đáp án máy chọn là 20 tệ.)"),
M("22. 用洗衣机洗衣服比用手洗衣服好，不但一点儿也不累，而且洗得更干净，用的水也更少。——他觉得用洗衣机洗衣服：",["A 洗得不干净","B 需要用更多水","C 一点儿也不累"],2,"Máy giặt: “一点儿也不累, 洗得更干净, 用的水也更少” → C. A và B ngược với bài."),
M("23. （我家的旧冰箱已经用了十几年了，我想换一个大一点儿的。我在网上看了很久，觉得现在卖的冰箱不但更漂亮，而且更好用。我打算去商店看一看再决定买哪个。）他现在的冰箱：",["A 太大了","B 太旧了","C 特别漂亮"],1,"“旧冰箱已经用了十几年” → tủ lạnh quá cũ. Anh muốn đổi cái lớn hơn nên A sai."),
M("24. （同一段文章）关于现在卖的冰箱，可以知道什么？",["A 很贵","B 很好用","C 不能在网上买"],1,"“现在卖的冰箱不但更漂亮，而且更好用” = tủ lạnh bây giờ đẹp hơn và dễ dùng hơn → B. Bài không nói giá.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 香蕉十块钱一公（___）。  (jīn)",["斤"],"公斤 (gōngjīn) = ki-lô-gam. 斤 = nửa ký (cân TQ). 公斤 = 1000 g."),
F("26. 我想买这个电视，不但更大，（___）且更便宜。  (ér)",["而"],"不但……，而且…… luôn đi cùng nhau. 而 (ér) trong 而且 = hơn nữa."),
F("27. 今天一（___）要来15个学生，我们多准备点儿饮料。  (gòng)",["共"],"一共 (yígòng) = tổng cộng. 共 trông như 廿 + 八 (hai bên).")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: hai bé gái đo chiều cao, một bé cao hơn) Dùng 更 đặt câu.","更","姐姐比妹妹更高。","A 比 B 更 + tính từ = A … hơn B nữa."),
T("29. (Hình: cô dâu chú rể đang làm lễ cưới ngoài trời) Dùng 结婚 đặt câu.","结婚","他们下个月要在草地上结婚。","结婚 = kết hôn. 要结婚了 = sắp cưới."),
T("30. (Hình: người đàn ông cầm áo vàng, cô gái nhìn) Dùng 合适 đặt câu.","合适","这件黄衬衫大小很合适。","合适 = vừa vặn, hợp. 大小合适 = kích cỡ vừa. Có thể nói: 这件衣服他穿很合适.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 试 · B 更 · C 矮 · D 旧 · E 声. Nhóm 2 (6-10): A 一共 · B 合适 · C 决定 · D 结婚 · E 开机.",items:[
M("1. 你的手机很（ ），买个新的吧。",["A 试","B 更","C 矮","D 旧","E 声"],3,"Đã khuyên mua cái mới → điện thoại cũ: 很旧."),
M("2. 她比我大两岁，但是比我还（ ）一点儿。",["A 试","B 更","C 矮","D 旧","E 声"],2,"大两岁 nhưng thấp hơn tôi một chút → 矮 (ǎi) = thấp. Có 还 + 一点儿 sau 比."),
M("3. 这条短裤比那条（ ）合适，买这条吧。",["A 试","B 更","C 矮","D 旧","E 声"],1,"比 … 更 + 合适 = hợp hơn … Cấu trúc so sánh với 更."),
M("4. 我们都听见了他在教室外面的笑（ ）。",["A 试","B 更","C 矮","D 旧","E 声"],4,"笑声 (xiàoshēng) = tiếng cười. Nghe thấy tiếng cười."),
M("5. 上网买东西很方便，你应该（ ）一下。",["A 试","B 更","C 矮","D 旧","E 声"],0,"试一下 = thử một chút. 动词 + 一下: 试一下 = thử xem."),
M("6. A：假期的时候你们去哪儿旅游？ B：我想去看海，不知道这个时间是不是（ ）。",["A 一共","B 合适","C 决定","D 结婚","E 开机"],1,"“这个时间是不是合适” = thời điểm này có thích hợp không."),
M("7. A：你们两个准备什么时候（ ）？ B：可能今年10月，到时候一定告诉你。",["A 一共","B 合适","C 决定","D 结婚","E 开机"],3,"Trả lời “có lẽ tháng 10 năm nay, đến lúc đó nhất định báo bạn” → hỏi lúc nào kết hôn."),
M("8. A：你帮我看看，我的手机为什么不能（ ）？ B：让小李帮你看。",["A 一共","B 合适","C 决定","D 结婚","E 开机"],4,"不能开机 = không bật nguồn được. 开机 (kāijī) = khởi động máy."),
M("9. A：网上的房子太多了，我还没有（ ）去看哪一个。 B：你可以先在网上看房，我教你。",["A 一共","B 合适","C 决定","D 结婚","E 开机"],2,"还没有决定 = vẫn chưa quyết định, vì nhiều nhà quá."),
M("10. 苹果两斤，八块；香蕉四斤，十二块。（ ）二十块。",["A 一共","B 合适","C 决定","D 结婚","E 开机"],0,"8 + 12 = 20 → 一共二十块 = tổng cộng 20 tệ.")
]}
];
const MA8=["A 我知道，咱们两点半以前走就行。","B 好的，我少吃一点儿。","C 她们都喜欢这么说，因为关心我们。","D 我记住了，我一定不会吃错的。","E 当然。我们先坐公交车，然后换地铁。","F 有个好的习惯，身体一定会越来越好的。"];
const MB8=["A 其他","B 常","C 注意","D 心里","E 鞋","F 担心"];
EX[8]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("你出院以后（ ）息一个星期。 Chọn chữ đúng:",["休","体"],0,"“休息” (xiūxi) = nghỉ ngơi. 休 = người 亻 dựa vào cây 木 để nghỉ. Còn 体 = người 亻 + 本, nghĩa là cơ thể."),
M("弟弟去（ ）育馆看比赛了。 Chọn chữ đúng:",["体","休"],0,"“体育馆” (tǐyùguǎn) = nhà thi đấu. 体 (tǐ) có 本 bên phải; 休 có 木 bên phải. Nhớ thêm 身体 = cơ thể."),
M("“教”trong 教室 đọc là gì?",["jiào","jiāo"],0,"教室 (jiàoshì) = phòng học. Khi là danh từ (giáo, lớp học) đọc thanh 4: jiào."),
M("“教”trong 教你打羽毛球 đọc là gì?",["jiào","jiāo"],1,"教你 (jiāo nǐ) = dạy bạn. Khi là động từ “dạy” đọc thanh 1: jiāo.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 腿、耳朵、牙、牙刷、洗澡、健康、胖、瘦、感冒、发烧、疼、生病、看病、检查、住院、出院、开药、药、病人、心里、担心、开心、关心、习惯、注意、方法。Gõ chữ Hán vào ô.",items:[
F("我们都知道早睡早起是一个好（___）。",["习惯"],"好习惯 = thói quen tốt. 习惯 (xíguàn) vừa là thói quen vừa là “quen với”."),
F("如果吃完这几种（___）以后还不舒服，你就再来医院。",["药"],"这几种药 = mấy loại thuốc này. 种 là lượng từ “loại”, đi trước danh từ 药."),
F("医生给你检查完才能告诉你什么时候（___）。",["出院"],"出院 (chūyuàn) = ra viện. Trái nghĩa 住院 (nhập viện). Bác sĩ khám xong mới nói khi nào xuất viện."),
F("他什么运动都不喜欢，也不注意健康，真让我（___）。",["担心"],"让我担心 = làm tôi lo lắng. 担心 (dānxīn) = lo. Người không vận động thì dễ khiến người khác lo."),
F("最近天气热，我每天上班以前都要（___）。",["洗澡"],"洗澡 (xǐzǎo) = tắm. Trời nóng nên trước khi đi làm đều tắm.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 你不能再吃冰激凌了，吃多了会不舒服。",MA8,1,"Lời khuyên “đừng ăn kem nữa” → đáp “Được, mình sẽ ăn ít lại.” 少吃一点儿 = ăn ít đi."),
M("12. 明天下午三点要去医院做检查。",MA8,0,"Báo lịch đi khám → đáp “Tôi biết, mình đi trước 2 giờ rưỡi là được.” 以前 = trước (mốc giờ)."),
M("13. 我差不多运动了半年，现在健康多了。",MA8,5,"“Tập khoảng nửa năm, khỏe hơn nhiều” → “Có thói quen tốt thì sức khỏe sẽ ngày càng tốt.” 越来越 = càng ngày càng."),
M("14. 这种药饭前吃，那种药饭后吃。",MA8,3,"Dặn uống thuốc loại nào trước/sau bữa ăn → đáp “Em nhớ rồi, nhất định không uống nhầm.” 记住 = nhớ kỹ."),
M("15. 我妈妈常说，多吃饭身体才能健康。",MA8,2,"Nói về lời mẹ hay dặn → “Các bà mẹ đều thích nói vậy, vì quan tâm đến chúng ta.” 关心 = quan tâm.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 其他 · B 常 · C 注意 · D 心里 · E 鞋 · F 担心 (E 鞋 không dùng).",items:[
M("16. 医生说吃药的时候要（ ）时间和方法。",MB8,2,"注意时间和方法 = chú ý thời gian và cách uống. 注意 (zhùyì) + danh từ."),
M("17. 你别（ ），我没事，睡一觉就好了。",MB8,5,"别担心 = đừng lo. Người nói “tôi không sao” để trấn an."),
M("18. 虽然她没说，但我知道她（ ）一定很难过。",MB8,3,"她心里一定很难过 = trong lòng cô ấy chắc buồn lắm. 心里 = trong lòng (không nói ra)."),
M("19. A：我发现你（ ）来体育馆跑步。 B：对，我每天下课以后都来跑一个小时步。",MB8,1,"常来 = hay đến. 常 (cháng) = thường. B xác nhận “mỗi ngày đều đến”."),
M("20. A：除了羽毛球以外，你还喜欢（ ）运动吗？ B：我什么运动都喜欢。",MB8,0,"其他运动 = các môn thể thao khác. 除了…以外，还…其他… = ngoài … ra còn … khác.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 前几天妈妈发烧了，这几天她头疼，也没睡好。今天早上妈妈去医院了，医生给她开了药，让她多休息。——妈妈为什么去医院？",["A 一直不舒服","B 孩子生病了","C 今天发烧了"],0,"Mẹ sốt mấy hôm trước, mấy hôm nay đau đầu và ngủ không ngon → “vẫn luôn khó chịu”. Sốt là chuyện “前几天”, không phải hôm nay (C sai)."),
M("22. 张先生感冒以后没有去医院，他吃了两天药，今天觉得身体好多了。他准备明天去上班。——关于张先生，可以知道什么？",["A 感冒了","B 去医院了","C 明天不上班"],0,"Ông Trương bị cảm (感冒). “没有去医院” nên B sai; “准备明天去上班” nên C sai."),
M("23. （我爸爸以前不太喜欢运动，喜欢吃肉、喝饮料，今年他突然胖了不少。检查身体的时候医生告诉他，如果再胖下去，就会生病。最近他开始每天早上跑步，晚上也不吃太多。他现在不但自己运动，而且还常告诉我们要注意健康。）爸爸为什么开始跑步？",["A 他喜欢运动","B 他不想生病","C 家人让他跑步"],1,"Bác sĩ nói “nếu còn béo thêm sẽ bị bệnh” → bố chạy bộ vì không muốn bệnh. Trước đây ông không thích vận động (A sai)."),
M("24. （同一段文章）关于爸爸，可以知道什么？",["A 生病了","B 不吃肉了","C 开始注意健康了"],2,"“他现在不但自己运动，而且还常告诉我们要注意健康” → ông bắt đầu chú ý sức khỏe. Chưa bị bệnh; chỉ “晚上不吃太多”, không phải bỏ thịt.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 我一直很担（___）爷爷的身体。  (xīn)",["心"],"担心 (dānxīn) = lo lắng. 心 = tim, lòng."),
F("26. 虽然问题有很多，但是方（___）更多。  (fǎ)",["法"],"方法 (fāngfǎ) = phương pháp, cách. 法 có bộ 氵 (nước) bên trái."),
F("27. 医生说我不能吃这种药，（___）他的药都可以吃。  (qí)",["其"],"其他 (qítā) = khác. “其他的药” = các thuốc khác.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: hai em nhỏ đứng cạnh nhau, cao gần bằng nhau) Dùng 差不多 đặt câu.","差不多","他们两个差不多高。","差不多 = gần như, xấp xỉ. 差不多高 = cao ngang nhau; 差不多一个月 = khoảng một tháng."),
T("29. (Hình: nhiệt kế đo nhiệt độ) Dùng 发烧 đặt câu.","发烧","我昨天晚上发烧了，头也很疼。","发烧 = sốt. 发烧了 = bị sốt. Có 发高烧/发低烧."),
T("30. (Hình: cả nhà ba người chạy bộ) Dùng 健康 đặt câu.","健康","他们一家人常常跑步，身体很健康。","健康 = khỏe mạnh. 身体健康, 注意健康.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 开 · B 得 · C 种 · D 关心 · E 方法. Nhóm 2 (6-10): A 注意 · B 突然 · C 差不多 · D 其他 · E 以后.",items:[
M("1. 李医生特别（ ）病人。",["A 开","B 得","C 种","D 关心","E 方法"],3,"关心病人 = quan tâm bệnh nhân. 特别 + 关心."),
M("2. 医生说你下个星期（ ）回来检查一下。",["A 开","B 得","C 种","D 关心","E 方法"],1,"得 (děi) = phải. 得回来检查 = phải quay lại khám. Chú ý 得 đọc děi khi nghĩa là “phải”."),
M("3. 您一直很健康，有什么好的锻炼（ ）吗？",["A 开","B 得","C 种","D 关心","E 方法"],4,"锻炼方法 = phương pháp tập luyện. 有什么好的…方法吗 = có cách nào hay không."),
M("4. 如果你的病好了，医生就不会给你（ ）药了。",["A 开","B 得","C 种","D 关心","E 方法"],0,"开药 = kê thuốc. 开 (kāi) ở đây là “kê, mở (đơn)”. 医生给你开药."),
M("5. 感冒的时候能吃这（ ）药吗？你再问一下医生。",["A 开","B 得","C 种","D 关心","E 方法"],2,"这种药 = loại thuốc này. 种 (zhǒng) = loại, thứ."),
M("6. A：你什么时候能出院？ B：可能两天（ ），我还需要做几个检查。",["A 注意","B 突然","C 差不多","D 其他","E 以后"],4,"两天以后 = hai ngày nữa/sau hai ngày. 以后 đứng sau khoảng thời gian."),
M("7. A：你是不是生病了？ B：是，我昨天晚上（ ）头疼、发烧，吃完药好多了。",["A 注意","B 突然","C 差不多","D 其他","E 以后"],1,"突然头疼、发烧 = đột nhiên đau đầu, sốt. 突然 (tūrán) = đột ngột."),
M("8. A：你的腿可以走路，但是还不能运动。 B：我知道了，我会（ ）的。",["A 注意","B 突然","C 差不多","D 其他","E 以后"],0,"我会注意的 = tôi sẽ chú ý. Lời đáp quen thuộc khi được dặn dò."),
M("9. A：刘医生，您下个星期来医院吗？ B：我下个星期一不来，（ ）时间都在。",["A 注意","B 突然","C 差不多","D 其他","E 以后"],3,"星期一不来，其他时间都在 = thứ Hai không đến, các thời gian khác đều có mặt."),
M("10. A：你疼了多长时间了？ B：有时候疼，有时候不疼，（ ）一个月吧。",["A 注意","B 突然","C 差不多","D 其他","E 以后"],2,"差不多一个月 = khoảng chừng một tháng (ước lượng).")
]}
];
const MA9=["A 我有点儿不舒服，就先回来了。","B 晚上还要开车呢，来杯饮料吧。","C 他搬家了，现在住的地方离公司很远。","D 真的吗？那我多做一些练习，希望能考好。","E 当然。我们先坐公交车，然后换地铁。","F 是啊，从南边走到北边要一个小时呢。"];
const MB9=["A 卡","B 只是","C 网球","D 练习","E 鞋","F 运动会"];
EX[9]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("你有什么（ ）好？ Chọn chữ đúng:",["爱","受"],0,"“爱好” (àihào) = sở thích. 爱 (yêu) có bộ 爫 ở trên và 友 ở dưới (bạn bè mà yêu nhau). 受 (nhận) chỉ có 又 ở dưới, không có 友."),
M("我（ ）到姐姐的影响，也喜欢拍照了。 Chọn chữ đúng:",["受","爱"],0,"“受到影响” (shòudào yǐngxiǎng) = chịu ảnh hưởng. 受 có phần dưới là 又. Nhớ: 爱 có 友 (tình bạn), 受 có 又."),
M("“几”trong 几个 đọc là gì?",["jǐ","jī"],0,"几个 (jǐ gè) = mấy cái / vài cái. Khi chỉ số lượng, 几 đọc jǐ (thanh 3)."),
M("“几”trong 几乎 đọc là gì?",["jǐ","jī"],1,"几乎 (jīhū) = hầu như, gần như. Trong từ này 几 đọc jī (thanh 1). 天太黑了，我几乎看不见 = trời tối quá, tôi hầu như không thấy.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 参加、比赛、运动会、运动员、奥运会、成绩、得到、受到、影响、练习、练球、做运动、网球、羽毛球、足球、球场、校园、世界、主要、几乎、只是、卡。Gõ chữ Hán vào ô.",items:[
F("现在有羽毛球（___），快打开电视看看吧。",["比赛"],"有羽毛球比赛 = đang có trận cầu lông. Muốn xem thì bật TV."),
F("运动会结束了吗？我们班的（___）怎么样？",["成绩"],"我们班的成绩 = thành tích của lớp mình. 成绩 (chéngjì) = thành tích, điểm số."),
F("那名（___）觉得不舒服，现在要休息一下。",["运动员"],"那名 là lượng từ (cho người, vận động viên) → 那名运动员 = vận động viên đó."),
F("下课以后我要去球场（___）球，你也一起去吧。",["练"],"练球 (liàn qiú) = tập bóng. 练 + 球. Ở đây chỉ cần điền 练."),
F("我最喜欢看网球比赛，你喜欢看什么（___）比赛？",["球"],"什么球比赛 / 什么球的比赛 = trận bóng gì. Hỏi môn bóng yêu thích, câu trước đã nói 网球比赛.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 你们的校园真大啊！",MA9,5,"Khen khuôn viên trường rộng → đáp đồng tình “Đúng, đi từ phía nam sang phía bắc mất một tiếng đấy.”"),
M("12. 大家都去上体育课了，你怎么没去？",MA9,0,"Hỏi sao không đi học thể dục → lý do: “Mình hơi khó chịu nên về trước.” 有点儿不舒服 = hơi không khỏe."),
M("13. 小李最近经常迟到，你知道怎么回事吗？",MA9,2,"Hỏi sao Tiểu Lý hay đến muộn → “Anh ấy chuyển nhà rồi, chỗ ở bây giờ cách công ty rất xa.”"),
M("14. 菜点好了，你想喝点儿什么？来瓶啤酒？",MA9,1,"Mời uống bia → từ chối: “Tối còn phải lái xe, cho tôi ly nước ngọt thôi.” 饮料 = đồ uống."),
M("15. 如果你这次考试能得到好成绩，我就送你一个相机。",MA9,3,"Hứa tặng máy ảnh nếu thi tốt → phản ứng “Thật à? Vậy mình làm thêm bài tập, hy vọng thi tốt.” 希望能考好.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 卡 · B 只是 · C 网球 · D 练习 · E 鞋 · F 运动会 (E 鞋 không dùng).",items:[
M("16. 老师让我们参加完（ ）回教室。",MB9,5,"参加完运动会 = tham gia xong hội thao rồi về lớp. 参加 + 运动会."),
M("17. 我听得懂中国人说话，（ ）看不懂汉字。",MB9,1,"只是 = chỉ là (nhưng). “Nghe hiểu người Trung Quốc nói, chỉ là không đọc được chữ Hán.” Có ý chuyển ngoặt nhẹ."),
M("18. 很多事情都是这样：（ ）得越多，得到的成绩就会越好。",MB9,3,"练习得越多，成绩越好 = luyện tập càng nhiều, thành tích càng tốt. 越…越…"),
M("19. A：你会打（ ）吗？ B：我不会打，但是我经常去看比赛。",MB9,2,"打网球 = đánh tennis. Động từ 打 đi với các môn bóng (打网球, 打羽毛球)."),
M("20. A：张老师，还您公交（ ），谢谢您。 B：别客气。我有两张，如果以后忘带了，就告诉我。",MB9,0,"公交卡 = thẻ xe buýt. A mượn thẻ, nay trả lại; B còn hai thẻ.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 儿子最近天天上网看电影，影响了学习成绩，我和妻子都很着急。——关于儿子，可以知道什么？",["A 很着急","B 不喜欢看电影","C 最近总是上网"],2,"“天天上网看电影” = ngày nào cũng lên mạng xem phim → C. Người lo là bố mẹ (A sai), cậu con thì thích xem phim (B sai)."),
M("22. 大家注意，山路越来越难走，都小心一点儿。大家可以穿上大衣，因为越高越冷，别感冒了。——他们在做什么？",["A 爬山","B 看病","C 买大衣"],0,"“山路越来越难走”, “越高越冷” → đang leo núi. 越…越… = càng … càng …"),
M("23. （为了参加唱歌比赛，妹妹准备了一个多月，每天晚饭后都给我们唱一个小时，我们觉得她唱得好极了。比赛那天，妹妹穿上漂亮的衣服，高高兴兴地去了。晚上我下课回到家，发现妹妹难过得很，我以为她没有得到好成绩，没想到她告诉我，她记错时间了，她到的时候，比赛早就结束了。）关于妹妹，可以知道什么？",["A 没有漂亮的衣服","B 没时间准备比赛","C 每天在家练习唱歌"],2,"Em gái chuẩn bị hơn một tháng, mỗi tối sau cơm hát cho cả nhà nghe → ngày nào cũng luyện hát ở nhà. Cô có váy đẹp (A sai) và có chuẩn bị (B sai)."),
M("24. （同一段文章）妹妹为什么很难过？",["A 她唱错了","B 比赛迟到了","C 比赛成绩不好"],1,"Cô nhớ nhầm giờ, đến nơi thì cuộc thi “早就结束了” (đã kết thúc từ lâu) → đến muộn. Không phải hát sai hay điểm kém, vì cô chưa thi được.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 这本书（___）要介绍了中国人的姓名。  (zhǔ)",["主"],"主要 (zhǔyào) = chủ yếu. “Cuốn sách chủ yếu giới thiệu họ tên người Trung Quốc.”"),
F("26. 你感冒好了吗？会不会影响你（___）加比赛？  (cān)",["参"],"参加 (cānjiā) = tham gia. 参加比赛 = tham gia thi đấu."),
F("27. （___）界很大，很多人都想走出去看看。  (shì)",["世"],"世界 (shìjiè) = thế giới. 世 gồm 廿 + 一 uốn cong.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: nhóm bạn reo hò, giơ tay mừng chiến thắng) Dùng 校园 đặt câu.","校园","我们的校园很大，也很漂亮。","校园 (xiàoyuán) = khuôn viên trường. 在校园里 = trong khuôn viên trường."),
T("29. (Hình: cô gái đang đánh tennis trên sân) Dùng 练习 đặt câu.","练习","她每天下课后都练习打网球。","练习 = luyện tập. 练习 + động từ/danh từ: 练习打网球, 做练习 = làm bài tập."),
T("30. (Hình: các vận động viên chạy trên đường chạy) Dùng 运动会 đặt câu.","运动会","学校的运动会下个星期开始。","运动会 = hội thao. 参加运动会 = tham gia hội thao.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 世界 · B 成绩 · C 球场 · D 参加 · E 影响. Nhóm 2 (6-10): A 只是 · B 几乎 · C 主要 · D 得到 · E 受.",items:[
M("1. 我的腿不舒服，所以没（ ）这次网球比赛。",["A 世界","B 成绩","C 球场","D 参加","E 影响"],3,"没参加比赛 = không tham gia trận đấu, vì chân khó chịu."),
M("2. 学校的（ ）上，每天都有很多同学在那儿做运动。",["A 世界","B 成绩","C 球场","D 参加","E 影响"],2,"学校的球场上 = trên sân bóng của trường. Nơi các bạn vận động."),
M("3. 运动员们为了得到好（ ），每天要练十多个小时。",["A 世界","B 成绩","C 球场","D 参加","E 影响"],1,"得到好成绩 = đạt thành tích tốt. 为了 + mục đích."),
M("4. 受到天气的（ ），今天的足球比赛要晚两个小时开始。",["A 世界","B 成绩","C 球场","D 参加","E 影响"],4,"受到…的影响 = chịu ảnh hưởng của …. Mẫu quen thuộc của bài này."),
M("5. 这位运动员觉得（ ）上最重要的运动会就是奥运会。",["A 世界","B 成绩","C 球场","D 参加","E 影响"],0,"世界上 = trên thế giới. “Hội thao quan trọng nhất thế giới là Olympic.”"),
M("6. A：她游泳游得快吗？ B：她（ ）每天都游，现在游得特别快。",["A 只是","B 几乎","C 主要","D 得到","E 受"],1,"几乎每天都游 = hầu như ngày nào cũng bơi, nên bây giờ bơi rất nhanh."),
M("7. A：他们以前每年都是第一名，为什么今年成绩这么不好？ B：我觉得（ ）是因为好多老球员病了。",["A 只是","B 几乎","C 主要","D 得到","E 受"],2,"主要是因为… = chủ yếu là vì …. Giải thích nguyên nhân chính."),
M("8. A：你打得这么好，是羽毛球运动员吗？ B：打羽毛球（ ）我的兴趣，我不是运动员。",["A 只是","B 几乎","C 主要","D 得到","E 受"],0,"只是我的兴趣 = chỉ là sở thích của tôi. “Tôi không phải vận động viên.”"),
M("9. A：（ ）我爸爸的影响，我十几岁就开始打网球了。 B：现在你也开始影响我，我也喜欢上了打网球。",["A 只是","B 几乎","C 主要","D 得到","E 受"],4,"受 + 到 + 影响 → câu thường là 受到…的影响. Ở đây thiếu 到, nên chỉ cần 受 (受我爸爸的影响). Cũng có thể nói 受到."),
M("10. A：我听说你参加了学校的运动会？ B：是的。虽然没有（ ）很好的成绩，但是我认识了很多新朋友。",["A 只是","B 几乎","C 主要","D 得到","E 受"],3,"没有得到很好的成绩 = không đạt thành tích tốt. 得到 (dédào) = đạt được.")
]}
];
const MA10=["A 我想在出国前提高我的水平。","B 好主意。在数学上我帮你，历史上你多帮帮我。","C 你把它写在本子上，每天写几遍就记住了。","D 他现在就在办公室，咱们一起去吧。","E 当然。我们先坐公交车，然后换地铁。","F 对。我读三年级，她读二年级。"];
const MB10=["A 差","B 要求","C 当然","D 遇到","E 鞋","F 清楚"];
EX[10]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("他每天早上都锻（ ）身体。 Chọn chữ đúng:",["炼","练"],0,"“锻炼” (duànliàn) = rèn luyện cơ thể. 炼 có bộ 火 (lửa) bên trái: rèn như luyện kim loại trong lửa. 练 có bộ 纟 (sợi tơ): luyện tập."),
M("这本书上还有几个（ ）习。 Chọn chữ đúng:",["练","炼"],0,"“练习” (liànxí) = bài tập, luyện tập. 练 có bộ 纟 (sợi tơ, học dần dần như dệt tơ). Nhớ: 锻炼 (炼) khác 练习 (练)."),
M("“要”trong 要求 đọc là gì?",["yāo","yào"],0,"要求 (yāoqiú) = yêu cầu. Ở đây 要 đọc thanh 1: yāo (nghĩa “đòi hỏi”)."),
M("“要”trong 需要 đọc là gì?",["yāo","yào"],1,"需要 (xūyào) = cần. 要 đọc thanh 4: yào (như 想要, 要去). Chỉ 要求 mới đọc yāo.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 课本、课文、笔记、铅笔、纸、页、作业、句子、黑板、办公室、年级、历史、数学、外语、中文、体育、音乐、认真、努力、差、清楚、难、明白、考试、成绩、提高、要求、复习、讲、读、遍。Gõ chữ Hán vào ô.",items:[
F("我女儿七岁，今年上小学二（___）。",["年级"],"上小学二年级 = học lớp 2 tiểu học. 年级 (niánjí) = khối lớp."),
F("你把名字写在历史（___）上吧。",["课本"],"写在历史课本上 = viết vào sách giáo khoa lịch sử. 课本 (kèběn) = sách giáo khoa."),
F("明天考试，一定要带护照和笔，还可以带几张（___）。",["纸"],"带笔、带几张纸 = mang bút và mấy tờ giấy. 张 là lượng từ đi với 纸."),
F("这几个月他的学习（___）提高了很多。",["成绩"],"成绩提高 = thành tích học tập tăng lên. 提高 (tígāo) = nâng cao."),
F("这本书太好看了，我想再读一（___）。",["遍"],"读一遍 = đọc một lượt. 遍 (biàn) là lượng từ chỉ số lần làm từ đầu đến cuối.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 我有几个问题想问李老师，不知道什么时间合适。",MA10,3,"Hỏi thời gian hợp lý để gặp thầy Lý → “Thầy ấy bây giờ đang ở văn phòng, mình cùng đi nhé.” 办公室 = văn phòng."),
M("12. 你为什么每天用这么多时间学外语？",MA10,0,"Hỏi lý do học ngoại ngữ → “Tôi muốn nâng cao trình độ trước khi ra nước ngoài.” 提高水平."),
M("13. 你和妹妹在一个学校读书吗？",MA10,5,"Hỏi có học cùng trường không → “Đúng. Mình học lớp ba, em học lớp hai.” 读三年级 = học năm thứ ba."),
M("14. 我总是忘了这个字怎么写。",MA10,2,"Than quên cách viết chữ → khuyên “Bạn viết vào vở, mỗi ngày viết vài lượt là nhớ.” 写几遍."),
M("15. 马上就要考试了，咱们一起复习吧。",MA10,1,"Rủ ôn thi chung → “Ý hay! Toán mình giúp bạn, môn lịch sử bạn giúp mình nhiều nhé.” 在…上 = về mặt …")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 差 · B 要求 · C 当然 · D 遇到 · E 鞋 · F 清楚 (E 鞋 không dùng).",items:[
M("16. 我昨天在学校门口（ ）了以前的体育老师。",MB10,3,"遇到了以前的老师 = tình cờ gặp thầy cũ. 遇到 (yùdào) = gặp phải, gặp."),
M("17. 他这次考试考得很（ ），因为没认真复习。",MB10,0,"考得很差 = thi rất kém. Lý do “không ôn cẩn thận”. 差 (chà) = kém."),
M("18. 我在教室外面，听不（ ）老师说什么。",MB10,5,"听不清楚 = nghe không rõ. 清楚 là bổ ngữ kết quả: 听清楚 / 听不清楚."),
M("19. A：你能帮我把这本书还给李老师吗？ B：（ ）可以。",MB10,2,"当然可以 = đương nhiên được. Đáp đồng ý một cách chắc chắn."),
M("20. A：老师（ ）我们明天把错题本拿给他。 B：我的错题太多了，今天晚上一定写不完。",MB10,1,"老师要求我们… = thầy yêu cầu chúng ta … 要求 (yāoqiú), đi với bổ ngữ là việc phải làm.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 张老师教我们外语。他上课讲得很清楚，还常在休息的时候让我们听音乐，同学们都很喜欢他。——关于张老师，可以知道什么？",["A 他教音乐","B 他上课听音乐","C 学生都很喜欢他"],2,"“同学们都很喜欢他” → C. Thầy dạy ngoại ngữ (A sai); nghe nhạc vào giờ nghỉ, không phải trong giờ học (B sai)."),
M("22. 今天有历史课，但是我忘了带历史课本。上课时，我和同学一起看书、做练习，有点儿不方便。下次我一定会记得带。——他今天怎么了？",["A 没带课本","B 没做练习","C 没上历史课"],0,"“忘了带历史课本” = quên mang sách giáo khoa lịch sử. Vẫn làm bài (B sai) và có đi học (C sai)."),
M("23. （昨天作业里的几个错题我不太明白，想问问李老师。进办公室的时候，李老师正在给别的同学讲题，我站在旁边听了一会儿，发现我想问的句子跟这几个同学一样。李老师讲得很清楚，听完我们都明白了。我把作业本放进书包里，高高兴兴地走出了办公室。）他为什么去找李老师？",["A 他想找作业本","B 他有不明白的题","C 李老师要给他讲题"],1,"“几个错题我不太明白，想问问李老师” = có mấy câu sai không hiểu, muốn hỏi thầy → B."),
M("24. （同一段文章）关于李老师，可以知道什么？",["A 在上课","B 在教室里等他","C 在给学生讲题"],2,"“李老师正在给别的同学讲题” = thầy đang giảng bài cho học sinh khác → C. Họ ở văn phòng, không phải lớp học.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 她一般（___）这些东西放在桌子上。  (bǎ)",["把"],"把 (bǎ) là giới từ trong câu chữ 把: 把 + vật + động từ + nơi chốn. “把这些东西放在桌子上”."),
F("26. 老师要求我们这个星期就开始（___）习。  (fù)",["复"],"复习 (fùxí) = ôn tập. 复 có bộ 夊 và 日 (lặp lại)."),
F("27. 这（___）话我没听懂，请你再说一遍。  (jù)",["句"],"一句话 / 这句话 = câu nói này. 句 (jù) là lượng từ của câu; cũng trong 句子.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: học sinh giơ tay trong lớp) Dùng 努力 đặt câu.","努力","他上课很努力，总是第一个举手回答问题。","努力 = cố gắng, chăm chỉ. 努力学习 = chăm chỉ học."),
T("29. (Hình: nhóm học sinh đi vào trường) Dùng 后年 đặt câu.","后年","他们后年就要上大学了。","后年 (hòunián) = năm sau nữa. 今年 → 明年 → 后年."),
T("30. (Hình: hai bạn nữ ngồi trò chuyện trên sofa) Dùng 对话 đặt câu.","对话","她们正在用中文对话。","对话 = đối thoại, trò chuyện. 用中文对话 = nói chuyện bằng tiếng Trung.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 遍 · B 难 · C 差 · D 讲 · E 清楚. Nhóm 2 (6-10): A 认真 · B 复习 · C 提高 · D 要求 · E 当然.",items:[
M("1. 我再说一（ ），请大家认真听。",["A 遍","B 难","C 差","D 讲","E 清楚"],0,"再说一遍 = nói lại một lần nữa. 遍 là lượng từ."),
M("2. 你的汉字写得太（ ）了，要多练习才能写好。",["A 遍","B 难","C 差","D 讲","E 清楚"],2,"写得太差了 = viết kém quá. “Phải luyện nhiều mới viết tốt” hợp với nghĩa chê."),
M("3. 老师上课说什么我没听（ ），你再告诉我一下吧。",["A 遍","B 难","C 差","D 讲","E 清楚"],4,"没听清楚 = nghe không rõ. 听 + 清楚."),
M("4. 李老师，可以给我（ ）一下我做错的这几个题吗？",["A 遍","B 难","C 差","D 讲","E 清楚"],3,"给我讲一下 = giảng cho tôi một chút. 给我 + 讲 + 一下 + bài sai."),
M("5. 今天这几个题有点儿（ ），好多同学都没听明白。",["A 遍","B 难","C 差","D 讲","E 清楚"],1,"有点儿难 = hơi khó. Vì vậy nhiều bạn “没听明白”."),
M("6. A：今天的作业你写完了吗？ B：没有，老师（ ）写500个字，我只写了一半。",["A 认真","B 复习","C 提高","D 要求","E 当然"],3,"老师要求写500个字 = thầy yêu cầu viết 500 chữ. 要求 + động từ."),
M("7. A：你有什么（ ）外语水平的好方法吗？ B：没什么特别的，多听多说就行了。",["A 认真","B 复习","C 提高","D 要求","E 当然"],2,"提高外语水平 = nâng cao trình độ ngoại ngữ."),
M("8. A：你还在想考试的事吗？一次考试没考好没关系。 B：好，我不想了。我以后会好好（ ）的。",["A 认真","B 复习","C 提高","D 要求","E 当然"],1,"以后会好好复习的 = sau này sẽ ôn tập thật tốt. 好好 + động từ."),
M("9. A：我高中的时候没遇到好老师，所以成绩越来越差。 B：老师（ ）重要，但是自己的努力也很重要。",["A 认真","B 复习","C 提高","D 要求","E 当然"],4,"老师当然重要，但是… = thầy cô đương nhiên quan trọng, nhưng … 当然 …，但是 …"),
M("10. A：这次你数学考试考了100分，你是怎么做到的？ B：做完以后，我又（ ）地检查了一遍。",["A 认真","B 复习","C 提高","D 要求","E 当然"],0,"认真地检查了一遍 = kiểm tra cẩn thận một lượt. 认真地 + động từ.")
]}
];
const MA11=["A 对我来说，开心最重要。","B 我想我会把他们接到我这儿。","C 啊，不好意思，那应该在哪儿开会？","D 是的，生活很方便，环境也不错，我很满意。","E 当然。我们先坐公交车，然后换地铁。","F 901室或902室都行，现在里面都有我的同事。"];
const MB11=["A 城市","B 邮箱","C 机会","D 办法","E 鞋","F 后天"];
EX[11]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("我妈妈看起来非常年（ ）。 Chọn chữ đúng:",["轻","经"],0,"“年轻” (niánqīng) = trẻ. 轻 có bộ 车 (xe) bên trái, nghĩa gốc là “nhẹ”. 经 có bộ 纟 (sợi tơ)."),
M("你最近怎么（ ）常请假？ Chọn chữ đúng:",["经","轻"],0,"“经常” (jīngcháng) = thường xuyên. 经 có bộ 纟 (tơ). Còn 经理 = giám đốc. Nhớ: 年轻 (轻), 经常/经理 (经)."),
M("“地”trong 地点 đọc là gì?",["dì","de"],0,"地点 (dìdiǎn) = địa điểm. 地 là danh từ (đất, nơi chốn) đọc dì."),
M("“地”trong 高兴地说 đọc là gì?",["dì","de"],1,"高兴地说 (gāoxìng de shuō) = vui vẻ nói. 地 sau tính từ để bổ nghĩa cho động từ, đọc nhẹ de.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 公司、工作、会议、开会、会、办公室、会议室、笔记本电脑、声音、邮箱、邮件、解决、请假、休假、上班、下班、经理、同事、城市、市、机会。Gõ chữ Hán vào ô.",items:[
F("你说什么？我怎么听不到（___）了。",["声音"],"听不到声音了 = không nghe thấy tiếng nữa. 声音 (shēngyīn) = âm thanh, giọng."),
F("经理不在（___）里，他去洗手间了。",["办公室"],"经理不在办公室里 = giám đốc không có trong văn phòng. 办公室 là nơi làm việc."),
F("这个问题太难了，公司里谁都没办法（___）。",["解决"],"没办法解决 = không có cách giải quyết. 解决问题 là cụm cố định."),
F("我下个星期（___），打算去北京旅游。",["休假"],"休假 (xiūjià) = nghỉ phép. Kế hoạch đi du lịch nên xin nghỉ phép tuần sau."),
F("请大家到第一会议室，我们十点（___）。",["开会"],"开会 (kāihuì) = họp. 到第一会议室，十点开会 = tới phòng họp 1, 10 giờ họp.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 小王，你把会议地点写错了。",MA11,2,"Bị báo ghi sai địa điểm họp → “Ồ, xin lỗi, vậy nên họp ở đâu?” 把…写错了 = viết sai …"),
M("12. 看来你很喜欢这个小区。",MA11,3,"“Có vẻ bạn thích khu này” → “Vâng, sống tiện, môi trường cũng tốt, mình rất hài lòng.” 看来 = có vẻ như."),
M("13. 请问，我把笔记本送到哪儿？",MA11,5,"Hỏi đem laptop đến đâu → “Phòng 901 hoặc 902 đều được, trong đó có đồng nghiệp của tôi.” 或 = hoặc."),
M("14. 你找工作的时候，最关心什么？",MA11,0,"Hỏi quan tâm gì nhất khi tìm việc → “Đối với tôi, vui vẻ là quan trọng nhất.” 对我来说 = đối với tôi."),
M("15. 你会为家人离开这里，回到他们住的城市吗？",MA11,1,"Hỏi có vì gia đình rời nơi này không → “Mình nghĩ sẽ đón họ đến chỗ mình.” 把他们接到我这儿 = đón họ đến chỗ tôi.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 城市 · B 邮箱 · C 机会 · D 办法 · E 鞋 · F 后天 (E 鞋 không dùng).",items:[
M("16. 我今天得到了一个去上海工作的（ ），特别开心。",MB11,2,"得到一个机会 = nhận được một cơ hội. 一个机会 là cụm trong bài."),
M("17. 我（ ）就休假了，这两天做不完这个工作，您还是让别人做吧。",MB11,5,"后天就休假了 = ngày kia là nghỉ phép rồi. Hai ngày không làm xong nên nhờ người khác."),
M("18. 他们都收到公司发的邮件了，我的（ ）里怎么没有？",MB11,1,"我的邮箱里 = trong hòm thư của tôi. 邮箱 chứa 邮件."),
M("19. A：你去过哪些（ ）？ B：我才来中国三个星期，除了北京，哪儿都没去过。",MB11,0,"去过哪些城市 = đã đến những thành phố nào. B đáp “ngoài Bắc Kinh chưa đi đâu”."),
M("20. A：会议室的电脑坏了，你有什么（ ）吗？ B：我去拿办公室的笔记本电脑吧，看看能不能接上。",MB11,3,"有什么办法吗 = có cách nào không? B đưa ra cách giải quyết: lấy laptop.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 我最愿意教小学生，因为孩子的世界很简单，跟他们在一起，我觉得自己年轻了很多。——他为什么喜欢教小孩子？",["A 他现在很年轻","B 教的东西很简单","C 孩子的世界很简单"],2,"“因为孩子的世界很简单” → C. Đây là lý do trực tiếp. A, B chỉ là chi tiết lệch ý."),
M("22. 今天会议上经理说的那两个办法，虽然同事们都觉得第一个好，但我觉得第二个更好，因为它能更快地解决问题。——关于第二个办法，可以知道什么？",["A 同事们觉得好","B 不能解决问题","C 能更快解决问题"],2,"“第二个更好，因为它能更快地解决问题” → C. Đồng nghiệp chọn cách thứ nhất (A sai)."),
M("23. （请大家安静一下，听我说。我们明天早上七点在宾馆门口见，一起坐汽车去高铁站。大家今晚就把行李准备好，明早离开前一定要再认真检查一下，别忘了自己的东西。我会为大家准备好早饭，明天六点带过来。大家可以在宾馆里吃，或者到了高铁站再吃，但是不能在汽车上吃。）大家应该什么时候把行李准备好？",["A 今天晚上","B 明早6:00","C 明早7:00"],0,"“大家今晚就把行李准备好” = tối nay phải chuẩn bị xong hành lý. 7 giờ là lúc gặp nhau, 6 giờ là lúc đem bữa sáng."),
M("24. （同一段文章）大家不能在哪儿吃早饭？",["A 宾馆里","B 汽车上","C 高铁站里"],1,"“但是不能在汽车上吃” = không được ăn trên xe. Có thể ăn trong khách sạn hoặc ở ga.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 你说话（___）音大一点儿好吗？我听不清楚。  (shēng)",["声"],"声音 (shēngyīn) = âm thanh, giọng. “Bạn nói to chút được không? Mình nghe không rõ.”"),
F("26. 不好意思，我不太舒服，想请（___）回去休息一下。  (jià)",["假"],"请假 (qǐngjià) = xin nghỉ. 请假回去休息 = xin nghỉ về nghỉ ngơi."),
F("27. 张经理，我（___）您不在市里，给您打个电话，问一下您在哪儿。  (pà)",["怕"],"怕 (pà) = sợ, e rằng. “Tôi e giám đốc không ở trong thành phố nên gọi hỏi.” 怕 có bộ 忄 (tâm).")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: toàn cảnh thành phố từ trên cao) Dùng 城市 đặt câu.","城市","上海是一个很大的城市。","城市 = thành phố. 大城市 = thành phố lớn."),
T("29. (Hình: đôi nam nữ ngồi xem điện thoại ở công viên) Dùng 声音 đặt câu.","声音","手机的声音太小了，我听不清楚。","声音 = âm thanh. 声音大/小 = tiếng to/nhỏ."),
T("30. (Hình: phòng họp, laptop trên bàn) Dùng 笔记本 (电脑) đặt câu.","笔记本","会议室里有一台笔记本电脑。","笔记本电脑 = laptop. Lượng từ thường dùng: 一台. (笔记本 một mình còn có thể là cuốn vở.)")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 发 · B 怕 · C 为 · D 或者 · E 机会. Nhóm 2 (6-10): A 办法 · B 解决 · C 只能 · D 离开 · E 愿意.",items:[
M("1. 这是同事们（ ）你准备的礼物。",["A 发","B 怕","C 为","D 或者","E 机会"],2,"为你准备 = chuẩn bị cho bạn. 为 + người + động từ."),
M("2. 下班以前我得把这封邮件（ ）给大家。",["A 发","B 怕","C 为","D 或者","E 机会"],0,"发邮件给大家 = gửi email cho mọi người. 把 + 邮件 + 发给 + người."),
M("3. 今天好几个人请假了，我们明天（ ）后天再开会吧。",["A 发","B 怕","C 为","D 或者","E 机会"],3,"明天或者后天 = ngày mai hoặc ngày kia. 或者 dùng trong câu khẳng định để nối các lựa chọn."),
M("4. 每次开会我都不说话，因为我总是（ ）说错话。",["A 发","B 怕","C 为","D 或者","E 机会"],1,"怕说错话 = sợ nói sai. 怕 + động từ."),
M("5. 这次去上海开会是个好（ ），你可以多认识一些新同事。",["A 发","B 怕","C 为","D 或者","E 机会"],4,"一个好机会 = một cơ hội tốt. Gặp đồng nghiệp mới là cơ hội."),
M("6. A：你为什么要（ ）现在的公司？ B：对我来说，多跟家人在一起比工作更重要。",["A 办法","B 解决","C 只能","D 离开","E 愿意"],3,"离开公司 = rời công ty. Lý do: ở bên gia đình quan trọng hơn."),
M("7. A：工作中遇到不能（ ）的问题，你怎么办？ B：请同事帮忙，多跟他们学习。",["A 办法","B 解决","C 只能","D 离开","E 愿意"],1,"不能解决的问题 = vấn đề không giải quyết được. Rồi nhờ đồng nghiệp giúp."),
M("8. A：每次遇到问题，他都会帮我们一起想（ ）。 B：所以大家都喜欢和他做朋友。",["A 办法","B 解决","C 只能","D 离开","E 愿意"],0,"一起想办法 = cùng nghĩ cách. 想办法 là cụm cố định."),
M("9. A：你（ ）去别的城市工作吗？ B：经理已经问过我了，我还没想好呢。",["A 办法","B 解决","C 只能","D 离开","E 愿意"],4,"你愿意…吗 = bạn có muốn/sẵn lòng … không. Hỏi ý nguyện chuyển thành phố làm việc."),
M("10. A：这么多工作今天做不完了，（ ）明天再说。 B：行，明天我和你一起把这些做完。",["A 办法","B 解决","C 只能","D 离开","E 愿意"],2,"只能明天再说 = đành để mai tính. 只能 = chỉ có thể, đành.")
]}
];
const MA12=["A 是啊，每天都热得不想出门，还是房间里凉快。","B 李老师把雨伞借给我了，咱们一起走吧。","C 希望越来越多的人关注这个问题。","D 不一定，去年一次也没下。","E 当然。我们先坐公交车，然后换地铁。","F 医生也这么说，但是我已经习惯了。"];
const MB12=["A 变成","B 刚才","C 常常","D 关注","E 鞋","F 地方"];
EX[12]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("我去（ ）公室找李老师。 Chọn chữ đúng:",["办","为"],0,"“办公室” (bàngōngshì) = văn phòng. 办 có hai chấm hai bên, nét gọn. 为 (wèi) có thêm nét chấm ở trên: 为了, 为什么."),
M("（ ）了得到好成绩，我要认真复习。 Chọn chữ đúng:",["为","办"],0,"“为了” (wèile) = để, vì. 为 có nét chấm bên trên và nét móc. Nhớ: 办 = làm (办法), 为 = vì (为什么)."),
M("“着”trong 着急 đọc là gì?",["zháo","zhe"],0,"着急 (zháojí) = sốt ruột, lo lắng. 着 đọc zháo khi nghĩa là “bị, chạm tới” như 着急, 着凉."),
M("“着”trong 坐着喝茶 đọc là gì?",["zháo","zhe"],1,"坐着 (zuòzhe) = đang ngồi. 着 sau động từ chỉ trạng thái kéo dài, đọc nhẹ zhe.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 季节、四季、春天、夏天、秋天、冬天、刮风、下雨、下雪、阴、晴、冷、热、凉快、冰、变、变化、变成、伞、雨伞、雨衣、开花、街、花园、公园、园、船、地方。Gõ chữ Hán vào ô.",items:[
F("这些树都（___）了，公园更漂亮了。",["开花"],"树/花开花了 = đã nở hoa. 开花 (kāihuā) là động từ. Công viên càng đẹp hơn."),
F("我喜欢一年有（___）、春夏秋冬都不一样的城市。",["四季"],"一年有四季 = một năm có bốn mùa. 四季 (sìjì), liệt kê “春夏秋冬”."),
F("这条（___）不太长，旁边都是高高的树，夏天在这里走凉快极了。",["街"],"这条街 = con phố này. 条 là lượng từ của đường/phố. 街 (jiē) = phố."),
F("这些树现在是绿色的，秋天就会（___）红色或者黄色。",["变成"],"变成 (biànchéng) = biến thành. 秋天就会变成红色 = mùa thu sẽ chuyển sang màu đỏ."),
F("听说那个（___）环境特别好，旁边还有一个大花园。",["地方"],"那个地方 = nơi đó. 地方 (dìfang) = chỗ, nơi. 环境好 = môi trường tốt.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 这里冬天常下雪吗？",MA12,3,"Hỏi mùa đông có hay tuyết không → “Không chắc, năm ngoái chưa lần nào.” 不一定 = chưa chắc."),
M("12. 雨越下越大，一会儿怎么回家？",MA12,1,"Mưa càng lúc càng lớn, lát về nhà sao? → “Cô Lý đã cho tôi mượn ô, mình cùng đi nhé.” 把…借给我."),
M("13. 最近天气太热，空调都快要卖完了。",MA12,0,"Trời nóng, điều hòa sắp bán hết → “Đúng, nóng đến không muốn ra khỏi nhà, ở trong phòng mát hơn.” 凉快 = mát."),
M("14. 环境越来越差，我们得想想办法。",MA12,2,"Môi trường ngày càng tệ → “Hy vọng ngày càng nhiều người quan tâm vấn đề này.” 关注 = quan tâm, chú ý."),
M("15. 虽然夏天运动完很热，但是你也不应该马上喝很多冰水。",MA12,5,"Lời khuyên đừng uống nhiều nước đá ngay → “Bác sĩ cũng nói vậy, nhưng mình quen rồi.” 习惯了 = quen rồi.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 变成 · B 刚才 · C 常常 · D 关注 · E 鞋 · F 地方 (E 鞋 không dùng).",items:[
M("16. 这个花园很安静，我吃完早饭（ ）一个人来这里走走。",MB12,2,"常常一个人来 = thường một mình đến. 常常 + động từ, diễn tả hành động lặp lại."),
M("17. （ ）还晴天呢，怎么突然就下起雨来了？",MB12,1,"刚才还晴天 = ban nãy còn nắng cơ mà. 刚才 (gāngcái) chỉ khoảng thời gian vừa qua."),
M("18. 他每天早上都看新闻，非常（ ）天气的变化。",MB12,3,"关注天气的变化 = quan tâm sự thay đổi thời tiết. Ngày nào cũng xem tin tức."),
M("19. A：你在这儿住了好几年了，早就习惯了吧？ B：是的。这里已经（ ）我的第二个家了，我会一直住下去。",MB12,0,"变成我的第二个家 = trở thành nhà thứ hai của tôi. 变成 + danh từ."),
M("20. A：咱们找个（ ）休息一会儿吧，雨可能要下起来了。 B：好。前面有一家咖啡店，马上就到了。",MB12,5,"找个地方休息 = tìm chỗ nghỉ. B gợi ý quán cà phê phía trước — đúng là một “địa điểm”.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 今天早上一出门，我就发现比昨天冷得多。走了一会儿天突然黑了，我马上决定回家去拿雨伞了。——今天早上的天气怎么样？",["A 下雨了","B 一直阴天","C 比昨天冷多了"],2,"“比昨天冷得多” = lạnh hơn hôm qua nhiều → C. Trời “突然黑了” rồi mới tính mang ô, nên chưa chắc đã mưa (A sai)."),
M("22. 下了好几天的雨，今天下午终于出太阳了，天气很舒服。我和朋友一起去公园走了走，公园里的花都开了，来看花的人挺多的。——他为什么和朋友一起去公园？",["A 天气很舒服","B 公园里人不多","C 想找凉快的地方"],0,"Mưa mấy ngày, chiều nay có nắng, “天气很舒服” nên đi công viên. Người xem hoa khá đông (B sai); trời dễ chịu chứ không nóng (C sai)."),
M("23. （这张照片很有意思，是我跟同学们爬山的时候照的。那天我们爬完山就住在山上了。虽然是夏天，但太阳下山以后天气特别冷，风也很大。别的同学或者带了长裤，或者带了大衣，我只穿了一条短裤和一件衬衫。因为太冷了，同学们把雨衣都借给了我。你看，照片上就我一个人穿着好几件雨衣。）那天山上的天气怎么样？",["A 很热","B 下雨了","C 太阳下山后很冷"],2,"“太阳下山以后天气特别冷” → C. Là mùa hè nhưng ban đêm trên núi lạnh. Không nói trời mưa (B sai)."),
M("24. （同一段文章）同学们为什么把雨衣借给他？",["A 因为拍照有意思","B 因为他没带大衣","C 因为他雨衣丢了"],1,"Bạn khác mang quần dài hoặc áo khoác, còn anh chỉ có quần short và áo sơ mi → “太冷了” nên cho mượn áo mưa; tức là anh không mang áo ấm → B.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 今天（___）刮得很大，我们别去坐船了。  (fēng)",["风"],"刮风 (guāfēng) = nổi gió. 风 là hình con trùng trong gió (虫 bên trong)."),
F("26. 这几年住下来，我最喜欢的（___）节还是秋天。  (jì)",["季"],"季节 (jìjié) = mùa. 季 gồm 禾 (lúa) + 子 (con): mùa vụ."),
F("27. 秋天来了，天气变（___）快了。  (liáng)",["凉"],"变凉快了 = trở nên mát mẻ. 凉 (liáng) có bộ 冫 (băng) bên trái: lạnh, mát.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: cô gái che ô dưới mưa) Dùng 刚才 đặt câu.","刚才","刚才还是晴天，现在就下雨了。","刚才 = ban nãy, vừa rồi. Nói về một thời điểm trong quá khứ rất gần."),
T("29. (Hình: người đàn ông ngồi đọc sách ở công viên mùa thu) Dùng 常常 đặt câu.","常常","他常常来公园看书。","常常 = thường xuyên. Đứng trước động từ."),
T("30. (Hình: cô gái vén rèm nhìn ra thành phố mưa) Dùng 关注 đặt câu.","关注","她每天都关注天气的变化。","关注 = quan tâm theo dõi. 关注 + danh từ: 关注天气, 关注新闻.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 刮 · B 季节 · C 把 · D 借 · E 地方. Nhóm 2 (6-10): A 刚才 · B 关注 · C 变成 · D 常常 · E 变.",items:[
M("1. 突然（ ）起风来了，可能会下雨。",["A 刮","B 季节","C 把","D 借","E 地方"],0,"刮起风来 = nổi gió lên. 刮风 là cụm cố định, 起来 chỉ bắt đầu."),
M("2. 我在昨天拍照的（ ）等你，别走错了。",["A 刮","B 季节","C 把","D 借","E 地方"],4,"昨天拍照的地方 = nơi hôm qua chụp ảnh. Mệnh đề + 的 + 地方."),
M("3. 这（ ）雨伞不大不小，可以放在书包里。",["A 刮","B 季节","C 把","D 借","E 地方"],2,"这把雨伞 = cái ô này. 把 (bǎ) là lượng từ của vật có tay cầm: 一把雨伞."),
M("4. 我把这件雨衣（ ）给你吧，我开车不需要穿。",["A 刮","B 季节","C 把","D 借","E 地方"],3,"借给你 = cho bạn mượn. 把…借给…, như bài trước. Lái xe thì không cần mặc."),
M("5. 这个（ ）北京不冷不热，很多人都在这个时候来旅游。",["A 刮","B 季节","C 把","D 借","E 地方"],1,"这个季节 = mùa này. Mùa Bắc Kinh “không lạnh không nóng” nên nhiều người du lịch."),
M("6. A：这里的冬天（ ）下雪吗？ B：不是，每年就二月雪最多。",["A 刚才","B 关注","C 变成","D 常常","E 变"],3,"常常下雪吗 = hay có tuyết không? B đáp “không, chỉ tháng hai nhiều nhất”."),
M("7. A：（ ）下大雨了，天气凉快了很多。 B：没错，每天都能这么凉快就好了。",["A 刚才","B 关注","C 变成","D 常常","E 变"],0,"刚才下大雨了 = ban nãy mưa to, nên trời mát hơn."),
M("8. A：这几天天气不好，我怕下午的飞机会晚点。 B：放心吧，我一直在（ ）天气，下午是晴天。",["A 刚才","B 关注","C 变成","D 常常","E 变"],1,"我一直在关注天气 = tôi luôn theo dõi thời tiết. 关注 + 天气."),
M("9. A：这里以前是一片草地，现在（ ）了学校和医院。 B：是啊，变化真大，都不认识了。",["A 刚才","B 关注","C 变成","D 常常","E 变"],2,"现在变成了学校和医院 = bây giờ biến thành trường học và bệnh viện."),
M("10. A：下了一晚上的雪，外面全都（ ）白了。 B：是的，太漂亮了！我是第一次见到这么大的雪，咱们出去看看吧。",["A 刚才","B 关注","C 变成","D 常常","E 变"],4,"变白了 = trở nên trắng. 变 + tính từ + 了; còn 变成 phải đi với danh từ, ở đây theo sau là tính từ 白 nên dùng 变.")
]}
];
const MA13=["A 这些都是我去过的地方。","B 谢谢，我很喜欢这位画家。","C 不好意思，可能是糖放多了。","D 好的，没想到天气越来越冷了。","E 当然。我们先坐公交车，然后换地铁。","F 那是张先生和王女士，他们是夫妻。"];
const MB13=["A 请客","B 感到","C 不同","D 放心","E 鞋","F 来自"];
EX[13]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("他说的意思你听明（ ）了吗？ Chọn chữ đúng:",["白","自"],0,"“明白” (míngbai) = hiểu. 白 (trắng) chỉ có một nét chấm ở trên. 自 (tự) có thêm một nét ngang ở trên nữa, như 自己, 来自."),
M("大家好，我来（ ）英国。 Chọn chữ đúng:",["自","白"],0,"“来自” (láizì) = đến từ. 自 có nét ngang thêm trên đầu so với 白. Còn 自行车 = xe đạp."),
M("“只”trong 一只 (一只大一只小) đọc là gì?",["zhī","zhǐ"],0,"一只 (yì zhī) = một chiếc, một con. Khi 只 là lượng từ thì đọc zhī (thanh 1). Ví dụ: 一只鞋."),
M("“只”trong 只能 đọc là gì?",["zhī","zhǐ"],1,"只能 (zhǐ néng) = chỉ có thể, đành phải. Khi 只 là phó từ “chỉ” thì đọc zhǐ (thanh 3).")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 请客、做客、客人、邻居、夫妻、丈夫、妻子、老、欢迎、礼物、酒、咖啡、茶、饮料、菜、糖、杯子、盘子、晚会、聊天儿、地图、南方、北方、东方、西方、来自。Gõ chữ Hán vào ô.",items:[
F("邻居常常来我家跟我（___）。",["聊天儿","聊天"],"跟我聊天儿 = trò chuyện với tôi. 聊天儿 (liáotiānr) là động từ ly hợp: 聊聊天儿."),
F("欢迎你们来我家（___），快请进。",["做客"],"来我家做客 = đến nhà tôi làm khách. 做客 (zuòkè) = đến thăm nhà người khác."),
F("谢谢你们来参加我的生日（___）。",["晚会"],"生日晚会 = tiệc sinh nhật buổi tối. Cụm có trong bảng cụm từ: 生日晚会."),
F("我来自中国（___），那里冬天特别冷。",["北方"],"中国北方 = miền Bắc Trung Quốc. “Mùa đông rất lạnh” hợp với phương Bắc."),
F("今天我（___），大家多点点儿、多吃点儿，别客气。",["请客"],"今天我请客 = hôm nay tôi mời (tôi trả tiền). 请客 (qǐngkè) = đãi khách; đi với 别客气.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 那边的两个人是谁？",MA13,5,"Hỏi hai người kia là ai → “Đó là ông Trương và bà Vương, họ là vợ chồng.” 夫妻 = vợ chồng."),
M("12. 你把蛋糕做得太甜了。",MA13,2,"Chê bánh quá ngọt → xin lỗi: “Xin lỗi, có lẽ đường bỏ nhiều.” 糖 = đường."),
M("13. 你的地图上怎么有这么多红点？",MA13,0,"Hỏi sao bản đồ có nhiều chấm đỏ → “Đây đều là những nơi mình từng đến.” 去过的地方."),
M("14. 我觉得你们家的这些画太漂亮了。",MA13,1,"Khen những bức tranh đẹp → “Cảm ơn, mình rất thích họa sĩ này.” 画家 = họa sĩ."),
M("15. 明天有雪，出去的话，就再加一件衣服吧。",MA13,3,"Dặn mai có tuyết thì mặc thêm áo → “Được, không ngờ trời càng lúc càng lạnh.” 没想到… = không ngờ.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 请客 · B 感到 · C 不同 · D 放心 · E 鞋 · F 来自 (E 鞋 không dùng).",items:[
M("16. 我在比赛中得到了好成绩，（ ）特别快乐。",MB13,1,"感到特别快乐 = cảm thấy đặc biệt vui. 感到 (gǎndào) + tính từ cảm xúc."),
M("17. 老师，我有一个问题：这两个词有什么（ ）？",MB13,2,"有什么不同 = có gì khác nhau. 不同 (bùtóng) = khác nhau."),
M("18. 大家好，我（ ）英国，欢迎你们有时间去旅游。",MB13,5,"我来自英国 = tôi đến từ nước Anh. 来自 + nơi chốn."),
M("19. A：今天我（ ），您想吃什么就点什么。 B：您太客气了，我吃什么都可以。",MB13,0,"今天我请客 = hôm nay tôi mời. “Muốn ăn gì cứ gọi” là câu của người đãi khách."),
M("20. A：下课后，别忘了把这些书放回办公室去。 B：好的，李老师，您（ ）吧。",MB13,3,"您放心吧 = cô cứ yên tâm. Đáp lại lời dặn đừng quên.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 喂，我才看见您的电话，刚才我去楼下接几位客人，没带手机。您找我有什么事？——他正在做什么？",["A 打电话","B 接客人","C 往楼下走"],0,"Anh đang nghe/gọi lại điện thoại: “我才看见您的电话…您找我有什么事?” Việc đón khách đã xảy ra “刚才” (ban nãy), nên giờ là đang nói chuyện điện thoại → A. (Câu này dễ nhầm.)"),
M("22. 你写作业以前先复习笔记吗？小安跟你不同，她是遇到不会做的题再看笔记。——小安是怎么做的？",["A 先复习","B 先写作业","C 边看笔记边写作业"],1,"Tiểu An khác bạn: gặp bài không biết làm mới xem ghi chép → làm bài trước, xem ghi chép khi cần → B."),
M("23. （明天晚上公司有一个晚会，小丽很想参加，但是她找不到合适的衣服，需要买一条新裙子。小丽希望同事明天有时间的话，能和她一起去买，但是同事明天白天要去开会，没有时间去商场，只能和小丽在晚会上见了。）小丽明天做什么？",["A 买衣服","B 去开会","C 和朋友吃饭"],0,"Tiểu Lệ cần mua váy mới; mai cô muốn đi mua cùng đồng nghiệp → ngày mai làm việc: mua quần áo. Người đi họp là đồng nghiệp (B sai)."),
M("24. （同一段文章）关于同事，可以知道什么？",["A 要去参加晚会","B 没有合适的衣服","C 要跟小丽去买裙子"],0,"“只能和小丽在晚会上见了” → đồng nghiệp sẽ dự tiệc tối. Ban ngày phải họp nên không đi mua cùng (C sai).")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 我下周休假，打算去（___）方旅游。  (nán)",["南"],"南方 (nánfāng) = miền Nam. 南 trông như cái tháp có hai ô bên dưới."),
F("26. 五个人点四个菜有点儿少，再（___）两个吧。  (jiā)",["加"],"再加两个 = gọi thêm hai món nữa. 加 = thêm, gồm 力 + 口."),
F("27. 今天是我的生日，这是妈妈送我的生日（___）物。  (lǐ)",["礼"],"礼物 (lǐwù) = quà tặng. 礼 có bộ 礻 (thị: cúng lễ) bên trái.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: gia đình tặng quà cho chủ nhà ở cửa) Dùng 做客 đặt câu.","做客","周末我们去朋友家做客，还带了水果。","做客 = đến chơi nhà làm khách. 去…家做客."),
T("29. (Hình: người phụ nữ rửa đĩa) Dùng 盘子 đặt câu.","盘子","她在厨房洗盘子。","盘子 = cái đĩa. Lượng từ: 一个盘子. 洗盘子 = rửa đĩa."),
T("30. (Hình: ba cô gái trò chuyện ở quán cà phê) Dùng 聊天儿 đặt câu.","聊天","她们在咖啡店里一边喝咖啡一边聊天儿。","聊天儿 = trò chuyện. 一边……一边…… = vừa … vừa …")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 加 · B 放 · C 请客 · D 做客 · E 聊天儿. Nhóm 2 (6-10): A 不同 · B 直到 · C 来自 · D 感到 · E 放心. Câu 10: dùng 不同.",items:[
M("1. 我们一边吃饭一边（ ），时间过得很快。",["A 加","B 放","C 请客","D 做客","E 聊天儿"],4,"一边吃饭一边聊天儿 = vừa ăn vừa trò chuyện. 一边…一边… đi với hai động từ."),
M("2. 咱们只点了一个鸡肉，再（ ）几个肉菜吧。",["A 加","B 放","C 请客","D 做客","E 聊天儿"],0,"再加几个肉菜 = gọi thêm vài món thịt. 加 = thêm. (Trùng với bài viết chữ 加.)"),
M("3. 谢谢小王今天（ ），下周你们都去我家，我给大家做饭吃。",["A 加","B 放","C 请客","D 做客","E 聊天儿"],2,"谢谢小王今天请客 = cảm ơn Tiểu Vương hôm nay đãi. Tuần sau mình lại mời cơm → thể hiện sự đáp lễ."),
M("4. 在南方的一些城市，你去别人家（ ）的时候会先喝茶。",["A 加","B 放","C 请客","D 做客","E 聊天儿"],3,"去别人家做客的时候 = khi đến nhà người khác làm khách. Cụm 去…家做客."),
M("5. 桌子上（ ）着一些饮料，你们想喝什么就拿，跟在自己家一样。",["A 加","B 放","C 请客","D 做客","E 聊天儿"],1,"桌子上放着饮料 = trên bàn đặt sẵn đồ uống. 放着 = để/đặt (trạng thái kéo dài)."),
M("6. A：昨天的生日晚会玩得怎么样？ B：玩得太开心了，（ ）十一点我才回家。",["A 不同","B 直到","C 来自","D 感到","E 放心"],1,"直到十一点我才回家 = mãi đến 11 giờ tôi mới về. 直到…才…"),
M("7. A：你去外国人家做客，会不会（ ）不太习惯？ B：第一次是有一点儿，但是慢慢就习惯了。",["A 不同","B 直到","C 来自","D 感到","E 放心"],3,"会不会感到不太习惯 = có thấy không quen không? 感到 + cảm giác."),
M("8. A：你的同学们是哪国人？ B：他们都（ ）不同的地方，大家的文化也不一样。",["A 不同","B 直到","C 来自","D 感到","E 放心"],2,"他们都来自不同的地方 = họ đều đến từ những nơi khác nhau. 来自 + 不同的地方."),
M("9. A：现在你可以（ ）了，吃的喝的都准备好了。 B：我怕他们吃不习惯我做的菜。",["A 不同","B 直到","C 来自","D 感到","E 放心"],4,"你可以放心了 = bây giờ bạn có thể yên tâm rồi. B vẫn còn lo."),
M("10. A：你们国家过生日和这里过生日有什么（ ）？ B：差不多。我们也是先吃饭，再一起吃蛋糕。",["A 不同","B 直到","C 来自","D 感到","E 放心"],0,"有什么不同 = có gì khác. B đáp “差不多” (gần giống) → hợp với hỏi về sự khác biệt.")
]}
];
const MA14=["A 我有一个，不常用，我借给你吧。","B 我也不知道，我有事很早就离开了。","C 我的电脑打不开那个视频，怎么办？","D 我昨天去找了，这几本书都被别人借走了。","E 当然。我们先坐公交车，然后换地铁。","F 一本介绍中国历史和文化的电子书。"];
const MB14=["A 最好","B 忘记","C 怎么办","D 面前","E 鞋","F 有些"];
EX[14]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("（ ）说你们要表演一个节目。 Chọn chữ đúng:",["听","诉"],0,"“听说” (tīngshuō) = nghe nói. 听 có bộ 口 (miệng) bên trái. 诉 có bộ 讠 (lời nói) bên trái, dùng trong 告诉."),
M("老师告（ ）我们明天不上课。 Chọn chữ đúng:",["诉","听"],0,"“告诉” (gàosu) = nói cho biết. 诉 có bộ 讠 (ngôn) bên trái. Còn 听 là nghe (bộ 口)."),
M("“相”trong 相信 đọc là gì?",["xiāng","xiàng"],0,"相信 (xiāngxìn) = tin tưởng. 相 đọc thanh 1: xiāng khi nghĩa là “lẫn nhau”."),
M("“相”trong 照相 đọc là gì?",["xiāng","xiàng"],1,"照相 (zhàoxiàng) = chụp ảnh. 相 nghĩa là “ảnh, hình”, đọc thanh 4: xiàng.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 留学生、校长、名人、班级、节、网站、视频、报纸、电子书、词典、字典、图书馆、语言、故事、表演、节目、新年、难听、好听。Gõ chữ Hán vào ô.",items:[
F("爷爷喜欢每天一边吃早饭，一边读（___）。",["报纸"],"读报纸 = đọc báo. Cụm 读报纸 có trong bảng. Vừa ăn sáng vừa đọc báo."),
F("李老师上课的时候讲了一个有意思的（___），我们听得很开心。",["故事"],"讲故事 = kể chuyện. Cụm 讲故事 có trong bảng."),
F("我没看视频，我在看昨天从图书馆网站上借的一本（___）。",["电子书"],"一本电子书 = một cuốn sách điện tử. Mượn từ trang web thư viện nên là sách điện tử."),
F("今天我只上了一（___）课就回家了。",["节"],"一节课 = một tiết học. 节 (jié) là lượng từ cho tiết học."),
F("这个节目介绍了一位中国的（___），几乎每个中国人都认识他。",["名人"],"一位名人 = một người nổi tiếng. “Hầu như ai cũng biết” là đặc điểm của người nổi tiếng.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 你在看什么呢？",MA14,5,"Hỏi đang xem gì → “Một cuốn sách điện tử giới thiệu lịch sử và văn hóa Trung Quốc.”"),
M("12. 这本词典太旧了，我想买个电子词典。",MA14,0,"Nói muốn mua từ điển điện tử → “Mình có một cái, ít dùng, cho bạn mượn.” 借给你."),
M("13. 昨天的新年晚会是几点结束的？",MA14,1,"Hỏi buổi tiệc kết thúc lúc mấy giờ → “Mình cũng không biết, có việc nên rời đi rất sớm.”"),
M("14. 老师说先看视频，再开始写作业。",MA14,2,"Thầy bảo xem video trước → “Máy tính mình không mở được video đó, làm sao đây?” 打不开 = không mở được."),
M("15. 你不用去书店，图书馆有这些书。",MA14,3,"Bảo không cần ra hiệu sách, thư viện có → “Hôm qua mình đi tìm rồi, mấy cuốn này đều bị người khác mượn mất.” 被…借走了 (cấu trúc bị động).")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 最好 · B 忘记 · C 怎么办 · D 面前 · E 鞋 · F 有些 (E 鞋 không dùng).",items:[
M("16. 昨天的作业我（ ）写了，老师会不会不高兴？",MB14,1,"忘记写了 = quên viết (bài). 忘记 (wàngjì) + động từ/tân ngữ."),
M("17. 来看我们表演节目的人太多了，我们都（ ）紧张。",MB14,5,"有些紧张 = hơi căng thẳng. 有些 + tính từ (mức độ nhẹ, hơi)."),
M("18. 昨天的晚会上，我第一次在同学们（ ）跳了一个舞。",MB14,3,"在同学们面前 = trước mặt các bạn. 在 + người + 面前."),
M("19. A：我借的那本书不见了，（ ）？ B：我刚才还看见了，我跟你一块儿去教室里找找。",MB14,2,"“…，怎么办?” = làm sao đây? Sách mất nên lo; B đề nghị cùng đi tìm."),
M("20. A：我想学好中文，你有什么好办法？ B：你（ ）每天读一会儿中文书，或者看一些中文视频。",MB14,0,"你最好… = tốt nhất bạn nên… Dùng để đưa lời khuyên.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 我们班的新年晚会很有意思，有很多节目。除了同学们表演了节目，老师们也一起跳了一个舞。——关于新年晚会，可以知道什么？",["A 节目不多","B 老师唱歌了","C 晚会有意思"],2,"“新年晚会很有意思” → C. “有很多节目” nên A sai; thầy cô nhảy múa chứ không hát (B sai)."),
M("22. 我的汉语词典被弟弟拿走了，老师让我们用词典学汉字，我现在不知道怎么办。——他遇到什么问题了？",["A 他不想写作业","B 老师不让用词典","C 词典被弟弟拿走了"],2,"“我的汉语词典被弟弟拿走了” → từ điển bị em lấy đi → C. Thầy bảo dùng từ điển (B sai)."),
M("23. （我们学校的图书馆很大，有很多种语言的书，中文书是最多的。有的书我们可以借回家看，有的书只能在图书馆里看。现在越来越多的学生喜欢看电子书，所以图书馆的网站上也准备了很多电子书。学生不用来图书馆，在家里打开电脑或者手机就可以借到自己想看的书。）关于图书馆，可以知道：",["A 比较小","B 有不少中文书","C 书都可以借回家"],1,"“中文书是最多的” → có nhiều sách tiếng Trung → B. Thư viện lớn (A sai); “有的书只能在图书馆里看” nên không phải sách nào cũng mượn về (C sai)."),
M("24. （同一段文章）学生可以怎么借电子书？",["A 去书店借","B 去图书馆借","C 自己在网站上借"],2,"“不用来图书馆，在家里打开电脑或者手机就可以借到” → tự mượn trên website → C.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 老师一直相（___）我们能学好中文。  (xìn)",["信"],"相信 (xiāngxìn) = tin tưởng. 信 gồm 亻 (người) + 言 (lời): lời người đáng tin."),
F("26. 我很喜欢听妈妈讲我小时候的（___）事。  (gù)",["故"],"故事 (gùshi) = câu chuyện. 故 có 古 + 攵."),
F("27. 那个女生在电影里表演得特别好，所以她（___）大家记住了。  (bèi)",["被"],"被 (bèi) là chữ bị động: 她被大家记住了 = cô ấy được mọi người nhớ đến. 被 có bộ 衤 (áo).")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: nhóm học sinh cùng học ở thư viện) Dùng 一块儿 đặt câu.","一块儿","我们几个人一块儿在图书馆学习。","一块儿 = cùng nhau (như 一起). 跟…一块儿 + động từ."),
T("29. (Hình: các diễn viên đứng thành hàng sau buổi diễn) Dùng 最后 đặt câu.","最后","最后，大家一起走上台，向观众表示谢谢。","最后 = cuối cùng. Đứng đầu câu hoặc trước động từ."),
T("30. (Hình: hai bạn nữ cùng làm bài tập) Dùng 忘记 đặt câu.","忘记","她忘记带笔了，只好向同学借。","忘记 = quên. 忘记 + động từ/tân ngữ: 忘记带笔. 只好 = đành phải.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 故事 · B 最好 · C 有些 · D 一块儿 · E 表演. Nhóm 2 (6-10): A 最后 · B 面前 · C 相信 · D 留学生 · E 忘记.",items:[
M("1. 你今天看起来（ ）难过，遇到什么问题了？",["A 故事","B 最好","C 有些","D 一块儿","E 表演"],2,"有些难过 = hơi buồn. 有些 + tính từ."),
M("2. 图书馆的这本书我已经看完了，我很喜欢这个（ ）。",["A 故事","B 最好","C 有些","D 一块儿","E 表演"],0,"喜欢这个故事 = thích câu chuyện này. Sách thường kể chuyện."),
M("3. 她读不懂中文报纸，你（ ）把那个新闻给她讲一下。",["A 故事","B 最好","C 有些","D 一块儿","E 表演"],1,"你最好… = tốt nhất bạn nên … Đưa lời khuyên về việc giảng tin tức cho cô ấy."),
M("4. 网站上已经可以看到晚会的视频了，咱们（ ）看吧。",["A 故事","B 最好","C 有些","D 一块儿","E 表演"],3,"咱们一块儿看吧 = chúng ta cùng xem nhé. 一块儿 = cùng nhau."),
M("5. 她学过（ ），可以跟你们一起准备这个节目。",["A 故事","B 最好","C 有些","D 一块儿","E 表演"],4,"学过表演 = đã học diễn xuất → có thể cùng chuẩn bị tiết mục. 表演 (biǎoyǎn) = biểu diễn."),
M("6. A：你要（ ）自己，这次一定能比上次更好！ B：谢谢你，我会努力的。",["A 最后","B 面前","C 相信","D 留学生","E 忘记"],2,"你要相信自己 = bạn phải tin vào bản thân. Mẫu quen thuộc cuối bài."),
M("7. A：我刚才想说什么？突然就（ ）了。 B：你再想想，我们刚才在说运动会的事情。",["A 最后","B 面前","C 相信","D 留学生","E 忘记"],4,"突然就忘记了 = đột nhiên quên mất. B nhắc “nghĩ lại xem, đang nói chuyện hội thao”."),
M("8. A：你们学校的（ ）多吗？ B：越来越多，今年有三千多人。",["A 最后","B 面前","C 相信","D 留学生","E 忘记"],3,"留学生 (liúxuéshēng) = du học sinh. “三千多人” là số lượng du học sinh."),
M("9. A：你唱歌唱得那么好听，为什么没参加昨天的晚会？ B：我不喜欢在很多人（ ）表演。",["A 最后","B 面前","C 相信","D 留学生","E 忘记"],1,"在很多人面前表演 = biểu diễn trước nhiều người. 在…面前."),
M("10. A：这次考试你考得怎么样？ B：我已经很努力了，希望（ ）的成绩能好一些！",["A 最后","B 面前","C 相信","D 留学生","E 忘记"],0,"最后的成绩 = thành tích cuối cùng. Hy vọng điểm tổng kết khá hơn.")
]}
];
const MA15=["A 对，我去过中国十个以上的城市。","B 我不太了解他，只跟他见过几次。","C 我知道有一位老人很了解那里。","D 不是的，昨晚看足球比赛，睡得太晚了。","E 当然。我们先坐公交车，然后换地铁。","F 我明天要去南京旅游，把它放到朋友家了。"];
const MB15=["A 了解","B 游客","C 根据","D 遇见","E 鞋","F 附近"];
EX[15]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("我还有很多时间，不（ ）干不完。 Chọn chữ đúng:",["怕","拍"],0,"“不怕” (bú pà) = không sợ. 怕 có bộ 忄 (tâm/lòng) bên trái: sợ là cảm xúc. 拍 có bộ 扌 (tay): vỗ, chụp."),
M("你能帮我们（ ）张照吗？ Chọn chữ đúng:",["拍","怕"],0,"“拍照” (pāizhào) = chụp ảnh. 拍 có bộ 扌 (tay) vì dùng tay bấm máy. Nhớ: 怕 (忄 sợ) khác 拍 (扌 chụp, vỗ)."),
M("“了”trong 为了 đọc là gì?",["le","liǎo"],0,"为了 (wèile) = để, vì. 了 đọc nhẹ le khi là trợ từ hay một phần của từ như 为了, 好了."),
M("“了”trong 了解 đọc là gì?",["le","liǎo"],1,"了解 (liǎojiě) = hiểu rõ, tìm hiểu. 了 đọc liǎo (thanh 3) trong 了解, và cả trong 吃不了, 干不了.")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 小区、附近、马路、经过、公园、路边、东、南、西、北、西南、东北、东南、旅游、游客、景点、外地、山、河、海、黄河、南京、有名、草地。Gõ chữ Hán vào ô.",items:[
F("黄河是中国一条（___）的大河。",["有名"],"一条有名的大河 = một con sông lớn nổi tiếng. 有名 (yǒumíng) = nổi tiếng."),
F("你过（___）后再走200米就到了。",["马路"],"过马路 = băng qua đường (cụm trong bảng). Qua đường rồi đi tiếp 200 mét."),
F("听说你去南京了？你去了哪些（___）？",["景点"],"去了哪些景点 = đã đến những điểm tham quan nào. 景点 (jǐngdiǎn) = danh lam, điểm đến."),
F("你看，前面是绿绿的（___），我们过去坐一会儿吧。",["草地"],"绿绿的草地 = bãi cỏ xanh mướt. Có thể ngồi nghỉ trên cỏ."),
F("我住的小区（___）有好几家超市，买东西方便极了。",["附近"],"小区附近 = gần khu dân cư. 附近 (fùjìn) = lân cận, gần.")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 你和小王的关系怎么样？",MA15,1,"Hỏi quan hệ với Tiểu Vương → “Mình không hiểu rõ anh ấy lắm, chỉ gặp vài lần.” 了解 (liǎojiě) = hiểu rõ."),
M("12. 你平时也是十点多才起床吗？",MA15,3,"Hỏi ngày thường cũng 10 giờ mới dậy à? → “Không phải, tối qua xem bóng đá nên ngủ quá muộn.”"),
M("13. 听说你对中国文化特别感兴趣？",MA15,0,"Nghe nói bạn rất quan tâm văn hóa Trung Quốc → “Đúng, mình đã đến hơn mười thành phố ở Trung Quốc.” 十个以上 = từ mười trở lên."),
M("14. 我记得你养了一条狗，怎么不见了？",MA15,5,"Hỏi sao không thấy con chó → “Mai mình đi Nam Kinh du lịch, gửi nó ở nhà bạn rồi.” 把它放到朋友家了."),
M("15. 我想找个人给我讲讲那个城市的历史。",MA15,2,"Muốn tìm người kể về lịch sử thành phố đó → “Mình biết có một cụ già rất hiểu nơi đó.” 位 = vị (lượng từ người).")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 了解 · B 游客 · C 根据 · D 遇见 · E 鞋 · F 附近 (E 鞋 không dùng).",items:[
M("16. 大家可以（ ）自己的需要选择要买的东西。",MB15,2,"根据自己的需要 = dựa theo nhu cầu của mình. 根据 + danh từ + 选择/做…"),
M("17. 这些（ ）不一会儿就把要送人的礼物买好了。",MB15,1,"这些游客 = những du khách này. Họ mua xong quà tặng rất nhanh. 游客 (yóukè)."),
M("18. 我家（ ）有个公园，我经常去公园的草地上看书。",MB15,5,"我家附近 = gần nhà tôi. 附近有个公园 = gần đó có công viên."),
M("19. A：你（ ）黄河的历史吗？ B：当然，我们上课的时候学过。",MB15,0,"你了解黄河的历史吗 = bạn có hiểu về lịch sử sông Hoàng Hà không? B: “Tất nhiên, học trên lớp rồi.”"),
M("20. A：你今天怎么回来这么晚？ B：我在路上（ ）了一个老朋友，跟他聊了好久。",MB15,3,"在路上遇见了一个老朋友 = gặp một người bạn cũ trên đường. 遇见 (yùjiàn) = tình cờ gặp.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 你看课文的时候别着急，一段一段地看，一个词一个词地看，一定能看懂的。——看课文的时候应该怎么做？",["A 慢慢看","B 越看越快","C 边写边看"],0,"“别着急，一段一段地看，一个词一个词地看” = đừng vội, đọc từng đoạn từng từ → đọc chậm → A."),
M("22. 他爸爸是音乐学校的校长，妈妈是有名的音乐老师，可是他对音乐没什么兴趣。他想以后做个医生，帮助那些生病的人。——他以后想做什么工作？",["A 校长","B 医生","C 音乐老师"],1,"“他想以后做个医生” → muốn làm bác sĩ. Bố là hiệu trưởng, mẹ là cô giáo âm nhạc nhưng cậu không có hứng với âm nhạc."),
M("23. （我每天都刷牙，而且每次都刷三分钟以上，可是没想到还是牙疼。可能是因为最近一段时间，我吃了太多甜的东西。以后我应该少吃点儿甜的，有时间还要再去医院检查一下。）他为什么会牙疼？",["A 不是每天刷牙","B 吃了太多甜的","C 刷牙时间太短了"],1,"“可能是因为…我吃了太多甜的东西” → ăn quá nhiều đồ ngọt → B. Ngày nào anh cũng đánh răng, mỗi lần hơn 3 phút (A, C sai)."),
M("24. （同一段文章）他要做什么？",["A 多刷牙","B 少吃东西","C 去医院检查"],2,"“有时间还要再去医院检查一下” → sẽ đi bệnh viện khám. Anh định ăn ít đồ ngọt, không phải ăn ít nói chung (B sai).")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 这（___）时间，我一直住在朋友家里。  (duàn)",["段"],"这段时间 = khoảng thời gian này. 段 (duàn) là lượng từ cho đoạn, khoảng."),
F("26. 中国银行在（___）路的北边还是南边？  (mǎ)",["马"],"马路 (mǎlù) = đường lớn. 马 = con ngựa."),
F("27. 我家门前有一条小（___），我常去游泳。  (hé)",["河"],"一条小河 = một con sông nhỏ. 河 có bộ 氵 (nước) bên trái. 黄河 = Hoàng Hà.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: hai chàng trai ngồi ăn và trò chuyện) Dùng 聊 đặt câu.","聊","他们一边吃东西，一边聊天儿。","聊 = trò chuyện. 聊天儿, 聊聊 + chủ đề. 一边…一边… = vừa … vừa …"),
T("29. (Hình: ba cô gái mua sắm, xách nhiều túi) Dùng 经过 đặt câu.","经过","她们经过一家商店，进去买了不少东西。","经过 = đi ngang qua, đi qua. 经过 + địa điểm."),
T("30. (Hình: bố mẹ đón con tan học) Dùng 放学 đặt câu.","放学","放学后，爸爸妈妈来接孩子回家。","放学 = tan học. 放学后/放学以后 = sau khi tan học.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 段 · B 养 · C 外地 · D 遇见 · E 有名. Nhóm 2 (6-10): A 了解 · B 经过 · C 可是 · D 根据 · E 平时.",items:[
M("1. 我爷爷喜欢（ ）花，他家有很多漂亮的花。",["A 段","B 养","C 外地","D 遇见","E 有名"],1,"养花 = trồng hoa, nuôi hoa. 养 còn dùng: 养狗, 养猫."),
M("2. 昨天我在公园（ ）了一位老朋友，聊了很久。",["A 段","B 养","C 外地","D 遇见","E 有名"],3,"遇见了一位老朋友 = tình cờ gặp một người bạn cũ. 一位 + người."),
M("3. 他是从（ ）来的，还不太习惯这里的天气。",["A 段","B 养","C 外地","D 遇见","E 有名"],2,"从外地来的 = từ nơi khác đến. 外地 = tỉnh/thành khác, ngoại tỉnh."),
M("4. 这家饭馆在我们城市很（ ），很多人都来这里吃饭。",["A 段","B 养","C 外地","D 遇见","E 有名"],4,"很有名 = rất nổi tiếng. Vì nổi tiếng nên nhiều người đến ăn."),
M("5. 这本书我已经看了一（ ）时间了，越看越觉得有意思。",["A 段","B 养","C 外地","D 遇见","E 有名"],0,"一段时间 = một khoảng thời gian. 段 là lượng từ."),
M("6. A：这家饭馆很有名，咱们去尝尝吧！ B：今天是假期，人一定很多，（ ）人少的时候再去吧。",["A 了解","B 经过","C 可是","D 根据","E 平时"],4,"平时人少的时候再去 = lúc ngày thường ít người hãy đi. 平时 = ngày thường."),
M("7. A：公园有两个门，咱们进哪个门？ B：进东门吧，进去以后会（ ）一条很漂亮的小河。",["A 了解","B 经过","C 可是","D 根据","E 平时"],1,"会经过一条小河 = sẽ đi ngang qua một con sông nhỏ. 经过 + địa điểm."),
M("8. A：我早就想去南京旅游了，（ ）一直没时间去。 B：有机会咱们一起去。",["A 了解","B 经过","C 可是","D 根据","E 平时"],2,"早就想去…，可是一直没时间 = từ lâu đã muốn đi, nhưng mãi không có thời gian. 可是 = nhưng."),
M("9. A：我选什么课好呢？ B：你可以（ ）自己的兴趣来选择。",["A 了解","B 经过","C 可是","D 根据","E 平时"],3,"根据自己的兴趣 = dựa theo sở thích của bản thân. 根据 + danh từ."),
M("10. A：你对这座城市（ ）多少？ B：我只知道这里有很多好吃的，别的还不太清楚。",["A 了解","B 经过","C 可是","D 根据","E 平时"],0,"你对…了解多少 = bạn hiểu về … bao nhiêu? 对 + đối tượng + 了解.")
]}
];
const MA16=["A 一般来说，它吃饱了的话就睡觉了。","B 医院就在前面那条街上，带它去看看吧。","C 不是，这是我去中国西南看大熊猫的时候照的。","D 它一边动一边听，它能听见我们听不见的声音。","E 当然。我们先坐公交车，然后换地铁。","F 公园和动物园我都想去。"];
const MB16=["A 其实","B 好像","C 关于","D 认得","E 鞋","F 身边"];
EX[16]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("今天关门了，只（ ）明天再去。 Chọn chữ đúng:",["能","熊"],0,"“只能” (zhǐ néng) = chỉ có thể, đành. 能 phần dưới chỉ có hai nét móc 匕匕. 熊 (gấu) thêm bốn chấm 灬 ở dưới."),
M("大（ ）猫可爱极了。 Chọn chữ đúng:",["熊","能"],0,"“大熊猫” (dàxióngmāo) = gấu trúc. 熊 = gấu, có bốn chấm 灬 bên dưới (như bàn chân gấu). 能 = có thể, không có bốn chấm."),
M("“长”trong 校长 đọc là gì?",["zhǎng","cháng"],0,"校长 (xiàozhǎng) = hiệu trưởng. Khi 长 là “người đứng đầu, lớn lên” thì đọc zhǎng (thanh 3)."),
M("“长”trong 夏天白天很长 đọc là gì?",["zhǎng","cháng"],1,"很长 (hěn cháng) = rất dài. Nghĩa “dài” đọc cháng (thanh 2).")
]},
{t:"2. Từ vựng: chọn từ điền chỗ trống",note:"Từ cho sẵn: 大熊猫、牛、羊、鸡、狗、猫、鸟、动物、动物园、国宝、头、可爱、脏、饱、野生、奇怪、嘴、脸、脚、眼睛、养、张、照顾、喜爱、认得。Gõ chữ Hán vào ô.",items:[
F("你看，那些（___）在草地上吃草呢。",["牛","羊","牛羊"],"Ở bãi cỏ, ăn cỏ → bò, cừu (牛 hoặc 羊 đều hợp). Sách gốc gợi ý 牛羊 vì cả hai ăn cỏ."),
F("动物园里有很多可爱的（___）。",["动物"],"动物 (dòngwù) = động vật. 可爱的动物 = những con vật đáng yêu."),
F("听见我们的话，他的（___）马上变红了。",["脸"],"脸变红 = mặt đỏ lên (vì ngại). 脸 (liǎn) = mặt."),
F("虽然（___）小猫有点儿难，但是我还是想试试。",["养"],"养小猫 = nuôi mèo con. 养 (yǎng) = nuôi (cũng 养花, 养狗)."),
F("外面下雨了，地上挺脏的，你给小狗洗洗（___）吧。",["脚"],"Mưa, đất bẩn → rửa chân cho cún: 洗洗脚. 脚 (jiǎo) = chân (bàn chân).")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 这张照片是在北京动物园照的吗？",MA16,2,"Hỏi ảnh chụp ở sở thú Bắc Kinh à? → “Không, chụp khi mình đi Tây Nam Trung Quốc xem gấu trúc.” 西南 = tây nam."),
M("12. 你怎么知道它还想吃东西？",MA16,0,"Hỏi sao biết nó còn muốn ăn → “Thông thường ăn no là nó ngủ.” 一般来说 = nói chung, thường thì."),
M("13. 它看上去有点儿奇怪，半天没动了。",MA16,1,"Nó trông lạ, nửa ngày không cử động → “Bệnh viện ở ngay con phố phía trước, đưa nó đi khám đi.” 带它去看看."),
M("14. 这个周末你想去哪儿玩？",MA16,5,"Hỏi cuối tuần muốn đi đâu → “Công viên và sở thú mình đều muốn đi.” 都想去."),
M("15. 这只小狗真可爱，它的耳朵为什么一直动？",MA16,3,"Hỏi sao tai cún cứ động → “Nó vừa động vừa nghe, nghe được âm thanh mà ta không nghe được.” 一边…一边…")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 其实 · B 好像 · C 关于 · D 认得 · E 鞋 · F 身边 (E 鞋 không dùng).",items:[
M("16. 大家都以为他的工作不累，（ ）他每天早上五点多就起床，去照顾这些小动物。",MB16,0,"其实 = thực ra. Ai cũng tưởng không mệt, thực ra anh dậy từ hơn 5 giờ. Ý nghĩa đối lập."),
M("17. 我看了一个（ ）大熊猫的节目，现在非常想去动物园看大熊猫。",MB16,2,"关于大熊猫的节目 = chương trình về gấu trúc. 关于 + chủ đề + 的 + danh từ."),
M("18. 虽然我不能每天在它（ ），但是一有时间我就回家看它。",MB16,5,"在它身边 = ở bên cạnh nó. 身边 (shēnbiān) = bên cạnh mình."),
M("19. A：前面那只猫（ ）你家的猫。 B：不是，那是我邻居的猫。",MB16,1,"好像 = hình như. “Con mèo kia hình như là mèo nhà bạn.” B đáp “không phải”."),
M("20. A：你家的狗看见你以后为什么一直叫？ B：我离开家时间太久了，它已经不（ ）我了。",MB16,3,"不认得我了 = không nhận ra tôi nữa. 认得 (rènde) = nhận ra, biết.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 这几只小鸟现在什么都不会做，只会张着嘴等吃的，差不多一个星期以后才能用眼睛看这个世界。——小鸟现在怎么样？",["A 会自己找吃的","B 能看清楚东西","C 只会等着吃东西"],2,"“只会张着嘴等吃的” = chỉ biết há mỏ chờ ăn → C. Một tuần sau mới nhìn được nên B sai."),
M("22. 这种鱼很奇怪，嘴像鸟一样，长长的，还有两只大大的眼睛，它在水里游的时候，一会儿快一会儿慢，好像在做游戏。——这种鱼：",["A 喜欢做游戏","B 游得一直很快","C 看起来很奇怪"],2,"Mở đầu: “这种鱼很奇怪” → trông rất lạ → C. “好像在做游戏” chỉ là so sánh (A sai); bơi lúc nhanh lúc chậm (B sai)."),
M("23. （丽丽发现她的小猫好像生病了，它一直在沙发上，不吃东西也不愿意动。丽丽很担心，决定带它去家附近的动物医院看看。到了医院门口，她才知道医院冬天比夏天早关门一个小时，现在医生都下班了。丽丽只能先把小猫带回家照顾，明天早上再带它去看医生。）丽丽带小猫去医院时，发现：",["A 医生很忙","B 小猫病好了","C 医院关门了"],2,"“现在医生都下班了”, “早关门一个小时” → bệnh viện đã đóng cửa → C."),
M("24. （同一段文章）丽丽什么时候再带小猫去医院？",["A 今天晚上","B 明天早上","C 明天中午"],1,"“明天早上再带它去看医生” → sáng mai → B.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 它已经吃（___）了，现在在我脚边睡觉呢。  (bǎo)",["饱"],"吃饱了 = ăn no rồi. 饱 có bộ 饣 (ăn) bên trái."),
F("26. 我妹妹从小就喜欢小动（___），她一直想养一条小狗。  (wù)",["物"],"动物 (dòngwù) = động vật. 物 có bộ 牜 (bò) bên trái."),
F("27. 这只小鸟一直（___）着嘴，等着吃东西。  (zhāng)",["张"],"张着嘴 = há miệng. 张 (zhāng) là động từ “há, mở”; cũng là lượng từ 一张纸.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: cậu bé ôm chú chó, người dính đầy bùn) Dùng 脏 đặt câu.","脏","小狗和孩子都玩得身上很脏。","脏 (zāng) = bẩn. 身上很脏 = người rất bẩn. Trái nghĩa: 干净."),
T("29. (Hình: người phụ nữ rửa mặt bên chậu) Dùng 脸 đặt câu.","脸","她早上起来先洗脸。","脸 = mặt. 洗脸 = rửa mặt."),
T("30. (Hình: người chăm sóc đàn chó trên bãi cỏ) Dùng 照顾 đặt câu.","照顾","她每天都照顾这些小狗。","照顾 = chăm sóc. 照顾 + người/vật. 照顾小动物.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 照顾 · B 张 · C 饱 · D 奇怪 · E 脏. Nhóm 2 (6-10): A 认得 · B 关于 · C 其实 · D 一般 · E 半天.",items:[
M("1. 小猫看到妈妈后马上（ ）开嘴要吃的。",["A 照顾","B 张","C 饱","D 奇怪","E 脏"],1,"张开嘴 = há miệng ra. 张 + 开 + 嘴."),
M("2. 这个电影介绍了怎么（ ）离开爸爸妈妈的小动物。",["A 照顾","B 张","C 饱","D 奇怪","E 脏"],0,"怎么照顾小动物 = làm sao chăm sóc con vật nhỏ. 照顾 (zhàogù)."),
M("3. 这只大熊猫没吃（ ），你看它还在找吃的东西呢。",["A 照顾","B 张","C 饱","D 奇怪","E 脏"],2,"没吃饱 = chưa ăn no. 没吃饱, 还在找吃的 → vế sau xác nhận."),
M("4. 这个饭馆的桌子这么（ ），碗也不干净，咱们换一家吧。",["A 照顾","B 张","C 饱","D 奇怪","E 脏"],4,"桌子这么脏 = bàn bẩn thế này, bát cũng không sạch → nên đổi quán."),
M("5. 这只鸟好像飞不起来，而且吃东西的时候看起来也很（ ）。",["A 照顾","B 张","C 饱","D 奇怪","E 脏"],3,"看起来很奇怪 = trông rất lạ. Con chim không bay được nên “lạ”."),
M("6. A：小王，你在找什么？ B：我的手机不见了，我找了（ ）也没找到。",["A 认得","B 关于","C 其实","D 一般","E 半天"],4,"找了半天也没找到 = tìm cả buổi mà không thấy. 半天 = rất lâu."),
M("7. A：你想借哪本书？ B：我忘了名字，是一本（ ）动物的书。",["A 认得","B 关于","C 其实","D 一般","E 半天"],1,"一本关于动物的书 = một cuốn sách về động vật. 关于 + chủ đề + 的."),
M("8. A：这只小猫在小区里好几天了，是不是找不到家了？ B：我（ ）它，这是我邻居的小猫。",["A 认得","B 关于","C 其实","D 一般","E 半天"],0,"我认得它 = tôi nhận ra nó. “Đây là mèo nhà hàng xóm.”"),
M("9. A：你周末带孩子做什么？ B：如果天气好，我（ ）带孩子去公园里玩。",["A 认得","B 关于","C 其实","D 一般","E 半天"],3,"我一般带孩子去公园 = tôi thường đưa con ra công viên. 一般 = thường, nói chung."),
M("10. A：你怎么又去动物园了？ B：（ ）我也不想去，但是妈妈希望我和弟弟一起去。",["A 认得","B 关于","C 其实","D 一般","E 半天"],2,"其实我也不想去，但是… = thực ra tôi cũng không muốn đi, nhưng … Cấu trúc nhượng bộ.")
]}
];
const MA17=["A 是的，大家都很喜欢她。","B 公司遇到的难题终于被我解决了。","C 对，前面过马路，马路西边就是。","D 不好意思，我查对了，可写错了。","E 当然。我们先坐公交车，然后换地铁。","F 我同意。只有这样，才能把事情做好。"];
const MB17=["A 前天","B 有关","C 常见","D 国家","E 鞋","F 可"];
const G17a=["A 常见","B 方向","C 回答","D 难题","E 同意"];
const G17b=["A 到处","B 比如","C 继续","D 有关","E 认为"];
EX[17]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("我点了一份（ ）卖。 Chọn chữ đúng (giao đồ ăn):",["外","处"],0,"外卖 (wàimài) = đồ ăn giao tận nơi. 外 = bên ngoài. 处 có thêm nét 夂 ở trên và 卜 khác, hay gặp trong 到处, 好处."),
M("年轻时我喜欢到（ ）旅游。 Chọn chữ đúng:",["外","处"],1,"到处 (dàochù) = khắp nơi. 处 đọc chù khi là “nơi, chỗ”."),
M("“为”trong 为了 đọc là gì?",["wèi","wéi"],0,"为了 (wèile) = để, vì. Khi nghĩa là “vì, để” thì đọc wèi (thanh 4)."),
M("“为”trong 认为 đọc là gì?",["wèi","wéi"],1,"认为 (rènwéi) = cho rằng. Khi là “cho là, làm” thì đọc wéi (thanh 2).")
]},
{t:"2. Từ vựng: điền từ vào chỗ trống",note:"Từ cho sẵn: 害怕、哭、难题、容易、生气… Gõ chữ Hán vào ô.",items:[
F("因为姐姐（___）狗，所以我们家没有养狗。",["害怕"],"害怕 (hàipà) = sợ. Chị sợ chó nên nhà không nuôi."),
F("她打了妹妹几下，妹妹就（___）起来了。",["哭"],"哭起来 = bật khóc. 哭 (kū) = khóc; V + 起来 chỉ bắt đầu hành động."),
F("我遇到了一个（___），你能帮我解决一下吗？",["难题"],"难题 (nántí) = vấn đề khó. 遇到难题 → nhờ giải quyết 解决."),
F("这些题不难，但是（___）做错，大家最好认真一些。",["容易"],"容易 (róngyì) = dễ. 容易做错 = dễ làm sai. Ở đây có nghĩa “dễ xảy ra”."),
F("他把我的词典拿走了，也没有告诉我一声，真让人（___）。",["生气"],"让人生气 = khiến người ta tức giận. 生气 (shēngqì).")
]},
{t:"3. Đọc hiểu: ghép câu hỏi với câu trả lời",items:[
M("11. 你今天怎么这么高兴？",MA17,1,"Hỏi sao vui thế → “Vấn đề khó của công ty cuối cùng đã được mình giải quyết.” 被 = bị động."),
M("12. 张先生做事很认真，我认为我们要向他学习。",MA17,5,"Nói nên học theo ông Trương → “Tôi đồng ý. Chỉ có vậy mới làm tốt việc.” 同意 = đồng ý."),
M("13. 那个小女孩儿真是又聪明又可爱！",MA17,0,"Khen cô bé thông minh đáng yêu → “Đúng vậy, ai cũng rất thích em ấy.”"),
M("14. 你不是查词典了吗？怎么还写错了？",MA17,3,"Hỏi tra từ điển rồi sao vẫn sai → “Xin lỗi, mình tra đúng rồi nhưng viết sai.” 可 = nhưng."),
M("15. 您好，请问去动物园是往这个方向走吗？",MA17,2,"Hỏi đường đi sở thú có đúng hướng này không → “Đúng, phía trước qua đường, phía tây là tới.” 方向 = hướng.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 前天 · B 有关 · C 常见 · D 国家 · E 鞋 · F 可 (E 鞋 không dùng).",items:[
M("16. 这件衬衫大小合适，（ ）颜色我不喜欢。",MB17,5,"可 = nhưng (khẩu ngữ). Cỡ vừa nhưng màu không thích → ý đối lập."),
M("17. 虽然这些花很（ ），但是我不知道它们的名字。",MB17,2,"常见 (chángjiàn) = thường gặp. Hoa rất thường gặp mà không biết tên."),
M("18. 现在很多人不常做饭了，这可能和人们工作越来越忙（ ）。",MB17,1,"和…有关 = có liên quan tới…. 和工作忙有关."),
M("19. A：你是来自哪个（ ）的留学生？ B：我是法国人。",MB17,3,"哪个国家 = nước nào. B trả lời là người Pháp."),
M("20. 不好意思，（ ）借了你的伞，昨天忘记还给你了。",MB17,0,"前天借了伞，昨天忘还 → trước đó, dùng 前天 (hôm kia).")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 我认为，一个人做事的时候，虽然聪明和认真都很重要，但是只有相信自己，才能真正把事情做好。——他认为要想把事情做好，什么最重要？",["A 聪明","B 认真","C 相信自己"],2,"“只有相信自己，才能…” → quan trọng nhất là tin vào bản thân. 聪明, 认真 chỉ là “cũng quan trọng”."),
M("22. 王老师告诉我一个学习汉语、了解中国的好办法，就是读中文报纸……——王老师介绍的方法是什么？",["A 去中国旅游","B 读中文报纸","C 多写课本上的句子"],1,"“就是读中文报纸” → B."),
M("23. 妈妈让我和弟弟学游泳。弟弟一个星期就能自己游了，可我一个月还没学会……——谁学会游泳了？",["A 我","B 妈妈","C 弟弟"],2,"“弟弟一个星期就能自己游了” → em trai biết bơi; “我一个月还没学会”."),
M("24. （同一段文章）妈妈认为学游泳什么最重要？",["A 多练习","B 认真听别人讲","C 多看别人怎么游"],0,"“只有到水里多练习，才能真正学会游泳” → luyện tập nhiều. Nghe/xem người khác “是学不会的”.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 你先慢慢（___）前走，我买好票就去找你。  (xiàng)",["向"],"向前走 = đi về phía trước. 向 (xiàng) = hướng về."),
F("26. 年轻的时候，我一有机会就到（___）旅游。  (chù)",["处"],"到处 (dàochù) = khắp nơi."),
F("27. 这句话是什么意思？哪位同学来回（___）一下？  (dá)",["答"],"回答 (huídá) = trả lời. 答 có bộ 竹 (tre) ở trên.")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: chàng trai mải xem điện thoại, cô gái bên cạnh khó chịu) Dùng 生气 đặt câu.","生气","他一直玩手机，女朋友很生气。","生气 = tức giận. 很生气 / 让人生气."),
T("29. (Hình: cô gái cầm tờ giấy vui vẻ) Dùng 容易 đặt câu.","容易","这次考试很容易，她很高兴。","容易 = dễ. 很容易 / 容易 + động từ."),
T("30. (Hình: nhóm du học sinh đi cùng nhau) Dùng 留学 đặt câu.","留学","他们都是来中国留学的学生。","留学 (liúxué) = du học. 来中国留学 = sang Trung Quốc du học.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 常见 · B 方向 · C 回答 · D 难题 · E 同意. Nhóm 2 (6-10): A 到处 · B 比如 · C 继续 · D 有关 · E 认为.",items:[
M("1. 在生活中，因为不认真做错事情是很（ ）的。",G17a,0,"很常见的 = rất thường gặp. Làm sai vì không cẩn thận là chuyện hay gặp."),
M("2. 我认为大学的时候就应该选好以后工作的（ ）。",G17a,1,"工作的方向 = hướng đi công việc. 选方向 = chọn hướng."),
M("3. 他说的话我一句也不（ ），你也不要受他的影响。",G17a,4,"一句也不同意 = một câu cũng không đồng ý. 一…也不 = không… chút nào."),
M("4. 这个问题我还没想清楚怎么（ ）他。",G17a,2,"回答他 = trả lời anh ấy. 回答 + người/câu hỏi."),
M("5. 对我来说，怎么让父母同意我的选择是一个（ ）。",G17a,3,"一个难题 = một vấn đề khó. Lượng từ 个 + 难题."),
M("6. A：已经下课了，同学们都走了吗？ B：没有，还有几个人在（ ）问李老师问题。",G17b,2,"还在继续问 = vẫn đang tiếp tục hỏi. 继续 + động từ."),
M("7. A：你为什么（ ）找我？有什么急事？ B：我要告诉你一件很重要的事。",G17b,0,"到处找我 = tìm tôi khắp nơi. 到处 = khắp nơi, đứng trước động từ."),
M("8. A：你觉得中文难学吗？ B：我（ ）汉字有点儿难，但是也非常有意思。",G17b,4,"我认为 = tôi cho rằng. 认为 + mệnh đề."),
M("9. A：今天下午的会议跟留学生（ ）吗？ B：没有，留学生都不用参加。",G17b,3,"跟…有关吗 = có liên quan tới… không? 有关 đi với 跟/和."),
M("10. A：中国的很多城市历史都很长，（ ）北京、南京、西安。 B：谢谢，我打算夏天先去西安看一看。",G17b,1,"比如 = ví dụ như. Dùng để nêu ví dụ minh họa.")
]}
];
const MA18=["A 希望你这次能坚持下去。","B 谢谢你想着我，那我就收下了。","C 是的，她变得比以前更懂得关心别人了。","D 这个星期我都有时间，可以带你到处看看。","E 当然。我们先坐公交车，然后换地铁。","F 我的笔记本电脑坏了，里面有很多重要的东西。"];
const MB18=["A 学期","B 阿姨","C 完成","D 节日","E 鞋","F 大概"];
const G18a=["A 刚","B 总","C 起","D 收","E 见面"];
const G18b=["A 完成","B 坚持","C 发生","D 怎样","E 大概"];
EX[18]=[
{t:"1. Chữ Hán: chữ giống nhau & chữ nhiều âm",items:[
M("春节是中国最重要的（ ）。 Chọn chữ đúng (ngày lễ):",["日","目"],0,"节日 (jiérì) = ngày lễ. 日 = mặt trời/ngày, hình chữ nhật hẹp, nét ngang giữa không chạm hai bên. 目 (mắt) cao hơn, có hai nét ngang bên trong."),
M("你要表演什么节（ ）？ Chọn chữ đúng (tiết mục):",["日","目"],1,"节目 (jiémù) = tiết mục, chương trình. 目 = mắt, có HAI nét ngang bên trong; 日 chỉ có một."),
M("“得”trong 得到 đọc là gì?",["dé","děi","de"],0,"得到 (dédào) = đạt được, nhận được. 得 nghĩa “được, đạt” đọc dé (thanh 2). 懂得 cũng đọc dé + de (dǒngde)."),
M("“得”trong 我每年都得去上海 đọc là gì?",["dé","děi","de"],1,"得去 (děi qù) = phải đi. 得 nghĩa “phải” đọc děi (thanh 3).")
]},
{t:"2. Từ vựng: điền từ vào chỗ trống",note:"Từ cho sẵn: 收下、春节/过节、以下、怎样、见面… Gõ chữ Hán vào ô.",items:[
F("谢谢您的礼物，那我就（___）下了。",["收"],"收下 = nhận lấy (quà). 收 (shōu) = nhận, thu. Nói “vậy tôi xin nhận”."),
F("（___）的时候，北方人都要吃饺子。",["春节","过节","过年","新年"],"Người miền Bắc Trung Quốc ăn sủi cảo dịp Tết. Sách gợi ý 过节; 春节/过年 cũng hợp nghĩa."),
F("六岁（___）的孩子和六十岁以上的老人都不用买票。",["以下"],"以下 (yǐxià) = trở xuống, dưới. Đối lập với 以上 (trở lên)."),
F("就要过春节了，你们打算怎样（___）？",["过"],"过春节 = đón Tết. 怎样过 = đón thế nào."),
F("去年我去朋友家做客，那是我第一次跟他的家人（___）。",["见面"],"跟…见面 = gặp mặt…. 见面 (jiànmiàn) = gặp nhau.")
]},
{t:"3. Đọc hiểu: ghép câu",items:[
M("11. 从明天起，我要每天出去跑步。",MA18,0,"Từ mai tôi sẽ chạy bộ mỗi ngày → “Hy vọng lần này bạn kiên trì được.” 坚持下去 = kiên trì tiếp tục."),
M("12. 你看起来很难过，发生什么事了？",MA18,5,"Hỏi sao buồn thế → “Laptop của mình hỏng, bên trong có nhiều thứ quan trọng.” Đây là lý do buồn."),
M("13. 新年快乐，这是我给你准备的礼物。",MA18,1,"Tặng quà năm mới → “Cảm ơn bạn nghĩ đến mình, vậy mình xin nhận.” 收下."),
M("14. 女儿上学后，老师和同学对她的影响很大。",MA18,2,"Con gái đi học, thầy bạn ảnh hưởng nhiều → “Đúng, con bé biết quan tâm người khác hơn trước.” 懂得 = biết, hiểu."),
M("15. 我刚来留学不久，对这里的环境还不太了解。",MA18,3,"Mới đi du học, chưa hiểu môi trường → “Tuần này mình rảnh, đưa bạn đi xem khắp nơi.” 到处看看.")
]},
{t:"4. Đọc hiểu: chọn từ điền chỗ trống",note:"Từ cho sẵn: A 学期 · B 阿姨 · C 完成 · D 节日 · E 鞋 · F 大概 (E 鞋 không dùng).",items:[
M("16. 黄叔叔和李（ ）已经结婚15年了。",MB18,1,"叔叔 (chú) đi với 阿姨 (cô, dì) → 黄叔叔和李阿姨, vợ chồng."),
M("17. 经理说我们这个月的工作（ ）得特别好。",MB18,2,"工作完成得特别好 = công việc hoàn thành rất tốt. 完成 + 得 + bổ ngữ trạng thái."),
M("18. 今天是这个（ ）的最后一天，明天就放假了。",MB18,0,"学期 (xuéqī) = học kỳ. Ngày cuối học kỳ, mai nghỉ lễ."),
M("19. A：你汉语说得真好，学了多长时间了？ B：（ ）有三年了吧。",MB18,5,"大概 (dàgài) = khoảng, chừng. “Chừng ba năm rồi.”"),
M("20. A：老师，（ ）快乐！这是我们班同学送您的礼物。 B：谢谢大家。",MB18,3,"节日快乐 = chúc mừng ngày lễ. Học sinh tặng quà thầy cô nhân dịp lễ.")
]},
{t:"5. Đọc hiểu đoạn văn ngắn",items:[
M("21. 西瓜是夏天最常见的水果，这个季节的西瓜又大又甜，而且很便宜，一斤才一两块钱。——一斤西瓜多少钱？",["A 十块钱","B 一两块钱","C 十几块钱"],1,"“一斤才一两块钱” = một cân chỉ 1-2 tệ → B."),
M("22. 我女儿是去年冬天出生的，到今年12月9日就一岁了……——关于他女儿，可以知道什么？",["A 已经一岁了","B 今天过生日","C 是12月出生的"],2,"Sinh mùa đông năm ngoái, đến 9/12 năm nay tròn 1 tuổi → sinh vào 12 (mùa đông) → C. Hiện chưa tròn 1 tuổi nên A sai."),
M("23. 张叔叔，我刚才给您打电话，您没接……公司要开一个重要的会议，我们都得参加，所以我会晚到一会儿。——他为什么现在不跟张叔叔见面？",["A 不想去","B 要开会","C 想喝饮料"],1,"“公司要开一个重要的会议” → phải họp → B."),
M("24. （同一段文章）他让张叔叔做什么？",["A 回家","B 等等他","C 参加会议"],1,"“就点杯饮料，等我一会儿” = gọi ly nước, đợi tôi một lát → B.")
]},
{t:"6. Viết chữ theo pinyin",note:"Gõ đúng MỘT chữ Hán cho chỗ trống.",items:[
F("25. 这家公司（___）展得很快，越来越有名了。  (fā)",["发"],"发展 (fāzhǎn) = phát triển. 发 (fā)."),
F("26. 小李（___）毕业就得到了一个出国工作的机会。  (gāng)",["刚"],"刚毕业 = vừa tốt nghiệp. 刚 (gāng) = vừa mới."),
F("27. 妈妈（___）为我结婚的事情着急，可对我来说，现在工作更重要。  (zǒng)",["总"],"总 (zǒng) = luôn luôn. 妈妈总为…着急 = mẹ cứ luôn sốt ruột vì…")
]},
{t:"7. Đặt câu với từ cho sẵn",note:"App chỉ kiểm tra bạn có dùng đúng từ không. Câu mẫu do máy soạn, không phải đáp án duy nhất.",items:[
T("28. (Hình: người kéo vali ở sân bay) Dùng 出发 đặt câu.","出发","他明天早上八点出发去北京。","出发 (chūfā) = xuất phát, khởi hành."),
T("29. (Hình: người đang chơi tennis) Dùng 坚持 đặt câu.","坚持","他每天都坚持打网球。","坚持 (jiānchí) = kiên trì. 坚持 + động từ."),
T("30. (Hình: người làm việc bên máy tính, giơ tay vui mừng) Dùng 完成 đặt câu.","完成","他终于完成了今天的工作。","完成 (wánchéng) = hoàn thành. 完成 + công việc.")
]},
{t:"8. Tổng hợp cuối bài (giáo trình): chọn từ điền chỗ trống",note:"Nhóm 1 (1-5): A 刚 · B 总 · C 起 · D 收 · E 见面. Nhóm 2 (6-10): A 完成 · B 坚持 · C 发生 · D 怎样 · E 大概.",items:[
M("1. 我（ ）来中国几个月，还没在中国过过春节。",G18a,0,"刚来 = vừa mới đến. 刚 + động từ."),
M("2. 这是我给您和叔叔准备的小礼物，请您（ ）下。",G18a,3,"请您收下 = xin ông/bà nhận cho. 收下 + quà."),
M("3. 过年的时候，小孩子（ ）会收到大人给的红包。",G18a,1,"总会收到 = thế nào cũng nhận được. 总 = luôn luôn."),
M("4. 从上个月（ ），妈妈就开始为春节做准备了。",G18a,2,"从…起 = kể từ…. 从上个月起 = từ tháng trước."),
M("5. 春节的时候只要有时间，就一定要跟小时候的朋友们（ ）。",G18a,4,"跟朋友们见面 = gặp bạn bè. 只要…就… = hễ… thì…"),
M("6. A：你想（ ）过今年的春节？ B：我好几年没回爸爸妈妈家了，今年打算回去过节。",G18b,3,"怎样过 = đón thế nào. B trả lời kế hoạch về nhà."),
M("7. A：这一年（ ）了很多开心的事。 B：希望明年更好。",G18b,2,"发生了很多开心的事 = đã xảy ra nhiều chuyện vui. 发生 = xảy ra."),
M("8. A：你今年怎么过春节？ B：我回家住（ ）三四天，然后出去旅游。",G18b,4,"大概三四天 = khoảng ba bốn ngày. 大概 + số lượng."),
M("9. A：快12点了，你是不是想睡觉了？ B：我一定要（ ）到12点，新的一年开始以后再睡觉。",G18b,1,"坚持到12点 = kiên trì đến 12 giờ. 坚持 + 到 + thời điểm."),
M("10. A：新年就要到了，可是今年的目标还没（ ）呢。",G18b,0,"目标还没完成 = mục tiêu chưa hoàn thành. 还没 + 完成.")
]}
];
/* ====== giao diện bài tập ====== */
const exNorm=s=>String(s||"").replace(/[\s。，、！？,.!?（）()]/g,"");
function exStore(){S.ex=S.ex||{};return S.ex}
function exHtml(n){
  const D=EX[n];let tot=0,ok=0;const st=exStore();
  D.forEach((s,si)=>s.items.forEach((q,qi)=>{tot++;if(st[n+"."+si+"."+qi]===1)ok++}));
  let h=`<div class="card" style="background:#fff8e1;border:1px solid #f0d98a"><p class="meta" style="margin:0">✏️ <b>Bài tập Bài ${n}</b> lấy từ sách bài tập và phần tổng hợp cuối bài (bỏ phần nghe vì không có file âm thanh). Bấm <b>Chấm</b> để biết đúng/sai và đọc lời chữa. <b>⚠ Sách không có đáp án nên đáp án và lời chữa do máy soạn, có thể sai.</b> Nếu thấy sai, hãy báo để sửa.</p><p style="margin:8px 0 0"><b id="exsc">Đã đúng ${ok}/${tot} câu</b> <button class="ghost" id="exrs" style="min-height:34px;padding:4px 10px;font-size:13px;margin-left:8px">Làm lại từ đầu</button></p></div>`;
  D.forEach((s,si)=>{
    h+=`<div class="card gp"><h3 class="zh" style="font-size:18px">${s.t}</h3>${s.note?`<p class="meta tp">${zx(s.note)}</p>`:""}`;
    s.items.forEach((q,qi)=>{
      const id=n+"."+si+"."+qi,done=st[id]===1;
      let body="";
      if(q.type==="mc"){
        body=`<div class="zh tp" style="font-size:19px;margin-bottom:6px">${zx(q.q)}</div><div class="exo" style="display:grid;gap:8px">`+q.o.map((o,oi)=>`<button class="ghost xo" data-o="${oi}" style="text-align:left;font-weight:500;font-size:17px">${zx(o)}</button>`).join("")+`</div>`}
      else if(q.type==="fill"){
        const parts=q.q.split("___");
        body=`<div class="zh" style="font-size:19px;line-height:2.1">${parts.map((p,i)=>zx(p)+(i<parts.length-1?`<input class="cz xi" placeholder="?" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" style="width:${Math.max(3,q.a[0].length*1.6+1.6)}em">`:"")).join("")}</div>
        <div class="row" style="margin-top:6px"><button class="xchk">Chấm</button><button class="ghost xans">Xem đáp án</button></div>`}
      else{
        body=`<div class="zh tp" style="font-size:19px;margin-bottom:6px">${zx(q.q)}</div><input class="cz xi" placeholder="Gõ câu của bạn bằng chữ Hán…" style="width:100%;box-sizing:border-box" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">
        <div class="row" style="margin-top:6px"><button class="xchk">Chấm</button><button class="ghost xans">Xem câu mẫu</button></div>`}
      h+=`<div class="ex xq" data-id="${id}" data-si="${si}" data-qi="${qi}">${body}<div class="xfb" style="margin-top:8px">${done?`<div class="res good">✅ Bạn đã làm đúng câu này.</div>`:""}</div></div>`});
    h+=`</div>`});
  return h}
function exBind(n){
  const A=$("app"),D=EX[n],st=exStore();
  const upd=()=>{let tot=0,ok=0;D.forEach((s,si)=>s.items.forEach((q,qi)=>{tot++;if(st[n+"."+si+"."+qi]===1)ok++}));$("exsc").textContent="Đã đúng "+ok+"/"+tot+" câu"+(ok===tot?" 🎉":"")};
  const show=(box,good,q,ans,more)=>{box.querySelector(".xfb").innerHTML=`<div class="res ${good?"good":"bad"}">${good?"✅ Đúng!":"❌ Chưa đúng."}</div><div class="hint" style="font-size:16px;font-style:normal">${more||""}${ans?`<div>Đáp án: <b class="zh">${zx(ans)}</b></div>`:""}<div style="margin-top:4px">💬 ${zx(q.w)}</div></div>`};
  const mark=(id,good)=>{if(good)st[id]=1;else if(st[id]!==1)st[id]=0;save();upd()};
  A.querySelectorAll(".xq").forEach(box=>{
    const q=D[+box.dataset.si].items[+box.dataset.qi],id=box.dataset.id;
    if(q.type==="mc"){
      box.querySelectorAll(".xo").forEach(b=>b.onclick=()=>{
        const i=+b.dataset.o,good=i===q.a;
        box.querySelectorAll(".xo").forEach(x=>{x.style.borderColor="";x.style.background=""});
        b.style.borderColor=good?"var(--ok)":"var(--bad)";b.style.background=good?"var(--oks)":"var(--bads)";
        if(!good){show(box,false,q,"",`<div class="meta">Bạn chọn: ${q.o[i]}. Thử chọn lại hoặc đọc lời chữa dưới đây.</div>`)}
        else{const bs=box.querySelectorAll(".xo");bs[q.a].style.borderColor="var(--ok)";show(box,true,q,q.o[q.a])}
        mark(id,good)})}
    else if(q.type==="fill"){
      const inp=box.querySelector(".xi");
      box.querySelector(".xchk").onclick=()=>{const v=exNorm(inp.value);if(!v){inp.focus();return}
        const good=q.a.some(a=>exNorm(a)===v);inp.classList.toggle("ok",good);inp.classList.toggle("bad",!good);
        show(box,good,q,good?"":q.a[0],good?"":`<div class="meta">Bạn gõ: ${zx(inp.value)}</div>`);mark(id,good)};
      box.querySelector(".xans").onclick=()=>{inp.value=q.a[0];inp.classList.remove("bad");inp.classList.add("ok");show(box,true,q,q.a[0],`<div class="meta">(Xem đáp án nên câu này không tính điểm.)</div>`)}}
    else{
      const inp=box.querySelector(".xi");
      box.querySelector(".xchk").onclick=()=>{const v=inp.value.trim();if(!v){inp.focus();return}
        const hasKey=v.includes(q.key),han=(v.match(/[\u4e00-\u9fff]/g)||[]).length>=q.key.length+3;
        const good=hasKey&&han;inp.classList.toggle("ok",good);inp.classList.toggle("bad",!good);
        show(box,good,q,"",`<div>${hasKey?"✔ Có dùng "+q.key+".":"✘ Câu chưa dùng từ <b>"+q.key+"</b>."} ${han?"":"Câu hơi ngắn, thử viết đủ ý hơn."}</div><div>Câu mẫu: <b class="zh">${zx(q.model)}</b></div>`);mark(id,good)};
      box.querySelector(".xans").onclick=()=>{show(box,true,q,"",`<div>Câu mẫu: <b class="zh">${zx(q.model)}</b></div>`);box.querySelector(".res").style.display="none"}}
  });
  $("exrs").onclick=()=>{if(!confirm("Xóa kết quả bài tập Bài "+n+" và làm lại?"))return;Object.keys(st).forEach(k=>{if(k.startsWith(n+"."))delete st[k]});save();vBaiDetail(n)}}
