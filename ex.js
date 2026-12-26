/* BÀI TẬP (chấm đúng/sai + chữa). Đáp án do máy soạn, có thể sai. */
const EX={};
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
