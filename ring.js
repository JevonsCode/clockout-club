(()=>{var Ud=Object.defineProperty;var Nd=(i,t,e)=>t in i?Ud(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var oi=(i,t,e)=>Nd(i,typeof t!="symbol"?t+"":t,e);var Co=[["office","\u6253\u5DE5\u4EBA","\u660E\u5929\u4E0A\u73ED\u518D\u8BF4","\u4E0B\u73ED\u524D\u5F00\u4E2A\u4F1A|\u5728\u5417|\u5468\u672B\u56E2\u5EFA|\u6536\u5230\u8BF7\u56DE\u590D|\u4F60\u5148\u57AB\u4E00\u4E0B|\u987A\u624B\u505A\u4E2A\u8868|\u5C31\u5360\u4E24\u5206\u949F|\u8FD9\u9505\u4F60\u5148\u80CC|\u5E74\u5047\u8FC7\u671F\u4E86|\u4ECA\u665A\u8F9B\u82E6\u4E0B|\u518D\u62C9\u4E2A\u7FA4|\u5468\u62A5\u91CD\u5199|\u81EA\u613F\u52A0\u73ED|\u4E0B\u73ED\u7B49\u6211\u4E0B|\u5148\u522B\u6253\u5361|\u660E\u65E9\u8981\u6C47\u62A5|\u5047\u671F\u4FDD\u6301\u5728\u7EBF|\u8C03\u4F11\u8865\u73ED"],["dev","\u7A0B\u5E8F\u5458","\u5468\u4E00\u518D\u53D1\u7248","\u5468\u4E94\u665A\u4E0A\u7EBF|\u5C31\u6539\u4E00\u884C|\u6211\u8FD9\u6CA1\u95EE\u9898|\u9700\u6C42\u53C8\u53D8\u4E86|\u5148\u53D1\u518D\u6D4B|\u6587\u6863\u5728\u7FA4\u91CC|\u7EBF\u4E0A\u53C8\u6302\u4E86|\u672C\u5730\u8DD1\u5F97\u901A|\u4ECA\u665A\u80FD\u4E0A\u5417|\u590D\u73B0\u4E0D\u4E86|\u63A5\u53E3\u53C8\u6539\u4E86|\u5148\u5199\u6B7B\u5427|\u56DE\u6EDA\u4E5F\u62A5\u9519|\u8C01\u52A8\u4E86\u751F\u4EA7\u5E93|\u6D4B\u8BD5\u73AF\u5883\u5462|\u518D\u517C\u5BB9\u4E00\u4E0B|\u6392\u671F\u780D\u4E00\u534A|\u51CC\u6668\u4E09\u70B9\u544A\u8B66"],["design","\u8BBE\u8BA1\u5E08","\u8FD9\u7248\u6211\u8BF4\u4E86\u7B97","\u8FD8\u662F\u7B2C\u4E00\u7248|\u518D\u5927\u4E00\u70B9|\u9AD8\u7EA7\u4E00\u70B9|\u514D\u8D39\u8BD5\u4E2A\u7A3F|\u518D\u51FA\u4E09\u7248|\u4E94\u5F69\u6591\u6593\u7684\u9ED1|\u56FE\u8981\u6709\u547C\u5438\u611F|\u53C2\u8003\u53D1\u4F60\u4E86|\u5B57\u518D\u9192\u76EE\u70B9|\u8FD9\u4E0D\u5C31\u62A0\u4E2A\u56FE|\u6E90\u6587\u4EF6\u7ED9\u6211|\u7167\u7740\u505A\u522B\u592A\u50CF|\u5DEE\u70B9\u611F\u89C9|\u6362\u56DE\u521A\u624D\u90A3\u4E2A|\u4E0D\u6025\u4ECA\u665A\u7ED9|\u987A\u4FBF\u505A\u4E2A\u52A8\u6548|\u6700\u7EC8\u7248\u53C8\u6539|\u9884\u7B97\u6CA1\u6279"],["pm","\u4EA7\u54C1\u7ECF\u7406","\u5148\u628A\u9700\u6C42\u8BF4\u6E05","\u8FD9\u4E5F\u7B97\u9700\u6C42|\u5168\u90FD\u6700\u9AD8\u4F18\u5148|\u7ADE\u54C1\u6628\u5929\u4E0A\u4E86|\u5148\u753B\u4E2A\u539F\u578B|\u6570\u636E\u5462|\u518D\u5BF9\u9F50\u4E00\u4E0B|\u8FD9\u4E2A\u5F88\u7B80\u5355\u5427|\u660E\u5929\u80FD\u4E0A\u7EBF\u5417|\u5148\u8DD1\u901A\u95ED\u73AF|\u8001\u677F\u521A\u8BF4\u8981\u6539|\u6392\u671F\u4E0D\u80FD\u52A8|\u9700\u6C42\u5148\u63D2\u4E2A\u961F|\u8C01\u62CD\u7684\u677F|\u7528\u6237\u662F\u8C01|\u6587\u6863\u8865\u4E00\u4E0B|\u6548\u679C\u600E\u4E48\u8BC1\u660E|\u8D44\u6E90\u6682\u65F6\u6CA1\u6709|\u9879\u76EE\u5148\u505C\u4E86"],["ops","\u8FD0\u8425","\u8FD9\u6B21\u6211\u5148\u4E0B\u7EBF","\u5199\u4E2A\u7206\u6B3E\u5427|\u600E\u4E48\u6CA1\u6D41\u91CF|\u9884\u7B97\u5C31\u4E24\u767E|\u70ED\u70B9\u5FEB\u8FFD|\u6807\u9898\u518D\u6539\u6539|\u6389\u7C89\u4E86|\u518D\u53D1\u4E94\u4E2A\u5E73\u53F0|\u8BC4\u8BBA\u90FD\u56DE\u4E0B|\u8F6C\u5316\u5462|\u4ECA\u665A\u52A0\u573A\u76F4\u64AD|\u9605\u8BFB\u91CF\u7FFB\u500D|\u65E5\u66F4\u4E0D\u80FD\u65AD|\u79C1\u57DF\u62C9\u6EE1|\u7FA4\u91CC\u6D3B\u8DC3\u4E0B|\u62BD\u5956\u53C8\u7FFB\u8F66|\u5468\u672B\u76EF\u6570\u636E|\u590D\u76D8\u5199\u7EC6\u70B9|\u518D\u8D77\u4E00\u4E2A\u53F7"],["sales","\u9500\u552E","\u4ECA\u5929\u51C6\u70B9\u6536\u644A","\u6708\u5E95\u5DEE\u4E00\u5355|\u6211\u518D\u8003\u8651\u4E0B|\u4F60\u4EEC\u592A\u8D35\u4E86|\u4E0B\u5468\u4E00\u5B9A\u7B7E|\u5BA2\u6237\u5DF2\u8BFB\u4E0D\u56DE|\u63D0\u6210\u4E0B\u6708\u53D1|\u518D\u8BA9\u4E24\u4E2A\u70B9|\u4ECA\u5929\u6253\u591F\u6CA1|\u8FD9\u5355\u7B97\u8C01\u7684|\u7B49\u9886\u5BFC\u6279|\u5C3E\u6B3E\u518D\u7B49\u7B49|\u6307\u6807\u7FFB\u500D|\u540D\u5355\u518D\u626B\u4E00\u904D|\u5408\u540C\u91CD\u8D70\u6D41\u7A0B|\u5148\u9001\u4E2A\u6837\u54C1|\u62A5\u4EF7\u518D\u505A\u4E00\u7248|\u4E34\u65F6\u8981\u6BD4\u4EF7|\u5BA2\u6237\u6362\u4EBA\u4E86"],["service","\u5BA2\u670D","\u5DE5\u5355\u5DF2\u5173\u95ED","\u6211\u8981\u6295\u8BC9|\u8F6C\u4EBA\u5DE5|\u8D85\u65F6\u6263\u5206|\u7ED9\u4E2A\u89E3\u91CA|\u518D\u50AC\u4E00\u4E0B|\u6211\u8981\u627E\u9886\u5BFC|\u79D2\u56DE\u61C2\u5417|\u6392\u961F\u4E5D\u5341\u4E5D\u4EBA|\u518D\u8D54\u4E00\u5355|\u6211\u4E0D\u542C\u6D41\u7A0B|\u6EE1\u610F\u5EA6\u4E0D\u8FBE\u6807|\u5DE5\u5355\u88AB\u9000\u56DE|\u521A\u624D\u65AD\u7EBF\u4E86|\u6211\u90FD\u8BF4\u4E09\u904D\u4E86|\u8FD9\u4E5F\u7B97\u5DEE\u8BC4|\u540E\u53F0\u53C8\u5361\u4E86|\u7ED3\u675F\u8BED\u6CA1\u8BF4|\u540C\u65F6\u63A5\u516B\u4E2A"],["finance","\u8D22\u52A1","\u8FD9\u7B14\u4E0D\u62A5\u4E86","\u53D1\u7968\u627E\u4E0D\u5230\u4E86|\u4ECA\u5929\u5FC5\u987B\u4ED8\u6B3E|\u5C31\u5DEE\u4E00\u5206\u94B1|\u6708\u5E95\u8FD8\u6CA1\u7ED3\u8D26|\u62AC\u5934\u53C8\u9519\u4E86|\u62A5\u9500\u80FD\u5FEB\u70B9\u5417|\u5148\u4ED8\u540E\u8865\u5355|\u9884\u7B97\u8D85\u4E86|\u8D26\u53C8\u5BF9\u4E0D\u4E0A|\u6570\u636E\u91CD\u62C9\u4E00\u904D|\u5408\u540C\u6CA1\u76D6\u7AE0|\u53C8\u6765\u8865\u53BB\u5E74\u7684|\u7968\u8D34\u53CD\u4E86|\u51ED\u8BC1\u518D\u6253\u4E00\u6B21|\u76D8\u70B9\u5C11\u4E00\u4EF6|\u5BA1\u8BA1\u8981\u5E95\u7A3F|\u4E34\u65F6\u6539\u53E3\u5F84|\u6700\u540E\u4E00\u5F20\u7968"],["teacher","\u6559\u5E08","\u4E0B\u8BFE\u94C3\u54CD\u4E86","\u518D\u586B\u4E00\u6B21\u8868|\u622A\u56FE\u53D1\u7FA4\u91CC|\u6559\u6848\u518D\u8A8A\u4E00\u904D|\u4E34\u65F6\u6765\u68C0\u67E5|\u4E0B\u8282\u5E2E\u5FD9\u4EE3\u8BFE|\u5BB6\u957F\u7FA4\u53C8\u54CD\u4E86|\u503C\u73ED\u8868\u6539\u4E86|\u516C\u5F00\u8BFE\u63D0\u524D\u4E86|\u4F5C\u4E1A\u53C8\u6CA1\u4EA4|\u6750\u6599\u8981\u7EB8\u8D28\u7248|\u5E73\u53F0\u518D\u5F55\u4E00\u6B21|\u8BFE\u95F4\u5F00\u77ED\u4F1A|\u5468\u672B\u8981\u57F9\u8BAD|\u6253\u5361\u63A5\u9F99|\u8FD8\u5DEE\u4E00\u4EFD\u603B\u7ED3|\u5907\u8BFE\u672C\u4E0A\u4EA4|\u7167\u7247\u8981\u6A2A\u7248|\u7CFB\u7EDF\u53C8\u767B\u4E0D\u4E0A"],["nurse","\u62A4\u58EB","\u7EC8\u4E8E\u80FD\u5750\u4F1A\u513F","\u591C\u73ED\u63A5\u767D\u73ED|\u521A\u5750\u4E0B\u94C3\u54CD\u4E86|\u4E34\u65F6\u6765\u9876\u73ED|\u4EA4\u73ED\u53C8\u5EF6\u65F6|\u6392\u73ED\u8868\u91CD\u6392|\u8BB0\u5F55\u8865\u4E00\u4E0B|\u5348\u996D\u53C8\u51C9\u4E86|\u4ECA\u665A\u5927\u591C|\u7CFB\u7EDF\u5361\u4F4F\u4E86|\u8017\u6750\u518D\u6E05\u70B9|\u4F11\u606F\u65E5\u5F00\u4F1A|\u8868\u683C\u586B\u4E24\u904D|\u5E8A\u4F4D\u53C8\u6EE1\u4E86|\u4E0B\u73ED\u524D\u62A2\u6551|\u57F9\u8BAD\u8981\u7B7E\u5230|\u4EA4\u63A5\u5355\u91CD\u5370|\u591C\u91CC\u8FDE\u54CD\u4E09\u6B21|\u5047\u53C8\u8C03\u8D70\u4E86"],["rider","\u9A91\u624B","\u8FD9\u5355\u4E0D\u50AC\u4E86","\u51FA\u9910\u8FD8\u8981\u5341\u5206\u949F|\u5B9A\u4F4D\u5728\u9694\u58C1|\u7535\u68AF\u5728\u9876\u697C|\u9A6C\u4E0A\u8D85\u65F6|\u95E8\u7981\u8FDB\u4E0D\u53BB|\u5730\u5740\u586B\u9519\u4E86|\u53C8\u4E00\u4E2A\u7EA2\u706F|\u7535\u8BDD\u6253\u4E0D\u901A|\u80FD\u5E26\u74F6\u6C34\u5417|\u53EA\u5269\u4E00\u5206\u949F|\u5927\u95E8\u5728\u53E6\u4E00\u8FB9|\u5907\u6CE8\u9001\u4E0A\u697C|\u96E8\u8D8A\u4E0B\u8D8A\u5927|\u5BFC\u822A\u7ED5\u8FDC\u4E86|\u4E24\u5355\u53CD\u65B9\u5411|\u5C0F\u533A\u4E0D\u8BA9\u9A91|\u5355\u5143\u53F7\u6CA1\u5199|\u5230\u4E86\u518D\u7B49\u4E00\u4E0B"],["student","\u5B66\u751F","\u8FD9\u6B21\u4E0D\u5E26\u8EBA","\u5C0F\u7EC4\u4F5C\u4E1A\u6211\u5168\u505A|\u8001\u5E08\u6CA1\u5212\u91CD\u70B9|\u660E\u65E9\u516B\u70B9|\u518D\u6539\u4E00\u7248\u8BBA\u6587|\u7A81\u7136\u70B9\u540D|\u7EC4\u5458\u96C6\u4F53\u5931\u8054|\u987A\u4FBF\u5E2E\u6211\u7B7E\u5230|\u622A\u6B62\u63D0\u524D\u4E86|\u6C47\u62A5\u4F60\u4E0A\u5427|\u67E5\u91CD\u53C8\u7EA2\u4E86|\u9009\u8BFE\u7CFB\u7EDF\u5D29\u4E86|\u8FD9\u9898\u8D85\u7EB2\u4E86|\u671F\u672B\u8FDE\u8003\u4E09\u573A|\u6253\u5370\u5E97\u5173\u95E8\u4E86|\u5BBF\u820D\u53C8\u505C\u6C34|\u5FD8\u70B9\u63D0\u4EA4\u4E86|\u5BFC\u5E08\u56DE\u4E2A\u95EE\u53F7|\u91CD\u62BD\u7B54\u8FA9\u987A\u5E8F"]].map(([i,t,e,n])=>({id:i,name:t,reply:e,lines:n.split("|")})),ic=i=>Co.find(t=>t.id===i)||Co[0];function sc(i,t=ic(i.job),e=0){let n=i.cursors?.[t.id],s=((Number.isSafeInteger(n)&&n>=0?n:0)+e)%t.lines.length;return{job:t,index:s,line:t.lines[s]}}function Cr(i,t){return i.job=t.job.id,i.cursors={...i.cursors,[i.job]:(t.index+1)%t.job.lines.length},i.memoOn=!1,t}var tu=[["\u5F3A\u5236\u91CD\u542F","\u76F4 \u6446 \u52FE","#57ffde"],["\u62C6\u5361\u53E3","\u5DE6\u6446 \u53F3\u6446","#ffab44"],["\u6309\u6389\u95F9\u94C3","\u53CD \u52FE","#ff5974"],["\u6390\u65AD\u6765\u7535","\u5DE6 \u53F3 \u5DE6 \u91CD","#a1ff56"],["\u53CD\u8F6C\u9F7F\u8F6E","\u7834 \u6446 \u52FE","#b89aff"],["\u5468\u4E00\u514D\u6253\u6270","\u6321 \u53CD \u91CD","#ff395d"],["\u6E05\u7A7A\u5F39\u7A97","\u91CD \u76F4 \u76F4 \u52FE","#38eafa"],["\u65AD\u5F00\u4F9B\u58A8","\u53F3\u6446 \u5DE6\u6446 \u91CD","#ff5aea"],["\u62E8\u56DE\u6307\u9488","\u53CD \u53CD","#fee13a"],["\u65E0\u4EBA\u63A5\u542C","\u95EA \u53CD \u6446","#88aaff"],["\u5361\u6B7B\u5200\u8F74","\u7834 \u91CD \u7834","#4aff89"],["\u62D2\u7EDD\u52A0\u73ED","\u6321 \u52FE \u6446 \u5FC5","#ff7138"],["\u6293\u4F4F\u6B8B\u5F71","\u95EA \u5DE6 \u53F3 \u52FE","#77e3ff"],["\u6495\u6BC1\u5408\u540C","\u5DE6\u6446 \u53F3\u6446 \u7834 \u91CD","#ff9076"],["\u505C\u5728\u96F6\u79D2","\u6321 \u53CD \u95EA \u53CD","#55ffac"],["\u62D4\u6389\u4E13\u7EBF","\u95EA \u52FE \u95EA \u91CD","#ff6db9"],["\u51FB\u7A7F\u9ED1\u6D1E","\u7834 \u6446 \u7834 \u5FC5","#b8a0ff"],["\u51C6\u70B9\u4E0B\u73ED","\u6321 \u53CD \u7834 \u95EA \u5FC5","#ffcd45"]].map(([i,t,e])=>({name:i,steps:t.split(" "),color:e})),Ro={\u76F4:"\u70B9\u6309\u76F4\u62F3",\u6446:"\u6A2A\u6ED1\u6446\u62F3",\u52FE:"\u4E0A\u5212\u52FE\u62F3",\u91CD:"\u84C4\u529B\u91CD\u62F3",\u5DE6\u6446:"\u5411\u5DE6\u6A2A\u6ED1",\u53F3\u6446:"\u5411\u53F3\u6A2A\u6ED1",\u5DE6:"\u5DE6\u624B\u51FA\u62F3",\u53F3:"\u53F3\u624B\u51FA\u62F3",\u6321:"\u6321\u4F4F\u4E00\u62F3",\u95EA:"\u4E0B\u6ED1\u95EA\u907F",\u53CD:"\u6293\u51C6\u53CD\u51FB",\u7834:"\u7834\u9632",\u5FC5:"\u4E0B\u73ED\u62F3"};function Io(i,t){let e=i.trial.steps[i.progress];if(!e||t.deflect||t.miss)return!1;let n=t.kind;return{\u76F4:n==="jab",\u6446:n==="hook",\u52FE:n==="up",\u91CD:n==="heavy",\u5DE6\u6446:n==="hook"&&t.side===1,\u53F3\u6446:n==="hook"&&t.side===-1,\u5DE6:t.side===-1&&n!=="super",\u53F3:t.side===1&&n!=="super",\u6321:t==="block",\u95EA:t==="dodge",\u53CD:t.counter,\u7834:t.crush,\u5FC5:t.ult}[e]?(i.progress++,i.progress===i.trial.steps.length?(i.points+=1500,i.charge=100,i.stun=1.25,i.resetAttack(),!0):!1):!1}var Po=class{constructor(){oi(this,"buttons",new Set);oi(this,"pair",null);oi(this,"until",0)}reset(){this.buttons.clear(),this.cancelTouch()}cancelTouch(){this.pair=null,this.until=0}touch(t,e){!t?.touch||!e.touch||t.moved||e.t-t.t>110||(this.pair=[t,e],this.until=e.t+360)}update(t){return this.pair&&(this.pair.some(e=>e.moved)||t-this.pair[1].t>250)&&this.cancelTouch(),this.buttons.size>0||this.until>t}consume(t){if(!this.pair)return!1;for(let e of this.pair)t.delete(e.id);return this.pair=null,!0}};var Au=0,Vc=1,Eu=2;var Gc=1,Cu=2,$n=3,pi=0,nn=1,_n=2,Mi=0,os=1,On=2,Hc=3,Wc=4,Ru=5,zi=100,Iu=101,Pu=102,Lu=103,Du=104,Uu=200,Nu=201,Fu=202,Bu=203,na=204,ia=205,Ou=206,zu=207,ku=208,Vu=209,Gu=210,Hu=211,Wu=212,Xu=213,qu=214,Fa=0,Ba=1,Oa=2,as=3,za=4,ka=5,Va=6,Ga=7,Xc=0,Yu=1,Zu=2,bi=0,Ju=1,$u=2,Ku=3,Ha=4,ju=5,Qu=6,tf=7;var qc=300,gs=301,_s=302,Wa=303,Xa=304,ao=306,Ks=1e3,Bi=1001,sa=1002,on=1003,ef=1004;var lo=1005;var mn=1006,qa=1007;var Hi=1008;var zn=1009,Yc=1010,Zc=1011,ar=1012,Ya=1013,Wi=1014,kn=1015,lr=1016,Za=1017,Ja=1018,cr=1020,Jc=35902,$c=35899,Kc=1021,jc=1022,wn=1023,js=1026,hr=1027,$a=1028,Ka=1029,Qc=1030,ja=1031;var Qa=1033,co=33776,ho=33777,uo=33778,fo=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,fl=37813,dl=37814,pl=37815,ml=37816,gl=37817,_l=37818,xl=37819,yl=37820,vl=37821,Ml=36492,bl=36494,Sl=36495,Tl=36283,wl=36284,Al=36285,El=36286;var Vr=2300,ra=2301,ea=2302,Uc=2400,Nc=2401,Fc=2402;var nf=3200,sf=3201;var th=0,rf=1,Si="",Oe="srgb",ls="srgb-linear",Gr="linear",ne="srgb";var rs=7680;var Bc=519,of=512,af=513,lf=514,eh=515,cf=516,hf=517,uf=518,ff=519,oa=35044;var nh="300 es",Un=2e3,Hr=2001;var mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,aa=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Fd(i,t){return(i%t+t)%t}function oc(i,t,e){return(1-e)*i+e*t}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==_){let m=1-a,p=l*d+c*f+h*_+u*g,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),A=Math.atan2(E,p*x);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let y=a*x;if(l=l*m+d*y,c=c*m+f*y,h=h*m+_*y,u=u*m+g*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-a*f,t[e+2]=c*_+h*f+a*d-l*u,t[e+3]=h*_-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new P,eu=new gi,kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],g=s[0],m=s[3],p=s[6],x=s[1],v=s[4],y=s[7],E=s[2],A=s[5],C=s[8];return r[0]=o*g+a*x+l*E,r[3]=o*m+a*v+l*A,r[6]=o*p+a*y+l*C,r[1]=c*g+h*x+u*E,r[4]=c*m+h*v+u*A,r[7]=c*p+h*y+u*C,r[2]=d*g+f*x+_*E,r[5]=d*m+f*v+_*A,r[8]=d*p+f*y+_*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,_=e*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lc.makeScale(t,e)),this}rotate(t){return this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new kt;function ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=Wr("canvas");return i.style.display="block",i}var nu={};function Qs(i){i in nu||(nu[i]=!0,console.warn(i))}function pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var iu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ne&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ne&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var $t=Bd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=Wr("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zd=0,hc=new P,en=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=mn,o=Hi,a=wn,l=zn,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Oi(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=qc;en.DEFAULT_ANISOTROPY=1;var ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,E=(p+1)/2,A=(h+d)/4,C=(u+g)/4,w=(_+m)/4;return v>y&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=C/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Do.subVectors(this.max,Rr),Us.subVectors(t.a,Rr),Ns.subVectors(t.b,Rr),Fs.subVectors(t.c,Rr),Pi.subVectors(Ns,Us),Li.subVectors(Fs,Ns),es.subVectors(Us,Fs);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-es.z,es.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,es.z,0,-es.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-es.y,es.x,0];return!uc(e,Us,Ns,Fs,Do)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,Us,Ns,Fs,Do))?!1:(Uo.crossVectors(Pi,Li),e=[Uo.x,Uo.y,Uo.z],uc(e,Us,Ns,Fs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new P,new P,new P,new P,new P,new P,new P,new P],Pn=new P,Lo=new Yn,Us=new P,Ns=new P,Fs=new P,Pi=new P,Li=new P,es=new P,Rr=new P,Do=new P,Uo=new P,ns=new P;function uc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kd=new Yn,Ir=new P,fc=new P,ki=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(fc)),this.expandByPoint(Ir.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},li=new P,dc=new P,No=new P,Di=new P,pc=new P,Fo=new P,mc=new P,ua=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dc.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Di.dot(this.direction),l=-Di.dot(No),c=Di.lengthSq(),h=Math.abs(1-o*o),u,d,f,_;if(h>0)if(u=o*l-a,d=o*a-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dc).addScaledVector(No,d),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){pc.subVectors(e,t),Fo.subVectors(n,t),mc.crossVectors(pc,Fo);let o=this.direction.dot(mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let l=a*this.direction.dot(Fo.crossVectors(Di,Fo));if(l<0)return null;let c=a*this.direction.dot(pc.cross(Di));if(c<0||l+c>o)return null;let h=-a*Di.dot(mc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,_,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,_,g,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,_,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d+g*a,e[4]=_*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=_*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vd,t,Gd)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ui.crossVectors(n,dn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ui.crossVectors(n,dn)),Ui.normalize(),Bo.crossVectors(dn,Ui),s[0]=Ui.x,s[4]=Bo.x,s[8]=dn.x,s[1]=Ui.y,s[5]=Bo.y,s[9]=dn.y,s[2]=Ui.z,s[6]=Bo.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],x=n[3],v=n[7],y=n[11],E=n[15],A=s[0],C=s[4],w=s[8],M=s[12],b=s[1],I=s[5],D=s[9],O=s[13],k=s[2],W=s[6],V=s[10],j=s[14],X=s[3],ot=s[7],J=s[11],nt=s[15];return r[0]=o*A+a*b+l*k+c*X,r[4]=o*C+a*I+l*W+c*ot,r[8]=o*w+a*D+l*V+c*J,r[12]=o*M+a*O+l*j+c*nt,r[1]=h*A+u*b+d*k+f*X,r[5]=h*C+u*I+d*W+f*ot,r[9]=h*w+u*D+d*V+f*J,r[13]=h*M+u*O+d*j+f*nt,r[2]=_*A+g*b+m*k+p*X,r[6]=_*C+g*I+m*W+p*ot,r[10]=_*w+g*D+m*V+p*J,r[14]=_*M+g*O+m*j+p*nt,r[3]=x*A+v*b+y*k+E*X,r[7]=x*C+v*I+y*W+E*ot,r[11]=x*w+v*D+y*V+E*J,r[15]=x*M+v*O+y*j+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+g*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],x=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,v=_*d*c-h*m*c-_*l*f+o*m*f+h*l*p-o*d*p,y=h*g*c-_*u*c+_*a*f-o*g*f-h*a*p+o*u*p,E=_*u*l-h*g*l-_*a*d+o*g*d+h*a*m-o*u*m,A=e*x+n*v+s*y+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=x*C,t[1]=(g*d*r-u*m*r-g*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*C,t[4]=v*C,t[5]=(h*m*r-_*d*r+_*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(_*l*r-o*m*r-_*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=y*C,t[9]=(_*u*r-h*g*r-_*n*f+e*g*f+h*n*p-e*u*p)*C,t[10]=(o*g*r-_*a*r+_*n*c-e*g*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=E*C,t[13]=(h*g*s-_*u*s+_*n*d-e*g*d-h*n*m+e*u*m)*C,t[14]=(_*a*s-o*g*s-_*n*l+e*g*l+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,_=r*u,g=o*h,m=o*u,p=a*u,x=l*c,v=l*h,y=l*u,E=n.x,A=n.y,C=n.z;return s[0]=(1-(g+p))*E,s[1]=(f+y)*E,s[2]=(_-v)*E,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(d+p))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(_+v)*C,s[9]=(m-x)*C,s[10]=(1-(d+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let c=1/r,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Un,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),_,g;if(l)_=r/(o-r),g=o*r/(o-r);else if(a===Un)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Hr)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),_,g;if(l)_=1/(o-r),g=o/(o-r);else if(a===Un)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===Hr)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new P,Ln=new le,Vd=new P(0,0,0),Gd=new P(1,1,1),Ui=new P,Bo=new P,dn=new P,ru=new le,ou=new gi,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hd=0,au=new P,Os=new gi,ci=new le,Oo=new P,Pr=new P,Wd=new P,Xd=new gi,lu=new P(1,0,0),cu=new P(0,1,0),hu=new P(0,0,1),uu={type:"added"},qd={type:"removed"},zs={type:"childadded",child:null},gc={type:"childremoved",child:null},Ce=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Nn,n=new gi,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Pr,Oo,this.up):ci.lookAt(Oo,Pr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(ci),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qd),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new P(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new P,hi=new P,_c=new P,ui=new P,ks=new P,Vs=new P,fu=new P,xc=new P,yc=new P,vc=new P,Mc=new ee,bc=new ee,Sc=new ee,fi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),hi.subVectors(n,e),_c.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(hi),l=Dn.dot(_c),c=hi.dot(hi),h=hi.dot(_c),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Mc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),hi.subVectors(t,e),Dn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Dn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),Vs.subVectors(r,n),xc.subVectors(t,n);let l=ks.dot(xc),c=Vs.dot(xc);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,s);let h=ks.dot(yc),u=Vs.dot(yc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ks,o);vc.subVectors(t,r);let f=ks.dot(vc),_=Vs.dot(vc);if(_>=0&&f<=_)return e.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Vs,a);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return fu.subVectors(r,s),a=(u-h)/(u-h+(f-_)),e.copy(s).addScaledVector(fu,a);let p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=Fd(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tc(o,r,t+1/3),this.g=Tc(o,r,t),this.b=Tc(o,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return $t.workingToColorSpace(Ze.copy(this),t),Math.round(Xt(Ze.r*255,0,255))*65536+Math.round(Xt(Ze.g*255,0,255))*256+Math.round(Xt(Ze.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Oe){$t.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(zo);let n=oc(Ni.h,zo.h,e),s=oc(Ni.s,zo.s,e),r=oc(Ni.l,zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Vt;Vt.NAMES=mf;var Yd=0,_i=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=os,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Te=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new P,ko=new gt,Zd=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oa,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oa&&(t.usage=this.usage),t}};var Yr=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jd=0,Sn=new le,wc=new Ce,Gs=new P,pn=new Yn,Lr=new Yn,Ue=new P,Me=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(pn.min,Lr.min),pn.expandByPoint(Ue),Ue.addVectors(pn.max,Lr.max),pn.expandByPoint(Ue)):(pn.expandByPoint(Lr.min),pn.expandByPoint(Lr.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ue.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),Ue.add(Gs)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new P,l[w]=new P;let c=new P,h=new P,u=new P,d=new gt,f=new gt,_=new gt,g=new P,m=new P;function p(w,M,b){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,M),_.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),_.sub(d);let I=1/(f.x*_.y-_.x*f.y);isFinite(I)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(I),a[w].add(g),a[M].add(g),a[b].add(g),l[w].add(m),l[M].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,M=x.length;w<M;++w){let b=x[w],I=b.start,D=b.count;for(let O=I,k=I+D;O<k;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new P,y=new P,E=new P,A=new P;function C(w){E.fromBufferAttribute(s,w),A.copy(E);let M=a[w];v.copy(M),v.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(A,M);let I=y.dot(l[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,I)}for(let w=0,M=x.length;w<M;++w){let b=x[w],I=b.start,D=b.count;for(let O=I,k=I+D;O<k;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new Ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new le,is=new ua,Vo=new ki,pu=new P,Go=new P,Ho=new P,Wo=new P,Ac=new P,Xo=new P,mu=new P,qo=new P,jt=class extends Ce{constructor(t=new Me,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ac.fromBufferAttribute(u,t),o?Xo.addScaledVector(Ac,h):Xo.addScaledVector(Ac.sub(e),h))}e.add(Xo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Vo.containsPoint(is.origin)===!1&&(is.intersectSphere(Vo,pu)===null||is.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(du.copy(r).invert(),is.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,E=v;y<E;y+=3){let A=a.getX(y),C=a.getX(y+1),w=a.getX(y+2);s=Yo(this,p,t,n,c,h,u,A,C,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let x=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Yo(this,o,t,n,c,h,u,x,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,E=v;y<E;y+=3){let A=y,C=y+1,w=y+2;s=Yo(this,p,t,n,c,h,u,A,C,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let x=m,v=m+1,y=m+2;s=Yo(this,o,t,n,c,h,u,x,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $d(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===pi,a),l===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Go),i.getVertexPosition(l,Ho),i.getVertexPosition(c,Wo);let h=$d(i,t,e,n,Go,Ho,Wo,mu);if(h){let u=new P;fi.getBarycoord(mu,Go,Ho,Wo,u),s&&(h.uv=fi.getInterpolatedAttribute(s,a,l,c,u,new gt)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,l,c,u,new gt)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};fi.getNormal(Go,Ho,Wo,d.normal),h.face=d,h.barycoord=u}return h}var an=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function _(g,m,p,x,v,y,E,A,C,w,M){let b=y/C,I=E/w,D=y/2,O=E/2,k=A/2,W=C+1,V=w+1,j=0,X=0,ot=new P;for(let J=0;J<V;J++){let nt=J*I-O;for(let ct=0;ct<W;ct++){let wt=ct*b-D;ot[g]=wt*x,ot[m]=nt*v,ot[p]=k,c.push(ot.x,ot.y,ot.z),ot[g]=0,ot[m]=0,ot[p]=A>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(ct/C),u.push(1-J/w),j+=1}}for(let J=0;J<w;J++)for(let nt=0;nt<C;nt++){let ct=d+nt+W*J,wt=d+nt+W*(J+1),It=d+(nt+1)+W*(J+1),Ct=d+(nt+1)+W*J;l.push(ct,wt,Ct),l.push(wt,It,Ct),X+=6}a.addGroup(f,X,M),f+=X,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Kd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var gf={clone:xs,merge:$e},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new P,gu=new gt,_u=new gt,ze=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,gu,_u),e.subVectors(_u,gu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,Ws=1,fa=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new ze(Hs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new ze(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new ze(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let l=new ze(Hs,Ws,t,e);l.layers=this.layers,this.add(l);let c=new ze(Hs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$r=class extends en{constructor(t=[],e=gs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},da=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new an(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Mi});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=mn),new fa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ke=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var cs=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oa,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new P,ir=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zn=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,Dr=new P,qs=new P,Ys=new P,Zs=new gt,Ur=new gt,_f=new le,Zo=new P,Nr=new P,Jo=new P,xu=new gt,Ec=new gt,yu=new gt,xi=class extends Ce{constructor(t=new Zn){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new ir(n,3,0,!1)),Xs.setAttribute("uv",new ir(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new gt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),_f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$o(Zo.set(-.5,-.5,0),Ys,o,qs,s,r),$o(Nr.set(.5,-.5,0),Ys,o,qs,s,r),$o(Jo.set(.5,.5,0),Ys,o,qs,s,r),xu.set(0,0),Ec.set(1,0),yu.set(1,1);let a=t.ray.intersectTriangle(Zo,Nr,Jo,!1,Dr);if(a===null&&($o(Nr.set(-.5,.5,0),Ys,o,qs,s,r),Ec.set(0,1),a=t.ray.intersectTriangle(Zo,Jo,Nr,!1,Dr),a===null))return;let l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:fi.getInterpolation(Dr,Zo,Nr,Jo,xu,Ec,yu,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function $o(i,t,e,n,s,r){Zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ur.x=r*Zs.x-s*Zs.y,Ur.y=s*Zs.x+r*Zs.y):Ur.copy(Zs),i.copy(t),i.x+=Ur.x,i.y+=Ur.y,i.applyMatrix4(_f)}var pa=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,h=on,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new le,vu=new le,Ko=[],Mu=new Yn,ep=new le,Fr=new jt,Br=new ki,jr=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Mu.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Br.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),vu.multiplyMatrices(n,Js),Fr.matrixWorld=vu,Fr.raycast(t,Ko);for(let o=0,a=Ko.length;o<a;o++){let l=Ko[o];l.instanceId=r,l.object=this,e.push(l)}Ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(s*this.count),s,this.count,$a,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cc=new P,np=new P,ip=new kt,Wn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new ki,sp=new gt(.5,.5),jo=new P,rr=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],g=r[9],m=r[10],p=r[11],x=r[12],v=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,p-_,E-x).normalize(),s[1].setComponents(c+o,f+h,p+_,E+x).normalize(),s[2].setComponents(c+a,f+u,p+g,E+v).normalize(),s[3].setComponents(c-a,f-u,p-g,E-v).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,E-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,E-y).normalize(),e===Un)s[5].setComponents(c+l,f+d,p+m,E+y).normalize();else if(e===Hr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=sp.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hs=class extends en{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends en{constructor(t,e,n=Wi,s,r,o,a=on,l=on,c,h=js,u=1){if(h!==js&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},to=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var eo=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,g=[],m=n/2,p=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function x(){let y=new P,E=new P,A=0,C=(e-t)/n;for(let w=0;w<=r;w++){let M=[],b=w/r,I=b*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,k=O*l+a,W=Math.sin(k),V=Math.cos(k);E.x=I*W,E.y=-b*n+m,E.z=I*V,u.push(E.x,E.y,E.z),y.set(W,C,V).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-b),M.push(_++)}g.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){let b=g[M][w],I=g[M+1][w],D=g[M+1][w+1],O=g[M][w+1];(t>0||M!==0)&&(h.push(b,I,O),A+=3),(e>0||M!==r-1)&&(h.push(I,D,O),A+=3)}c.addGroup(p,A,0),p+=A}function v(y){let E=_,A=new gt,C=new P,w=0,M=y===!0?t:e,b=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),_++;let I=_;for(let D=0;D<=s;D++){let k=D/s*l+a,W=Math.cos(k),V=Math.sin(k);C.x=M*V,C.y=m*b,C.z=M*W,u.push(C.x,C.y,C.z),d.push(0,b,0),A.x=W*.5+.5,A.y=V*.5*b+.5,f.push(A.x,A.y),_++}for(let D=0;D<s;D++){let O=E+D,k=I+D;y===!0?h.push(k,k+1,O):h.push(k+1,k,O),w+=3}c.addGroup(p,w,y===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ma=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new P,y=new P,E=new P;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],y),f(e[A+2],E),l(v,y,E,x)}function l(x,v,y,E){let A=E+1,C=[];for(let w=0;w<=A;w++){C[w]=[];let M=x.clone().lerp(y,w/A),b=v.clone().lerp(y,w/A),I=A-w;for(let D=0;D<=I;D++)D===0&&w===A?C[w][D]=M:C[w][D]=M.clone().lerp(b,D/I)}for(let w=0;w<A;w++)for(let M=0;M<2*(A-w)-1;M++){let b=Math.floor(M/2);M%2===0?(d(C[w][b+1]),d(C[w+1][b]),d(C[w][b])):(d(C[w][b+1]),d(C[w+1][b+1]),d(C[w+1][b]))}}function c(x){let v=new P;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let x=new P;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let y=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;o.push(y,1-E)}_(),u()}function u(){for(let x=0;x<o.length;x+=6){let v=o[x+0],y=o[x+2],E=o[x+4],A=Math.max(v,y,E),C=Math.min(v,y,E);A>.9&&C<.1&&(v<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,v){let y=x*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function _(){let x=new P,v=new P,y=new P,E=new P,A=new gt,C=new gt,w=new gt;for(let M=0,b=0;M<r.length;M+=9,b+=6){x.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),A.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),w.set(o[b+4],o[b+5]),E.copy(x).add(v).add(y).divideScalar(3);let I=m(E);g(A,b+0,x,I),g(C,b+2,v,I),g(w,b+4,y,I)}}function g(x,v,y,E){E<0&&x.x===1&&(o[v]=x.x-1),y.x===0&&y.z===0&&(o[v]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new le;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Xt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},no=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ga=class extends no{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qo=new P,Rc=new rh,Ic=new rh,Pc=new rh,Jn=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),c=Qo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),Rc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),Ic.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),Pc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ic.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Pc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Rc.calc(l),Ic.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function rp(i,t){let e=1-i;return e*e*t}function op(i,t){return 2*(1-i)*i*t}function ap(i,t){return i*i*t}function zr(i,t,e,n){return rp(i,t)+op(i,e)+ap(i,n)}function lp(i,t){let e=1-i;return e*e*e*t}function cp(i,t){let e=1-i;return 3*e*e*i*t}function hp(i,t){return 3*(1-i)*i*i*t}function up(i,t){return i*i*i*t}function kr(i,t,e,n,s){return lp(i,t)+cp(i,e)+hp(i,n)+up(i,s)}var _a=class extends Tn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Tn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends Tn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Tn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Tn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Tn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(bu(a,l.x,c.x,h.x,u.x),bu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},fp=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:Jn,CubicBezierCurve:_a,CubicBezierCurve3:xa,EllipseCurve:no,LineCurve:ya,LineCurve3:va,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:io,SplineCurve:ba});var so=class i extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Je=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){let x=p*d-o;for(let v=0;v<c;v++){let y=v*u-r;_.push(y,-x,0),g.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let v=x+c*p,y=x+c*(p+1),E=x+1+c*(p+1),A=x+1+c*p;f.push(v,y,A),f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var us=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){let x=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let A=E/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+y,1-v),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let v=h[p][x+1],y=h[p][x],E=h[p+1][x],A=h[p+1][x+1];(p!==0||o>0)&&f.push(v,y,A),(p!==n-1||l<Math.PI)&&f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yi=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let g=_/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let g=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,x=(s+1)*f+_;o.push(g,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var vi=class i extends Me{constructor(t=new io(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new gt,h=new P,u=[],d=[],f=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function g(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),x(),p()}function m(v){h=t.getPointAt(v/e,h);let y=o.normals[v],E=o.binormals[v];for(let A=0;A<=s;A++){let C=A/s*Math.PI*2,w=Math.sin(C),M=-Math.cos(C);l.x=M*y.x+w*E.x,l.y=M*y.y+w*E.y,l.z=M*y.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let E=(s+1)*(v-1)+(y-1),A=(s+1)*v+(y-1),C=(s+1)*v+y,w=(s+1)*(v-1)+y;_.push(E,A,w),_.push(A,C,w)}}function x(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new fp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Bn=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sa=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ta(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wa=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,a=2*e-n;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:o=t,l=2*n-e;break;case Fc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,v=(-1-f)*m+(1.5+f)*g+.5*_,y=f*m-f*g;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+x*o[c+E]+v*o[l+E]+y*o[u+E];return r}},Aa=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ea=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case ra:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&dp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let g=e[u+_];if(g!==e[d+_]||g!==e[f+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ra;var Vi=class extends gn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Vr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="number";var Ia=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ro=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends gn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Vr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Pa.prototype.ValueTypeName="vector";var La=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xf=new La,Da=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ds=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lc=new le,Su=new P,Tu=new P,Ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wu=new le,Or=new P,Dc=new P,Oc=class extends Ua{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),n.position.copy(Or),Dc.copy(n.position),Dc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dc),n.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu,n.coordinateSystem,n.reversedDepth)}},oo=class extends or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ps=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zc=class extends Ua{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Na=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var oh="\\[\\]\\.:\\/",pp=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",mp="[^"+oh.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",ah),_p=/(WCOD+)?/.source.replace("WCOD",mp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),vp=new RegExp("^"+gp+_p+xp+yp+"$"),Mp=["material","materials","bones","map"],kc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(t){let e=vp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=kc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);function lh(i,t,e,n){let s=bp(n);switch(e){case Kc:return i*t;case $a:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case Qc:return i*t*2/s.components*s.byteLength;case ja:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Qa:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ml:case bl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Al:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(i){switch(i){case zn:case Yc:return{byteLength:1,components:1};case ar:case Zc:case lr:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Wi:case Ya:case kn:return{byteLength:4,components:1};case Jc:case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ep(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],g=u[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let g=u[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,v0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,A0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,E0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Um=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ng=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,og=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:Cp,alphahash_pars_fragment:Rp,alphamap_fragment:Ip,alphamap_pars_fragment:Pp,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Up,aomap_pars_fragment:Np,batching_pars_vertex:Fp,batching_vertex:Bp,begin_vertex:Op,beginnormal_vertex:zp,bsdfs:kp,iridescence_fragment:Vp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Wp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:qp,color_fragment:Yp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:$p,common:Kp,cube_uv_reflection_fragment:jp,defaultnormal_vertex:Qp,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:o0,envmap_common_pars_fragment:a0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:b0,lights_phong_fragment:S0,lights_phong_pars_fragment:T0,lights_physical_fragment:w0,lights_physical_pars_fragment:A0,lights_fragment_begin:E0,lights_fragment_maps:C0,lights_fragment_end:R0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:D0,map_fragment:U0,map_pars_fragment:N0,map_particle_fragment:F0,map_particle_pars_fragment:B0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:z0,morphinstance_vertex:k0,morphcolor_vertex:V0,morphnormal_vertex:G0,morphtarget_pars_vertex:H0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:om,roughnessmap_fragment:am,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:fm,skinbase_vertex:dm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:_m,specularmap_pars_fragment:xm,tonemapping_fragment:ym,tonemapping_pars_fragment:vm,transmission_fragment:Mm,transmission_pars_fragment:bm,uv_pars_fragment:Sm,uv_pars_vertex:Tm,uv_vertex:wm,worldpos_vertex:Am,background_vert:Em,background_frag:Cm,backgroundCube_vert:Rm,backgroundCube_frag:Im,cube_vert:Pm,cube_frag:Lm,depth_vert:Dm,depth_frag:Um,distanceRGBA_vert:Nm,distanceRGBA_frag:Fm,equirect_vert:Bm,equirect_frag:Om,linedashed_vert:zm,linedashed_frag:km,meshbasic_vert:Vm,meshbasic_frag:Gm,meshlambert_vert:Hm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:Zm,meshphong_vert:Jm,meshphong_frag:$m,meshphysical_vert:Km,meshphysical_frag:jm,meshtoon_vert:Qm,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:og},lt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Kn={basic:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:$e([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:$e([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:$e([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:$e([lt.points,lt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:$e([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:$e([lt.common,lt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:$e([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:$e([lt.sprite,lt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:$e([lt.common,lt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:$e([lt.lights,lt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Kn.physical={uniforms:$e([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Cl={r:0,b:0,g:0},ys=new Nn,ag=new le;function lg(i,t,e,n,s,r,o){let a=new Vt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,E=_(v);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let E=_(y);E&&(E.isCubeTexture||E.mapping===ao)?(h===void 0&&(h=new jt(new an(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:xs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(y.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(ys)),h.material.toneMapped=$t.getTransfer(E.colorSpace)!==ne,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new jt(new Je(2,2),new Fn({name:"BackgroundMaterial",uniforms:xs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=$t.getTransfer(E.colorSpace)!==ne,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Cl,sh(i)),n.buffers.color.setClear(Cl.r,Cl.g,Cl.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:g,addToRenderList:m,dispose:x}}function cg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,I,D,O,k){let W=!1,V=u(O,D,I);r!==V&&(r=V,c(r.object)),W=f(b,O,D,k),W&&_(b,O,D,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(b,I,D,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,D){let O=D.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let W=k[I.id];W===void 0&&(W={},k[I.id]=W);let V=W[O];return V===void 0&&(V=d(l()),W[O]=V),V}function d(b){let I=[],D=[],O=[];for(let k=0;k<e;k++)I[k]=0,D[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,I,D,O){let k=r.attributes,W=I.attributes,V=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let J=k[X],nt=W[X];if(nt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),J===void 0||J.attribute!==nt||nt&&J.data!==nt.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function _(b,I,D,O){let k={},W=I.attributes,V=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let J=W[X];J===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let nt={};nt.attribute=J,J&&J.data&&(nt.data=J.data),k[X]=nt,V++}r.attributes=k,r.attributesNum=V,r.index=O}function g(){let b=r.newAttributes;for(let I=0,D=b.length;I<D;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let D=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;D[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),k[b]!==I&&(i.vertexAttribDivisor(b,I),k[b]=I)}function x(){let b=r.newAttributes,I=r.enabledAttributes;for(let D=0,O=I.length;D<O;D++)I[D]!==b[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function v(b,I,D,O,k,W,V){V===!0?i.vertexAttribIPointer(b,I,D,k,W):i.vertexAttribPointer(b,I,D,O,k,W)}function y(b,I,D,O){g();let k=O.attributes,W=D.getAttributes(),V=I.defaultAttributeValues;for(let j in W){let X=W[j];if(X.location>=0){let ot=k[j];if(ot===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){let J=ot.normalized,nt=ot.itemSize,ct=t.get(ot);if(ct===void 0)continue;let wt=ct.buffer,It=ct.type,Ct=ct.bytesPerElement,q=It===i.INT||It===i.UNSIGNED_INT||ot.gpuType===Ya;if(ot.isInterleavedBufferAttribute){let K=ot.data,dt=K.stride,Lt=ot.offset;if(K.isInstancedInterleavedBuffer){for(let At=0;At<X.locationSize;At++)p(X.location+At,K.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let At=0;At<X.locationSize;At++)m(X.location+At);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let At=0;At<X.locationSize;At++)v(X.location+At,nt/X.locationSize,It,J,dt*Ct,(Lt+nt/X.locationSize*At)*Ct,q)}else{if(ot.isInstancedBufferAttribute){for(let K=0;K<X.locationSize;K++)p(X.location+K,ot.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let K=0;K<X.locationSize;K++)m(X.location+K);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let K=0;K<X.locationSize;K++)v(X.location+K,nt/X.locationSize,It,J,nt*Ct,nt/X.locationSize*K*Ct,q)}}else if(V!==void 0){let J=V[j];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(X.location,J);break;case 3:i.vertexAttrib3fv(X.location,J);break;case 4:i.vertexAttrib4fv(X.location,J);break;default:i.vertexAttrib1fv(X.location,J)}}}}x()}function E(){w();for(let b in n){let I=n[b];for(let D in I){let O=I[D];for(let k in O)h(O[k].object),delete O[k];delete I[D]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let D in I){let O=I[D];for(let k in O)h(O[k].object),delete O[k];delete I[D]}delete n[b.id]}function C(b){for(let I in n){let D=n[I];if(D[b.id]===void 0)continue;let O=D[b.id];for(let k in O)h(O[k].object),delete O[k];delete D[b.id]}}function w(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function hg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*d[g];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ug(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let w=C===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==kn&&!w)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:A}}function fg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Wn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,v=x*4,y=p.clippingState||null;l.value=y,y=h(_,d,v,f);for(let E=0;E!==v;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==g;++v,y+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function dg(i){let t=new WeakMap;function e(o,a){return a===Wa?o.mapping=gs:a===Xa&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wa||a===Xa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new da(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fr=4,yf=[.125,.215,.35,.446,.526,.582],bs=20,ch=new ps,vf=new Vt,hh=null,uh=0,fh=0,dh=!1,Ms=(1+Math.sqrt(5))/2,ur=1/Ms,Mf=[new P(-Ms,ur,0),new P(Ms,ur,0),new P(-ur,0,Ms),new P(ur,0,Ms),new P(0,Ms,-ur),new P(0,Ms,ur),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],pg=new P,Pl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=pg}=r;hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hh,uh,fh),this._renderer.xr.enabled=dh,t.scissorTest=!1,Rl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:lr,format:wn,colorSpace:ls,depthBuffer:!1},s=bf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(r)),this._blurMaterial=gg(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,ch)}_sceneToCubeUV(t,e,n,s,r){let l=new ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(vf),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Te({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new jt(new an,g),p=!1,x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,p=!0):(g.color.copy(vf),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;Rl(s,y*E,v>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Rl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ch)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mf[(s-r-1)%Mf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new jt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],x=0;for(let C=0;C<bs;++C){let w=C/g,M=Math.exp(-w*w/2);p.push(M),C===0?x+=M:C<m&&(x+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=_,d.mipInt.value=v-n;let y=this._sizeLods[s],E=3*y*(s>v-fr?s-v+fr:0),A=4*(this._cubeSize-y);Rl(e,E,A,3*y,2*y),l.setRenderTarget(e),l.render(u,ch)}};function mg(i){let t=[],e=[],n=[],s=i,r=i-fr+1+yf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-fr?l=yf[o-i+fr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,g=3,m=2,p=1,x=new Float32Array(g*_*f),v=new Float32Array(m*_*f),y=new Float32Array(p*_*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,w=A>2?0:-1,M=[C,w,0,C+2/3,w,0,C+2/3,w+1,0,C,w,0,C+2/3,w+1,0,C,w+1,0];x.set(M,g*_*A),v.set(d,m*_*A);let b=[A,A,A,A,A,A];y.set(b,p*_*A)}let E=new Me;E.setAttribute("position",new Ee(x,g)),E.setAttribute("uv",new Ee(v,m)),E.setAttribute("faceIndex",new Ee(y,p)),t.push(E),s>fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bf(i,t,e){let n=new qn(i,t,e);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gg(i,t,e){let n=new Float32Array(bs),s=new P(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Sf(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Tf(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Sh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wa||l===Xa,h=l===gs||l===_s;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Pl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Pl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,_=u.attributes.position,g=0;if(f!==null){let x=f.array;g=f.version;for(let v=0,y=x.length;v<y;v+=3){let E=x[v+0],A=x[v+1],C=x[v+2];d.push(E,A,A,C,C,E)}}else if(_!==void 0){let x=_.array;g=_.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let E=v+0,A=v+1,C=v+2;d.push(E,A,A,C,C,E)}}else return;let m=new(ih(d)?Zr:Yr)(d,1);m.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function vg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*o,_),e.update(f,n,_))}function h(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];e.update(m,n,1)}function u(d,f,_,g){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,_);let p=0;for(let x=0;x<_;x++)p+=f[x]*g[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bg(i,t,e){let n=new WeakMap,s=new ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*E*4*u),C=new Xr(A,y,E,u);C.type=kn,C.needsUpdate=!0;let w=v*4;for(let b=0;b<u;b++){let I=m[b],D=p[b],O=x[b],k=y*E*4*b;for(let W=0;W<I.count;W++){let V=W*w;f===!0&&(s.fromBufferAttribute(I,W),A[k+V+0]=s.x,A[k+V+1]=s.y,A[k+V+2]=s.z,A[k+V+3]=0),_===!0&&(s.fromBufferAttribute(D,W),A[k+V+4]=s.x,A[k+V+5]=s.y,A[k+V+6]=s.z,A[k+V+7]=0),g===!0&&(s.fromBufferAttribute(O,W),A[k+V+8]=s.x,A[k+V+9]=s.y,A[k+V+10]=s.z,A[k+V+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new gt(y,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Hf=new en,wf=new Qr(1,1),Wf=new Xr,Xf=new ha,qf=new $r,Af=[],Ef=[],Cf=new Float32Array(16),Rf=new Float32Array(9),If=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dl(i,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;If.set(n),i.uniformMatrix2fv(this.addr,!1,If),Ie(e,n)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),Ie(e,n)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;Cf.set(n),i.uniformMatrix4fv(this.addr,!1,Cf),Ie(e,n)}}function Pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wf.compareFunction=eh,r=wf):r=Hf,e.setTexture2D(t||r,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qf,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function Hg(i){switch(i){case 5126:return Tg;case 35664:return wg;case 35665:return Ag;case 35666:return Eg;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Bg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(i,t){i.uniform1fv(this.addr,t)}function Xg(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function qg(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function Yg(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function Zg(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jg(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $g(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kg(i,t){i.uniform1iv(this.addr,t)}function jg(i,t){i.uniform2iv(this.addr,t)}function Qg(i,t){i.uniform3iv(this.addr,t)}function t_(i,t){i.uniform4iv(this.addr,t)}function e_(i,t){i.uniform1uiv(this.addr,t)}function n_(i,t){i.uniform2uiv(this.addr,t)}function i_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function r_(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hf,r[o])}function o_(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xf,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qf,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wf,r[o])}function c_(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}var mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function h_(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(e,c===void 0?new mh(a,i,t):new gh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new _h(a),Pf(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);h_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var u_=37297,f_=0;function d_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Df=new kt;function p_(i){$t._getMatrix(Df,$t.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(t),a)}else return r}function m_(i,t){let e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function g_(i,t){let e;switch(t){case Ju:e="Linear";break;case $u:e="Reinhard";break;case Ku:e="Cineon";break;case Ha:e="ACESFilmic";break;case Qu:e="AgX";break;case tf:e="Neutral";break;case ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new P;function __(){$t.getLuminanceCoefficients(Il);let i=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function po(i){return i!==""}function Nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(M_,S_)}var b_=new Map;function S_(i,t){let e=Wt[t];if(e===void 0){let n=b_.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xh(e)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(i){return i.replace(T_,w_)}function w_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function A_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function E_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _s:t="ENVMAP_MODE_REFRACTION";break}return t}function R_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xc:t="ENVMAP_BLENDING_MULTIPLY";break;case Yu:t="ENVMAP_BLENDING_MIX";break;case Zu:t="ENVMAP_BLENDING_ADD";break}return t}function I_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function P_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=A_(e),c=E_(e),h=C_(e),u=R_(e),d=I_(e),f=x_(e),_=y_(r),g=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(po).join(`
`),p.length>0&&(p+=`
`)):(m=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==bi?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=xh(o),o=Nf(o,e),o=Ff(o,e),a=xh(a),a=Nf(a,e),a=Ff(a,e),o=Bf(o),a=Bf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+o,y=x+p+a,E=Lf(s,s.VERTEX_SHADER,v),A=Lf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,E),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(A)||"",W=D.trim(),V=O.trim(),j=k.trim(),X=!0,ot=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,A);else{let J=Uf(s,E,"vertex"),nt=Uf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+J+`
`+nt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||j==="")&&(ot=!1);ot&&(I.diagnostics={runnable:X,programLog:W,vertexShader:{log:V,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(E),s.deleteShader(A),w=new dr(s,g),M=v_(s,g)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,u_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}var L_=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function D_(i,t,e,n,s,r,o){let a=new qr,l=new yh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,D,O){let k=D.fog,W=O.geometry,V=M.isMeshStandardMaterial?D.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),X=j&&j.mapping===ao?j.image.height:null,ot=_[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let J=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=J!==void 0?J.length:0,ct=0;W.morphAttributes.position!==void 0&&(ct=1),W.morphAttributes.normal!==void 0&&(ct=2),W.morphAttributes.color!==void 0&&(ct=3);let wt,It,Ct,q;if(ot){let te=Kn[ot];wt=te.vertexShader,It=te.fragmentShader}else wt=M.vertexShader,It=M.fragmentShader,l.update(M),Ct=l.getVertexShaderID(M),q=l.getFragmentShaderID(M);let K=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,At=O.isBatchedMesh===!0,Jt=!!M.map,qe=!!M.matcap,L=!!j,me=!!M.aoMap,zt=!!M.lightMap,Ut=!!M.bumpMap,yt=!!M.normalMap,ge=!!M.displacementMap,vt=!!M.emissiveMap,Ht=!!M.metalnessMap,De=!!M.roughnessMap,ve=M.anisotropy>0,R=M.clearcoat>0,S=M.dispersion>0,z=M.iridescence>0,Z=M.sheen>0,Q=M.transmission>0,Y=ve&&!!M.anisotropyMap,Tt=R&&!!M.clearcoatMap,rt=R&&!!M.clearcoatNormalMap,Mt=R&&!!M.clearcoatRoughnessMap,bt=z&&!!M.iridescenceMap,it=z&&!!M.iridescenceThicknessMap,ft=Z&&!!M.sheenColorMap,Dt=Z&&!!M.sheenRoughnessMap,St=!!M.specularMap,ht=!!M.specularColorMap,Gt=!!M.specularIntensityMap,U=Q&&!!M.transmissionMap,st=Q&&!!M.thicknessMap,at=!!M.gradientMap,mt=!!M.alphaMap,tt=M.alphaTest>0,$=!!M.alphaHash,xt=!!M.extensions,Bt=bi;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let fe={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:wt,fragmentShader:It,defines:M.defines,customVertexShaderID:Ct,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:At,batchingColor:At&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ls,alphaToCoverage:!!M.alphaToCoverage,map:Jt,matcap:qe,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:X,aoMap:me,lightMap:zt,bumpMap:Ut,normalMap:yt,displacementMap:d&&ge,emissiveMap:vt,normalMapObjectSpace:yt&&M.normalMapType===rf,normalMapTangentSpace:yt&&M.normalMapType===th,metalnessMap:Ht,roughnessMap:De,anisotropy:ve,anisotropyMap:Y,clearcoat:R,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Mt,dispersion:S,iridescence:z,iridescenceMap:bt,iridescenceThicknessMap:it,sheen:Z,sheenColorMap:ft,sheenRoughnessMap:Dt,specularMap:St,specularColorMap:ht,specularIntensityMap:Gt,transmission:Q,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:mt,alphaTest:tt,alphaHash:$,combine:M.combine,mapUv:Jt&&g(M.map.channel),aoMapUv:me&&g(M.aoMap.channel),lightMapUv:zt&&g(M.lightMap.channel),bumpMapUv:Ut&&g(M.bumpMap.channel),normalMapUv:yt&&g(M.normalMap.channel),displacementMapUv:ge&&g(M.displacementMap.channel),emissiveMapUv:vt&&g(M.emissiveMap.channel),metalnessMapUv:Ht&&g(M.metalnessMap.channel),roughnessMapUv:De&&g(M.roughnessMap.channel),anisotropyMapUv:Y&&g(M.anisotropyMap.channel),clearcoatMapUv:Tt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&g(M.sheenRoughnessMap.channel),specularMapUv:St&&g(M.specularMap.channel),specularColorMapUv:ht&&g(M.specularColorMap.channel),specularIntensityMapUv:Gt&&g(M.specularIntensityMap.channel),transmissionMapUv:U&&g(M.transmissionMap.channel),thicknessMapUv:st&&g(M.thicknessMap.channel),alphaMapUv:mt&&g(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||ve),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Jt||mt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Jt&&M.map.isVideoTexture===!0&&$t.getTransfer(M.map.colorSpace)===ne,decodeVideoTextureEmissive:vt&&M.emissiveMap.isVideoTexture===!0&&$t.getTransfer(M.emissiveMap.colorSpace)===ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_n,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&M.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(x(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=_[M.type],I;if(b){let D=Kn[b];I=gf.clone(D.uniforms)}else I=M.uniforms;return I}function E(M,b){let I;for(let D=0,O=h.length;D<O;D++){let k=h[D];if(k.cacheKey===b){I=k,++I.usedTimes;break}}return I===void 0&&(I=new P_(i,b,M,r),h.push(I)),I}function A(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:w}}function U_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,_,g,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||N_),n.length>1&&n.sort(d||zf),s.length>1&&s.sort(d||zf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function F_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kf,i.set(n,[o])):s>=r.length?(o=new kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Vt};break;case"SpotLight":e={position:new P,direction:new P,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function O_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z_=0;function k_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V_(i){let t=new B_,e=O_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new le,o=new le;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,x=0,v=0,y=0,E=0,A=0,C=0;c.sort(k_);for(let M=0,b=c.length;M<b;M++){let I=c[M],D=I.color,O=I.intensity,k=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*O,u+=D.g*O,d+=D.b*O;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],O);C++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,X=e.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=I.shadow.matrix,x++}n.directional[f]=V,f++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(D).multiplyScalar(O),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[g]=V;let j=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,j.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[g]=j.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[g]=X,n.spotShadowMap[g]=W,y++}g++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(D).multiplyScalar(O),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let j=I.shadow,X=e.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=W,n.pointShadowMatrix[_]=I.shadow.matrix,v++}n.point[_]=V,_++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(O),V.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==f||w.pointLength!==_||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==x||w.numPointShadows!==v||w.numSpotShadows!==y||w.numSpotMaps!==E||w.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,w.directionalLength=f,w.pointLength=_,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=x,w.numPointShadows=v,w.numSpotShadows=y,w.numSpotMaps=E,w.numLightProbes=C,n.version=z_++)}function l(c,h){let u=0,d=0,f=0,_=0,g=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Vf(i){let t=new V_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function G_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vf(i),t.set(s,[a])):r>=o.length?(a=new Vf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function X_(i,t,e){let n=new rr,s=new gt,r=new gt,o=new ee,a=new Sa({depthPacking:sf}),l=new Ta,c={},h=e.maxTextureSize,u={[pi]:nn,[nn]:pi,[_n]:_n},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:H_,fragmentShader:W_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Me;_.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new jt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let p=this.type;this.render=function(A,C,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==$n&&this.type===$n,k=p===$n&&this.type!==$n;for(let W=0,V=A.length;W<V;W++){let j=A[W],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ot=X.getFrameExtents();if(s.multiply(ot),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,X.mapSize.y=r.y)),X.map===null||O===!0||k===!0){let nt=this.type!==$n?{minFilter:on,magFilter:on}:{};X.map!==null&&X.map.dispose(),X.map=new qn(s.x,s.y,nt),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let J=X.getViewportCount();for(let nt=0;nt<J;nt++){let ct=X.getViewport(nt);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),D.viewport(o),X.updateMatrices(j,nt),n=X.getFrustum(),y(C,w,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===$n&&x(X,w),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,I)};function x(A,C){let w=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,w,d,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,w,f,g,null)}function v(A,C,w,M){let b=null,I=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=w.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=b.uuid,O=C.uuid,k=c[D];k===void 0&&(k={},c[D]=k);let W=k[O];W===void 0&&(W=b.clone(),k[O]=W,C.addEventListener("dispose",E)),b=W}if(b.visible=C.visible,b.wireframe=C.wireframe,M===$n?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=w}return b}function y(A,C,w,M,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===$n)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let O=t.update(A),k=A.material;if(Array.isArray(k)){let W=O.groups;for(let V=0,j=W.length;V<j;V++){let X=W[V],ot=k[X.materialIndex];if(ot&&ot.visible){let J=v(A,ot,M,b);A.onBeforeShadow(i,A,C,w,O,J,X),i.renderBufferDirect(w,null,O,J,A,X),A.onAfterShadow(i,A,C,w,O,J,X)}}}else if(k.visible){let W=v(A,k,M,b);A.onBeforeShadow(i,A,C,w,O,W,null),i.renderBufferDirect(w,null,O,W,A,null),A.onAfterShadow(i,A,C,w,O,W,null)}}let D=A.children;for(let O=0,k=D.length;O<k;O++)y(D[O],C,w,M,b)}function E(A){A.target.removeEventListener("dispose",E);for(let w in c){let M=c[w],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var q_={[Fa]:Ba,[Oa]:Va,[za]:Ga,[as]:ka,[Ba]:Fa,[Va]:Oa,[Ga]:za,[ka]:as};function Y_(i,t){function e(){let U=!1,st=new ee,at=null,mt=new ee(0,0,0,0);return{setMask:function(tt){at!==tt&&!U&&(i.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){U=tt},setClear:function(tt,$,xt,Bt,fe){fe===!0&&(tt*=Bt,$*=Bt,xt*=Bt),st.set(tt,$,xt,Bt),mt.equals(st)===!1&&(i.clearColor(tt,$,xt,Bt),mt.copy(st))},reset:function(){U=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,at=null,mt=null,tt=null;return{setReversed:function($){if(st!==$){let xt=t.get("EXT_clip_control");$?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),st=$;let Bt=tt;tt=null,this.setClear(Bt)}},getReversed:function(){return st},setTest:function($){$?K(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function($){at!==$&&!U&&(i.depthMask($),at=$)},setFunc:function($){if(st&&($=q_[$]),mt!==$){switch($){case Fa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=$}},setLocked:function($){U=$},setClear:function($){tt!==$&&(st&&($=1-$),i.clearDepth($),tt=$)},reset:function(){U=!1,at=null,mt=null,tt=null,st=!1}}}function s(){let U=!1,st=null,at=null,mt=null,tt=null,$=null,xt=null,Bt=null,fe=null;return{setTest:function(te){U||(te?K(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(te){st!==te&&!U&&(i.stencilMask(te),st=te)},setFunc:function(te,ri,Hn){(at!==te||mt!==ri||tt!==Hn)&&(i.stencilFunc(te,ri,Hn),at=te,mt=ri,tt=Hn)},setOp:function(te,ri,Hn){($!==te||xt!==ri||Bt!==Hn)&&(i.stencilOp(te,ri,Hn),$=te,xt=ri,Bt=Hn)},setLocked:function(te){U=te},setClear:function(te){fe!==te&&(i.clearStencil(te),fe=te)},reset:function(){U=!1,st=null,at=null,mt=null,tt=null,$=null,xt=null,Bt=null,fe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,x=null,v=null,y=null,E=null,A=null,C=new Vt(0,0,0),w=0,M=!1,b=null,I=null,D=null,O=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=j>=2);let ot=null,J={},nt=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),wt=new ee().fromArray(nt),It=new ee().fromArray(ct);function Ct(U,st,at,mt){let tt=new Uint8Array(4),$=i.createTexture();i.bindTexture(U,$),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<at;xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(st+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return $}let q={};q[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(as),Ut(!1),yt(Vc),K(i.CULL_FACE),me(Mi);function K(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function dt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Lt(U,st){return u[U]!==st?(i.bindFramebuffer(U,st),u[U]=st,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function At(U,st){let at=f,mt=!1;if(U){at=d.get(st),at===void 0&&(at=[],d.set(st,at));let tt=U.textures;if(at.length!==tt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let $=0,xt=tt.length;$<xt;$++)at[$]=i.COLOR_ATTACHMENT0+$;at.length=tt.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function Jt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let qe={[zi]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};qe[Lu]=i.MIN,qe[Du]=i.MAX;let L={[Uu]:i.ZERO,[Nu]:i.ONE,[Fu]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Bu]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function me(U,st,at,mt,tt,$,xt,Bt,fe,te){if(U===Mi){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(K(i.BLEND),g=!0),U!==Ru){if(U!==m||te!==M){if((p!==zi||y!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,y=zi),te)switch(U){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,v=null,E=null,A=null,C.set(0,0,0),w=0,m=U,M=te}return}tt=tt||st,$=$||at,xt=xt||mt,(st!==p||tt!==y)&&(i.blendEquationSeparate(qe[st],qe[tt]),p=st,y=tt),(at!==x||mt!==v||$!==E||xt!==A)&&(i.blendFuncSeparate(L[at],L[mt],L[$],L[xt]),x=at,v=mt,E=$,A=xt),(Bt.equals(C)===!1||fe!==w)&&(i.blendColor(Bt.r,Bt.g,Bt.b,fe),C.copy(Bt),w=fe),m=U,M=!1}function zt(U,st){U.side===_n?dt(i.CULL_FACE):K(i.CULL_FACE);let at=U.side===nn;st&&(at=!at),Ut(at),U.blending===os&&U.transparent===!1?me(Mi):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let mt=U.stencilWrite;a.setTest(mt),mt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function yt(U){U!==Au?(K(i.CULL_FACE),U!==I&&(U===Vc?i.cullFace(i.BACK):U===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),I=U}function ge(U){U!==D&&(V&&i.lineWidth(U),D=U)}function vt(U,st,at){U?(K(i.POLYGON_OFFSET_FILL),(O!==st||k!==at)&&(i.polygonOffset(st,at),O=st,k=at)):dt(i.POLYGON_OFFSET_FILL)}function Ht(U){U?K(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function De(U){U===void 0&&(U=i.TEXTURE0+W-1),ot!==U&&(i.activeTexture(U),ot=U)}function ve(U,st,at){at===void 0&&(ot===null?at=i.TEXTURE0+W-1:at=ot);let mt=J[at];mt===void 0&&(mt={type:void 0,texture:void 0},J[at]=mt),(mt.type!==U||mt.texture!==st)&&(ot!==at&&(i.activeTexture(at),ot=at),i.bindTexture(U,st||q[U]),mt.type=U,mt.texture=st)}function R(){let U=J[ot];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(U){wt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),wt.copy(U))}function Dt(U){It.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),It.copy(U))}function St(U,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let mt=at.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(st,U.name),at.set(U,mt))}function ht(U,st){let mt=c.get(st).get(U);l.get(st)!==mt&&(i.uniformBlockBinding(st,mt,U.__bindingPointIndex),l.set(st,mt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,J={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,x=null,v=null,y=null,E=null,A=null,C=new Vt(0,0,0),w=0,M=!1,b=null,I=null,D=null,O=null,k=null,wt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:dt,bindFramebuffer:Lt,drawBuffers:At,useProgram:Jt,setBlending:me,setMaterial:zt,setFlipSided:Ut,setCullFace:yt,setLineWidth:ge,setPolygonOffset:vt,setScissorTest:Ht,activeTexture:De,bindTexture:ve,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:bt,texImage3D:it,updateUBOMapping:St,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:Mt,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Tt,scissor:ft,viewport:Dt,reset:Gt}}function Z_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return f?new OffscreenCanvas(R,S):Wr("canvas")}function g(R,S,z){let Z=1,Q=ve(R);if((Q.width>z||Q.height>z)&&(Z=z/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(Z*Q.width),Tt=Math.floor(Z*Q.height);u===void 0&&(u=_(Y,Tt));let rt=S?_(Y,Tt):u;return rt.width=Y,rt.height=Tt,rt.getContext("2d").drawImage(R,0,0,Y,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Tt+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,S,z,Z,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=S;if(S===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){let Tt=Q?Gr:$t.getTransfer(Z);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=Tt===ne?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(R,S){let z;return R?S===null||S===Wi||S===cr?z=i.DEPTH24_STENCIL8:S===kn?z=i.DEPTH32F_STENCIL8:S===ar&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===cr?z=i.DEPTH_COMPONENT24:S===kn?z=i.DEPTH_COMPONENT32F:S===ar&&(z=i.DEPTH_COMPONENT16),z}function E(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){let S=R.target;S.removeEventListener("dispose",A),w(S),S.isVideoTexture&&h.delete(S)}function C(R){let S=R.target;S.removeEventListener("dispose",C),b(S)}function w(R){let S=n.get(R);if(S.__webglInit===void 0)return;let z=R.source,Z=d.get(z);if(Z){let Q=Z[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(Z).length===0&&d.delete(z)}n.remove(R)}function M(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let z=R.source,Z=d.get(z);delete Z[S.__cacheKey],o.memory.textures--}function b(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let Q=0;Q<S.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=R.textures;for(let Z=0,Q=z.length;Z<Q;Z++){let Y=n.get(z[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(R)}let I=0;function D(){I=0}function O(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function k(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function W(R,S){let z=n.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,R,S);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function V(R,S){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){q(z,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function j(R,S){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){q(z,R,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function X(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){K(z,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let ot={[Ks]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},J={[on]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},nt={[of]:i.NEVER,[ff]:i.ALWAYS,[af]:i.LESS,[eh]:i.LEQUAL,[lf]:i.EQUAL,[uf]:i.GEQUAL,[cf]:i.GREATER,[hf]:i.NOTEQUAL};function ct(R,S){if(S.type===kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mn||S.magFilter===qa||S.magFilter===lo||S.magFilter===Hi||S.minFilter===mn||S.minFilter===qa||S.minFilter===lo||S.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ot[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,J[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,J[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==lo&&S.minFilter!==Hi||S.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function wt(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));let Z=S.source,Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));let Y=k(S);if(Y!==R.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[Y].usedTimes++;let Tt=Q[R.__cacheKey];Tt!==void 0&&(Q[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(S)),R.__cacheKey=Y,R.__webglTexture=Q[Y].texture}return z}function It(R,S,z){return Math.floor(Math.floor(R/z)/S)}function Ct(R,S,z,Z){let Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,Z,S.data);else{Y.sort((it,ft)=>it.start-ft.start);let Tt=0;for(let it=1;it<Y.length;it++){let ft=Y[Tt],Dt=Y[it],St=ft.start+ft.count,ht=It(Dt.start,S.width,4),Gt=It(ft.start,S.width,4);Dt.start<=St+1&&ht===Gt&&It(Dt.start+Dt.count-1,S.width,4)===ht?ft.count=Math.max(ft.count,Dt.start+Dt.count-ft.start):(++Tt,Y[Tt]=Dt)}Y.length=Tt+1;let rt=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let it=0,ft=Y.length;it<ft;it++){let Dt=Y[it],St=Math.floor(Dt.start/4),ht=Math.ceil(Dt.count/4),Gt=St%S.width,U=Math.floor(St/S.width),st=ht,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Gt,U,st,at,z,Z,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function q(R,S,z){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let Q=wt(R,S),Y=S.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+z);let Tt=n.get(Y);if(Y.version!==Tt.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);let rt=$t.getPrimaries($t.workingColorSpace),Mt=S.colorSpace===Si?null:$t.getPrimaries(S.colorSpace),bt=S.colorSpace===Si||rt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let it=g(S.image,!1,s.maxTextureSize);it=De(S,it);let ft=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),St=v(S.internalFormat,ft,Dt,S.colorSpace,S.isVideoTexture);ct(Z,S);let ht,Gt=S.mipmaps,U=S.isVideoTexture!==!0,st=Tt.__version===void 0||Q===!0,at=Y.dataReady,mt=E(S,it);if(S.isDepthTexture)St=y(S.format===hr,S.type),st&&(U?e.texStorage2D(i.TEXTURE_2D,1,St,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,St,it.width,it.height,0,ft,Dt,null));else if(S.isDataTexture)if(Gt.length>0){U&&st&&e.texStorage2D(i.TEXTURE_2D,mt,St,Gt[0].width,Gt[0].height);for(let tt=0,$=Gt.length;tt<$;tt++)ht=Gt[tt],U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,Dt,ht.data):e.texImage2D(i.TEXTURE_2D,tt,St,ht.width,ht.height,0,ft,Dt,ht.data);S.generateMipmaps=!1}else U?(st&&e.texStorage2D(i.TEXTURE_2D,mt,St,it.width,it.height),at&&Ct(S,it,ft,Dt)):e.texImage2D(i.TEXTURE_2D,0,St,it.width,it.height,0,ft,Dt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,St,Gt[0].width,Gt[0].height,it.depth);for(let tt=0,$=Gt.length;tt<$;tt++)if(ht=Gt[tt],S.format!==wn)if(ft!==null)if(U){if(at)if(S.layerUpdates.size>0){let xt=lh(ht.width,ht.height,S.format,S.type);for(let Bt of S.layerUpdates){let fe=ht.data.subarray(Bt*xt/ht.data.BYTES_PER_ELEMENT,(Bt+1)*xt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Bt,ht.width,ht.height,1,ft,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,it.depth,ft,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,St,ht.width,ht.height,it.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,it.depth,ft,Dt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,St,ht.width,ht.height,it.depth,0,ft,Dt,ht.data)}else{U&&st&&e.texStorage2D(i.TEXTURE_2D,mt,St,Gt[0].width,Gt[0].height);for(let tt=0,$=Gt.length;tt<$;tt++)ht=Gt[tt],S.format!==wn?ft!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,St,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,Dt,ht.data):e.texImage2D(i.TEXTURE_2D,tt,St,ht.width,ht.height,0,ft,Dt,ht.data)}else if(S.isDataArrayTexture)if(U){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,St,it.width,it.height,it.depth),at)if(S.layerUpdates.size>0){let tt=lh(it.width,it.height,S.format,S.type);for(let $ of S.layerUpdates){let xt=it.data.subarray($*tt/it.data.BYTES_PER_ELEMENT,($+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,it.width,it.height,1,ft,Dt,xt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Dt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,it.width,it.height,it.depth,0,ft,Dt,it.data);else if(S.isData3DTexture)U?(st&&e.texStorage3D(i.TEXTURE_3D,mt,St,it.width,it.height,it.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Dt,it.data)):e.texImage3D(i.TEXTURE_3D,0,St,it.width,it.height,it.depth,0,ft,Dt,it.data);else if(S.isFramebufferTexture){if(st)if(U)e.texStorage2D(i.TEXTURE_2D,mt,St,it.width,it.height);else{let tt=it.width,$=it.height;for(let xt=0;xt<mt;xt++)e.texImage2D(i.TEXTURE_2D,xt,St,tt,$,0,ft,Dt,null),tt>>=1,$>>=1}}else if(Gt.length>0){if(U&&st){let tt=ve(Gt[0]);e.texStorage2D(i.TEXTURE_2D,mt,St,tt.width,tt.height)}for(let tt=0,$=Gt.length;tt<$;tt++)ht=Gt[tt],U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ft,Dt,ht):e.texImage2D(i.TEXTURE_2D,tt,St,ft,Dt,ht);S.generateMipmaps=!1}else if(U){if(st){let tt=ve(it);e.texStorage2D(i.TEXTURE_2D,mt,St,tt.width,tt.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Dt,it)}else e.texImage2D(i.TEXTURE_2D,0,St,ft,Dt,it);m(S)&&p(Z),Tt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function K(R,S,z){if(S.image.length!==6)return;let Z=wt(R,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let Y=n.get(Q);if(Q.version!==Y.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);let Tt=$t.getPrimaries($t.workingColorSpace),rt=S.colorSpace===Si?null:$t.getPrimaries(S.colorSpace),Mt=S.colorSpace===Si||Tt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let $=0;$<6;$++)!bt&&!it?ft[$]=g(S.image[$],!0,s.maxCubemapSize):ft[$]=it?S.image[$].image:S.image[$],ft[$]=De(S,ft[$]);let Dt=ft[0],St=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),Gt=v(S.internalFormat,St,ht,S.colorSpace),U=S.isVideoTexture!==!0,st=Y.__version===void 0||Z===!0,at=Q.dataReady,mt=E(S,Dt);ct(i.TEXTURE_CUBE_MAP,S);let tt;if(bt){U&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Gt,Dt.width,Dt.height);for(let $=0;$<6;$++){tt=ft[$].mipmaps;for(let xt=0;xt<tt.length;xt++){let Bt=tt[xt];S.format!==wn?St!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,0,0,Bt.width,Bt.height,St,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,Gt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,0,0,Bt.width,Bt.height,St,ht,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,Gt,Bt.width,Bt.height,0,St,ht,Bt.data)}}}else{if(tt=S.mipmaps,U&&st){tt.length>0&&mt++;let $=ve(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Gt,$.width,$.height)}for(let $=0;$<6;$++)if(it){U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ft[$].width,ft[$].height,St,ht,ft[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Gt,ft[$].width,ft[$].height,0,St,ht,ft[$].data);for(let xt=0;xt<tt.length;xt++){let fe=tt[xt].image[$].image;U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,0,0,fe.width,fe.height,St,ht,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,Gt,fe.width,fe.height,0,St,ht,fe.data)}}else{U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,St,ht,ft[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Gt,St,ht,ft[$]);for(let xt=0;xt<tt.length;xt++){let Bt=tt[xt];U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,0,0,St,ht,Bt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,Gt,St,ht,Bt.image[$])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function dt(R,S,z,Z,Q,Y){let Tt=r.convert(z.format,z.colorSpace),rt=r.convert(z.type),Mt=v(z.internalFormat,Tt,rt,z.colorSpace),bt=n.get(S),it=n.get(z);if(it.__renderTarget=S,!bt.__hasExternalTextures){let ft=Math.max(1,S.width>>Y),Dt=Math.max(1,S.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,Mt,ft,Dt,S.depth,0,Tt,rt,null):e.texImage2D(Q,Y,Mt,ft,Dt,0,Tt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,it.__webglTexture,0,ge(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,it.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let Z=S.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,Y=y(S.stencilBuffer,Q),Tt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=ge(S);vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,Y,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,R)}else{let Z=S.textures;for(let Q=0;Q<Z.length;Q++){let Y=Z[Q],Tt=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),Mt=v(Y.internalFormat,Tt,rt,Y.colorSpace),bt=ge(S);z&&vt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Mt,S.width,S.height):vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let Q=Z.__webglTexture,Y=ge(S);if(S.depthTexture.format===js)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===hr)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Jt(R){let S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Z}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?At(S.__webglFramebuffer[0],R):At(S.__webglFramebuffer,R)}else if(z){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),Lt(S.__webglDepthbuffer[Z],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Lt(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(R,S,z){let Z=n.get(R);S!==void 0&&dt(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Jt(R)}function L(R){let S=R.texture,z=n.get(R),Z=n.get(S);R.addEventListener("dispose",C);let Q=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)z.__webglFramebuffer[rt][Mt]=i.createFramebuffer()}else z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)z.__webglFramebuffer[rt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let rt=0,Mt=Q.length;rt<Mt;rt++){let bt=n.get(Q[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){let Mt=Q[rt];z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);let bt=r.convert(Mt.format,Mt.colorSpace),it=r.convert(Mt.type),ft=v(Mt.internalFormat,bt,it,Mt.colorSpace,R.isXRRenderTarget===!0),Dt=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ct(i.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)dt(z.__webglFramebuffer[rt][Mt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt);else dt(z.__webglFramebuffer[rt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,Mt=Q.length;rt<Mt;rt++){let bt=Q[rt],it=n.get(bt),ft=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),ct(ft,bt),dt(z.__webglFramebuffer,R,bt,i.COLOR_ATTACHMENT0+rt,ft,0),m(bt)&&p(ft)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Z.__webglTexture),ct(rt,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)dt(z.__webglFramebuffer[Mt],R,S,i.COLOR_ATTACHMENT0,rt,Mt);else dt(z.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,rt,0);m(S)&&p(rt),e.unbindTexture()}R.depthBuffer&&Jt(R)}function me(R){let S=R.textures;for(let z=0,Z=S.length;z<Z;z++){let Q=S[z];if(m(Q)){let Y=x(R),Tt=n.get(Q).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}let zt=[],Ut=[];function yt(R){if(R.samples>0){if(vt(R)===!1){let S=R.textures,z=R.width,Z=R.height,Q=i.COLOR_BUFFER_BIT,Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(R),rt=S.length>1;if(rt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let Mt=R.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let it=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,Q,i.NEAREST),l===!0&&(zt.length=0,Ut.length=0,zt.push(i.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(zt.push(Y),Ut.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let it=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function De(R,S){let z=R.colorSpace,Z=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==ls&&z!==Si&&($t.getTransfer(z)===ne?(Z!==wn||Q!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=qe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=vt}function J_(i,t){function e(n,s=Si){let r,o=$t.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===jc)return i.RGB;if(n===wn)return i.RGBA;if(n===js)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===bl||n===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===wl||n===Al||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:$_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,g=typeof XRWebGLBinding<"u",m=new Mh,p={},x=e.getContextAttributes(),v=null,y=null,E=[],A=[],C=new gt,w=null,M=new ze;M.viewport=new ee;let b=new ze;b.viewport=new ee;let I=[M,b],D=new Na,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=E[q];return K===void 0&&(K=new er,E[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=E[q];return K===void 0&&(K=new er,E[q]=K),K.getGripSpace()},this.getHand=function(q){let K=E[q];return K===void 0&&(K=new er,E[q]=K),K.getHandSpace()};function W(q){let K=A.indexOf(q.inputSource);if(K===-1)return;let dt=E[K];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||o),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let q=0;q<E.length;q++){let K=A[q];K!==null&&(A[q]=null,E[q].disconnect(K))}O=null,k=null,m.reset();for(let q in p)delete p[q];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Lt=null,At=null;x.depth&&(At=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=x.stencil?hr:js,Lt=x.stencil?cr:Wi);let Jt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new qn(d.textureWidth,d.textureHeight,{format:wn,type:zn,depthTexture:new Qr(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new qn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(q){for(let K=0;K<q.removed.length;K++){let dt=q.removed[K],Lt=A.indexOf(dt);Lt>=0&&(A[Lt]=null,E[Lt].disconnect(dt))}for(let K=0;K<q.added.length;K++){let dt=q.added[K],Lt=A.indexOf(dt);if(Lt===-1){for(let Jt=0;Jt<E.length;Jt++)if(Jt>=A.length){A.push(dt),Lt=Jt;break}else if(A[Jt]===null){A[Jt]=dt,Lt=Jt;break}if(Lt===-1)break}let At=E[Lt];At&&At.connect(dt)}}let X=new P,ot=new P;function J(q,K,dt){X.setFromMatrixPosition(K.matrixWorld),ot.setFromMatrixPosition(dt.matrixWorld);let Lt=X.distanceTo(ot),At=K.projectionMatrix.elements,Jt=dt.projectionMatrix.elements,qe=At[14]/(At[10]-1),L=At[14]/(At[10]+1),me=(At[9]+1)/At[5],zt=(At[9]-1)/At[5],Ut=(At[8]-1)/At[0],yt=(Jt[8]+1)/Jt[0],ge=qe*Ut,vt=qe*yt,Ht=Lt/(-Ut+yt),De=Ht*-Ut;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(De),q.translateZ(Ht),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),At[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ve=qe+Ht,R=L+Ht,S=ge-De,z=vt+(Lt-De),Z=me*L/R*ve,Q=zt*L/R*ve;q.projectionMatrix.makePerspective(S,z,Z,Q,ve,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function nt(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,dt=q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),D.near=b.near=M.near=K,D.far=b.far=M.far=dt,(O!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=q.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Lt=q.parent,At=D.cameras;nt(D,Lt);for(let Jt=0;Jt<At.length;Jt++)nt(At[Jt],Lt);At.length===2?J(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),ct(q,D,Lt)};function ct(q,K,dt){dt===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=aa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(q){return p[q]};let wt=null;function It(q,K){if(h=K.getViewerPose(c||o),_=K,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Lt=!1;dt.length!==D.cameras.length&&(D.cameras.length=0,Lt=!0);for(let L=0;L<dt.length;L++){let me=dt[L],zt=null;if(f!==null)zt=f.getViewport(me);else{let yt=u.getViewSubImage(d,me);zt=yt.viewport,L===0&&(t.setRenderTargetTextures(y,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(y))}let Ut=I[L];Ut===void 0&&(Ut=new ze,Ut.layers.enable(L),Ut.viewport=new ee,I[L]=Ut),Ut.matrix.fromArray(me.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(me.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(zt.x,zt.y,zt.width,zt.height),L===0&&(D.matrix.copy(Ut.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Lt===!0&&D.cameras.push(Ut)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(dt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(At&&At.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<dt.length;L++){let me=dt[L].camera;if(me){let zt=p[me];zt||(zt=new to,p[me]=zt);let Ut=u.getCameraImage(me);zt.sourceTexture=Ut}}}}for(let dt=0;dt<E.length;dt++){let Lt=A[dt],At=E[dt];Lt!==null&&At!==void 0&&At.update(Lt,K,c||o)}wt&&wt(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),_=null}let Ct=new Gf;Ct.setAnimationLoop(It),this.setAnimationLoop=function(q){wt=q},this.dispose=function(){}}},vs=new Nn,j_=new le;function Q_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),v=x.envMap,y=x.envMapRotation;v&&(m.envMap.value=v,vs.copy(y),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(vs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function c(x,v){let y=s[x.id];y===void 0&&(_(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(x,E);let A=t.render.frame;r[x.id]!==A&&(d(x),r[x.id]=A)}function h(x){let v=u();x.__bindingPointIndex=v;let y=i.createBuffer(),E=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,C=y.length;A<C;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,b=w.length;M<b;M++){let I=w[M];if(f(I,A,M,E)===!0){let D=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],k=0;for(let W=0;W<O.length;W++){let V=O[W],j=g(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+k,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,v,y,E){let A=x.value,C=v+"_"+y;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{let w=E[C];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return E[C]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function _(x){let v=x.uniforms,y=0,E=16;for(let C=0,w=v.length;C<w;C++){let M=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,I=M.length;b<I;b++){let D=M[b],O=Array.isArray(D.value)?D.value:[D.value];for(let k=0,W=O.length;k<W;k++){let V=O[k],j=g(V),X=y%E,ot=X%j.boundary,J=X+ot;y+=ot,J!==0&&E-J<j.storage&&(y+=E-J),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=j.storage}}}let A=y%E;return A>0&&(y+=E-A),x.__size=y,x.__cache={},this}function g(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ll=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,x=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Oe;let A=0,C=0,w=null,M=-1,b=null,I=new ee,D=new ee,O=null,k=new Vt(0),W=0,V=e.width,j=e.height,X=1,ot=null,J=null,nt=new ee(0,0,V,j),ct=new ee(0,0,V,j),wt=!1,It=new rr,Ct=!1,q=!1,K=new le,dt=new P,Lt=new ee,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function qe(){return w===null?X:1}let L=n;function me(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),L===null){let F="webgl2";if(L=me(F,T),L===null)throw me(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let zt,Ut,yt,ge,vt,Ht,De,ve,R,S,z,Z,Q,Y,Tt,rt,Mt,bt,it,ft,Dt,St,ht,Gt;function U(){zt=new xg(L),zt.init(),St=new J_(L,zt),Ut=new ug(L,zt,t,St),yt=new Y_(L,zt),Ut.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),ge=new Mg(L),vt=new U_,Ht=new Z_(L,zt,yt,vt,Ut,St,ge),De=new dg(y),ve=new _g(y),R=new Ep(L),ht=new cg(L,R),S=new yg(L,R,ge,ht),z=new Sg(L,S,R,ge),it=new bg(L,Ut,Ht),rt=new fg(vt),Z=new D_(y,De,ve,zt,Ut,ht,rt),Q=new Q_(y,vt),Y=new F_,Tt=new G_(zt),bt=new lg(y,De,ve,yt,z,f,l),Mt=new X_(y,z,Ut),Gt=new tx(L,ge,Ut,yt),ft=new hg(L,zt,ge),Dt=new vg(L,zt,ge),ge.programs=Z.programs,y.capabilities=Ut,y.extensions=zt,y.properties=vt,y.renderLists=Y,y.shadowMap=Mt,y.state=yt,y.info=ge}U();let st=new bh(y,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(V,j,!1))},this.getSize=function(T){return T.set(V,j)},this.setSize=function(T,F,G=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,j=F,e.width=Math.floor(T*X),e.height=Math.floor(F*X),G===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(V*X,j*X).floor()},this.setDrawingBufferSize=function(T,F,G){V=T,j=F,X=G,e.width=Math.floor(T*G),e.height=Math.floor(F*G),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,F,G,H){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,F,G,H),yt.viewport(I.copy(nt).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(ct)},this.setScissor=function(T,F,G,H){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,F,G,H),yt.scissor(D.copy(ct).multiplyScalar(X).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){yt.setScissorTest(wt=T)},this.setOpaqueSort=function(T){ot=T},this.setTransparentSort=function(T){J=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,G=!0){let H=0;if(T){let B=!1;if(w!==null){let et=w.texture.format;B=et===Qa||et===ja||et===Ka}if(B){let et=w.texture.type,ut=et===zn||et===Wi||et===ar||et===cr||et===Za||et===Ja,_t=bt.getClearColor(),pt=bt.getClearAlpha(),Pt=_t.r,Nt=_t.g,Et=_t.b;ut?(_[0]=Pt,_[1]=Nt,_[2]=Et,_[3]=pt,L.clearBufferuiv(L.COLOR,0,_)):(g[0]=Pt,g[1]=Nt,g[2]=Et,g[3]=pt,L.clearBufferiv(L.COLOR,0,g))}else H|=L.COLOR_BUFFER_BIT}F&&(H|=L.DEPTH_BUFFER_BIT),G&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),bt.dispose(),Y.dispose(),Tt.dispose(),vt.dispose(),De.dispose(),ve.dispose(),z.dispose(),ht.dispose(),Gt.dispose(),Z.dispose(),st.dispose(),st.removeEventListener("sessionstart",Hn),st.removeEventListener("sessionend",Zh),Qi.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=ge.autoReset,F=Mt.enabled,G=Mt.autoUpdate,H=Mt.needsUpdate,B=Mt.type;U(),ge.autoReset=T,Mt.enabled=F,Mt.autoUpdate=G,Mt.needsUpdate=H,Mt.type=B}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $(T){let F=T.target;F.removeEventListener("dispose",$),xt(F)}function xt(T){Bt(T),vt.remove(T)}function Bt(T){let F=vt.get(T).programs;F!==void 0&&(F.forEach(function(G){Z.releaseProgram(G)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,G,H,B,et){F===null&&(F=At);let ut=B.isMesh&&B.matrixWorld.determinant()<0,_t=Cd(T,F,G,H,B);yt.setMaterial(H,ut);let pt=G.index,Pt=1;if(H.wireframe===!0){if(pt=S.getWireframeAttribute(G),pt===void 0)return;Pt=2}let Nt=G.drawRange,Et=G.attributes.position,qt=Nt.start*Pt,ie=(Nt.start+Nt.count)*Pt;et!==null&&(qt=Math.max(qt,et.start*Pt),ie=Math.min(ie,(et.start+et.count)*Pt)),pt!==null?(qt=Math.max(qt,0),ie=Math.min(ie,pt.count)):Et!=null&&(qt=Math.max(qt,0),ie=Math.min(ie,Et.count));let ye=ie-qt;if(ye<0||ye===1/0)return;ht.setup(B,H,_t,G,pt);let de,ae=ft;if(pt!==null&&(de=R.get(pt),ae=Dt,ae.setIndex(de)),B.isMesh)H.wireframe===!0?(yt.setLineWidth(H.wireframeLinewidth*qe()),ae.setMode(L.LINES)):ae.setMode(L.TRIANGLES);else if(B.isLine){let Rt=H.linewidth;Rt===void 0&&(Rt=1),yt.setLineWidth(Rt*qe()),B.isLineSegments?ae.setMode(L.LINES):B.isLineLoop?ae.setMode(L.LINE_LOOP):ae.setMode(L.LINE_STRIP)}else B.isPoints?ae.setMode(L.POINTS):B.isSprite&&ae.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Rt=B._multiDrawStarts,_e=B._multiDrawCounts,Kt=B._multiDrawCount,un=pt?R.get(pt).bytesPerElement:1,Ls=vt.get(H).currentProgram.getUniforms();for(let fn=0;fn<Kt;fn++)Ls.setValue(L,"_gl_DrawID",fn),ae.render(Rt[fn]/un,_e[fn])}else if(B.isInstancedMesh)ae.renderInstances(qt,ye,B.count);else if(G.isInstancedBufferGeometry){let Rt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,_e=Math.min(G.instanceCount,Rt);ae.renderInstances(qt,ye,_e)}else ae.render(qt,ye)};function fe(T,F,G){T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,Eo(T,F,G),T.side=pi,T.needsUpdate=!0,Eo(T,F,G),T.side=_n):Eo(T,F,G)}this.compile=function(T,F,G=null){G===null&&(G=T),p=Tt.get(G),p.init(F),v.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let H=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let et=B.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let _t=et[ut];fe(_t,G,B),H.add(_t)}else fe(et,G,B),H.add(et)}),p=v.pop(),H},this.compileAsync=function(T,F,G=null){let H=this.compile(T,F,G);return new Promise(B=>{function et(){if(H.forEach(function(ut){vt.get(ut).currentProgram.isReady()&&H.delete(ut)}),H.size===0){B(T);return}setTimeout(et,10)}zt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let te=null;function ri(T){te&&te(T)}function Hn(){Qi.stop()}function Zh(){Qi.start()}let Qi=new Gf;Qi.setAnimationLoop(ri),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(T){te=T,st.setAnimationLoop(T),T===null?Qi.stop():Qi.start()},st.addEventListener("sessionstart",Hn),st.addEventListener("sessionend",Zh),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,F,w),p=Tt.get(T,v.length),p.init(F),v.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),It.setFromProjectionMatrix(K,Un,F.reversedDepth),q=this.localClippingEnabled,Ct=rt.init(this.clippingPlanes,q),m=Y.get(T,x.length),m.init(),x.push(m),st.enabled===!0&&st.isPresenting===!0){let et=y.xr.getDepthSensingMesh();et!==null&&ec(et,F,-1/0,y.sortObjects)}ec(T,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ot,J),Jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Jt&&bt.addToRenderList(m,T),this.info.render.frame++,Ct===!0&&rt.beginShadows();let G=p.state.shadowsArray;Mt.render(G,T,F),Ct===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let et=F.cameras;if(B.length>0)for(let ut=0,_t=et.length;ut<_t;ut++){let pt=et[ut];$h(H,B,T,pt)}Jt&&bt.render(T);for(let ut=0,_t=et.length;ut<_t;ut++){let pt=et[ut];Jh(m,T,pt,pt.viewport)}}else B.length>0&&$h(H,B,T,F),Jt&&bt.render(T),Jh(m,T,F);w!==null&&C===0&&(Ht.updateMultisampleRenderTarget(w),Ht.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(y,T,F),ht.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Ct===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ec(T,F,G,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||It.intersectsSprite(T)){H&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(K);let ut=z.update(T),_t=T.material;_t.visible&&m.push(T,ut,_t,G,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||It.intersectsObject(T))){let ut=z.update(T),_t=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Lt.copy(ut.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(K)),Array.isArray(_t)){let pt=ut.groups;for(let Pt=0,Nt=pt.length;Pt<Nt;Pt++){let Et=pt[Pt],qt=_t[Et.materialIndex];qt&&qt.visible&&m.push(T,ut,qt,G,Lt.z,Et)}}else _t.visible&&m.push(T,ut,_t,G,Lt.z,null)}}let et=T.children;for(let ut=0,_t=et.length;ut<_t;ut++)ec(et[ut],F,G,H)}function Jh(T,F,G,H){let B=T.opaque,et=T.transmissive,ut=T.transparent;p.setupLightsView(G),Ct===!0&&rt.setGlobalState(y.clippingPlanes,G),H&&yt.viewport(I.copy(H)),B.length>0&&Ao(B,F,G),et.length>0&&Ao(et,F,G),ut.length>0&&Ao(ut,F,G),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function $h(T,F,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new qn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?lr:zn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let et=p.state.transmissionRenderTarget[H.id],ut=H.viewport||I;et.setSize(ut.z*y.transmissionResolutionScale,ut.w*y.transmissionResolutionScale);let _t=y.getRenderTarget(),pt=y.getActiveCubeFace(),Pt=y.getActiveMipmapLevel();y.setRenderTarget(et),y.getClearColor(k),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Jt&&bt.render(G);let Nt=y.toneMapping;y.toneMapping=bi;let Et=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Ct===!0&&rt.setGlobalState(y.clippingPlanes,H),Ao(T,G,H),Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et),zt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ie=0,ye=F.length;ie<ye;ie++){let de=F[ie],ae=de.object,Rt=de.geometry,_e=de.material,Kt=de.group;if(_e.side===_n&&ae.layers.test(H.layers)){let un=_e.side;_e.side=nn,_e.needsUpdate=!0,Kh(ae,G,H,Rt,_e,Kt),_e.side=un,_e.needsUpdate=!0,qt=!0}}qt===!0&&(Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et))}y.setRenderTarget(_t,pt,Pt),y.setClearColor(k,W),Et!==void 0&&(H.viewport=Et),y.toneMapping=Nt}function Ao(T,F,G){let H=F.isScene===!0?F.overrideMaterial:null;for(let B=0,et=T.length;B<et;B++){let ut=T[B],_t=ut.object,pt=ut.geometry,Pt=ut.group,Nt=ut.material;Nt.allowOverride===!0&&H!==null&&(Nt=H),_t.layers.test(G.layers)&&Kh(_t,F,G,pt,Nt,Pt)}}function Kh(T,F,G,H,B,et){T.onBeforeRender(y,F,G,H,B,et),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,F,G,H,T,et),B.transparent===!0&&B.side===_n&&B.forceSinglePass===!1?(B.side=nn,B.needsUpdate=!0,y.renderBufferDirect(G,F,H,B,T,et),B.side=pi,B.needsUpdate=!0,y.renderBufferDirect(G,F,H,B,T,et),B.side=_n):y.renderBufferDirect(G,F,H,B,T,et),T.onAfterRender(y,F,G,H,B,et)}function Eo(T,F,G){F.isScene!==!0&&(F=At);let H=vt.get(T),B=p.state.lights,et=p.state.shadowsArray,ut=B.state.version,_t=Z.getParameters(T,B.state,et,F,G),pt=Z.getProgramCacheKey(_t),Pt=H.programs;H.environment=T.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(T.isMeshStandardMaterial?ve:De).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Pt===void 0&&(T.addEventListener("dispose",$),Pt=new Map,H.programs=Pt);let Nt=Pt.get(pt);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===ut)return Qh(T,_t),Nt}else _t.uniforms=Z.getUniforms(T),T.onBeforeCompile(_t,y),Nt=Z.acquireProgram(_t,pt),Pt.set(pt,Nt),H.uniforms=_t.uniforms;let Et=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Et.clippingPlanes=rt.uniform),Qh(T,_t),H.needsLights=Id(T),H.lightsStateVersion=ut,H.needsLights&&(Et.ambientLightColor.value=B.state.ambient,Et.lightProbe.value=B.state.probe,Et.directionalLights.value=B.state.directional,Et.directionalLightShadows.value=B.state.directionalShadow,Et.spotLights.value=B.state.spot,Et.spotLightShadows.value=B.state.spotShadow,Et.rectAreaLights.value=B.state.rectArea,Et.ltc_1.value=B.state.rectAreaLTC1,Et.ltc_2.value=B.state.rectAreaLTC2,Et.pointLights.value=B.state.point,Et.pointLightShadows.value=B.state.pointShadow,Et.hemisphereLights.value=B.state.hemi,Et.directionalShadowMap.value=B.state.directionalShadowMap,Et.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Et.spotShadowMap.value=B.state.spotShadowMap,Et.spotLightMatrix.value=B.state.spotLightMatrix,Et.spotLightMap.value=B.state.spotLightMap,Et.pointShadowMap.value=B.state.pointShadowMap,Et.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Nt,H.uniformsList=null,Nt}function jh(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=dr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Qh(T,F){let G=vt.get(T);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Cd(T,F,G,H,B){F.isScene!==!0&&(F=At),Ht.resetTextureUnits();let et=F.fog,ut=H.isMeshStandardMaterial?F.environment:null,_t=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ls,pt=(H.isMeshStandardMaterial?ve:De).get(H.envMap||ut),Pt=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Nt=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Et=!!G.morphAttributes.position,qt=!!G.morphAttributes.normal,ie=!!G.morphAttributes.color,ye=bi;H.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ye=y.toneMapping);let de=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=de!==void 0?de.length:0,Rt=vt.get(H),_e=p.state.lights;if(Ct===!0&&(q===!0||T!==b)){let Qe=T===b&&H.id===M;rt.setState(H,T,Qe)}let Kt=!1;H.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==_e.state.version||Rt.outputColorSpace!==_t||B.isBatchedMesh&&Rt.batching===!1||!B.isBatchedMesh&&Rt.batching===!0||B.isBatchedMesh&&Rt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Rt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Rt.instancing===!1||!B.isInstancedMesh&&Rt.instancing===!0||B.isSkinnedMesh&&Rt.skinning===!1||!B.isSkinnedMesh&&Rt.skinning===!0||B.isInstancedMesh&&Rt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Rt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Rt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Rt.instancingMorph===!1&&B.morphTexture!==null||Rt.envMap!==pt||H.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==rt.numPlanes||Rt.numIntersection!==rt.numIntersection)||Rt.vertexAlphas!==Pt||Rt.vertexTangents!==Nt||Rt.morphTargets!==Et||Rt.morphNormals!==qt||Rt.morphColors!==ie||Rt.toneMapping!==ye||Rt.morphTargetsCount!==ae)&&(Kt=!0):(Kt=!0,Rt.__version=H.version);let un=Rt.currentProgram;Kt===!0&&(un=Eo(H,F,B));let Ls=!1,fn=!1,Er=!1,xe=un.getUniforms(),Mn=Rt.uniforms;if(yt.useProgram(un.program)&&(Ls=!0,fn=!0,Er=!0),H.id!==M&&(M=H.id,fn=!0),Ls||b!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(L,"projectionMatrix",T.projectionMatrix),xe.setValue(L,"viewMatrix",T.matrixWorldInverse);let rn=xe.map.cameraPosition;rn!==void 0&&rn.setValue(L,dt.setFromMatrixPosition(T.matrixWorld)),Ut.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xe.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,fn=!0,Er=!0)}if(B.isSkinnedMesh){xe.setOptional(L,B,"bindMatrix"),xe.setOptional(L,B,"bindMatrixInverse");let Qe=B.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),xe.setValue(L,"boneTexture",Qe.boneTexture,Ht))}B.isBatchedMesh&&(xe.setOptional(L,B,"batchingTexture"),xe.setValue(L,"batchingTexture",B._matricesTexture,Ht),xe.setOptional(L,B,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",B._indirectTexture,Ht),xe.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",B._colorsTexture,Ht));let bn=G.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&it.update(B,G,un),(fn||Rt.receiveShadow!==B.receiveShadow)&&(Rt.receiveShadow=B.receiveShadow,xe.setValue(L,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Mn.envMap.value=pt,Mn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Mn.envMapIntensity.value=F.environmentIntensity),fn&&(xe.setValue(L,"toneMappingExposure",y.toneMappingExposure),Rt.needsLights&&Rd(Mn,Er),et&&H.fog===!0&&Q.refreshFogUniforms(Mn,et),Q.refreshMaterialUniforms(Mn,H,X,j,p.state.transmissionRenderTarget[T.id]),dr.upload(L,jh(Rt),Mn,Ht)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(dr.upload(L,jh(Rt),Mn,Ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xe.setValue(L,"center",B.center),xe.setValue(L,"modelViewMatrix",B.modelViewMatrix),xe.setValue(L,"normalMatrix",B.normalMatrix),xe.setValue(L,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Qe=H.uniformsGroups;for(let rn=0,nc=Qe.length;rn<nc;rn++){let ts=Qe[rn];Gt.update(ts,un),Gt.bind(ts,un)}}return un}function Rd(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Id(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,F,G){let H=vt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),vt.get(T.texture).__webglTexture=F,vt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:G,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let G=vt.get(T);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let Pd=L.createFramebuffer();this.setRenderTarget=function(T,F=0,G=0){w=T,A=F,C=G;let H=!0,B=null,et=!1,ut=!1;if(T){let pt=vt.get(T);if(pt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(pt.__webglFramebuffer===void 0)Ht.setupRenderTarget(T);else if(pt.__hasExternalTextures)Ht.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Et=T.depthTexture;if(pt.__boundDepthTexture!==Et){if(Et!==null&&vt.has(Et)&&(T.width!==Et.image.width||T.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ut=!0);let Nt=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[F])?B=Nt[F][G]:B=Nt[F],et=!0):T.samples>0&&Ht.useMultisampledRTT(T)===!1?B=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[G]:B=Nt,I.copy(T.viewport),D.copy(T.scissor),O=T.scissorTest}else I.copy(nt).multiplyScalar(X).floor(),D.copy(ct).multiplyScalar(X).floor(),O=wt;if(G!==0&&(B=Pd),yt.bindFramebuffer(L.FRAMEBUFFER,B)&&H&&yt.drawBuffers(T,B),yt.viewport(I),yt.scissor(D),yt.setScissorTest(O),et){let pt=vt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,G)}else if(ut){let pt=F;for(let Pt=0;Pt<T.textures.length;Pt++){let Nt=vt.get(T.textures[Pt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Pt,Nt.__webglTexture,G,pt)}}else if(T!==null&&G!==0){let pt=vt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pt.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(T,F,G,H,B,et,ut,_t=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){yt.bindFramebuffer(L.FRAMEBUFFER,pt);try{let Pt=T.textures[_t],Nt=Pt.format,Et=Pt.type;if(!Ut.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&G>=0&&G<=T.height-B&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t),L.readPixels(F,G,H,B,St.convert(Nt),St.convert(Et),et))}finally{let Pt=w!==null?vt.get(w).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,F,G,H,B,et,ut,_t=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(F>=0&&F<=T.width-H&&G>=0&&G<=T.height-B){yt.bindFramebuffer(L.FRAMEBUFFER,pt);let Pt=T.textures[_t],Nt=Pt.format,Et=Pt.type;if(!Ut.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,qt),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t),L.readPixels(F,G,H,B,St.convert(Nt),St.convert(Et),0);let ie=w!==null?vt.get(w).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,ie);let ye=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await pf(L,ye,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,qt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(qt),L.deleteSync(ye),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,G=0){let H=Math.pow(2,-G),B=Math.floor(T.image.width*H),et=Math.floor(T.image.height*H),ut=F!==null?F.x:0,_t=F!==null?F.y:0;Ht.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ut,_t,B,et),yt.unbindTexture()};let Ld=L.createFramebuffer(),Dd=L.createFramebuffer();this.copyTextureToTexture=function(T,F,G=null,H=null,B=0,et=null){et===null&&(B!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=B,B=0):et=0);let ut,_t,pt,Pt,Nt,Et,qt,ie,ye,de=T.isCompressedTexture?T.mipmaps[et]:T.image;if(G!==null)ut=G.max.x-G.min.x,_t=G.max.y-G.min.y,pt=G.isBox3?G.max.z-G.min.z:1,Pt=G.min.x,Nt=G.min.y,Et=G.isBox3?G.min.z:0;else{let bn=Math.pow(2,-B);ut=Math.floor(de.width*bn),_t=Math.floor(de.height*bn),T.isDataArrayTexture?pt=de.depth:T.isData3DTexture?pt=Math.floor(de.depth*bn):pt=1,Pt=0,Nt=0,Et=0}H!==null?(qt=H.x,ie=H.y,ye=H.z):(qt=0,ie=0,ye=0);let ae=St.convert(F.format),Rt=St.convert(F.type),_e;F.isData3DTexture?(Ht.setTexture3D(F,0),_e=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ht.setTexture2DArray(F,0),_e=L.TEXTURE_2D_ARRAY):(Ht.setTexture2D(F,0),_e=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let Kt=L.getParameter(L.UNPACK_ROW_LENGTH),un=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ls=L.getParameter(L.UNPACK_SKIP_PIXELS),fn=L.getParameter(L.UNPACK_SKIP_ROWS),Er=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Et);let xe=T.isDataArrayTexture||T.isData3DTexture,Mn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let bn=vt.get(T),Qe=vt.get(F),rn=vt.get(bn.__renderTarget),nc=vt.get(Qe.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,rn.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let ts=0;ts<pt;ts++)xe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(T).__webglTexture,B,Et+ts),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(F).__webglTexture,et,ye+ts)),L.blitFramebuffer(Pt,Nt,ut,_t,qt,ie,ut,_t,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||vt.has(T)){let bn=vt.get(T),Qe=vt.get(F);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Ld),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dd);for(let rn=0;rn<pt;rn++)xe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bn.__webglTexture,B,Et+rn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bn.__webglTexture,B),Mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,et,ye+rn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,et),B!==0?L.blitFramebuffer(Pt,Nt,ut,_t,qt,ie,ut,_t,L.COLOR_BUFFER_BIT,L.NEAREST):Mn?L.copyTexSubImage3D(_e,et,qt,ie,ye+rn,Pt,Nt,ut,_t):L.copyTexSubImage2D(_e,et,qt,ie,Pt,Nt,ut,_t);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Mn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(_e,et,qt,ie,ye,ut,_t,pt,ae,Rt,de.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(_e,et,qt,ie,ye,ut,_t,pt,ae,de.data):L.texSubImage3D(_e,et,qt,ie,ye,ut,_t,pt,ae,Rt,de):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,et,qt,ie,ut,_t,ae,Rt,de.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,et,qt,ie,de.width,de.height,ae,de.data):L.texSubImage2D(L.TEXTURE_2D,et,qt,ie,ut,_t,ae,Rt,de);L.pixelStorei(L.UNPACK_ROW_LENGTH,Kt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,un),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ls),L.pixelStorei(L.UNPACK_SKIP_ROWS,fn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Er),et===0&&F.generateMipmaps&&L.generateMipmap(_e),yt.unbindTexture()},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&Ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ht.setTextureCube(T,0):T.isData3DTexture?Ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ht.setTexture2DArray(T,0):Ht.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){A=0,C=0,w=null,yt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var mo=new P;function An(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(t),mo[n]=0,mo.normalize();let c=.5*o/(o+a),h=1-mo.angleTo(i)/l;return Math.sign(mo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Vn=class i extends an{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,_=u.length/6,g=new P,m=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/_)){case 0:g.set(1,0,0),f[x+0]=An(g,c,"z","y",r,n),f[x+1]=1-An(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[x+0]=1-An(g,c,"z","y",r,n),f[x+1]=1-An(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[x+0]=1-An(g,c,"x","z",r,t),f[x+1]=An(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[x+0]=1-An(g,c,"x","z",r,t),f[x+1]=1-An(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[x+0]=1-An(g,c,"x","y",r,t),f[x+1]=1-An(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[x+0]=An(g,c,"x","y",r,t),f[x+1]=1-An(g,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ul(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Me,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Yf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let _=Yf(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Yf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ee(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let _=0;_<e;_++){let g=h.getComponent(d,_);a.setComponent(d+u,_,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ex=[["P"],["PP"],["C"],["GP"],["PC"],["PA","CG"],["GC","AP"],["PG","PP"],["CA","GC"],["AG","PC"],["CP","GA"],["AP","GG"],["AC","GP"],["GG","PA"],["GA","CA"],["PG","AC"],["CA","PP"],["AG","PC","GG"]],go={P:["\u52A0\u73ED\u5355","\u6A2A\u626B\u9000\u56DE","hook","#ff9568"],C:["\u5496\u5561","\u4E0A\u6311\u56DE\u8840","up","#58ffcb"],G:["\u91D1\u5DE5\u724C","\u6A2A\u626B\u52A0\u5206","hook","#ffda3e"],A:["\u95F9\u949F","\u522B\u78B0\uFF01",null,"#ff3955"]},Nl=class{constructor(t){this.plan=ex[t],this.duration=3.35-Math.floor(t/6)*.37,this.wave=this.collected=this.doubles=0,this.lanes=[]}tick(t){this.lanes=this.lanes.filter(s=>t.time-s.start<this.duration&&!s.gone);let e=this.plan[this.wave];if(!e||this.lanes.length||t.time<(this.ready||0)||t.over||t.warning||t.perfect>0)return;let n=this.plan.length===3?[.8,.55,.32]:[.72,.36];t.hp>t.max*n[this.wave]||(t.clock=Math.max(1.55,t.clock),this.wave++,this.ready=t.time+this.duration+.75,this.lanes=[...e].map((s,r)=>({type:s,side:r?1:-1,start:t.time})))}strike(t,e,n){if(!e||e.gone||!this.lanes.includes(e)||t.over)return;if(e.type!=="A"&&go[e.type][2]!==n)return{tip:go[e.type][1]+"\uFF01"};if(e.gone=!0,e.type==="A"){let a=Math.min(25,t.charge);return t.charge-=a,t.streak=0,{tip:a?"\u95F9\u949F\u54CD\u4E86 \xB7 \u6012\u6C14 \u2212"+a:"\u95F9\u949F\u54CD\u4E86 \xB7 \u8FDE\u51FB\u4E2D\u65AD",bad:!0}}this.collected++;let s=this.last&&this.last.side!==e.side&&t.time-this.last.at<=.45;this.last={side:e.side,at:t.time};let r=e.type==="G"?1e3:350;t.points+=r;let o="\u6253\u5361\u6210\u529F +"+r;if(e.type==="C"){let a=t.endless?0:Math.min(15,t.capacity-t.health);t.health+=a,a||(t.charge=Math.min(100,t.charge+30)),o=a?"\u7EED\u4E00\u676F \xB7 \u56DE\u8840 +"+a:"\u5496\u5561\u63D0\u795E \xB7 +350 \u5206"}return e.type==="P"&&(t.clock<=0&&t.resetAttack(),t.stun=Math.max(t.stun,1.35),t.charge=Math.min(100,t.charge+20),o="\u9000\u56DE\u52A0\u73ED\u5355 \xB7 \u5BF9\u624B\u7729\u6655"),s&&(this.doubles++,t.points+=2e3,o="\u53CC\u624B\u6253\u5361\uFF01\u989D\u5916 +2000"),{tip:o,pair:s}}};var ce=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Zf=["\u697C\u9876\u591C\u73ED","\u7194\u65AD\u8F66\u95F4","\u4E91\u7AEF\u8463\u4E8B\u4F1A"],_o=[{glow:3208676,back:530221,side:16728915,haze:1524834,tagline:"NIGHT SHIFT"},{glow:16758585,back:2363164,side:5823487,haze:9645337,tagline:"BURN OUT"},{glow:15430399,back:1380149,side:3144447,haze:5251454,tagline:"LAST CALL"}],Bl=[["\u84DD\u5C4F\u4ED4","\u53C8\u672A\u54CD\u5E94","\u8FDE\u51FB\u6512\u6EE1\u6012\u6C14\uFF0C\u6253\u51FA\u4E0B\u73ED\u62F3"],["\u5361\u7EB8\u602A","\u518D\u5370\u4E00\u4EFD","\u6A2A\u6ED1\u6446\u62F3\uFF0C\u62C6\u6389\u4E24\u4FA7\u88C5\u7532"],["\u95F9\u949F\u7CBE","\u660E\u65E9\u516B\u70B9","\u51FA\u73B0\u300C\u53CD\u51FB\u300D\u65F6\u51FA\u62F3"],["\u50AC\u547D\u5EA7\u673A","\u5728\u5417\u5728\u5417","\u5DE6\u53F3\u6362\u624B\uFF0C\u8FFD\u7740\u79FB\u52A8\u7684\u673A\u5934\u6253"],["\u788E\u7EB8\u517D","\u767D\u5FD9\u4E00\u573A","\u53CC\u81C2\u5408\u62E2\u65F6\uFF0C\u4E0A\u5212\u7834\u9632"],["\u5468\u4E00\u5927\u738B","\u5468\u4E00\u65E9\u4F1A","\u9632\u4F4F\u8FDE\u51FB\uFF0C\u627E\u51C6\u65F6\u673A\u53CD\u51FB"],["\u5F39\u7A97\u98CE\u66B4","\u7CFB\u7EDF\u5347\u7EA7","\u84C4\u529B\u5230\u91D1\u8272\uFF0C\u6B63\u9762\u51FB\u7A7F\u62A4\u81C2"],["\u8017\u6750\u523A\u5BA2","\u7F3A\u58A8\u7F3A\u7EB8","\u5DE6\u53F3\u6446\u62F3\u66F4\u5BB9\u6613\u8BA9\u5B83\u5931\u8861"],["\u50AC\u66F4\u53D1\u6761","\u7D27\u6025\u9700\u6C42","\u95EA\u7EA2\u65F6\u6293\u53CD\u51FB\uFF0C\u8FDE\u7EED\u4E24\u6B21"],["\u8FDE\u73AF\u547C\u53EB","\u6765\u4E2A\u7535\u8BDD","\u7559\u610F\u5B83\u7A81\u7136\u7684\u5DE6\u53F3\u95EA\u8EAB"],["\u65B9\u6848\u7C89\u788E\u673A","\u5168\u90E8\u91CD\u6765","\u7528\u4E0A\u52FE\u62F3\u64AC\u5F00\u9632\u5FA1"],["\u52A0\u73ED\u603B\u76D1","\u4ECA\u665A\u4E0D\u8D70","\u6293\u4F4F\u53CD\u51FB\u518D\u53D1\u52A8\u4E0B\u73ED\u62F3"],["\u91CD\u542F\u5E7D\u7075","\u66F4\u65B0 99%","\u5B83\u5728\u95EA\u8EB2\uFF0C\u7784\u51C6\u79FB\u52A8\u7684\u5C4F\u5E55"],["\u5408\u540C\u5DE8\u517D","\u518D\u7B7E\u4E00\u7248","\u7528\u84C4\u529B\u62F3\u6253\u7A7F\u62A4\u7532"],["\u5012\u8BA1\u65F6\u96F6\u53F7","\u7ACB\u523B\u9A6C\u4E0A","\u6700\u540E\u4E00\u523B\u683C\u6321\uFF0C\u89E6\u53D1\u6162\u52A8\u4F5C"],["\u5348\u591C\u4E13\u7EBF","\u4E34\u65F6\u62C9\u4F1A","\u5411\u4E0B\u6ED1\u95EA\u907F\uFF0C\u518D\u8FFD\u51FB"],["\u5E74\u7EC8\u9ED1\u6D1E","\u8FDB\u5EA6\u6E05\u96F6","\u4E0A\u52FE\u7834\u9632\uFF0C\u6446\u62F3\u8FFD\u51FB"],["\u7EC8\u6781\u661F\u671F\u4E00","\u6C38\u4E0D\u4E0B\u73ED","\u51FB\u7834\u4E09\u6BB5\u88C5\u7532\uFF0C\u9001\u5B83\u4E0B\u73ED"]],Ti=[{name:"\u8D64\u7130",desc:"\u5747\u8861 \xB7 \u8FDE\u51FB\u989D\u5916\u84C4\u6012",cost:0,c:14817579,h:16730424,fx:16747321},{name:"\u7535\u5F27",desc:"\u5FEB\u62F3 \xB7 \u8FDE\u51FB\u65F6\u95F4\u52A0\u957F",cost:3,c:36777,h:61156,fx:5832686},{name:"\u91CD\u9524",desc:"\u91CD\u62F3 \xB7 \u84C4\u529B\u4F24\u5BB3\u52A0\u6210",cost:7,c:3614044,h:12280575,fx:14257151},{name:"\u938F\u91D1",desc:"\u53CD\u51FB \xB7 \u53CD\u51FB\u4F24\u5BB3\u52A0\u6210",cost:12,c:14056718,h:16768615,fx:16510839},{name:"\u661F\u6838",desc:"\u7206\u53D1 \xB7 \u4E0B\u73ED\u62F3\u53CC\u500D\u51B2\u51FB",cost:18,c:1651808,h:9231615,fx:8507391}],Ol=i=>i>=3?"S":i===2?"A":i===1?"B":"\u2014",Jf={jab:"\u76F4\u62F3",hook:"\u6446\u62F3",up:"\u4E0A\u52FE",heavy:"\u91CD\u62F3",super:"\u4E0B\u73ED\u62F3"};function $f(i,t,e,n){let s=Math.hypot(i,t);return e>.38&&s<n*.22?"heavy":s>Math.min(45,n*.078)?Math.abs(t)>Math.abs(i)*.8?t<0?"up":"heavy":"hook":"jab"}var Fl=class{constructor(t,e=0,n=0,s=!1,r=3){this.endless=s,this.capacity=s?3:100,this.health=s?r:this.capacity,this.damage=s?1:t<2?14:18+Math.floor(t/6)*4+(t%6===5?3:0),this.taken=0,this.i=t,this.trial=tu[t],this.extra=new Nl(t),this.progress=0,this.g=e,this.wave=n,this.act=Math.floor(t/6),this.kind=t%6,this.max=315+t*44+(this.kind===5?215:0)+Math.min(440,n*40),this.dodges=this.misses=this.braces=this.reversals=this.pairs=this.offBalance=this.phase=0,this.armor=this.kind===5?this.act+1:0,this.hp=this.max,this.streak=this.best=this.points=this.charge=this.counters=this.hits=this.breaks=this.blocks=this.supers=this.time=0,this.dead=!1,this.last=-10,this.repeat=0,this.lastKind="",this.lastSide=0,this.clock=0,this.cycle=0,this.stun=0,this.perfect=0,this.running=!1,this.seen=new Set}get lost(){return this.health===0}get over(){return this.dead||this.lost}get warning(){return this.clock>0?0:ce(-this.clock/this.window)}get window(){return .96-.105*this.act-(this.kind===2?.09:0)}get guarding(){return this.i>=4&&this.clock>.32&&this.clock<1.37+this.act*.13&&this.stun<=0}get task(){return[this.trial.steps.map(t=>Ro[t]).join(" \u2192 "),this.progress===this.trial.steps.length]}get grade(){return 1+ +(this.best>=6+this.act*3)+Number(this.task[1])}get comboLife(){return this.g===1?1.8:1.15}resetAttack(){this.clock=Math.max(1.52,3.14-this.act*.4-(this.kind===2?.68:0)-(this.kind===5?.32:0)-.3*this.cycle%.48-this.phase*.14),this.cycle++}begin(){this.running||(this.running=!0,this.resetAttack())}tick(t,e,n=!1){return!this.running||this.over||(this.time+=t,this.extra.tick(this),this.stun-=t,this.perfect-=t,this.offBalance-=t,this.time-this.last>this.comboLife&&(this.streak=0),this.stun>0)||(this.clock-=t,this.warning<1)?"":(this.resetAttack(),n?(this.dodges++,this.perfect=1.18,this.stun=.76,this.charge=Math.min(100,this.charge+28),Io(this,"dodge"),"dodge"):e?(this.blocks++,this.perfect=1,this.stun=.54,this.charge=Math.min(100,this.charge+18),Io(this,"block"),"block"):(this.streak=this.braces=0,this.charge=Math.max(0,this.charge-8),this.taken++,this.health=Math.max(0,this.health-this.damage),"stagger"))}punch(t,e,n=1,s=0){if(this.over||t==="super"&&this.charge<100)return;if(this.begin(),n<=0&&t!=="super")return this.misses++,this.streak=0,{miss:!0,dmg:0,side:e,kind:t};let r=t==="super",o=t==="heavy",a=this.perfect>0,l=this.i>=2&&t==="jab"&&this.lastKind===t&&this.repeat>=2,c=a||this.warning>=.52&&!l,h=a&&!this.endless?Math.min(8,this.capacity-this.health):0;this.health+=h;let u=this.guarding,d=u&&(o||t==="up"||r),f=u&&!d&&!c,_=t!==this.lastKind||this.lastSide!==e;(c||d||r)&&(this.stun=r?.65:.5,this.perfect=0,c?this.resetAttack():d&&(this.clock=.31)),c&&(this.braces++,this.reversals=Math.max(this.braces,this.reversals));let g=this.kind===1&&t==="hook"&&this.lastKind==="hook"&&this.lastSide!==e&&!f&&this.time-this.last<.78;g&&(this.pairs++,this.stun=.67,this.offBalance=.95),f?this.streak=0:(this.seen.add(t),this.streak++,this.best=Math.max(this.best,this.streak),this.last=this.time),this.counters+=Number(c),this.breaks+=Number(d),this.hits++,this.repeat=t===this.lastKind?this.repeat+1:0,this.lastKind=t,this.lastSide=e;let m={jab:12,hook:19,up:22,heavy:26+ce(s)*14,super:this.g===4?189:99}[t],p=c?this.g===3?2.8:2.1:d?1.65:f?.23:1,x=this.repeat>=3&&this.i>=3?.77:1,v=g?"\u5931\u8861\uFF01":this.kind===2&&c&&this.braces%2===0?"\u53CC\u91CD\u53CD\u51FB":this.kind===4&&t==="up"&&d?"\u5361\u9F7F\u7834\u574F":this.kind===3&&_&&!f?"\u6362\u624B\u8FFD\u51FB":"",y=g?1.48:this.offBalance>0?1.25:v==="\u53CC\u91CD\u53CD\u51FB"?1.8:v==="\u5361\u9F7F\u7834\u574F"?1.45:v==="\u6362\u624B\u8FFD\u51FB"?1.18:1,E=this.armor&&this.phase<this.armor&&!c&&!o&&!d&&!r?.67:1,A=Math.max(1,Math.round(m*E*y*(r?1:x*p*(o&&this.g===2?1.45:1)*(_?1.12:1)*(.74+n*.26)*(1+Math.min(.22,this.streak*.018))))),C=!1;if(this.phase<this.armor){let w=Math.floor(this.max*(this.armor-this.phase)/(this.armor+1));this.hp-A<=w&&(A=this.hp-w,this.phase++,C=!0,this.stun=.38,this.clock=.14,this.perfect=0)}return this.hp=Math.max(0,this.hp-A),this.dead=this.hp===0,this.points+=Math.floor(A*(10+Math.min(35,this.streak)))+(c?450:d?300:0),this.charge=r?0:ce(this.charge+(f?3:9+(_?4:0)+(c||d?17:0)+(this.g===0?2:0)),0,100),r&&this.supers++,Io(this,{side:e,kind:t,counter:c,crush:d,deflect:f,ult:r}),this.dead&&(this.points+=1e3*this.grade),{dmg:A,heal:h,counter:c,crush:d,deflect:f,ult:r,kind:t,side:e,ko:this.dead,force:C?1:ce(A/56,.19,1),sheared:C,fault:v}}};var we=Math.PI,Xi=we*2;function Ae(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new hs(n);return s.colorSpace=Oe,s.anisotropy=4,s}var be=(i,t=.12,e=.45,n={})=>new Bn({color:i,metalness:t,roughness:e,...n}),xn=(i,t=null)=>new Te({color:i,map:t});function yn(i,t,e,n=0,s=0,r=0){let o=new jt(t,e);return o.position.set(n,s,r),i.add(o),o}function Qt(i,t,e,n,s,r,o,a,l=0){return yn(i,l?new Vn(r,o,a,3,l):new an(r,o,a),t,e,n,s)}var qi=(i,t,e,n,s,r,o)=>yn(i,new Je(r,o),t,e,n,s);function Yi(i){let t=new Set,e=new Set;i.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)}),e.forEach(n=>n.dispose());for(let n of t)n.map&&!n.map.shared&&n.map.dispose(),n.dispose();i.removeFromParent()}function Th(i){let t=new Map;for(let e of i.children)e.isMesh&&!e.material.transparent&&(t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(e));for(let[e,n]of t){if(n.length<3)continue;let s=n.map(r=>{r.updateMatrix();let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry;return o.applyMatrix4(r.matrix),o});i.add(new jt(Ul(s),e));for(let r of n)r.geometry.dispose(),i.remove(r);s.forEach(r=>r.dispose())}}var Ss=Ae(128,128,i=>{let t=i.createRadialGradient(64,64,1,64,64,64);for(let[e,n]of[[0,1],[.15,.56],[.42,.18],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)});Ss.shared=!0;function gr(i,t,e,n,s,r,o,a=.3){let l=new Zn({map:Ss,color:s,opacity:a,transparent:!0,blending:On,depthWrite:!1}),c=new xi(l);return c.scale.set(r,o,1),c.position.set(t,e,n),i.add(c),c}var jn=i=>"#"+i.toString(16).padStart(6,"0"),xo=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function nx(i){let t=_o[i],e=xo(6023+i);return Ae(2048,1024,(n,s,r)=>{let o=n.createLinearGradient(0,60,0,r);o.addColorStop(0,jn(t.back)),o.addColorStop(.54,jn(t.haze)),o.addColorStop(.87,jn(t.side)),n.fillStyle=o,n.fillRect(0,0,s,r),n.fillStyle="#fffada";for(let a=0;a<420;a++)n.globalAlpha=e()*.7,n.fillRect(e()*s,e()*r*.65,e()*3,1.5);if(i!==1&&(n.globalAlpha=.95,n.fillStyle=i?"#ffd8fc":"#ffddb2",n.shadowBlur=85,n.shadowColor=jn(t.glow),n.beginPath(),n.arc(1350,390,i?144:82,0,Xi),n.fill(),n.shadowBlur=0,i===2)){n.fillStyle="#512780";for(let a=0;a<9;a++)n.fillRect(1200,410+12*a,300,2+a*.7)}for(let a=0;a<4;a++){let l=-20;for(;l<s;){let c=42+e()*96,h=95+e()*385+(3-a)*50,u=r-h,d=n.createLinearGradient(0,u,0,r);d.addColorStop(0,["#22345a","#1b2a49","#0f192d","#090f1d"][a]),d.addColorStop(1,jn(t.back)),n.globalAlpha=.46+a*.18,n.fillStyle=d,n.fillRect(l,u,c,h),e()<.55&&(n.fillRect(l+10,u-20,c-23,20),n.fillRect(l+17,u-62,3,50),n.fillStyle="#ff455b",n.fillRect(l+16,u-63,5,5));for(let f=0;f<h-25;f+=13)for(let _=6;_<c-8;_+=12)e()<.45&&(n.fillStyle=e()>.4?jn(t.glow):e()<.4?"#ffcf81":"#ffc8af",n.globalAlpha=.12+e()*.7,n.fillRect(l+_,u+f+10,7,i===1?2:5));if((i===1||e()<.4)&&(n.globalAlpha=.65,n.fillStyle=jn(t.glow),n.fillRect(l,u,c,4),i===1))for(let f=0;f<h;f+=40)n.fillRect(l,u+f,c,4);l+=c+e()*15}}n.globalAlpha=.64,n.fillStyle="#070b18",n.fillRect(0,0,s,r)})}function Kf(i,t){let e=Ae(1024,1024,(n,s,r)=>{let o=xo(31);n.fillStyle=t?"#1e191c":"#241736",n.fillRect(0,0,s,r);for(let l=0;l<25e3;l++)n.fillStyle=o()>.5?"#ffffff11":"#00000010",n.fillRect(o()*s,o()*r,3,1);n.translate(s/2,r/2);let a=(l,c,h)=>{n.lineWidth=c,n.strokeStyle=h,n.beginPath(),n.arc(0,0,l,0,Xi),n.stroke()};if(t){for(let l=-480;l<=480;l+=96){n.fillStyle="#080913",n.fillRect(l-2,-512,4,1024),n.fillRect(-512,l-2,1024,4);for(let c=-480;c<=480;c+=96)n.fillStyle="#616063",n.fillRect(l+7,c+7,5,5)}a(189,33,"#08070d"),a(210,3,"#cf633b");for(let l=0;l<48;l++)n.rotate(Xi/48),n.fillStyle=l%6?"#fd9b1b":"#ebe3ba",n.beginPath(),n.moveTo(-8,176),n.lineTo(7,176),n.lineTo(17,201),n.lineTo(1,201),n.fill();a(146,4,"#fff2d3"),n.fillStyle="#b4977b",n.font="900 48px Arial",n.textAlign="center",n.fillText("BURN OUT",0,17)}else{for(let l of[126,145,206,210,362])a(l,l===145?5:2,l===145?"#dda1fd":"#f8bc75");for(let l=0;l<16;l++)n.rotate(Xi/16),n.fillStyle="#624371",n.fillRect(-1,150,2,285),n.save(),n.translate(0,181),n.rotate(we/4),n.fillStyle="#d3ae74",n.fillRect(-5,-5,10,10),n.restore();n.fillStyle="#f3d19e",n.textAlign="center",n.font="italic 900 39px Arial",n.fillText("LAST CALL",0,14)}});qi(i,be(16777215,.3,t?.56:.27,{map:e}),0,-2.58,0,14,14).rotation.x=-we/2}function ix(i){let t=be(2432289,.52),e=be(10112292,.44),n=be(5857650,.65),s=be(11087635,.36),r=be(14519079,.46),o=xn(16749861),a=xn(16733713),l=xn(2364961),c=(g,m,p,x,v,y)=>yn(i,new Ne(v,v,y,16),g,m,p,x),h=(g,m,p,x,v,y)=>{let E=c(g,m,p,x,v,y);return E.rotation.x=we/2,E},u=(g,m,p)=>yn(i,new vi(new Jn(m.map(x=>new P(...x))),22,p,10),g),d=xn(16777215,Ae(256,256,(g,m,p)=>{g.fillStyle="#ebbf81",g.fillRect(0,0,m,p),g.translate(128,128),g.fillStyle="#332631",g.font="bold 26px Arial",g.textAlign="center",g.fillText("BAR",0,69);for(let x=0;x<25;x++)g.save(),g.rotate((x-12)*.185),g.fillStyle=x>=18?"#bf3019":"#28171a",g.fillRect(-3,-116,6,x%3?17:31),g.restore();g.rotate(1.285),g.fillStyle="#bd1010",g.fillRect(-5,-96,10,125),g.fillStyle="#311716",g.beginPath(),g.arc(0,0,14,0,Xi),g.fill()})),f=xn(16777215,Ae(768,112,(g,m,p)=>{g.fillStyle="#301b14",g.fillRect(0,0,m,p),g.fillStyle="#f29a24";for(let x=-1;x<11;x++){let v=x*78;g.beginPath(),g.moveTo(v,0),g.lineTo(v+39,0),g.lineTo(v+101,p),g.lineTo(v+62,p),g.fill()}g.fillStyle="#201c20",g.fillRect(171,0,427,p),g.fillStyle="#ffe2a4",g.font="italic 900 71px Arial",g.textAlign="center",g.fillText("BURN OUT",384,82)})),_=Ae(1536,1280,(g,m,p)=>{let x=xo(62),v=g.createLinearGradient(0,0,0,p);for(let[y,E]of[[0,"#0d101a"],[.67,"#321b22"],[.81,"#b54018"],[1,"#401927"]])v.addColorStop(y,E);g.fillStyle=v,g.fillRect(0,0,m,p);for(let y=0;y<m;y+=48)g.fillStyle="#140d1a55",g.fillRect(y,0,18,p),g.fillRect(y,0,3,p);for(let y=0;y<p;y+=108)g.fillStyle="#130f1a",g.fillRect(0,y,m,11);g.fillStyle="#ffbd60";for(let y=0;y<440;y++)g.globalAlpha=.38+x()*.62,g.fillRect(x()*m,x()*p,1+x()*2,x()*7)});qi(i,new Te({map:_,fog:!1}),0,6,-13,36,30),Kf(i,!0);for(let g of[-1,1]){for(let x=0;x<3;x++){let v=g*[3.54,6.94,10.13][x],y=[-7.25,-7.88,-8.9][x],E=[.85,1.24,.78][x];c(e,v,.72,y,E,9.1);for(let C of[-1.73,1.97,2.36,4.61])c(t,v,C,y,E+.085,.2);for(let C of[-1.59,2.2,4.47])c(r,v,C,y,E+.03,.083);for(let C=-2;C<=2;C++){let w=C*.48,M=v+Math.sin(w)*E,b=y+Math.cos(w)*E;Qt(i,t,M,.19,b,.32*E,3.22,.13).rotation.y=w,Qt(i,C%2?a:o,M+Math.sin(w)*.083,.2,b+Math.cos(w)*.083,.138*E,3.06,.066).rotation.y=w}if(u(x===1?a:e,[[v,5.14,y],[v,5.75,y],[v-g*.28,6.02,y],[v-g*1.07,6.06,y],[v-g*1.31,6.39,y],[v-g*1.32,13.02,y]],.27),gr(i,v,.3,y+E+.14,16733451,2.95,5,.62),x===1)continue;let A=y+E+.14;h(t,v,3.3,A,.68,.34),h(r,v,3.3,A+.21,.594,.115),yn(i,new eo(.51,32),d,v,3.3,A+.28);for(let C of[0,we/2,we,we*1.5])h(n,v+Math.cos(C)*.621,3.3+Math.sin(C)*.621,A+.23,.043,.111)}let m=g*4.83;for(let x of[0,.59])u(x?s:r,[[m+g*x,-4,-5.19],[m+g*x,.59,-5.19],[m+g*x,1.03+x,-5.19],[m+g*(x-.17),1.25+x,-5.19],[g*4.15,1.25+x,-5.19],[g*3.72,1.62+x,-5.19],[g*3.71,4,-5.19]],.139);h(t,m,.22,-4.89,.21,.63),yn(i,new yi(.469,.068,7,24),s,m,.22,-4.51);for(let x=0;x<3;x++)Qt(i,s,m,.22,-4.51,.9,.078,.075).rotation.z=x*we/3;h(r,m,.22,-4.447,.102,.11),u(t,[[g*2.19,-3,-7],[g*2.19,1.29,-7],[g*2.16,2.35,-7],[g*1.9,2.65,-7],[g*.7,2.7,-7],[g*.43,3,-7],[g*.43,7,-7]],.2);for(let x=0;x<5;x++){let v=-1.7+x*.76;c(n,g*2.2,v,-7,.239,.09)}for(let x of[-1.87,-1.19])c(t,g*5,x,-3.8,.13,1.2),c(r,0,x,-3.82,.055,13.6).rotation.z=we/2;for(let x of[2.88,5,6.76]){Qt(i,t,g*x,-1.77,-3.76,.2,1.66,.31);for(let v=0;v<3;v++)Qt(i,r,g*x,-1.91+v*.27,-3.59,.21,.096,.03).rotation.z=.27}for(let x=0;x<3;x++){let v=g*(5.24+.28*x);x===1&&Qt(i,t,v,2.9,-4.86,1.26,.86,.25),Qt(i,o,v,2.85+x*.05,-4.69,.14,.52,.04).rotation.z=-.38*g}let p=g*8.52;c(t,p,.6,-7,.35,15);for(let x=0;x<6;x++){let v=-1.9+.91*x;c(n,p,v,-7,.425,.128),c(x%2?o:a,p,v+.1,-7,.37,.062)}}for(let[g,m]of[[-8.9,4.76],[-4.6,4.11]]){for(let p of[0,.74])Qt(i,t,0,m+p,g,21,.165,.36);for(let p=-12;p<12;p++)Qt(i,e,p*.86+.43,m+.37,g,.124,1.16,.23).rotation.z=p%2?.864:-.864;Qt(i,a,0,m-.109,g,21,.052,.21)}Qt(i,t,0,4.49,-4.41,3.59,.61,.25),qi(i,f,0,4.49,-4.26,3.36,.49);for(let g=-3;g<=3;g++)Qt(i,n,g*.36,8.3,-8,.14,6.9,.09)}function sx(i){let t=be(15836227,.61,.27),e=be(2364984,.54,.31),n=xn(16763522),s=xn(14189055),r=xn(7861756),o=new Te({color:5390460,opacity:.28,transparent:!0,depthWrite:!1,side:_n}),a=Ae(2048,1536,(f,_)=>{f.translate(0,512);let m=xo(538),p=f.createLinearGradient(0,0,0,1024);for(let[x,v]of[[0,"#090a23"],[.29,"#3e2566"],[.48,"#9a48b5"],[.61,"#fa88ad"],[.75,"#462352"],[1,"#190f34"]])p.addColorStop(x,v);f.fillStyle=p,f.fillRect(0,-512,_,1536);for(let x=0;x<660;x++)f.globalAlpha=.21+m()*.78,f.fillStyle="#f8eaff",f.fillRect(m()*_,m()*1024-468,m()*3,2);f.globalAlpha=.93,f.fillStyle="#fff2cb",f.beginPath(),f.arc(771,498,123,0,Xi),f.fill();for(let x=0;x<13;x++)f.fillStyle="#ad65ad",f.fillRect(630,502+x*9,285,x*.51+1);for(let x=0;x<96;x++)f.globalAlpha=.025+m()*.13,f.fillStyle="#ffd6ec",f.fillRect(m()*_,365+m()*286,74+m()*390,1+m()*5);for(let x=0;x<3;x++)for(let v=-28;v<_;){let y=136+m()*256+(3-x)*39,E=18+m()*54,A=1024-y;f.globalAlpha=.63+.14*x,f.fillStyle=["#543865","#352655","#1a1537"][x],f.fillRect(v,A,E,y),f.fillRect(v+6,A-14,E-12,17),m()>.64&&(f.fillRect(v+E*.5,A-69,2,59),f.fillStyle="#ff8a9c",f.fillRect(v+E*.5,A-69,2,4)),f.fillStyle=m()>.46?"#c687ff":"#6fa5ea";for(let C=0;C<y;C+=13)f.globalAlpha=.14+m()*.42,f.fillRect(v+2,A+C,E-4,3);v+=E+4}});qi(i,new Te({map:a,fog:!1}),0,4.725,-16,39,29.25),Kf(i,!1);let l=4.85;for(let[f,_,g]of[[-2.39,.086,t],[-1.88,.019,s],[-1.03,.042,t],[-.963,.021,n]])yn(i,new yi(l,_,6,40,we),g,0,f,0).rotation.x=-we/2;yn(i,new Ne(l,l,1.36,48,1,!0,-we/2,we),o,0,-1.71,0).rotation.y=we;for(let f=-5;f<=5;f++){let _=f*we/10;Qt(i,e,Math.sin(_)*l,-1.72,-Math.cos(_)*l,.099,1.51,.16).rotation.y=-_}let c=new ke;i.add(c),c.position.set(0,3.67,-5.2),c.rotation.x=1.25;for(let[f,_,g]of[[3.37,.122,t],[3.239,.047,n],[3.65,.026,s],[2.93,.028,n]])yn(c,new yi(f,_,7,72),g);for(let f=0;f<36;f++){let _=f*Xi/36;Qt(c,f%3?t:n,3.095*Math.sin(_),3.095*Math.cos(_),0,f%3?.035:.085,f%3?.126:.27,.046).rotation.z=-_}Th(c),c.updateMatrix();for(let f of[...c.children])f.applyMatrix4(c.matrix),i.add(f);i.remove(c);let h=f=>xn(16777215,Ae(640,352,(_,g,m)=>{let p=f?"#64defb":"#ff9bcf",x=_.createLinearGradient(0,0,g,m);x.addColorStop(0,"#201738"),x.addColorStop(.66,"#3b255f"),x.addColorStop(1,"#121939"),_.fillStyle=x,_.fillRect(0,0,g,m),_.strokeStyle=p,_.lineWidth=5,_.strokeRect(3,3,g-6,m-6),_.fillStyle="#ded8ff",_.font="bold 31px Arial",_.fillText("LAST CALL",30,51),_.fillStyle=p,_.font="bold 41px monospace",_.textAlign="right",_.fillText(f?"+38.6%":"\u221271.2%",g-28,53);for(let y=1;y<6;y++)_.fillStyle="#e2e5ff23",_.fillRect(28,42+y*49,g-56,2);let v=[.18,.25,.21,.43,.33,.64,.53,.79,.68,.89];_.lineJoin="round",_.lineWidth=8,_.beginPath();for(let[y,E]of v.entries()){let A=f?1-E:E;_.lineTo(31+y*63.8,83+A*193),_.fillStyle=p+"52",_.fillRect(25+y*63.8,111+A*198,23,208-A*198)}_.stroke(),_.fillStyle="#ffffff15";for(let y=0;y<m;y+=10)_.fillRect(0,y,g,1)})),u=h(!1),d=h(!0);for(let f of[-1,1]){for(let _ of[2.72,5.85,9.3,12.65])Qt(i,e,f*_,.8,-8.55,.14,16,.29),Qt(i,n,f*_,.8,-8.392,.039,16,.03);Qt(i,t,0,4.5+f*1.2,-8.5,26,.095,.125);for(let _ of[0,1]){let g=f*(3.69+4.42*_),m=1.08+.55*_,p=-4.99-.78*_,x=f>0!=!!_?u:d;qi(i,x,g,m,p,3.08,1.694).rotation.y=-f*.47;for(let v of[-.956,.956])Qt(i,t,g,m+v,p,3.13,.045,.052).rotation.y=-f*.47;gr(i,g,m,p+.13,_?16734607:9779199,4.23,2.5,.28)}for(let _=0;_<3;_++){let g=f*(4.28+.51*_),m=3.69+.13*_;Qt(i,e,g,m,-3.7,.422,.14,7.65).rotation.z=f*.18,Qt(i,_===1?s:n,g,m-.1,-3.7,.077,.045,7.67).rotation.z=f*.18}for(let _=0;_<4;_++){let g=f*(1.14+_*.84),m=4.69-_*.21;Qt(i,n,g,m+4,-7,.016,8,.016),yn(i,new so(.124,0),_%2?n:r,g,m,-7).scale.y=1.8}gr(i,f*2.47,3.08,-4.6,16747483,4,2,.32)}}function jf(i,t){let e=new ke;if(i.add(e),t===1||t===2){let d=t===1?2954272:3216200;return i.background=new Vt(d),i.fog=new nr(d,t===1?.046:.042),t===1?ix(e):sx(e),Th(e),e}let n=_o[t],s=be(1712948,.65),r=be(4281706,.66),o=xn(n.glow),a=xn(n.side),l=xn(16774358);i.background=new Vt(n.back),i.fog=new nr(n.back,.044),qi(e,new Te({map:nx(t),fog:!1}),0,.12,-14,42,21);let c=Ae(1024,1024,(d,f,_)=>{let g=xo(72);d.fillStyle="#101c34",d.fillRect(0,0,f,_);for(let m=0;m<25e3;m++)d.fillStyle=g()>.5?"#ffffff16":"#00000017",d.fillRect(g()*f,g()*_,g()*4,2);d.translate(512,512),d.lineWidth=4;for(let m of[138,162,282,300,424])d.strokeStyle=m===162?"#dfddd6":jn(m===300?n.side:n.glow),d.beginPath(),d.arc(0,0,m,0,Xi),d.stroke();for(let m=0;m<120;m++)d.rotate(we/60),d.fillStyle=m%10?"#78879b":jn(n.side),d.fillRect(-2,284,4,m%10?10:28);d.textAlign="center",d.font="900 56px Arial",d.fillStyle="#dfddd6",d.fillText("OFF DUTY",0,20)});qi(e,be(16777215,.36,.52,{map:c}),0,-2.58,0,14,14).rotation.x=-we/2;let h=be(n.side,.24,.3);for(let d=0;d<4;d++){let f=-2.17+d*.54,_=d===3?h:d===0?be(n.glow,.21):be(9609123);yn(e,new Ne(.055,.055,10,12),_,0,f,-4.3).rotation.z=we/2;for(let g of[-1,1])yn(e,new Ne(.055,.055,11,12),_,g*5,f,1.2).rotation.x=we/2,Qt(e,s,g*3.58,f,-4.3,.34,.16,.17,.054)}for(let d of[-1,1]){Qt(e,s,d*5,-1.26,-4.3,.46,2.6,.48,.13),Qt(e,h,d*4.86,-1.38,-4.11,.46,2.25,.56,.14);for(let f=0;f<6;f++){let _=d*(3.4+f*2.8),g=-7.6;Qt(e,s,_,.67,g,.38,11,.7),Qt(e,f%2?a:o,_,.8,g+.37,.075,9,.04),gr(e,_,.8,g+.42,f%2?n.side:n.glow,.7,10,.24),Qt(e,s,_+d*1.26,1.4,g-.4,.17,8,.24).rotation.z=d*.37}for(let f=0;f<5;f++){let _=d*(2.94+f*.47),g=2.63+f*.065;Qt(e,r,_,g,-3.3,.4,.42,.54,.04),yn(e,new Ne(.177,.17,.16,16),l,_,g,-2.97).rotation.x=we/2}gr(e,d*3.7,2.7,-2.8,d>0?n.side:n.glow,5,2.4,.52),gr(e,d*3.7,2.7,-2.72,16772562,3.7,.95,.56);for(let f=0;f<3;f++){let _=-5.5+f*3.2;Qt(e,r,0,3.8,_,18,.25,.58),Qt(e,f%2?a:o,d*3.75,3.66,_,5.45,.06,.32)}for(let f=0;f<5;f++)Qt(e,s,0,-2.9+f*.9,-8,31,.086,.12);for(let f=0;f<4;f++)Qt(e,d>0?a:o,d*(3.05+f*.25),.86,-4.5,.12,.55,.13).rotation.z=d*-.47}let u=Ae(1024,160,d=>{d.fillStyle="#090f1b",d.fillRect(0,0,1024,160),d.fillStyle=jn(n.glow),d.font="italic 900 94px Arial",d.textAlign="center",d.fillText(n.tagline,512,117);for(let f=0;f<10;f++)d.globalAlpha=.3,d.fillStyle="#000",d.fillRect(0,16*f,1024,4)});for(let d of[-1,1])qi(e,xn(16777215,u),d*6.22,1.85,-6.4,3.86,.6);return Th(e),e}function Qf(i){let t=Ae(512,208,(n,s,r)=>{n.fillStyle="#ffdd52",n.fillRect(0,0,s,r),n.fillStyle="#f1b928",n.fillRect(0,0,s,38),n.font="bold 25px Arial",n.fillStyle="#663626",n.fillText("TO DO   /   18:00",19,29),n.font='900 106px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif',n.textAlign="center",n.fillStyle="#34171c",n.fillText(i,256,161,462),n.beginPath(),n.moveTo(s,r-38),n.lineTo(s,r),n.lineTo(s-42,r),n.closePath(),n.fillStyle="#d38527",n.fill()}),e=new jt(new Je(i.length>=6?1.39:1.19,.49),be(16777215,0,.86,{map:t,side:_n,emissive:3548176}));return e.position.set(-.08,-1.02,.89),e.rotation.z=.095,e}var yo=matchMedia("(prefers-reduced-motion: reduce)").matches;function rx(i){let t=new ke,e=(c,h,u=0,d=0,f=0,_=null)=>{let g=new jt(c,new Bn({color:h,map:_,roughness:.36,metalness:.18}));return t.add(g),g.position.set(u,d,f),g},n=(c,h,u,...d)=>e(new Vn(c,h,u,3,.055),...d),s=(c,h,u,...d)=>e(new Ne(c,h,u,28),...d),r=(c,h,...u)=>{let d=s(c,c,h,...u);return d.rotation.x=Math.PI/2,d},o=16755722,a=15802430,l=3609387;if(i==="C")s(.37,.265,.85,16774088),s(.36,.301,.46,46223),s(.415,.43,.1,l,0,.43),s(.365,.4,.1,9586741,0,.52),r(.176,.03,16774861,0,0,.35),n(.066,.24,.03,15471430,0,0,.38),n(.24,.066,.03,15471430,0,0,.38);else if(i==="A"){r(.43,.28,a),r(.36,.04,16767389,0,0,.16);for(let c of[-1,1])n(.09,.52,.046,a,0,0,.204).rotation.z=c*.78,n(.11,.22,.14,l,.23*c,-.39).rotation.z=c*.5,s(.135,.21,.16,o,.34*c,.38).rotation.z=-c*.72}else{let c=i==="G",h=Ae(256,320,u=>{if(u.fillStyle=c?"#ffd531":"#fff8d9",u.fillRect(0,0,256,320),u.fillStyle=c?"#a45405":"#ed2530",u.fillRect(0,0,256,93),u.textAlign="center",u.font="1000 57px sans-serif",u.fillStyle="#fffbe4",u.fillText(c?"\u53CC \u85AA":"\u52A0\u73ED\u5355",128,69),c)u.font="900 165px Arial",u.fillStyle="#ad5102",u.fillText("\xA5",128,263);else{u.fillStyle="#b0977a";for(let d=0;d<5;d++)u.fillRect(24,120+d*36,d%2?130:208,11);u.translate(145,214),u.rotate(-.32),u.fillStyle=u.strokeStyle="#ef1824",u.lineWidth=11,u.strokeRect(-84,-42,168,84),u.fillText("\u6025\u4EF6",0,21)}});n(.8,1,.1,c?o:11813688),e(new Je(.755,.955),16777215,0,0,.054,h),n(.31,.105,.15,c?16773547:5597058,0,.49)}return t}var zl=class{constructor(){this.scene=new cs,this.camera=new ps(-1,1,1,-1,.1,2e3),this.camera.position.z=800;let t=new ms(16773573,2.6);t.position.set(-3,5,5),this.scene.add(t,new ds(16775935,16761267,2.1)),this.pool=new Map,this.active=new Map}clear(){for(let{mesh:t,label:e,glow:n}of this.active.values())t.removeFromParent(),n.removeFromParent(),e.remove();this.active.clear()}add(t){let e=t.type+t.side,n=new Set(this.active.values()),s=e;for(let o=1;n.has(this.pool.get(s));o++)s=e+"-"+o;if(!this.pool.has(s)){let o=rx(t.type),a=new xi(new Zn({color:go[t.type][3],map:Ss,depthWrite:!1,blending:On})),l=document.createElement("b");l.className="loot",l.dataset.type=t.type,l.style.color=go[t.type][3],l.textContent={P:"\u2194 \u9000\u56DE",C:"\u2191 \u56DE\u8840",G:"\u2194 \u52A0\u5206",A:"\u522B\u78B0\uFF01"}[t.type],this.pool.set(s,{mesh:o,glow:a,label:l})}let r=this.pool.get(s);t.type==="C"&&(r.label.textContent=this.endless?"\u2191 \u84C4\u6012":"\u2191 \u56DE\u8840"),this.active.set(t,r),this.scene.add(r.mesh,r.glow),document.querySelector("#game").append(r.label)}pick(t,e){for(let[n,{mesh:s}]of this.active)if(!n.gone&&Math.hypot(t-s.position.x,e+s.position.y)<this.size*.82)return n}draw(t,e){if(e.over||!e.extra.lanes.length&&!this.active.size){this.active.size&&this.clear();return}this.endless=e.endless;let n=innerWidth,s=innerHeight,r=this.size=Math.max(49,Math.min(95,n*.17,s*.14));Object.assign(this.camera,{right:n,bottom:-s,top:0,left:0}),this.camera.updateProjectionMatrix();for(let[o,{mesh:a,glow:l,label:c}]of this.active){if(o.gone&&!yo){o.sent??=e.time;let h=(e.time-o.sent)/.38;if(h<1){c.remove(),l.removeFromParent(),o.from??=a.position.clone(),a.position.copy(o.from),a.position.x+=o.side*n*.45*h,a.position.y+=s*(1.25*h-.54*h*h),a.rotation.z+=o.side*.26,a.rotation.x=h*5,a.scale.setScalar(r*(1-h));continue}}e.extra.lanes.includes(o)||(this.active.delete(o),a.removeFromParent(),l.removeFromParent(),c.remove())}for(let o of e.extra.lanes){if(o.gone)continue;this.active.has(o)||this.add(o);let{mesh:a,label:l,glow:c}=this.active.get(o),h=(e.time-o.start)/e.extra.duration,u=yo?1:Math.min(1,h*6),d=n*.5+o.side*Math.min(n*.37,s*.49)*(.67+.33*u),f=s*(.58-.16*(2*u-u*u)+(yo?0:.052*Math.cos(6.28*h+o.side)+.09*h));a.position.set(d,-f,0),a.scale.setScalar(r*(.36+.64*u)),a.rotation.set(-.16,yo?0:.34*Math.sin(11*h),o.side*(.15+(yo?0:.12*Math.sin(h*6)))),c.position.set(d,-f,-r),c.scale.setScalar(r*2.5),l.style.transform="translate("+Math.round(d)+"px,"+Math.round(f+r*.5)+"px) translateX(-50%)"}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.camera),t.autoClear=!0}};function td(i){let t=Ae(1024,1024,n=>{let s=Math.PI*2;n.translate(512,512),n.shadowColor=n.fillStyle=n.strokeStyle=i.trial.color,n.lineCap="round";let r=(o,a,l,c)=>{n.lineWidth=c,n.beginPath(),n.arc(0,0,o,a,l),n.stroke()};for(let o of[26,4]){n.shadowBlur=o,n.globalAlpha=o===4?.64:.85;for(let a=0;a<24;a++)if(n.rotate(s/24),i.kind===0)n.fillRect(-28,-418,56,9),n.fillRect(-28,-393,12,12),a%3===0&&n.fillRect(6,-389,21,52);else if(i.kind===1)n.beginPath(),n.moveTo(-30,-370),n.lineTo(0,-432),n.lineTo(30,-370),n.stroke();else if(i.kind===2)n.fillRect(-5,-414,10,a%2?21:64),a||r(431,0,s,8);else if(i.kind===3)for(let l=0;l<4;l++)n.fillRect(l*18-23,-356,8,-30-72*Math.cos(a+l*.23)**4);else i.kind===4?(n.beginPath(),n.moveTo(-40,-444),n.lineTo(9,-345),n.lineTo(30,-404),n.closePath(),n.fill()):(a%2&&r(406,0,.38,10),n.fillRect(-5,-440,10,a%3?64:122));for(let a=0;a<=i.act;a++)for(let l=0;l<6;l++)n.rotate(s/6),r(317-a*18,a*.29,a*.29+.76,5+a*2)}}),e=new jt(new Je(6.56,6.56),new Te({map:t,transparent:!0,blending:On,depthWrite:!1,fog:!1}));return e.position.set(0,.06,-2.32),e}var Ve=Math.PI,sn=[-1,1],re=Math.sin,Rn=Math.cos,Qn=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));function ox(i){return()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296)}var ax=[["#f8d79a","#f24417","#c6803c","#5bfff1","#d52917","#ff4323"],["#eef5fd","#16949d","#58adb0","#fdd436","#2f4f85","#09b3b4"],["#e73d28","#ffd239","#902916","#ffec49","#761419","#d93f28"],["#27afa3","#efecb6","#135860","#92ff45","#254549","#238d7b"],["#505498","#ffc32b","#292749","#ff69e5","#482563","#9f4bbf"],["#382237","#ffb834","#a16032","#ff5347","#400e29","#9f1a36"],["#5a93c8","#ffb422","#345480","#ffdf54","#be3d1f","#fa882c"],["#ef836f","#4f2540","#ac4460","#ff71ad","#7d2539","#e93d5c"],["#36b0bd","#e6f9e3","#166887","#b3fcff","#19496c","#2db9c1"],["#fea93e","#e15138","#843024","#ff7c52","#671b2e","#cc2930"],["#dbb626","#272d43","#736037","#6cffe1","#495056","#d89f2c"],["#213d55","#e8b75d","#6d8898","#00ffec","#1e3645","#235f7f"],["#553790","#67fbd6","#362158","#81fff7","#442c7a","#7d5ac4"],["#a5bfd1","#f04e27","#47657b","#ff9062","#a63722","#fa3b2c"],["#bc4341","#ffc048","#6c152c","#ff794e","#66182b","#b41f36"],["#ca3927","#edd098","#56252c","#fff3a7","#631827","#bf341a"],["#383b49","#d9834f","#73707b","#f97739","#282632","#a64426"],["#e4a741","#eeefbd","#965026","#ff4036","#2c1a22","#642334"]];function wh(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function ed(i){let t=new hs(i.canvas);return t.colorSpace=Oe,t}function lx(i){let t=wh(384,384);t.fillStyle="#fbfafa",t.fillRect(0,0,384,384);for(let e=0;e<4600;e++)t.fillStyle=e%2?"#51322017":"#fffefd77",t.fillRect(i()*384,i()*384,.3+i()*1.75,.4+i()*1.6);for(let e=0;e<190;e++)t.save(),t.translate(i()*384,i()*384),t.rotate(-.3+i()*.72),t.fillStyle="#5c422c30",t.fillRect(0,0,1+i()**3*21,.25+i()*.8),t.restore();for(let e=0;e<4;e++){t.translate(384,0),t.rotate(Ve/2);let n=t.createLinearGradient(0,0,0,32);n.addColorStop(0,"#602b2044"),n.addColorStop(1,"#85675400"),t.fillStyle=n,t.fillRect(0,0,384,32);for(let s=0;s<76;s++){let r=i()**4*11+.45,o=i()*384,a=i()**3*14;t.fillStyle="#40343284",t.fillRect(o,a,r,.7+i()*2.1),t.fillStyle="#ffffffca",t.fillRect(o,a+2.2,r,.75)}}return ed(t)}function cx(){let i=[],t=[],e=[];for(let c=0;c<=32;c++)for(let h=0;h<=48;h++){let u=(2*c/32-1)*.525,d=Math.max(0,Math.abs(u)-.525+.145),f=(2*h/48-1)*(.867-.145+Math.sqrt(Math.max(0,.145*.145-d*d))),_=1-(f/.867)**2*.57-(u/.525)**2*.43;if(i.push(f,u,.623+_*.054),t.push(.5+f/(2*.867),.5+u/(2*.525)),c===0||h===0)continue;let g=49*c+h;e.push(g-48-2,g-48-1,g-1,g-48-1,g,g-1)}let l=new Me;return l.setAttribute("position",new Zt(i,3)),l.setAttribute("uv",new Zt(t,2)),l.setIndex(e),l.computeVertexNormals(),l}var Ah=class{constructor(t,e,n){this.c=wh(480,300),this.dots=wh(80,50),this.map=ed(this.c),this.map.generateMipmaps=!1,this.map.minFilter=mn,this.id=t,this.tint=e,this.r=n,this.breaks=[],this.last=-1,this.refresh=!0}crack(t,e,n,s){if(this.dx=Qn(t,-.86,.86)/.86,this.dy=Qn(e,-.52,.52)/.52,s>.91&&n<.7)return;let r=this.r,o=240+this.dx*233,a=150-this.dy*146;this.breaks.length>=9&&this.breaks.shift();let c=[];for(let h=0;h<5;h++){let u=h*Ve*.4+r()*.8,d=(16+r()*46)*(1-s*.57+n*.93),f=o,_=a;for(let g=0;g<4;g++){let m=u+r()*1.27-.63,p=f+Rn(m)*d/4,x=_+re(m)*d/4;c.push([f,_,p,x,g===0?2.12:1.03]),g===1&&c.push([p,x,p+Rn(m+.78)*d*.33,x+re(m+.78)*d*.33,.49]),f=p,_=x}}this.breaks.push({cx:o,cy:a,lines:c,radius:3+n*5+(1-s)*6})}render(t,e,n,s,r,o,a){let l=this.c,c=this.dots,h=this.id,u=Math.floor(t*(e>.2||r?28:13));if(u===this.last&&!this.refresh&&this.dead===r)return;this.last=u,this.refresh=!1,this.dead=r;let d=e>.28||o<.18&&re(t*18)>.7,f=e>.1,_=n>.48||a>.49,g=r?"#ff4135":f?"#fff8db":_?"#ff5430":o<.26?"#ffab32":this.tint,m=(t+.573+h*.37)%3.63<.114;c.clearRect(0,0,80,50);let p=(w,M,b,I,D=g)=>{c.fillStyle=D,c.fillRect(Math.round(w),Math.round(M),Math.round(b),Math.round(I))},x=(w,M,b,I=g)=>{for(let D=0;D<52;D++){let O=D*Ve/26;p(w+Rn(O)*b-1,M+re(O)*b-1,2,2,I)}},v=Math.round(re(t*2.6+h)*1.1),y=r||f?0:Math.round(re(t*1.48+h)*1.9);for(let w of sn){let M=40+w*17+y,b=19+v,I=f&&(Math.sign(this.dx)===w||e>.51);if(r)for(let D=-7;D<8;D++)p(M+D-1,b+D-1,3,3),p(M+D-1,b-D-1,3,3);else if(I)for(let D=-6;D<=6;D++)p(M-5*w+Math.abs(D)*1.5*w-1,b+D-1,4,3);else if(m&&!_)p(M-9,b,18,2);else if(h===1)p(M-11,b-4,22,8),p(M-13,b-2,26,4),p(M-10,b-2,20,4,"#031c20"),p(M-2+Math.sin(t*3)*7,b-3,4,6),w===1&&p(34,b-1,12,2),_&&p(M-8,b-8,16,2);else if(h===2&&!_){x(M,b,8);for(let D=0;D<5;D++)p(M-1,b-D-1,2,2),p(M+D*w,b+Math.round(D*.57),2,2);p(M-2,b-2,4,4),p(M-9,b-10,18,2)}else if(h===3&&!_)x(M,b,7),p(M-3+w*Math.cos(t*3),b-4,6,8),p(M-1,b-3,2,2,"#17351c"),p(M-6,b-10,11,2);else{let D=_?11:9,O=(_?.48:.33)+.14*s;for(let k=-D;k<=D;k++){let W=b-4-Math.round(k*w*O);p(M+k,W,1,_?4:3);let V=b+5+(h===2||h===4?1:0);k>=-D+2&&k<D-1&&W+4<V&&p(M+k,W+4,1,V-W-4)}if(p(M-2-w*2,b-.7,3,5,"#001621"),(h===3||h===5)&&p(M-1-w*2,b+1,1,2,"#fff3db"),_&&p(M+11*w-1,b-12,2,5),h===5&&w===1){x(M,b,11,"#ffdb6e");for(let k=0;k<4;k++)p(M+11+k,b+4*k,2,2,"#ffdb6e")}}}let E=34+v;if(r)for(let w=-13;w<=13;w++)p(w+40,E+Math.round((w+13)%6>2?1:-1),1,2);else if(f||_){for(let w=-14;w<=14;w++){let M=Math.floor((w/14)**2*4);p(w+40,E-3+M,1,8-M)}for(let w=-11;w<=11;w+=4)p(40+w,E-1,1,6,"#23161e");p(27,E+1,27,1,"#2a171e")}else if(h===4){for(let w=-15;w<=15;w++){let M=(w+15)%6,b=4-Math.abs(M-3);p(40+w,E-3,b>0?1:0,b),p(40+w,E+6-b,1,b)}for(let w of sn)p(40+w*16,E-3,2,9)}else if(o<.26)for(let w=-11;w<=11;w++)p(40+w,E+Math.round((w/11)**2*4),1,2);else{for(let w=-15;w<=15;w++){let M=E+2-Math.round((w/15)**2*5+w*.156);p(40+w,M,1,h===1||h===3?2:Math.max(2,6-Math.floor(Math.abs(w)*.31))),h!==1&&h!==3&&w%4===0&&p(40+w,M+2,1,3,"#113943")}p(53,E-8,5,2)}l.fillStyle="#03111a",l.fillRect(0,0,480,300);let A=l.createRadialGradient(236,143,12,250,152,260);if(A.addColorStop(0,g+"30"),A.addColorStop(.68,g+"0f"),A.addColorStop(1,"#060210"),l.fillStyle=A,l.fillRect(0,0,480,300),l.save(),l.imageSmoothingEnabled=!1,l.shadowColor=g,l.shadowBlur=15,l.drawImage(c.canvas,0,0,480,300),l.shadowBlur=0,d&&!r)for(let w=0;w<5;w++){let M=Math.floor(this.r()*47);l.fillStyle="#101225",l.fillRect(0,M*6,480,9),l.drawImage(c.canvas,0,M,80,1,Math.floor(this.r()*63)-32,M*6,480,8)}l.restore(),l.fillStyle="#02101b42";for(let w=0;w<300;w+=3)l.fillRect(0,w,480,1);l.fillStyle="#061a291a";for(let w=0;w<480;w+=6)l.fillRect(w,0,1,300);let C=l.createLinearGradient(0,0,8,134);C.addColorStop(0,"#a9eaff51"),C.addColorStop(1,"#747faa00"),l.fillStyle=C,l.beginPath(),l.moveTo(0,0),l.lineTo(334,0),l.quadraticCurveTo(91,61,32,203),l.lineTo(0,187),l.fill(),l.strokeStyle="#dffbff6a",l.lineWidth=3.25,l.beginPath(),l.moveTo(24,75),l.quadraticCurveTo(12,20,69,19),l.lineTo(101,18),l.stroke(),l.lineWidth=1.35,l.beginPath(),l.moveTo(447,233),l.quadraticCurveTo(459,269,419,274),l.lineTo(371,276),l.stroke();for(let{cx:w,cy:M,lines:b,radius:I}of this.breaks){let D=l.createRadialGradient(w,M,0,w,M,I*2.4);D.addColorStop(0,"#010412f9"),D.addColorStop(.48,"#020912aa"),D.addColorStop(1,"#02112400"),l.fillStyle=D,l.fillRect(w-I*2.4,M-I*2.4,4.8*I,4.8*I),l.beginPath();for(let O=0;O<=10;O++){let k=I*(.72+.21*re(O*19.7+w)),W=O*.62832;l.lineTo(w+k*Rn(W),M+k*re(W)*.76)}l.fillStyle="#01010b",l.fill(),l.lineWidth=1.2,l.strokeStyle="#75d0e7ac",l.stroke(),o<.5&&(l.fillStyle="#d3174955",l.fillRect(0,M,480,1),l.fillStyle="#45edff77",l.fillRect(w,M+2,480-w,1.2));for(let[O,k,W,V,j]of b)l.strokeStyle="#010a1bd8",l.lineWidth=j+1.25,l.beginPath(),l.moveTo(O,k+1),l.lineTo(W,V+1),l.stroke(),l.strokeStyle="#d5f3ffaf",l.lineWidth=j,l.beginPath(),l.moveTo(O,k),l.lineTo(W,V),l.stroke()}(r||o<.15)&&(l.fillStyle="#1d000c44",l.fillRect(0,0,480,300),l.fillStyle="#fff1bf88",l.fillRect(0,t*281%300,480,3)),this.map.needsUpdate=!0}},he="#111620",Cn="#94a6ae",Ke="#485064",wi="#202333",En="#e8ad54",_r="#f8e8c9",xr=(i,t,e)=>new P(i,t,e),hx=xr(0,1,0);function vn(i,t=0,e=0,n=0){let s=new ke;return i.add(s),s.position.set(t,e,n),s}var Eh=class{constructor(t){this.wear=t,this.cache=new Map}paint(t,e="paint"){if(t.isMaterial)return t;let n=this.cache.get(t+e);return n||(n=e==="light"?new Te({color:t,toneMapped:!1}):new Bn({color:t,map:e==="paint"||e==="hide"?this.wear:null,metalness:e==="steel"?.61:e==="paint"?.28:.07,roughness:e==="steel"?.35:e==="paint"?.4:e==="hide"?.48:.69}),n.name=e,this.cache.set(t+e,n)),n}part(t,e,n,s,r,o,a){let l=new jt(e,this.paint(o,a));return t.add(l),l.position.set(n,s,r),l}box(t,e,n,s,r,o,a,l,c=0,h="paint",u=1){let d=c?new Vn(r,o,a,u,c):new an(r,o,a);return this.part(t,d,e,n,s,l,h)}barrel(t,e,n,s,r,o,a,l="z",c="steel",h=16,u=r){let d=this.part(t,new Ne(r,u,o,h),e,n,s,a,c);return l==="z"&&(d.rotation.x=Ve/2),l==="x"&&(d.rotation.z=Ve/2),d}bead(t,e,n,s,r,o,a,l,c="paint"){let h=this.part(t,new us(1,16,10),e,n,s,l,c);return h.scale.set(r,o,a),h}ring(t,e,n,s,r,o,a,l="z",c="steel"){let h=this.part(t,new yi(r,o,6,28),e,n,s,a,c);return l==="y"&&(h.rotation.x=Ve/2),l==="x"&&(h.rotation.y=Ve/2),h}cable(t,e,n,s,r="rubber",o=18){let a=new Jn(e.map(l=>xr(...l)));return this.part(t,new vi(a,o,n,6,!1),0,0,0,s,r)}screw(t,e,n,s,r=.033){this.barrel(t,e,n,s,r,.03,Cn,"z","steel",8),this.box(t,e,n,s+.015,r*1.32,r*.34,.005,he,0,"rubber").rotation.z=(e+n)*8}bake(t){let e=new Map;for(let n of[...t.children]){if(n.isGroup){this.bake(n);continue}if(!n.isMesh)continue;if(n.keep){this.bake(n);continue}let s=n.material,r=s.name;e.has(r)||e.set(r,{mat:s,items:[]});let o=e.get(r);n.updateMatrix();let a=n.geometry.index?n.geometry.toNonIndexed():n.geometry;a!==n.geometry&&n.geometry.dispose(),a.applyMatrix4(n.matrix);let l=a.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)s.color.toArray(c,h*3);a.setAttribute("color",new Ee(c,3)),o.items.push(a),t.remove(n)}for(let{mat:n,items:s}of e.values()){let r=Ul(s),o=n.clone();o.color.set(16777215),o.vertexColors=!0;let a=new jt(r,o);a.castShadow=a.receiveShadow=n.name!=="light",t.add(a),s.forEach(l=>l.dispose())}}},kl=class{constructor(t=0){this.root=new ke,this.index=t,this.id=t%6,this.rank=Math.floor(t/6);let[e,n,s,r,o,a]=this.palette=ax[t%18];this.random=ox(3751+t*103),this.wear=lx(this.random),this.wear.shared=!0,this.armor=[[],[],[]],this.boss=this.id===5,this.screen=new Ah(this.id,r,this.random),this.parts=[],this.wound=0,this.kickX=this.kickY=this.jolt=this.chatter=0,this.lastHP=1,this.body=vn(this.root),this.head=vn(this.body),this.tail=vn(this.body);let l=new Eh(this.wear),c=this.head;l.box(c,0,0,-.086,2.025,1.415,1.06,s,.22,"paint",3),l.box(c,0,0,.019,2.109,1.505,.893,he,.19,"rubber",3),l.box(c,0,0,.148,2.139,1.539,.815,e,.204,"paint",3),l.box(c,0,.002,.497,1.971,1.317,.172,this.id===5?En:s,.145,"paint",2),l.box(c,0,.007,.539,1.887,1.25,.141,he,.112,"rubber",2),l.box(c,0,.007,.578,1.795,1.133,.091,Ke,.075,"steel",2);let h=new jt(cx(),new Te({map:this.screen.map,toneMapped:!1}));h.keep=!0,h.position.y=.007,this.glass=h.geometry,c.add(h);for(let u of sn){l.box(c,u*1.019,-.01,-.14,.16,.889,.597,he,.077,"rubber"),l.barrel(c,u*1.126,.015,-.093,.311,.116,Ke,"x"),l.barrel(c,u*1.185,.015,-.093,.231,.042,s,"x","paint"),l.barrel(c,u*1.217,.015,-.093,.127,.042,n,"x","paint",8);for(let f=0;f<5;f++)l.box(c,u*1.062,.244-f*.118,.216,.033,.052,.198,wi,.013,"rubber");for(let f of sn)l.screw(c,u*.934,f*.597,.542,.04),l.box(c,u*.801,f*.664,.523,.114,.015,.031,n,.007);let d=this.detach(l,c,u*.99,-.135,.455,.118,.481,.17,s,.034);for(let f=-1;f<=1;f++)l.box(d,0,f*.103,.086,.088,.033,.017,he,.005,"rubber");l.box(d,0,.179,.086,.071,.023,.013,n,0,"light")}for(let u=0;u<12;u++)l.box(c,-.792+u*.056,-.685,.52,.027,.072,.047,he,.009,"rubber");l.box(c,.491,-.68,.523,.579,.089,.043,wi,.019,"rubber");for(let u=0;u<6;u++)l.box(c,.292+.08*u,-.68,.548,.053,.041,.015,u<4?r:u===4?En:n,.006,"light");l.box(c,0,.684,.519,.606,.084,.068,he,.017,"rubber"),l.barrel(c,0,.684,.559,.037,.041,r,"z","light");for(let u=0;u<3;u++)l.box(c,-.554+u*.081,.692,.509,.048,.103,.062,n).rotation.z=-.31;if(this.rank)for(let u of sn)for(let d=0;d<this.rank;d++){let f=this.detach(l,c,u*(.66-d*.19),.737,.366,.143,.107,.262,this.rank===2?En:Ke,.032);l.screw(f,0,0,.121,.028)}this.top=vn(c,0,.729,0),this.signature(l),this.torso(l),this.boss&&this.regalia(l),this.arms=sn.map(u=>this.arm(l,u,o,a)),l.bake(this.root);for(let u of l.cache.values())u.dispose();this.update(0,1,{hp:1})}detach(t,e,n,s,r,o,a,l,c,h=.014){let u=t.box(e,n,s,r,o,a,l,c,h);return u.material=u.material.clone(),u.keep=!0,u.castShadow=!0,this.parts.push(u),u}signature(t){let e=this.top,[n,s,r,o]=this.palette;if(this.id===0){let a=this.detach(t,e,0,.265,-.08,.99,.122,.16,he,.047);for(let c of sn){t.box(e,c*.45,.117,-.08,.108,.248,.149,Cn,.025,"steel"),t.box(e,c*.45,.036,-.08,.233,.093,.326,Ke,.024,"steel");for(let h=0;h<5;h++)t.box(e,c*(.152+h*.05),.062,.249,.027,.041,.243,wi,.005,"rubber")}t.box(a,0,.017,0,.698,.122,.181,wi,.041,"rubber");let l=this.detach(t,e,.739,.129,-.093,.195,.216,.206,s,.089);t.barrel(e,.739,.057,-.093,.149,.108,Ke,"y"),t.box(l,0,.027,.1,.087,.053,.024,"#ffee98",.008,"light"),t.barrel(e,-.754,.082,-.221,.102,.126,he,"y"),t.barrel(e,-.816,.311,-.221,.021,.461,Cn,"y").rotation.z=.31,t.bead(e,-.894,.549,-.221,.068,.068,.068,s)}else if(this.id===1){t.box(e,0,.105,0,1.876,.229,.871,r,.089),t.box(e,0,.136,.391,1.596,.082,.134,he,.035,"rubber");for(let a=0;a<3;a++){let l=this.detach(t,e,.061*a-.06,.342-a*.064,a*.102-.056,1.024,.615-a*.124,.026,_r,.008);l.rotation.set(-.23,.063*a,.141-a*.116);for(let c=0;c<4;c++)t.box(l,-.09,.21-a*.065-c*.064,.014,.697-c*.062,.018,.002,Ke)}for(let a of sn){let l=this.detach(t,this.head,a*1.138,.129,.163,.183,.841,.496,a<0?r:Ke,.059);for(let c=0;c<4;c++)t.box(l,0,.207-.135*c,.252,.126,.08,.037,["#ff3f8a","#15d5ff","#ffe51d",he][c])}}else if(this.id===2){t.cable(e,[[-.531,.187,-.109],[-.29,.502,-.179],[0,.562,-.179],[.29,.502,-.179],[.531,.187,-.109]],.039,En,"steel");for(let a of sn){let l=this.detach(t,e,a*.716,.253,0,.481,.297,.389,n,.141);l.rotation.z=-a*.399,t.bead(l,0,.017,0,.389,.286,.41,n),t.barrel(l,0,-.069,0,.416,.104,s,"y","steel",24),t.barrel(l,0,.316,0,.093,.12,En,"y"),t.barrel(e,a*.65,.099,0,.051,.273,Cn,"y")}this.hammer=vn(e,0,.019,.159),t.barrel(this.hammer,0,.17,0,.027,.342,Cn,"y"),t.barrel(this.hammer,0,.341,0,.088,.317,Ke,"x"),t.barrel(e,0,.036,.41,.199,.092,En),t.barrel(e,0,.036,.465,.16,.033,_r),t.box(e,.023,.083,.49,.02,.118,.012,wi).rotation.z=-.53,t.box(e,-.036,.036,.493,.109,.021,.012,he),t.barrel(e,0,.036,.505,.018,.01,n)}else if(this.id===3){for(let c of sn)t.box(e,c*.67,.058,0,.297,.19,.445,r,.059);let a=this.detach(t,e,0,.369,-.011,1.997,.246,.359,he,.101);for(let c of sn)t.box(a,c*1.022,-.102,0,.528,.424,.613,r,.16),t.barrel(a,c*1.026,-.296,0,.304,.12,he,"y"),t.barrel(a,c*1.026,-.351,0,.254,.076,s,"y");let l=[];for(let c=0;c<=128;c++){let h=c/128;l.push([-1.29-.093*Rn(Ve*26*h)-.109*re(h*Ve),.222-h*1.689,.052+.097*re(Ve*26*h)])}t.cable(e,l,.029,he,"rubber",184)}else if(this.id===4){t.box(e,0,.064,0,1.826,.126,.588,he,.037);for(let a=0;a<10;a++){let l=.326+.165*re(a*1.6)+.084*a/10,c=this.detach(t,e,(a-4.5)*.171,.074+l*.5,-.044,.144,l,.352,a%2?Cn:s,.022);c.rotation.z=(4.5-a)*.061,t.box(c,0,.025,.181,.056,l*.64,.011,wi)}for(let a of sn)for(let l=0;l<3;l++)t.box(this.head,a*1.15,.35-l*.256,-.016,.31,.184,.56,Ke,.039).rotation.z=a*.351}else{let a=this.layer(t,2,e,0,.129,0,.822,.163,.907,r,.054),l=this.rank===1?"#bddbea":En;t.barrel(a,0,-.015,0,.727,.199,l,"y","steel",28),t.barrel(a,0,-.006,0,.738,.105,this.rank===1?"#135379":"#921a31","y","paint",28);for(let c=0;c<10;c++){let h=c*Ve/5,u=re(h)*.646,d=Rn(h)*.646,f=this.layer(t,2,e,u,.291,d,.302,.227,.109,l,.031);f.rotation.y=h;let _=c%2?.227:.329;t.barrel(f,0,.131,0,.011,_,s,"y","steel",4,.223).rotation.y=Ve/4,t.bead(f,0,.131+_*.5,0,.048,.048,.048,En,"steel"),t.box(f,0,-.022,.068,.121,.121,.063,c%2?"#3bd7bb":o,.014,"light").rotation.z=.7854}}}eject(t){let e;if(t.traverse(n=>{!e&&n.isMesh&&(e=n)}),!!e)return t.parent.attach(e),e.attach(t),e}layer(t,e,n,...s){let r=this.detach(t,n,...s);return this.parts.pop(),this.armor[e].push(r),r}regalia(t){let[,,e,n]=this.palette,s=this.rank,o=["#f2b144","#acdcff","#ffc34a"][s],a=["#ad1735","#144a79","#a31d27"][s],l=["#ff6541","#31eaff","#fff597"][s];for(let h of sn){let u=this.layer(t,0,this.head,h*1.094,.256,.11,.262,.648,.6,a,.093),d=t.barrel(u,0,0,.337,.204,.125,o,"z","steel",12);if(d.rotation.z=.27,t.barrel(u,0,0,.418,.152,.047,he,"z","rubber"),t.barrel(u,0,0,.447,.084,.024,l,"z","light",6),s===0){t.cable(u,[[0,.04,.025],[h*.296,.138,.035],[h*.39,.487,.048],[h*.293,.725,.035]],.108,o,"steel",15),t.barrel(u,h*.234,.803,.034,.009,.342,o,"y","steel",8,.134).rotation.z=h*.514;for(let g=0;g<3;g++)t.box(u,h*(.22+g*.046),-.14-g*.093,.021,.352,.156,.31,g%2?a:o,.034).rotation.z=.47*h}else if(s===1){for(let g=0;g<4;g++){let m=t.box(u,h*(.126+g*.067),.486-g*.195,.053,.163,.718-g*.021,.35,g%2?e:o,.049);m.rotation.z=-h*(.286+g*.266),t.box(u,h*(.17+g*.074),.455-g*.183,.237,.033,.435,.022,l,.008,"light").rotation.z=m.rotation.z}t.ring(u,0,0,.442,.132,.016,l,"z","light")}else for(let g=0;g<5;g++){let m=.381+g*.199;t.barrel(u,h*(.145+.038*g),.537-g*.202,.047,.021,.993-g*.053,o,"y","steel",4,.138).rotation.z=-h*m,t.box(u,h*(.132+.033*g),.506-g*.212,.124,.039,.371,.038,g%2?a:l,.013,g%2?"paint":"light").rotation.z=-h*m}let f=this.layer(t,1,this.head,h*.828,-.47,.571,.267,.49,.146,o,.044);f.rotation.z=-h*.382,t.box(f,0,.028,.082,.152,.304,.074,a,.035);for(let g=0;g<3;g++)t.box(f,0,.109-g*.077,.123,.117,.028,.013,l,.005,"light");t.box(f,-h*.225,-.184,.013,.556,.147,.154,o,.042).rotation.z=h*.492,t.barrel(f,-h*.446,-.28,.017,.006,.256,o,"y","steel",6,.084).rotation.z=Ve;let _=this.layer(t,2,this.head,h*.477,.619,.545,.914,.153,.237,o,.047);_.rotation.z=h*.133,t.box(_,0,.014,.118,.691,.065,.026,a,.016);for(let g=0;g<3;g++)t.box(_,h*(.141+g*.071),.012,.133,.034,.079,.018,l,.005,"light").rotation.z=-h*.37;t.screw(_,.387*h,0,.126)}let c=this.layer(t,2,this.head,0,.64,.675,.274,.274,.108,o,.044);c.rotation.z=Ve*.25,t.box(c,0,0,.064,.193,.193,.055,a,.026),t.box(c,0,0,.098,.133,.133,.025,n,.021,"light");for(let h=0;h<3;h++){let u=this.layer(t,h,this.head,(h-1)*.17,-.671,.594,.148,.064,.091,he,.012);t.box(u,0,0,.046,.127,.038,.011,l,.004,"light")}}dent(t,e,n){let{position:s,uv:r}=this.glass.attributes,o=.085+n*.148,a=.024+n*.044;for(let l=0;l<s.count;l++){let c=s.getX(l)-t,h=s.getY(l)-e,u=Math.hypot(c,h)/o;if(u>=1)continue;let d=Math.sin(u*Ve),f=a*((1-u)**2-.093*d),_=s.getZ(l);s.setZ(l,Qn(_-f,Math.min(.628,_),.689)),r.setXY(l,Qn(r.getX(l)+c*d*.068),Qn(r.getY(l)+h*d*.108))}this.glass.computeVertexNormals(),s.needsUpdate=r.needsUpdate=!0}torso(t){let[e,n,s,r]=this.palette,o=this.body,a=this.tail;t.barrel(o,0,-.812,-.061,.397,.291,Ke,"y"),t.barrel(o,0,-.854,-.061,.416,.068,n,"y","paint"),t.box(o,0,-1.246,-.064,1.782,.712,1.018,wi,.181,"rubber",2),t.box(o,0,-1.321,.009,1.551,.628,1.059,e,.126);for(let h of sn){t.barrel(o,h*.869,-1.153,-.091,.328,.401,Ke,"x"),t.ring(o,h*1.019,-1.153,-.091,.291,.055,n,"x"),t.cable(o,[[h*.543,-.761,-.186],[h*.812,-.923,-.492],[h*1.267,-1.12,-.512],[h*1.363,-1.459,-.249]],.064,s);let u=this.detach(t,o,h*.601,-1.315,.499,.313,.537,.137,s,.047);for(let d=0;d<3;d++)t.box(u,0,-.135+d*.119,.071,.214,.048,.021,he).rotation.z=h*.23;t.screw(u,0,.185,.079),t.box(o,h*.489,-1.024,.426,.639,.122,.182,e,.054),t.box(o,h*.489,-1.614,.343,.521,.085,.163,n,.024)}t.box(o,0,-1.332,.537,.885,.48,.034,he,.023,"rubber");for(let h=-4;h<=4;h++)t.box(o,h*.086,-1.332,.558,.049,.302,.036,Ke,.011,"steel"),t.box(o,h*.086,-1.332,.576,.023,.233,.014,r,.004,"light");t.barrel(o,0,-1.332,.585,.178,.036,En),t.barrel(o,0,-1.332,.604,.132,.019,wi),t.barrel(o,0,-1.332,.62,.079,.021,"#ff7042","z","light",6);let l=this.detach(t,o,0,-1.332,.593,.902,.501,.102,Ke,.048);this.boss&&(this.parts.pop(),this.armor[1].push(l));let c=vn(l,0,1.332,-.593);if(t.box(c,0,-1.332,.62,.862,.465,.083,he,.046,"rubber"),this.id===0||this.id===1)for(let h=0;h<18;h++)t.box(c,(h%6-2.5)*.131,-1.332+(Math.floor(h/6)-1)*.129,.679,.108,.103,.087,h===5?n:h%6?_r:s,.017);else if(this.id===4)for(let h=-3;h<=3;h++)t.box(c,h*.111,-1.235,.667,.083,.219,.064,Cn,.018,"steel").rotation.z=.25,t.box(c,h*.111,-1.429,.671,.083,.144,.064,n,.018).rotation.z=-.25;else if(this.id===5){for(let h of sn)t.box(c,h*.204,-1.242,.673,.376,.243,.097,_r,.024).rotation.z=h*.48,t.box(c,h*.13,-1.258,.714,.222,.188,.051,"#c92738",.05).rotation.z=h*.262;t.box(c,0,-1.25,.751,.142,.144,.061,En,.021),t.box(c,0,-1.433,.655,.177,.201,.061,"#a91b31",.019).rotation.z=Ve/4}else{t.barrel(c,0,-1.318,.669,.237,.074,n),t.barrel(c,0,-1.318,.72,.093,.041,s);for(let h=0;h<10;h++)t.barrel(c,.173*Rn(h*.628),-1.318+.173*re(h*.628),.711,.037,.021,he,"z","rubber",8)}t.barrel(a,0,-1.766,-.064,.519,.378,he,"y"),t.barrel(a,0,-1.849,-.064,.599,.092,r,"y","light"),t.barrel(a,0,-1.993,-.064,.738,.237,s,"y","paint",24,.591),t.barrel(a,0,-2.127,-.064,.592,.08,Ke,"y","steel",24),t.barrel(a,0,-2.187,-.064,.506,.069,r,"y","light",24);for(let h=0;h<9;h++){let u=h*Ve/4.5;t.box(a,.678*Rn(u),-1.955,.678*re(u),.076,.193,.144,n,.018).rotation.y=-u}}arm(t,e,n,s){let[r,o,a,l]=this.palette,c=xr(.962*e,-1.151,-.047),h=vn(this.body),u=vn(this.body),d=vn(this.body),f=vn(this.body),_=vn(f);for(let[p,x]of[h,u].entries()){t.barrel(x,0,0,0,.162,1,Cn,"y"),t.barrel(x,0,-.157,0,.226,.662,Ke,"y"),t.barrel(x,0,-.159,0,.236,.33,p?o:a,"y","paint");for(let v=0;v<3;v++)t.barrel(x,0,.021+.068*v,0,.238,.036,wi,"y","rubber");t.barrel(x,e*.174,0,.111,.058,.899,Cn,"y"),t.cable(x,[[0,-.41,.15],[-e*.101,-.246,.223],[-e*.144,.121,.203],[0,.46,.11]],.031,he,"rubber",9)}t.bead(d,0,0,0,.262,.249,.237,Ke),t.barrel(d,e*.156,0,0,.185,.291,a,"x"),t.barrel(d,e*.297,0,0,.091,.065,Cn,"x","steel",8),t.box(_,0,.059,-.015,.813,.854,.744,n,.276,"hide",3),t.box(_,0,.15,.114,.858,.67,.646,s,.245,"hide",3),t.box(_,0,-.156,.124,.771,.398,.518,n,.157,"hide",2),t.bead(_,-e*.335,-.096,.225,.18,.323,.194,s,"hide").rotation.z=-e*.436,t.cable(_,[[e*.398,-.026,-.171],[e*.419,-.016,.119],[e*.339,-.044,.319],[e*.143,-.07,.407],[-e*.186,-.069,.385]],.012,n,"hide",11);for(let p=0;p<6;p++)t.box(_,e*.389,.033+p*.061,.273,.021,.034,.021,_r).rotation.z=-e*.24;t.box(_,0,-.406,-.11,.671,.291,.651,he,.081,"rubber"),t.box(_,0,-.407,-.113,.685,.149,.665,a,.043),t.box(_,0,-.424,.229,.336,.151,.062,o,.032),t.box(_,0,-.424,.267,.116,.079,.016,_r,.004).rotation.z=-e*.32;for(let p=0;p<this.rank;p++)t.box(_,e*.198,.164+.116*p,.437,.135,.037,.014,En,.004,"steel").rotation.z=e*.468;let g=vn(_,e*.04,.177,.439);for(let p=0;p<4;p++){let x=(p-1.5)*.054,v=.042*re(p*2);t.box(g,x,v,.005,.026,.105+p*.016,.014,"#281720",.006,"rubber").rotation.z=.363,t.box(g,x-.014,v,.013,.01,.079,.008,"#ffbf79",.003).rotation.z=.363}g.visible=!1;let m=vn(this.body,e*1.026,-1.154,.16);t.barrel(m,0,0,0,.226,.19,he),t.ring(m,0,0,.093,.192,.036,Cn),t.barrel(m,0,0,.104,.123,.033,"#f6521d","z","light"),t.barrel(m,0,0,.137,.065,.05,En,"z","steel",6);for(let p=0;p<3;p++){let x=e*(.14+.084*p),v=[o,he,Cn][p];t.cable(m,[[.08*e,0,0],[x,-.052,.14],[x,-.196,.207],[x+e*.077,-.312-.08*p,.301]],.023,v,"rubber",9),t.bead(m,x+e*.077,-.312-.08*p,.302,.019,.024,.02,"#ffbb83","light")}return m.visible=!1,{s:e,upper:h,lower:u,fist:f,joint:d,anchor:c,glove:_,elbow:xr(0,0,0),wrist:xr(0,0,0),line:xr(0,0,0),hits:0,recoil:0,scuff:g,socket:m}}update(t,e,{hurt:n=0,rage:s=0,guard:r=0,dead:o=!1,hp:a=1,swing:l=0}={}){let c=Math.max(this.wound,n),h=e*2.51+this.id*.85;this.wound*=Math.exp(-t*10.4),this.jolt*=Math.exp(-t*9.8),this.chatter+=t;let u=this.jolt*Rn(this.chatter*28);this.body.position.y=.029*re(h)+(o?-.049:0),this.body.rotation.y=.046*re(h*.64)+l*.131,this.head.rotation.set(.022*re(h)+this.kickY*u*.326+.17*r-.091*c+(o?.166:0),.036*re(.737*h)-this.kickX*u*.343,.019*re(1.2*h)+this.kickX*u*.214+(o?.147:0)),this.head.position.set(-this.kickX*c*.111,.016*re(h)-r*.076,-c*.124),this.top.rotation.z=.071*re(this.chatter*54)*c,this.tail.rotation.set(.03*re(h),e*1.89,.04*Rn(h)),this.hammer&&(this.hammer.rotation.z=(.088+s*.619+c*.339)*re(e*35)),this.arms.length===1&&(l=Math.abs(l)*this.arms[0].s);for(let d of this.arms){d.recoil*=Math.exp(-t*8.1);let{s:f,upper:_,lower:g,joint:m,fist:p,anchor:x,elbow:v,wrist:y,line:E}=d,A=Math.max(0,f*l),C=Math.max(0,-f*l),w=Qn(r*(1-A)),M=f*(1.234-.745*w-.876*A-.106*C-.038*re(h+f)-c*.04),b=-.611+.071*re(h*1.46+f)+.617*w+.533*A-.117*C-c*.126,I=.807+.039*Rn(h+f)+.396*w+1.631*A-.215*C-c*.16;p.position.set(M+f*.117*d.recoil,b-.114*d.recoil,I-.342*d.recoil),p.rotation.set(.108+.37*A+.1*w,-f*(.289+.311*A+.03*re(h)),f*(.114-.318*w+.258*A)),d.glove.rotation.x=.032*Rn(h*.82+f)-.627*d.recoil,y.set(M+f*(.097-.138*w),b-.406+.177*A,I-.204-.158*A),v.set(f*(1.371-.544*w-.259*A),-1.521+.554*w+.779*A+.061*re(h+f),.37+.422*w+.668*A),m.position.copy(v);for(let D=0;D<2;D++){let O=D?g:_,k=D?v:x,W=D?y:v;O.position.addVectors(k,W).multiplyScalar(.5),E.subVectors(W,k),O.scale.y=Math.max(.01,E.length()),O.quaternion.setFromUnitVectors(hx,E.normalize())}}this.screen.render(e,c,s,r,o,a,Math.abs(l))}hit(t=0,e=0,n=.5,s=1){t=Qn(t,-1.16,1.16),e=Qn(e,-1.24,.91),n=Qn(n),s=Qn(s),this.wound=.68+.32*n,this.kickX=t,this.kickY=e,this.jolt=.65+n*.7,this.chatter=0,this.screen.refresh=!0,this.screen.dx=t,this.screen.dy=e;let r=[],o=this.lastHP;this.lastHP=s;let a=this.arms.find(_=>_.s*t>.715&&e<-.138),l=!a&&e<-.584;if(a?(a.hits+=n+.28,a.recoil=1,a.scuff.visible=!0,a.scuff.rotation.z=Math.atan2(e+.5,t-a.s),a.scuff.scale.setScalar(Math.min(1.3,.62+a.hits*.4))):l||(this.screen.crack(t,e,n,s),this.dent(t,e,n)),this.boss)for(let[_,g]of[.75,.5,.25].entries())o>g&&s<=g&&r.push(...this.armor[_].splice(0));let c=a||this.arms.find(_=>_.s===(t===0?this.index%2?1:-1:Math.sign(t))),h=a&&a.hits>=1.2&&s<=(this.boss?.5:.84);if(s<=0||this.arms.length===2&&(h||s<=(this.boss?.25:.36))){let _=s<=0?this.arms.length:1;for(let g=0;g<_;g++){let m=s<=0?0:this.arms.indexOf(c),[p]=this.arms.splice(m,1);p.socket.visible=!0;for(let x of[p.fist,p.lower,p.joint,p.upper])r.push(this.eject(x))}}let u=l&&s<.9,d=Math.abs(t)>.763&&e>=-.139&&s<.96,f=s<=0?this.parts.length:Math.max(Number(u||d||!!a&&n>.51),[.78,.55,.36,.19].filter(_=>o>_&&s<=_).length);if(f&&this.parts.length){let _=g=>Math.abs(g.position.x-t)+Math.abs(g.position.y+(g.parent===this.top?.729:0)-e);this.parts.sort((g,m)=>_(g)-_(m)),r.push(...this.parts.splice(0,f))}return r}dispose(){this.root.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),this.wear.dispose(),this.screen.map.dispose()}};var nd=Math.PI,ux=1184549;function Ts(i,t,e,n=0,s=0,r=0){let o=new jt(t,e);return o.position.set(n,s,r),i.add(o),o}function Ch(i,t,e,n=.013,s=!1){let r=new Jn(e.map(o=>new P(...o)),s);Ts(i,new vi(r,60,n,6,s),t)}var Vl=Ae(256,256,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<n.data.length;s+=4){let r=90+Math.random()*85;n.data.set([r,r,r,255],s)}i.putImageData(n,0,0)});Vl.wrapS=Vl.wrapT=Ks;Vl.repeat.set(2,2);function Rh(i,t){let e=new ke,n=Ti[t],s=i,r=be(n.c,.17,.34,{bumpMap:Vl,bumpScale:.014}),o=be(n.h,.4,.36),a=be(ux,.24,.41),l=be(16774091,.24,.51),c=(x,v,y,E,A,C,w)=>{let M=Ts(e,new us(1,32,20),x,v,y,E);return M.scale.set(A,C,w),M},h=[[-.37,.26,.28,.13],[-.29,.31,.305,.12],[-.17,.322,.348,.095],[-.04,.358,.388,.059],[.13,.409,.404,0],[.31,.433,.389,-.048],[.44,.409,.362,-.064],[.536,.34,.317,-.069],[.605,.23,.215,-.067],[.64,.086,.085,-.056],[.648,0,0,-.054]],u=(x,v)=>{let[y,E,A,C]=h[x],w=M=>Math.sign(M)*Math.pow(Math.abs(M),.84);return[w(Math.cos(v))*E-s*.052*Math.max(0,y),y,C+A*w(Math.sin(v))]},d=[],f=[],_=[];for(let x=0;x<h.length;x++)for(let v=0;v<=36;v++){let y=d.length/3;d.push(...u(x,v*nd/18)),f.push(v/36,x/10),x&&v&&_.push(y-1,y,y-37,y-1,y-37,y-38)}let g=new Me;g.setAttribute("position",new Zt(d,3)),g.setAttribute("uv",new Zt(f,2)),g.setIndex(_),g.computeVertexNormals(),Ts(e,g,r);for(let x of[-.24,nd+.24])Ch(e,a,h.slice(1,10).map((v,y)=>u(y+1,x)),.011);let m=c(r,-s*.335,-.054,-.137,.163,.31,.206);m.rotation.z=-s*.6,m.rotation.x=-.6,c(a,-s*.308,-.004,-.186,.158,.297,.18).rotation.z=-s*.6;for(let x of[-.24,-.29])Ch(e,o,[[-.28,x,.255],[-.16,x+.01,.39],[0,x,.423],[.16,x+.01,.39],[.28,x,.255]],.009);Ts(e,new Vn(.634,.37,.57,4,.103),a,0,-.487,.15);for(let x of[-.632,-.347])Ts(e,new Vn(.655,.047,.59,3,.021),o,0,x,.151);let p=Ae(384,114,(x,v,y)=>{x.fillStyle="#fff5de",x.fillRect(0,0,v,y),x.fillStyle="#161621",x.font="italic 1000 89px Arial",x.textAlign="center",x.fillText("OUT!",v/2,87),x.fillStyle="#ff3722";for(let E of[13,295])for(let A=0;A<3;A++)x.fillRect(E+16*A,21,8,72)});Ts(e,new Je(.437,.16),be(16777215,0,.56,{map:p}),0,-.49,.446);for(let x of[-1,1])for(let v=0;v<4;v++)c(l,x*.257,-.398-v*.055,.441,.008,.016,.007);c(a,0,-.776,.17,.253,.25,.252);for(let x=0;x<4;x++)Ts(e,new Ne(.276,.277,.05,20),x===2?o:l,0,-.72-x*.063,.17).rotation.z=x%2?.09:-.06;for(let x=0;x<2;x++)Ch(e,x?l:o,[[s*.236,.106+x*.072,.337],[s*.118,.18+x*.072,.371],[0,.22+x*.072,.379],[-s*.126,.282+x*.072,.344]],.021);return e.userData.side=s,e}function id(i,t,e,n,s,r,o){let a=i.userData.side,l=ce(t.ratio,.48,1.55),c=Math.min(t.w,t.h*1.54),h=Math.min(c/4.6,t.h/4.95),u=a===r?s:0;i.position.set(a*(c*.363-t.h*.036*u)*(1-n*.51),-t.h*(.345-n*.245+u*.048+o*.14)+Math.sin(e*3+a)*.035,3.31+u*.4),i.position.x*=.43,i.position.y=i.position.y*.43+t.y*.57-.18,i.rotation.set(-.34+n*.23-u*.31,-a*.43,-a*(.28-.15*n)+.034*Math.sin(e*2.4)),i.scale.setScalar(.59*h*(1+.06*u))}var Pe=P,As=Math.PI,ti=Math.sin,Gl=Math.cos,Ge=Math.random,ws=new Ce,TM=new Pe,Zi=matchMedia("(prefers-reduced-motion: reduce)").matches,Ih=class{constructor(t){this.scene=t,this.list=[],this.parts=[],this.inst=new jr(new an,new Te,320),this.inst.frustumCulled=!1,this.inst.count=0,t.add(this.inst),this.smoke=Array.from({length:20},()=>{let e=new xi(new Zn({color:6386823,map:Ss,transparent:!0,depthWrite:!1}));return t.add(e),e.visible=!1,e}),this.group=0}part(t,e,n=1){this.scene.attach(t),this.parts.push({o:t,v:new Pe((t.position.x<0?-1:1)*(.62+Ge()*1.95)*e,(Ge()*3.2+1)*e,(Ge()*2.1-.8)*e),r:new Pe(Ge()*13-6,Ge()*9,Ge()*11-5),t:7.4+n,b:0})}burst(t,e,n,s,r){let o=s?165:12+Math.round(34*n);for(let a=0;a<o;a++){let l=Ge()*As*2,c=(s?2:1)*(1+Ge()*6)*(.6+n*.6),h=Ge(),u=new Pe(Gl(l)*c+r*n,ti(l)*c+.8,Ge()*4-1),d=h<.22?16773565:h<.46?e:16749350;h>.78&&(d=h>.89?3293788:10202308),this.list.push({p:t.clone(),v:u,c:d,type:h,t:(.22+Ge()*.33)*(s?2:1),s:Ge()*.03+.012,a:l})}this.list.length>320&&this.list.splice(0,this.list.length-320);for(let a=0;a<(s?14:2);a++){let l=this.smoke[this.group++%20];l.position.copy(t),l.position.z-=.12,l.visible=!0,l.userData={v:new Pe(Ge()*3-1.5,Ge()*2+.8,Ge()),t:0,life:.45+Ge()*.38,size:s?3:1.18}}}step(t){let e=0;for(let n=this.list.length-1;n>=0;n--){let s=this.list[n];if(s.t-=t,s.t<=0||s.p.z>4.6){this.list.splice(n,1);continue}s.v.y-=t*(s.type<.78?6:11),s.p.addScaledVector(s.v,t),s.p.y<-2.5&&(s.p.y=-2.5,s.v.y*=-.48),ws.position.copy(s.p);let r=s.s*ce(s.t*6);s.type>.78?(ws.rotation.set(s.t*14,s.a+s.t*18,s.t*22),ws.scale.set(r*2.7,r*1.63,r*1.2)):(ws.rotation.set(0,0,Math.atan2(s.v.y,s.v.x)),ws.scale.set(r*(1+s.v.length()*1.2),r*.54,r*.55)),ws.updateMatrix(),this.inst.setMatrixAt(e,ws.matrix),this.inst.setColorAt(e++,new Vt(s.c))}this.inst.count=e,this.inst.instanceMatrix.needsUpdate=!0,e&&(this.inst.instanceColor.needsUpdate=!0);for(let n of this.smoke){if(!n.visible)continue;let s=n.userData;s.t+=t/s.life,n.position.addScaledVector(s.v,t),n.scale.setScalar(s.size*(.3+s.t)),n.material.opacity=.33*(1-s.t),s.t>=1&&(n.visible=!1)}for(let n=this.parts.length-1;n>=0;n--){let s=this.parts[n],r=s.o;s.t-=t,s.v.y-=t*11,r.position.addScaledVector(s.v,t),r.rotation.x+=s.r.x*t,r.rotation.y+=s.r.y*t,r.rotation.z+=s.r.z*t,r.position.y<-2.44&&(r.position.y=-2.44,s.v.y*=-.49,s.v.x*=.7,s.r.multiplyScalar(.7)),s.t<.31&&r.scale.multiplyScalar(Math.max(.01,s.t/(s.t+t))),(s.t<=0||r.position.z>4.8)&&(Yi(r),this.parts.splice(n,1))}}clear(){this.list.length=0,this.inst.count=0,this.parts.forEach(({o:t})=>Yi(t)),this.parts=[],this.smoke.forEach(t=>t.visible=!1)}},Hl=class{constructor(t){this.canvas=t,this.scene=new cs,this.cam=new ze(46,1,.09,55),this.renderer=new Ll({canvas:t,alpha:!1,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Ha,this.renderer.toneMappingExposure=1.14,this.scene.add(new ds(14477055,10578551,1.41));let e=(r,o,a,l,c)=>{let h=new ms(r,o);return h.position.set(a,l,c),this.scene.add(h),h};e(16772046,2.46,-3,5,4),this.rim=e(2162665,3.1,-3,1,-3),this.edge=e(16732480,3.1,4,2,-2),this.flare=new oo(16742193,0,5),this.scene.add(this.flare);let n=new jt(new Je(3.6,2.5),new Te({map:Ss,color:0,transparent:!0,opacity:.96,depthWrite:!1}));this.scene.add(n),n.rotation.x=-As/2,n.position.y=-2.565,this.spot=n,this.fx=new Ih(this.scene);let s=Ae(512,512,(r,o,a)=>{r.fillStyle="#202137",r.fillRect(0,0,o,a);for(let l=-512;l<1024;l+=6)r.strokeStyle="#53587377",r.beginPath(),r.moveTo(l,0),r.lineTo(l+512,512),r.stroke(),r.strokeStyle="#00091677",r.beginPath(),r.moveTo(l,0),r.lineTo(l-512,512),r.stroke();for(let l=0;l<3;l++)for(let c=0;c<4;c++)r.strokeStyle=l===1?"#ba3825":"#cdc1b4",r.lineWidth=7,r.beginPath(),r.moveTo(128*c,70+l*19),r.lineTo(128*c+64,95+l*19),r.lineTo(128*c+128,70+l*19),r.stroke()});this.arms=[-1,1].map(()=>{let r=new jt(new Ne(1,1.46,1,28),new Bn({map:s,roughness:.69}));return this.scene.add(r),r}),this.traces=Array.from({length:6},()=>{let r=new jt(new Ne(.004,.016,1,5),new Te({transparent:!0,blending:On,depthWrite:!1}));return this.scene.add(r),r.visible=!1,r}),this.t=0,this.shake=this.zoom=this.hitstop=this.hurt=this.blocking=this.sway=this.kot=this.attack=this.guard=0,this.shift=new Pe,this.spin=new Pe,this.ang=new Pe,this.v=new Pe,this.resize()}resize(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight,n=t/e;this.renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.max(.75,Math.sqrt(2592e3/(t*e))))),this.renderer.setSize(t,e,!1);let s=Math.max(4.86,3.91/n);this.view={w:s*n,h:s,ratio:n,y:n<.85?-.29:-.28},this.cam.aspect=n,this.baseFov=2*Math.atan(s/11.6)*180/As,this.cam.fov=this.baseFov,this.cam.position.set(0,this.view.y,5.8),this.cam.updateProjectionMatrix()}set(t,e){if(this.m=t,this.loot??=new zl,this.loot.clear(),this.fx.clear(),this.lean=0,this.slow=0,this.act!==t.act){this.stage&&Yi(this.stage),this.act=t.act,this.stage=jf(this.scene,t.act);let n=_o[t.act];this.rim.color.setHex(n.glow),this.edge.color.setHex(n.side)}this.rival&&(this.rival.root.removeFromParent(),this.tag?.parent&&Yi(this.tag),this.rival.dispose()),this.marquee&&Yi(this.marquee),this.marquee=td(t),this.scene.add(this.marquee),this.rim.color.set(t.trial.color),this.rival=new kl(t.i),this.scene.add(this.rival.root),this.index!==t.g&&(this.index=t.g,this.hands?.forEach(Yi),this.hands=[Rh(-1,t.g),Rh(1,t.g)],this.scene.add(...this.hands)),this.pulse=this.kot=this.hurt=this.attack=this.blocking=this.guard=this.shake=this.zoom=this.hitstop=this.sway=0,this.flare.intensity=0;for(let n of[this.ang,this.spin,this.shift,this.v])n.set(0,0,0);this.swings=[],this.tag=null,this.label(e),this.step(.001,!1)}label(t){this.tag?.parent===this.rival.root&&Yi(this.tag),this.tag=Qf(t),this.tag.userData.private=!0,this.rival.root.add(this.tag)}target(t,e){let s=new Pe(t/this.canvas.clientWidth*2-1,1-e/this.canvas.clientHeight*2,.4).unproject(this.cam).sub(this.cam.position).normalize();return this.cam.position.clone().addScaledVector(s,(.68-this.cam.position.z)/s.z).sub(this.rival.root.position)}recoil(t,e,n){let{force:s,side:r,ko:o,kind:a,ult:l}=t,c=a==="up",h=a==="hook",u=this.rival.root,d=new Pe(e,n,.89).add(u.position);this.hitstop=(o?.105:l?.09:.014+.044*s)*(Zi?.4:1),this.hurt=1,this.shake=Zi?.01:o?.23:.026+.085*s,this.zoom=Zi?0:o?.13:.024+.05*s,this.flare.position.copy(d),this.flare.position.z+=.43,this.flare.color.setHex(Ti[this.m.g].fx),this.flare.intensity=(Zi?.3:1)*(6+18*s);let f=s*(h?9:2);this.v.set(-r*f,(c?9:2.5)*s,-2-s*6),this.spin.set(-1.35-3.8*s,-r*(h?10:3)*s,-r*(h?6:2.4)*s),o&&(this.v.set(-1.35*r,6.45,-8.8),this.spin.set(-5.3,-r*4.3,-r*2.4)),this.fx.burst(d,Ti[this.m.g].fx,o?1:s,o,-r);let _=this.rival.hit(e,n,s,this.m.hp/this.m.max);for(let g of _)this.fx.part(g,o?1.36:1);return this.tag?.parent===u&&(o||this.m.hits>=3&&this.m.hp/this.m.max<.68||n<-.56&&this.m.hits>1)&&this.fx.part(this.tag,1.3),_.length}step(t,e,n={}){let s=Math.max(n[-1]||0,n[1]||0),r=this.m,o=this.rival.root,a=this.cam,l=this.hitstop>0;this.hitstop-=t,r.dead&&(this.kot+=t),this.slow=Math.max(0,this.slow-t);let c=l?.05:r.dead&&this.kot<.83?.42:this.slow?.31:this.sway>0?.68:1,h=t*c;this.t+=h;let u=this.marquee;Zi||(u.rotation.z+=h*(r.kind%2?-1:1)*(.065+.06*r.act+(r.bonus?.29:0)),u.scale.setScalar(1+this.hurt*.052+.018*ti(this.t*2))),u.material.opacity=r.warning?.72:r.bonus?.73:.47,u.material.color.setHex(r.warning?16728385:16777215),this.sway=Math.max(0,this.sway-t),this.hurt=Math.max(0,this.hurt-4.4*h),this.attack*=Math.exp(-h*5),this.guard+=((r.guarding?1:0)-this.guard)*ce(h*14),this.blocking+=((e?1:0)-this.blocking)*ce(h*23),this.shake*=Math.exp(-t*12),this.zoom*=Math.exp(-t*6),this.flare.intensity*=Math.exp(-t*20),r.dead?this.v.y-=h*13:(this.v.addScaledVector(this.shift,-h*118).multiplyScalar(Math.exp(-14*h)),this.spin.addScaledVector(this.ang,-h*91).multiplyScalar(Math.exp(-11*h))),this.shift.addScaledVector(this.v,h),this.ang.addScaledVector(this.spin,h);let d=this.t,f=r.running?r.kind===3||r.kind===0&&r.act===2?.49:.14+.044*r.act:.067;o.position.set(f*ti(d*(r.kind===3?3.2:1.7)),.078*ti(d*2.89),.067*Gl(2*d)+Math.abs(this.attack)*.68),o.position.add(this.shift),r.offBalance>0&&(o.position.x+=.19*ti(d*15)),o.rotation.set(this.ang.x,this.ang.y+.073*Gl(d*1.95),this.ang.z+ti(d*1.3)*.026),this.spot.position.x=o.position.x,this.spot.position.z=o.position.z,this.rival.update(h,d,{hurt:this.hurt,rage:1-r.hp/r.max,guard:this.guard,dead:r.dead,hp:r.hp/r.max,swing:this.attack});for(let g of this.traces)g.visible=!1;for(let g of this.hands){let m=g.userData.side;id(g,this.view,d,this.blocking,n[m]||0,m,this.sway);let p=this.swings.find(E=>E.side===m||E.kind==="super");if(p){let E=ce(p.t/p.dur),A=E<=.4?Math.sin(E/.4*As/2):.5+.5*Gl(As*(E-.4)/.6),C=p.kind==="hook",w=p.kind==="up",M=p.kind==="super",b=ti(A*As),I=new Pe(ce(p.x+(M?m*.34:0),-1.05,1.05),p.y-.11,1.18);if(p.result?I.add(p.where):I.add(o.position),g.position.lerp(I,A),g.position.x+=m*b*(C?.74:.09),g.position.y+=b*(w?-.47:C?.53:.08),g.rotation.x-=A*(w?.15:C?.98:1.04),g.rotation.z+=m*A*(C?1.42:w?-.06:.51),g.rotation.y+=m*A*(C?1.66:.48),g.scale.lerp(new Pe(1,1,1).multiplyScalar(M?1.17:1.01),A),!Zi&&E<.57)for(let D=0;D<3;D++){let O=this.traces[D+(m===1?3:0)];O.visible=!0;let k=g.position.clone().add(new Pe(m*(.35+.045*D),-.12+.13*D,.06)),W=new Pe(m*(C?.57:.31),w?-.91:-.29,.85+.19*D).multiplyScalar(A);O.position.copy(k).addScaledVector(W,.5),O.scale.y=W.length(),O.quaternion.setFromUnitVectors(new Pe(0,1,0),W.normalize().negate()),O.material.color.setHex(D===1?16772796:Ti[r.g].fx),O.material.opacity=.66*ti(E/.57*As)}}let x=this.arms[m===1?1:0],v=g.localToWorld(new Pe(0,-.82,.17)),y=new Pe(m*Math.min(1.24,this.view.w*.25),-1.85,5.25);x.position.addVectors(v,y).multiplyScalar(.5),x.scale.set(.239*g.scale.x,v.distanceTo(y),.239*g.scale.x),x.quaternion.setFromUnitVectors(new Pe(0,1,0),v.sub(y).normalize())}this.fx.step(h);let _=()=>this.shake*(Ge()-.5)*2;return a.position.set(_()+ti(d*1.55)*.012,this.view.y+_()+ti(d*2)*.019,5.8+this.sway*.3),a.position.x+=this.lean*(Zi?.1:.39),a.rotation.z=_()*.13+this.sway*.08-this.lean*(Zi?0:.11),a.fov=this.baseFov*(1-this.zoom-ce(s)*.034),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.renderer.render(this.scene,a),this.loot.draw(this.renderer,r),c}picture(){let t=[this.tag,...this.fx.parts.map(s=>s.o)].filter(s=>s?.userData.private&&s.visible);for(let s of t)s.visible=!1;this.renderer.render(this.scene,this.cam);let e=document.createElement("canvas"),n=Math.min(1,1536/Math.max(this.canvas.width,this.canvas.height));e.width=Math.round(this.canvas.width*n),e.height=Math.round(this.canvas.height*n),e.getContext("2d").drawImage(this.canvas,0,0,e.width,e.height);for(let s of t)s.visible=!0;return e}};var Ph=2*Math.PI,sd=(i,t,e)=>Math.min(e,Math.max(t,i)),Ai=(i,t)=>i+(t-i)*Math.random(),vo=new Float32Array(16384);for(let i=0;i<vo.length;i++)vo[i]=Math.sin(Ph*i/vo.length);function fx(i,t){let[e,,n]=Lh[t],s=i.createBuffer(1,Math.ceil(32e3*e),32e3),r=s.getChannelData(0),o=Ai(.967,1.03);function a(m,p,x,v,y,E=65e-5,A=.029){let C=Math.round(m*32e3),w=Math.min(C+Math.round(p*32e3),r.length),M=vo.length*o/32e3,b=Math.exp(-6/(32e3*(p-E))),I=Math.exp(-1/(32e3*A)),D=1/(E*32e3),O=0,k=x-v,W=y;for(let V=C;V<w;V++)O+=(v+k)*M,r[V]+=vo[O&16383]*W*Math.min(1,(V-C)*D),k*=I,V-C>=E*32e3&&(W*=b)}function l(m,p,x,v,y,E=.001,A=1){let C=Math.round(m*32e3),w=Math.min(C+Math.round(p*32e3),r.length),M=1/(E*32e3),b=Math.exp(-5.7/Math.max(1,(p-E)*32e3)),I=0,D=0,O=y,k=1-Math.exp(-Ph*x/32e3),W=1-Math.exp(-Ph*v/32e3),V=1,j=Math.random()*2147483647|0||1,X=(A-1)/(32e3*p);for(let ot=C;ot<w;ot++){j^=j<<13,j^=j>>>17,j^=j<<5;let J=j/2147483648;I+=(J-I)*k*V,D+=(J-D)*W*V;let nt=(ot-C)*M,ct=nt<1?nt*nt*(3-2*nt):1;r[ot]+=(D-I)*O*ct,nt>=1&&(O*=b),V+=X}}function c(m,p,x,v){let y=[[1,1,.47],[1.637,.78,.29],[2.812,.58,.23],[4.585,.47,.16],[6.941,.37,.16],[9.216,.28,.11]];for(let[E,A,C]of y){let w=p*E*Ai(.984,1.016);w>12e3||a(m+Ai(0,.0015),x*A,w*1.026,w,v*C,58e-5,.009)}}function h(m,p){l(m,.048,650,11200,.93*p),l(m+.003,.12,150,1700,1.12*p,.002,.4),a(m,.203,311,64,.88*p,65e-5,.015),a(m+.001,.112,594,145,.42*p,4e-4,.008),a(m+.009,.258,122,54,.57*p,.002,.025),c(m+.002,401,.31,.63*p),l(m+.043,.122,300,3600,.23*p,.003),l(m+.078,.22,200,1400,.17*p,.006)}function u(m,p,x){for(let v=0;v<p;v++){let y=(v+Ai(.05,.84))/p,E=m+.44*y*y,A=Ai(920,4320),C=x*(1-y*.78);l(E,.046,960,13200,C*.49),a(E,.067+y*.089,A*1.06,A,C*.21,41e-5,.004),a(E+.003,.084,A*1.77,A*1.73,C*.097),v%3===2&&c(E+.036,A*.27,.16,C*.24)}}function d(m,p,x,v){for(let y=0;y<p;y++){let E=m+(y+Math.random()*.49)*x;l(E,Ai(.009,.034),1500,13400,v*Ai(.34,.84),31e-5,.36),a(E,.026,Ai(1800,4200),320,v*.19,3e-4,.0028)}}n({ring:a,air:l,plate:c,punch:h,debris:u,arcs:d});let f=.001,_=0,g=0;for(let m=0;m<r.length;m++){let p=r[m];g=p-_+.995*g,_=p,r[m]=g*Math.min(1,(r.length-m)/384),f=Math.max(f,Math.abs(r[m]))}for(let m=0;m<r.length;m++)r[m]/=f;return s}var Lh={whoosh:[.225,.29,({air:i,ring:t})=>{i(0,.172,112,1860,1,.048,.21),i(.014,.121,810,6800,.26,.023,.18),t(.021,.122,231,68,.121,.036,.028)}],smack:[.378,.68,({punch:i})=>i(0,1)],break:[.81,.68,({ring:i,air:t,plate:e,debris:n,arcs:s})=>{t(0,.095,440,11200,.97),i(0,.27,268,65,1.04),e(0,283,.48,.88),e(.019,507,.31,.65),t(.04,.49,170,2750,.72,.009,.29),s(.023,10,.011,.43),n(.024,24,.84),e(.379,187,.34,.33),t(.464,.154,800,5800,.17,.005)}],ko:[1.26,.83,({ring:i,air:t,punch:e,plate:n,debris:s,arcs:r})=>{e(0,1),i(.031,.82,131,38,1.06,.002,.047),i(.031,.37,361,79,.58,.002,.022),t(.034,.94,65,1860,1.8,.004,.22),t(.046,.48,480,10140,.82,.004,.32),n(.043,203,.86,.96),s(.056,31,.68),r(.12,14,.016,.39),n(.456,138,.73,.52),t(.517,.65,128,2820,.26,.019,.41),n(.695,356,.42,.18)}],counter:[.554,.72,({punch:i,ring:t,plate:e,arcs:n})=>{i(0,.9),e(.003,760,.38,.83),t(.007,.2,1370,265,.47,.001,.02),n(.028,6,.012,.36),e(.104,318,.34,.3)}],guard:[.329,.44,({plate:i,air:t,ring:e})=>{i(0,681,.28,.83),i(.011,383,.2,.53),e(.001,.105,292,111,.37),t(0,.07,500,6500,.89),t(.038,.115,720,2540,.41,.006,.6)}],bell:[1.17,.31,({ring:i,air:t})=>{t(0,.024,960,8200,.42);for(let[e,n,s]of[[714,.36,1.12],[721,.19,1],[1193,.29,.69],[1837,.17,.49],[2846,.08,.24],[3972,.08,.18]])i(0,s,e,e,n)}],charge:[.61,.274,({ring:i,air:t,arcs:e})=>{i(0,.574,53,338,.59,.474,.28),i(.06,.48,166,685,.117,.364,.24),t(.02,.52,330,1860,.55,.412,2.42),e(.16,14,.025,.26)}],dodge:[.296,.27,({air:i,ring:t})=>{i(0,.255,58,904,1,.051,.23),i(.079,.166,86,1306,.82,.052,.58),t(.064,.201,415,117,.083,.026,.045),i(.013,.195,370,6450,.27,.01,.31),i(.069,.182,450,3e3,.33,.022,.16),t(.019,.17,178,57,.088,.014,.031)}],alert:[.279,.23,({ring:i,air:t})=>{for(let e of[0,.105])i(e,.139,904,617,.52,.002,.051),i(e,.11,1478,1102,.19,.002,.05),t(e,.045,2100,8800,.185)}],tap:[.107,.196,({air:i,plate:t})=>{i(0,.018,1160,8400,.57),t(.001,974,.091,.47)}]},Wl=class{constructor(){this.ctx=null,this.bank=new Map,this.live=new Set,this.previous=new Map,this.muted=!1}unlock(){let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t){if(!this.ctx||this.ctx.state==="closed")try{let e=this.ctx=new t({latencyHint:"interactive"});this.live.clear(),this.previous.clear(),this.bank.clear(),this.sum=e.createGain(),this.sum.gain.value=.25;let n=e.createWaveShaper(),s=new Float32Array(4097);for(let r=0;r<s.length;r++)s[r]=.865*Math.tanh((r/2048-1)*7.52);n.curve=s,this.master=e.createGain(),this.master.gain.value=this.muted?0:1,this.sum.connect(n),n.connect(this.master),this.master.connect(e.destination)}catch{this.ctx=null;return}(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}}mute(t){if(this.muted=!!t,!this.ctx)return;let e=this.ctx.currentTime,n=this.master.gain;if(n.cancelScheduledValues(e),n.setValueAtTime(n.value,e),n.linearRampToValueAtTime(this.muted?0:1,e+.004),this.muted){for(let{source:s}of this.live)s.stop(e+.005);this.previous.clear()}}play(t,e=1,n=0){let s=this.ctx;if(!s||this.muted||s.state==="closed"||!Object.prototype.hasOwnProperty.call(Lh,t))return;e=Number.isFinite(e)?sd(e,.2,1.3):1,n=Number.isFinite(n)?sd(n,-1,1):0;let r=s.currentTime,o=t+(n<-.22?"l":n>.22?"r":"c"),a=this.previous.get(o);if(a!==void 0&&r-a<.014)return;this.previous.set(o,r);let l=t+(Math.random()<.5?0:1);this.bank.has(l)||this.bank.set(l,fx(s,t));let c=s.createBufferSource(),h=s.createGain();c.buffer=this.bank.get(l);let u=Ai(.963,1.04)*(1.082-.082*e);c.playbackRate.value=u;let d=s.currentTime;if(t==="ko"||this.live.size>=18){for(let g of this.live)if(g.gain.gain.setTargetAtTime(0,d,.009),g.source.stop(d+.05),this.live.delete(g),t!=="ko")break}h.gain.value=Lh[t][1]*Math.pow(e,.69)/Math.sqrt(1+.083*this.live.size),c.connect(h);let f=s.createStereoPanner?.();f?(f.pan.value=n,h.connect(f),f.connect(this.sum)):h.connect(this.sum);let _={source:c,gain:h};this.live.add(_),c.onended=()=>{this.live.delete(_),c.disconnect(),h.disconnect(),f?.disconnect()},c.start(d)}};var Es=(i=>(i[i.Border=-1]="Border",i[i.Data=0]="Data",i[i.Function=1]="Function",i[i.Position=2]="Position",i[i.Timing=3]="Timing",i[i.Alignment=4]="Alignment",i))(Es||{}),dx=[0,1],od=[1,0],ad=[2,3],ld=[3,2],px={L:dx,M:od,Q:ad,H:ld},mx=/^\d*$/,gx=/^[A-Z0-9 $%*+./:-]*$/,Dh="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Bh=1,Oh=40,rd=3,_x=3,Xl=40,xx=10,cd=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],hd=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Uh=class{constructor(t,e,n,s){oi(this,"size");oi(this,"mask");oi(this,"modules",[]);oi(this,"types",[]);if(this.version=t,this.ecc=e,t<Bh||t>Oh)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let r=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let o=this.addEccAndInterleave(n);if(this.drawCodewords(o),s===-1){let a=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<a&&(s=l,a=c),this.applyMask(l)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let n=0;n<this.size;n++)this.setFunctionModule(6,n,n%2===0,Es.Timing),this.setFunctionModule(n,6,n%2===0,Es.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let n=0;n<e;n++)for(let s=0;s<e;s++)n===0&&s===0||n===0&&s===e-1||n===e-1&&s===0||this.drawAlignmentPattern(t[n],t[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,n=e;for(let r=0;r<10;r++)n=n<<1^(n>>>9)*1335;let s=(e<<10|n)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,Ei(s,r));this.setFunctionModule(8,7,Ei(s,6)),this.setFunctionModule(8,8,Ei(s,7)),this.setFunctionModule(7,8,Ei(s,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,Ei(s,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,Ei(s,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,Ei(s,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let n=0;n<12;n++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let n=0;n<18;n++){let s=Ei(e,n),r=this.size-11+n%3,o=Math.floor(n/3);this.setFunctionModule(r,o,s),this.setFunctionModule(o,r,s)}}drawFinderPattern(t,e){for(let n=-4;n<=4;n++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(n)),o=t+s,a=e+n;o>=0&&o<this.size&&a>=0&&a<this.size&&this.setFunctionModule(o,a,r!==2&&r!==4,Es.Position)}}drawAlignmentPattern(t,e){for(let n=-2;n<=2;n++)for(let s=-2;s<=2;s++)this.setFunctionModule(t+s,e+n,Math.max(Math.abs(s),Math.abs(n))!==1,Es.Alignment)}setFunctionModule(t,e,n,s=Es.Function){this.modules[e][t]=n,this.types[e][t]=s}addEccAndInterleave(t){let e=this.version,n=this.ecc;if(t.length!==ql(e,n))throw new RangeError("Invalid argument");let s=hd[n[0]][e],r=cd[n[0]][e],o=Math.floor(Nh(e)/8),a=s-o%s,l=Math.floor(o/s),c=[],h=Ex(r);for(let d=0,f=0;d<s;d++){let _=t.slice(f,f+l-r+(d<a?0:1));f+=_.length;let g=Cx(_,h);d<a&&_.push(0),c.push(_.concat(g))}let u=[];for(let d=0;d<c[0].length;d++)c.forEach((f,_)=>{(d!==l-r||_>=a)&&u.push(f[d])});return u}drawCodewords(t){if(t.length!==Math.floor(Nh(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let o=n-r,l=(n+1&2)===0?this.size-1-s:s;!this.types[l][o]&&e<t.length*8&&(this.modules[l][o]=Ei(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let n=0;n<this.size;n++){let s;switch(t){case 0:s=(n+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=n%3===0;break;case 3:s=(n+e)%3===0;break;case 4:s=(Math.floor(n/3)+Math.floor(e/2))%2===0;break;case 5:s=n*e%2+n*e%3===0;break;case 6:s=(n*e%2+n*e%3)%2===0;break;case 7:s=((n+e)%2+n*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][n]&&s&&(this.modules[e][n]=!this.modules[e][n])}}getPenaltyScore(){let t=0;for(let r=0;r<this.size;r++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[r][c]===o?(a++,a===5?t+=rd:a>5&&t++):(this.finderPenaltyAddHistory(a,l),o||(t+=this.finderPenaltyCountPatterns(l)*Xl),o=this.modules[r][c],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,l)*Xl}for(let r=0;r<this.size;r++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][r]===o?(a++,a===5?t+=rd:a>5&&t++):(this.finderPenaltyAddHistory(a,l),o||(t+=this.finderPenaltyCountPatterns(l)*Xl),o=this.modules[c][r],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,l)*Xl}for(let r=0;r<this.size-1;r++)for(let o=0;o<this.size-1;o++){let a=this.modules[r][o];a===this.modules[r][o+1]&&a===this.modules[r+1][o]&&a===this.modules[r+1][o+1]&&(t+=_x)}let e=0;for(let r of this.modules)e=r.reduce((o,a)=>o+(a?1:0),e);let n=this.size*this.size,s=Math.ceil(Math.abs(e*20-n*10)/n)-1;return t+=s*xx,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,n=[6];for(let s=this.size-7;n.length<t;s-=e)n.splice(1,0,s);return n}}finderPenaltyCountPatterns(t){let e=t[1],n=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(n&&t[0]>=e*4&&t[6]>=e?1:0)+(n&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,n){return t&&(this.finderPenaltyAddHistory(e,n),e=0),e+=this.size,this.finderPenaltyAddHistory(e,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function Ci(i,t,e){if(t<0||t>31||i>>>t)throw new RangeError("Value out of range");for(let n=t-1;n>=0;n--)e.push(i>>>n&1)}function Ei(i,t){return(i>>>t&1)!==0}var Mo=class{constructor(t,e,n){if(this.mode=t,this.numChars=e,this.bitData=n,e<0)throw new RangeError("Invalid argument");this.bitData=n.slice()}getData(){return this.bitData.slice()}},yx=[1,10,12,14],vx=[2,9,11,13],Mx=[4,8,16,16];function ud(i,t){return i[Math.floor((t+7)/17)+1]}function fd(i){let t=[];for(let e of i)Ci(e,8,t);return new Mo(Mx,i.length,t)}function bx(i){if(!dd(i))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<i.length;){let n=Math.min(i.length-e,3);Ci(Number.parseInt(i.substring(e,e+n),10),n*3+1,t),e+=n}return new Mo(yx,i.length,t)}function Sx(i){if(!pd(i))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=i.length;e+=2){let n=Dh.indexOf(i.charAt(e))*45;n+=Dh.indexOf(i.charAt(e+1)),Ci(n,11,t)}return e<i.length&&Ci(Dh.indexOf(i.charAt(e)),6,t),new Mo(vx,i.length,t)}function Tx(i){return i===""?[]:dd(i)?[bx(i)]:pd(i)?[Sx(i)]:[fd(Ax(i))]}function dd(i){return mx.test(i)}function pd(i){return gx.test(i)}function wx(i,t){let e=0;for(let n of i){let s=ud(n.mode,t);if(n.numChars>=1<<s)return Number.POSITIVE_INFINITY;e+=4+s+n.bitData.length}return e}function Ax(i){i=encodeURI(i);let t=[];for(let e=0;e<i.length;e++)i.charAt(e)!=="%"?t.push(i.charCodeAt(e)):(t.push(Number.parseInt(i.substring(e+1,e+3),16)),e+=2);return t}function Nh(i){if(i<Bh||i>Oh)throw new RangeError("Version number out of range");let t=(16*i+128)*i+64;if(i>=2){let e=Math.floor(i/7)+2;t-=(25*e-10)*e-55,i>=7&&(t-=36)}return t}function ql(i,t){return Math.floor(Nh(i)/8)-cd[t[0]][i]*hd[t[0]][i]}function Ex(i){if(i<1||i>255)throw new RangeError("Degree out of range");let t=[];for(let n=0;n<i-1;n++)t.push(0);t.push(1);let e=1;for(let n=0;n<i;n++){for(let s=0;s<t.length;s++)t[s]=Fh(t[s],e),s+1<t.length&&(t[s]^=t[s+1]);e=Fh(e,2)}return t}function Cx(i,t){let e=t.map(n=>0);for(let n of i){let s=n^e.shift();e.push(0),t.forEach((r,o)=>e[o]^=Fh(r,s))}return e}function Fh(i,t){if(i>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let n=7;n>=0;n--)e=e<<1^(e>>>7)*285,e^=(t>>>n&1)*i;return e}function Rx(i,t,e=1,n=40,s=-1,r=!0){if(!(Bh<=e&&e<=n&&n<=Oh)||s<-1||s>7)throw new RangeError("Invalid value");let o,a;for(o=e;;o++){let u=ql(o,t)*8,d=wx(i,o);if(d<=u){a=d;break}if(o>=n)throw new RangeError("Data too long")}for(let u of[od,ad,ld])r&&a<=ql(o,u)*8&&(t=u);let l=[];for(let u of i){Ci(u.mode[0],4,l),Ci(u.numChars,ud(u.mode,o),l);for(let d of u.getData())l.push(d)}let c=ql(o,t)*8;Ci(0,Math.min(4,c-l.length),l),Ci(0,(8-l.length%8)%8,l);for(let u=236;l.length<c;u^=253)Ci(u,8,l);let h=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((u,d)=>h[d>>>3]|=u<<7-(d&7)),new Uh(o,t,h,s)}function md(i,t){let{ecc:e="L",boostEcc:n=!1,minVersion:s=1,maxVersion:r=40,maskPattern:o=-1,border:a=1}=t||{},l=typeof i=="string"?Tx(i):Array.isArray(i)?[fd(i)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof i}`);let c=Rx(l,px[e],s,r,o,n),h=Ix({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},a);return t?.invert&&(h.data=h.data.map(u=>u.map(d=>!d))),t?.onEncoded?.(h),h}function Ix(i,t=1){if(!t)return i;let{size:e}=i,n=e+t*2;i.size=n,i.data.forEach(r=>{for(let o=0;o<t;o++)r.unshift(!1),r.push(!1)});for(let r=0;r<t;r++)i.data.unshift(Array.from({length:n},o=>!1)),i.data.push(Array.from({length:n},o=>!1));let s=Es.Border;i.types.forEach(r=>{for(let o=0;o<t;o++)r.unshift(s),r.push(s)});for(let r=0;r<t;r++)i.types.unshift(Array.from({length:n},o=>s)),i.types.push(Array.from({length:n},o=>s));return i}var Gn="#070b14",Cs="#fff3d6",je="#ff5c21",Ji="#44f6e4",ei='"Arial Black",Arial,sans-serif',ni='"Grain Sans","Microsoft YaHei",sans-serif',gd=i=>Math.max(0,Math.trunc(Number(i)||0)).toLocaleString("en-US"),zh=Math.PI*2;function _d({picture:i,title:t,index:e,points:n,best:s,counters:r,grade:o,url:a}){let l=document.createElement("canvas"),c=l.width=1080,h=l.height=1440,u=l.getContext("2d",{alpha:!1});function d(J,...nt){u.beginPath();for(let ct=0;ct<nt.length;ct+=2)u.lineTo(nt[ct],nt[ct+1]);u.closePath(),u.fillStyle=J,u.fill()}function f(J,nt,ct,wt,It){u.fillStyle=J,u.fillRect(nt,ct,wt,It)}function _(J,nt,ct,wt,...It){let Ct=u.createLinearGradient(J,nt,ct,wt);return It.forEach((q,K)=>Ct.addColorStop(K/(It.length-1),q)),Ct}function g(J,nt,ct,wt,It,Ct){u.beginPath(),u.moveTo(ct,wt),u.lineTo(It,Ct),u.lineWidth=nt,u.strokeStyle=J,u.stroke()}function m(J,nt,ct,wt,It,Ct=1050,q=ni,K=0,dt=!1,Lt=0){u.save(),u.translate(nt,ct),u.transform(1,0,-K,1,0,0),u.font="900 "+wt+"px "+q,u.textAlign=dt?"center":"left",u.fillStyle=It,Lt&&(u.strokeStyle=It,u.lineWidth=Lt,u.lineJoin="round",u.strokeText(J,0,0,Ct)),u.fillText(J,0,0,Ct),u.restore()}function p(J,nt,ct,wt,It,Ct,q){let K=It*.46;for(let dt=0;dt<ct;dt++,J+=wt+Ct)d(q,J,nt,J+wt,nt,J+wt-K,nt+It,J-K,nt+It)}function x(J,nt,ct,wt){let It=[];for(let Ct=0;Ct<10;Ct++){let q=Ct*zh/10-Math.PI/2,K=ct*(Ct%2?.46:1);It.push(J+Math.cos(q)*K,nt+Math.sin(q)*K)}d(wt,...It)}f(Gn,0,0,c,h);let v=Math.max(c/i.width,860/i.height),y=c/v,E=860/v;u.imageSmoothingQuality="high",u.drawImage(i,(i.width-y)/2,(i.height-E)/2,y,E,0,65,c,860);let A=u.createRadialGradient(540,444,224,540,444,664);A.addColorStop(0,"#02061400"),A.addColorStop(1,"#010612b8"),f(A,0,65,c,860),f(_(0,561,0,904,"#06091200","#06091280","#060912fa"),0,561,c,363);for(let J of[0,1]){u.save(),J&&(u.translate(c,0),u.scale(-1,1));let nt=J?Ji:je;u.fillStyle=nt,u.globalAlpha=.59,u.beginPath();for(let ct=0;ct<15;ct++)for(let wt=0;wt<66;wt++){let It=4+ct*12,Ct=135+wt*12+ct%2*6,q=(1-ct/15)*Math.max(.1,3.8-Math.abs(Ct-503)*.007);u.moveTo(It+q,Ct),u.arc(It,Ct,q,0,zh)}u.fill();for(let[ct,wt,It]of[[276,212,16],[318,135,5],[551,178,9],[614,264,18],[668,137,6]]){let Ct=ct+(454-ct)*wt/502;d(nt,0,ct,wt,Ct,0,ct+It)}u.restore()}d(Gn,0,0,c,0,c,129,0,177),d(je,0,163,c,121,c,128,0,179),d(Ji,805,141,1080,130,1080,134,804,145),u.save(),u.translate(110,86),u.transform(1,0,-.17,1,0,0),u.beginPath(),u.arc(0,0,45,.08*Math.PI,1.82*Math.PI),u.strokeStyle=je,u.lineWidth=13,u.stroke(),d(Cs,-1,-34,23,-34,5,-8,29,-8,-15,39,-5,7,-28,7),f(Gn,-57,-17,19,9),f(Gn,-60,4,21,9),f(je,-79,-17,30,7),f(je,-66,4,17,7),u.restore(),m("\u4E0B\u73ED\u62F3\u9986",178,119,84,"#902000",370,ni,.15,!1,3),m("\u4E0B\u73ED\u62F3\u9986",175,113,84,Cs,370,ni,.15,!1,2),m("CLOCK",553,72,42,je,175,ei,.19,!1,1),m("OUT",549,112,46,je,156,ei,.19,!1,1),p(670,80,3,8,30,6,je),m("\u62F3\u8D5B\u6218\u62A5",789,88,45,Ji,227,ni,.12),p(803,100,14,10,7,5,"#207479");let C=String(e+1).padStart(2,"0");u.save(),u.translate(60,839),u.rotate(-.045),d(Ji,3,-153,208,-153,193,-105,-11,-105),m("\u7B2C "+C+" \u5173",19,-117,34,Gn,157,ni,.12),p(221,-153,3,12,48,8,Ji),m("VS",-10,0,87,je,122,ei,.21,!1,4),m(t,144,6,104,"#1a3342",480,ni,.15,!1,3),m(t,140,0,104,Cs,480,ni,.15,!1,2),u.restore(),d(Gn,0,912,c,842,c,h,0,h),d(_(0,0,960,0,je,"#ff8d37",je),0,898,c,827,c,842,0,916),d(Cs,0,923,670,877,0,930),u.save(),u.translate(867,763),u.rotate(.11);function w(J,nt){let ct=[];for(let wt=0;wt<8;wt++){let It=(wt+.5)*zh/8;ct.push(J*Math.cos(It),J*Math.sin(It))}d(nt,...ct)}let M=o==="S",b=o==="B"?Ji:je;u.save(),u.translate(4,13),w(158,"#01030adc"),u.restore(),w(160,Gn),w(154,b),w(143,Gn),w(136,b),w(134,Gn),m("R A N K",-2,-77,28,b,162,ei,.1,!0,1);let I=_(0,-126,0,5,M?"#ffffb6":Cs,M?"#ffba26":b,M?je:b);m(o,-3,71,178,b,165,ei,.14,!0,6),m(o,-7,64,178,I,165,ei,.14,!0,3);let D=M?3:o==="A"?2:1;for(let J=0;J<D;J++)x(40*(J-(D-1)/2),99,15,M?"#ffc349":b);u.restore(),m("\u672C\u573A\u5F97\u5206",62,1016,38,Cs,195,ni,.08),g("#36424f",2,251,1002,666,1002),p(632,993,3,9,18,6,Ji);let O=gd(n),k=_(0,-135,0,18,"#ffb542","#ff8629","#ff5617");m(O,52,1181,176,"#722313",583,ei,.15,!1,5),m(O,49,1174,176,k,583,ei,.15,!1,4),g("#36424f",2,63,1229,666,1229);function W(J,nt,ct,wt){m(gd(nt),J,1331,91,Ji,112,ei,.12,!1,2),m(ct,J+130,1297,32,Cs,134,ni),m(wt,J+130,1331,23,"#93a7b5",137,ei)}W(60,s,"\u6700\u9AD8\u8FDE\u51FB","COMBO"),W(383,r,"\u6210\u529F\u53CD\u51FB","COUNTER"),g("#36424f",3,357,1265,357,1334),g("#3f4953",2,62,1385,638,1385),p(637,1374,23,11,22,6,je),d(je,0,1374,61,1374,50,1396,0,1396);let V=md(String(a),{ecc:"M",border:4}),j=Math.floor(278/V.size),X=868-Math.floor(V.size*j/2),ot=1117-Math.floor(V.size*j/2);f("#fff9e9",722,971,292,292),f(je,722,1263,292,78),m("\u626B\u7801\u6765\u6218",834,1317,40,Gn,177,ni,.09,!0,1);for(let J=937;J<=961;J+=24)d(Gn,J,1287,J+14,1287,J+28,1302,J+14,1317,J,1317,J+14,1302);return V.data.forEach((J,nt)=>J.forEach((ct,wt)=>{ct&&f("#060b13",X+wt*j,ot+nt*j,j,j)})),l}var Ot=i=>document.querySelector(i),ue=(i,t)=>{let e=Ot(i);e.textContent!==String(t)&&(e.textContent=t)},wo=Ot("#game"),ji=Ot("#ring"),Le=Ot("#sheet"),cn=new Wl,hn=new Po,Mr=new Audio("art/overtime.mp3");Mr.loop=!0;Mr.volume=.19;var yr=0,yd=1,kh=-10;function vd(i){!N||N.over||Le.open||N.time-kh<.69&&N.running||(si(),kh=N.time,yr=.44,yd=i,hn.cancelTouch(),In(),cn.play("dodge",.85,i*.7))}var Md="clockout-v1",bd={stage:0,glove:0,muted:!1,marks:Array(18).fill(0),best:Array(18).fill(0),endless:0,memo:"",memoOn:!0,job:null,cursors:{}},Ft=bd;try{let i=JSON.parse(localStorage.getItem(Md));i&&i.best?.length===18&&i.marks?.length===18&&(Ft={...bd,...i})}catch{}var Rs=()=>{try{localStorage.setItem(Md,JSON.stringify(Ft))}catch{We("\u5B58\u6863\u4E0D\u53EF\u7528\uFF0C\u6210\u7EE9\u4EC5\u672C\u6B21\u6709\u6548")}},br=()=>Ft.marks.filter(Boolean).length,jl=i=>String(i+1).padStart(2,"0"),Px="https://jevonscode.github.io/clockout-club/",Yt,N,Fe="idle",Be=new Map,bo=!1,ln=[],Is=-1,Ri="",Xh="",qh,Vh,So,Sr,xd,vr=0,Yl=!1;var Tr=0,Xe=!1,$l=0;var Kl=0,wr=0,Zl=!1,Ql=new URLSearchParams(location.search),To=ce(Number(Ql.get("score"))||0,0,99999999);function We(i,t=1450){clearTimeout(xd),ue("#toast",i),xd=setTimeout(()=>ue("#toast",""),t)}function Sd(){cn.mute(Ft.muted),Ot("#sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z '+(Ft.muted?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8M19 5q7 7 0 14")+'"/></svg>',Ot("#sound").setAttribute("aria-pressed",String(!Ft.muted))}function si(){cn.unlock(),Mr.paused&&!Ft.muted&&Mr.play().catch(()=>{})}var oe=(i,t,e="",n="")=>'<button id="'+i+'" class="'+e+'" '+n+">"+t+"</button>",ii=(...i)=>'<div class="row">'+i.join("")+"</div>";function Ps(i,t,e){Le.dataset.view=i,Ri=i,Ar(),ln=[],ue("#hold",""),We(""),Le.innerHTML=oe("close","\xD7","",'aria-label="\u5173\u95ED"')+"<h2>"+t+"</h2>"+e,Le.open||Le.showModal(),Le.scrollTop=0}function Jl(){if((Ri==="jobs"||Ri==="memo")&&!Ft.job&&(Ft.memo?Ft.job=N.choice.job.id:Cr(Ft,N.choice),Rs()),Ri==="share"&&Xh==="result"){Wh();return}if(Ri==="result"){$i(N.i,Xe);return}if(Fe==="end"){Wh();return}Ri="",Le.close(),wr=performance.now()}function $i(i,t=!1,e=0){Le.open&&Le.close(),(!t||!e)&&($l=0),yr=0,kh=-10,Xe=t,Tr=e,Ri="",Xh="",Fe="idle",ln=[],Ar(),Is=-1,N=new Fl(i,Ft.glove,Tr,t,e?N.health:3),t||(Ft.stage=i),Sr=Bl[N.i][0];let n=sc(Ft);(Ft.job||Yt.rival)&&!(Ft.memo&&Ft.memoOn)&&Cr(Ft,n),Rs(),Gh(n,!0),wo.style.setProperty("--accent",N.trial.color),wo.classList.remove("bonus"),qh=Yt.picture(),Zl=!1,vr=0,Ot("#flash").style.opacity=0,Kl=0,ue("#enemy",Sr),ue("#round",t?"\u221E "+(e+1):"R "+jl(i)),ue("#ko",""),ue("#warning",""),ue("#hold",""),ue("#tip",t?"\u4E09\u683C\u4F53\u529B \xB7 \u6321\u4F4F\u653B\u51FB\u6216\u4E0B\u6ED1\u95EA\u907F":To&&i===Number(Ql.get("round"))-1?"\u597D\u53CB\u6311\u6218 \xB7 \u8D85\u8FC7 "+To+" \u5206":i?Bl[N.i][2]:"\u5355\u6307\u76F4\u62F3\u3000\u53CC\u6307\u683C\u6321\u3000\u4E0A\u5212\u52FE\u62F3"),Ot("#float").replaceChildren(),We(""),Ii(),t&&e&&(Fe="fight",N.begin(),Ii()),wr=performance.now()}var He;function Gh(i,t=!1){let e=Ft.memoOn&&Ft.memo;N.line=e||i.line,N.choice=i,N.reply=e?"\u70E6\u5FC3\u4E8B\u5DF2\u6253\u98DE":i.job.reply,ue("#note",(e?"\u624B\u5199":i.job.name)+" \xB7 "+N.line+" \u2197"),t?Yt.set(N,N.line):Yt.label(N.line)}function Hh(){for(let i of Le.querySelectorAll("[data-job]"))i.setAttribute("aria-pressed",i.dataset.job===He.job.id);ue("#quote",He.line),ue("#retort","\u6253\u98DE\u5B83  /  "+He.job.reply)}function Yh(){He=N.choice,Ps("jobs","\u4ECA\u5929\u5E72\u54EA\u884C\uFF1F",'<div class="stamp">\u4E0B\u73ED\u62F3\u9986\u3000/\u3000CLOCK OUT</div><div class="slip"><div><strong id="quote" aria-live="polite"></strong><span id="retort"></span></div>'+oe("reroll","\u6362\u4E00\u53E5")+'</div><div class="jobs">'+Co.map(i=>oe("job-"+i.id,i.name,"",'data-job="'+i.id+'"')).join("")+"</div><p>\u6BCF\u573A\u6362\u4E00\u53E5\uFF0C\u804C\u4E1A\u548C\u4FBF\u7B7E\u53EA\u5B58\u5728\u672C\u673A\u3002</p>"+ii(oe("write",Ft.memo?"\u7528\u624B\u5199\u4FBF\u7B7E":"\u81EA\u5DF1\u5199"),oe("pick","\u8D34\u4E0A\u5F00\u6253","primary"))),Hh()}function Lx(){Ps("memo","\u4ECA\u5929\u60F3\u6253\u98DE\u4EC0\u4E48\uFF1F",'<p>\u5199\u5728\u5B83\u80F8\u524D\uFF0C\u51E0\u62F3\u5C31\u6253\u98DE\u3002\u6700\u591A\u516B\u4E2A\u5B57\uFF0C\u53EA\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u3002\u5206\u4EAB\u6D77\u62A5\u4E0D\u4F1A\u5E26\u4E0A\u4F60\u5199\u7684\u5185\u5BB9\u3002</p><input id="memo" maxlength="8" placeholder="'+He.line+'">'+ii(oe("noteEdit","\u9009\u804C\u4E1A"),oe("clear","\u91CD\u5199"),oe("saveNote","\u8D34\u4E0A\u53BB","primary"))),Ot("#memo").value=Ft.memo,Ot("#memo").focus(),Ot("#memo").select()}function tc(){let i=br();Ps("menu","\u62F3\u9986\u4F11\u606F\u533A","<small>\u5DF2\u51FB\u7834 "+i+" / 18\u3000\xB7\u3000\u65E0\u5C3D\u7EAA\u5F55 "+Ft.endless+"</small>"+ii(oe("resume","\u56DE\u5230\u62F3\u53F0","primary"),oe("help","\u62DB\u5F0F\u8868"),oe("share","\u5206\u4EAB"))+ii(oe("noteEdit","\u804C\u4E1A\u4FBF\u7B7E"),oe("closet","\u6362\u62F3\u5957"),oe("endless","\u65E0\u5C3D\u64C2\u53F0"))+Zf.map((t,e)=>"<h3>0"+(e+1)+"\u3000"+t+'</h3><div class="grid">'+Bl.slice(e*6,e*6+6).map(([n],s)=>{let r=e*6+s;return oe("stage"+r,"<small>"+jl(r)+"\u3000"+Ol(Ft.marks[r])+"</small>"+n+"<small>"+(Ft.best[r]||"\u6311\u6218")+"</small>",N.i===r?"chosen":"",'data-stage="'+(r+1)+'"')}).join("")+"</div>").join(""))}function Dx(){Ps("closet","\u66F4\u8863\u5BA4","<p>\u51FB\u7834\u4E0D\u540C\u5BF9\u624B\uFF0C\u89E3\u9501\u5E26\u4E13\u5C5E\u6548\u679C\u7684\u62F3\u5957\u3002\u6362\u62F3\u5957\u540E\u4F1A\u91CD\u65B0\u5F00\u59CB\u8FD9\u4E00\u573A\u3002</p>"+Ti.map(({name:i,desc:t,cost:e,c:n},s)=>'<div class="row">'+oe("glove"+s,'<span style="display:inline-block;background:#'+n.toString(16).padStart(6,"0")+';width:18px;height:18px;border-radius:6px"></span>'+i+" <small>"+(e>br()?"\u51FB\u7834 "+e+" \u79CD\u5BF9\u624B\u89E3\u9501":t)+"</small>",s===Ft.glove?"chosen":"",e>br()?"disabled":"")+"</div>").join("")+ii(oe("back","\u8FD4\u56DE")))}function Ux(){Ps("help","\u51FA\u62F3\u6709\u8BB2\u7A76","<p>\u53CC\u6307\u540C\u65F6\u8F7B\u70B9\u62F3\u53F0\uFF0C\u7ACB\u5373\u683C\u6321\u3002\u6309\u4F4F\u5DE6\u4E0B\u89D2\u6309\u94AE\u53EF\u4EE5\u6301\u7EED\u9632\u5B88\u3002\u53CC\u6307\u4E00\u8D77\u6ED1\u52A8\u80FD\u540C\u65F6\u51FA\u62F3\uFF0C\u957F\u6309\u540E\u677E\u5F00\u80FD\u6253\u53CC\u91CD\u62F3\u3002\u4E5F\u53EF\u4EE5\u4E00\u624B\u84C4\u529B\u3001\u4E00\u624B\u6253\u3002\u7784\u51C6\u673A\u5934\u6216\u673A\u8EAB\uFF0C\u70B9\u6309\u76F4\u62F3\uFF0C\u6A2A\u6ED1\u6446\u62F3\uFF0C\u4E0A\u5212\u4E0A\u52FE\u62F3\u3002\u6309\u4F4F\u84C4\u529B\u518D\u677E\u5F00\u6253\u91CD\u62F3\uFF0C\u6253\u5230\u7A7A\u5904\u4F1A\u65AD\u8FDE\u3002\u6012\u6C14\u6EE1\u65F6\u6309\u4E0B\u73ED\u62F3\u3002</p><p>\u4E0A\u52FE\u548C\u91CD\u62F3\u53EF\u7834\u9632\u3002\u7EA2\u6761\u51FA\u73B0\u65F6\u53CC\u6307\u683C\u6321\uFF0C\u6216\u5411\u4E0B\u6ED1\u95EA\u907F\u3002\u9632\u4F4F\u540E\u9A6C\u4E0A\u8FD8\u51FB\uFF0C\u666E\u901A\u573A\u56DE 8 \u70B9\u8840\u3002\u8840\u91CF\u5F52\u96F6\u5C31\u8F93\u3002\u7B2C\u4E09\u573A\u8D77\u8FDE\u7EED\u76F4\u62F3\u4F1A\u88AB\u770B\u7A7F\uFF0C\u522B\u5FD8\u4E86\u6362\u62DB\u3002\u65E0\u5C3D\u64C2\u53F0\u53EA\u6709\u4E09\u683C\uFF0C\u8DE8\u573A\u4FDD\u7559\uFF0C\u4E0D\u80FD\u56DE\u8840\u3002</p><p>\u4ECE\u9053\u5177\u4E0A\u8D77\u624B\uFF0C\u6A2A\u626B\u9000\u56DE\u52A0\u73ED\u5355\u3001\u62A2\u91D1\u5DE5\u724C\uFF0C\u4E0A\u6311\u5496\u5561\u80FD\u56DE\u8840\uFF0C\u907F\u5F00\u7EA2\u95F9\u949F\u3002\u4E24\u624B\u5728 0.45 \u79D2\u5185\u90FD\u6253\u4E2D\uFF0C\u989D\u5916\u52A0 2000 \u5206\u3002\u952E\u76D8 Z / X \u5904\u7406\u5DE6 / \u53F3\u9053\u5177\u3002</p><p>\u51FB\u5012\u5F97\u4E00\u661F\u3002\u8FBE\u6210\u8FDE\u51FB\u76EE\u6807\u3001\u6309\u987A\u5E8F\u5B8C\u6210\u672C\u5173\u62DB\u5F0F\u5404\u52A0\u4E00\u661F\u3002\u5B8C\u6210\u62DB\u5F0F\u8FD8\u80FD\u52A0 1500 \u5206\u3001\u6655\u4F4F\u5BF9\u624B\u3001\u5145\u6EE1\u6012\u6C14\u3002\u5F53\u524D\u76EE\u6807\u4E3A "+(6+N.act*3)+" \u8FDE\u51FB\u3001"+N.task[0]+"\u3002</p><p>\u952E\u76D8 A / D \u76F4\u62F3\uFF0CQ / E \u6446\u62F3\uFF0CW \u4E0A\u52FE\uFF0C\u957F\u6309 F \u84C4\u529B\uFF0CS \u683C\u6321\uFF0C\u5DE6\u53F3\u952E\u95EA\u907F\uFF0C\u7A7A\u683C\u4E0B\u73ED\u62F3\u3002Esc \u6682\u505C\u3002</p>"+ii(oe("back","\u8FD4\u56DE"),oe("resume","\u5F00\u6253","primary")))}function Nx(){Fe="end",Ii(),$l+=N.points;let i=br();Xe?Ft.endless=Math.max(Ft.endless,$l):N.lost||(Ft.best[N.i]=Math.max(N.points,Ft.best[N.i]),Ft.marks[N.i]=Math.max(N.grade,Ft.marks[N.i])),N.reward=Ti.find(t=>t.cost>i&&t.cost<=br()),Rs(),Wh()}function Wh(){let i=N.lost,t=i?Xe?"\u6536\u5DE5 \xB7 \u8FDE\u80DC "+Tr+" \u573A":"\u88AB\u51FB\u5012\u4E86":Xe?"\u65E0\u5C3D \xB7 "+(Tr+1)+" \u8FDE\u80DC":br()===18?"\u5168\u5458\u4E0B\u73ED\uFF01":Sr+" \xB7 \u5DF2\u62C6\u89E3";Ps("result",t,'<div class="final"><b class="rating">'+(i?"0":Ol(N.grade))+"</b><div><small>"+(Xe?"\u8FDE\u7EED\u5F97\u5206":"\u672C\u573A\u5F97\u5206")+'</small><br><b class="big">'+(Xe?$l:N.points).toLocaleString()+"</b></div></div><p>\u6700\u9AD8 "+N.best+" \u8FDE\u51FB\u3000\xB7\u3000\u53CD\u51FB "+N.counters+"\u3000\xB7\u3000\u7834\u9632 "+N.breaks+"<br>"+N.hits+" \u62F3\u3000\xB7\u3000"+N.time.toFixed(1)+" \u79D2\u3000\xB7\u3000\u4E0B\u73ED\u62F3 "+N.supers+" \u6B21<br>\u6328\u6253 "+N.taken+" \u6B21\u3000\xB7\u3000\u683C\u6321 "+N.blocks+" \u6B21\u3000\xB7\u3000\u95EA\u907F "+N.dodges+" \u6B21</p>"+(N.extra.collected?"<small>\u6253\u98DE\u9053\u5177 "+N.extra.collected+"\u3000\xB7\u3000\u53CC\u624B\u6253\u5361 "+N.extra.doubles+"</small>":"")+"<p>"+N.trial.name+"\u3000"+(N.task[1]?"\u2605 \u5B8C\u6210\u3000+1500":N.progress+" / "+N.trial.steps.length)+"</p><small>"+(i?Xe?"\u4F53\u529B\u7528\u5B8C\u4E86 \xB7 \u65E0\u5C3D\u7EAA\u5F55 "+Ft.endless:"\u5BF9\u624B\u8FD8\u5269 "+Math.ceil(N.hp/N.max*100)+"% \u8840\uFF0C\u53CC\u6307\u6321\u4F4F\u518D\u8FD8\u51FB\u80FD\u56DE\u8840\u3002":N.reward?"\u89E3\u9501\u62F3\u5957 \xB7 "+N.reward.name:To&&N.i===Number(Ql.get("round"))-1?N.points>To?"\u8D62\u4E86\u597D\u53CB\u6311\u6218\uFF01":"\u597D\u53CB\u7EAA\u5F55 "+To:N.grade===3?"\u4E09\u9897\u661F\u90FD\u62FF\u5230\u4E86\uFF01":N.best<6+N.act*3?"\u4E0B\u4E2A\u76EE\u6807 \xB7 \u6253\u51FA "+(6+N.act*3)+" \u8FDE\u51FB":"\u8BD5\u8BD5 "+N.task[0])+"</small>"+(i?ii(oe("retry",Xe?"\u518D\u5F00\u4E00\u5C40":"\u6EE1\u8840\u518D\u6218","primary")):ii(oe("retry","\u518D\u6253\u4E00\u6B21"),oe("share","\u5206\u4EAB\u6218\u62A5"),oe("next",Xe?"\u4E0B\u4E00\u6CE2":N.i===17?"\u65E0\u5C3D\u64C2\u53F0":"\u4E0B\u4E00\u573A","primary")))+ii(oe("back","\u62F3\u9986\u83DC\u5355"),oe("closet","\u6362\u62F3\u5957")))}function Fx(){let i=Fe==="end"&&!N.lost;Xh=Ri,So=Px+"?round="+(N.i+1)+(i?"&score="+N.points:""),i&&(Vh=_d({picture:qh,title:Sr,index:N.i,points:N.points,best:N.best,counters:N.counters,grade:Ol(N.grade),url:So}).toDataURL()),Ps("share",i?"\u6218\u62A5\u51FA\u7089":"\u7EA6\u4E00\u573A\u62F3",(i?'<img id="poster" src="'+Vh+'" alt="\u4E0B\u73ED\u62F3\u9986\u4E2A\u4EBA\u6218\u62A5">':"<p>\u628A\u300C"+Sr+"\u300D\u8FD9\u4E00\u573A\u5206\u4EAB\u7ED9\u670B\u53CB\uFF0C\u4E2A\u4EBA\u4FBF\u7B7E\u4E0D\u4F1A\u53D1\u51FA\u53BB\u3002</p>")+ii(oe("copy","\u590D\u5236\u94FE\u63A5","primary"),i?oe("download","\u5B58\u6D77\u62A5"):"",navigator.share?oe("native","\u7CFB\u7EDF\u5206\u4EAB"):""))}Le.addEventListener("cancel",i=>{i.preventDefault(),Jl()});Le.addEventListener("click",async i=>{let t=i.target.closest("button");if(!t)return;si();let e=t.id;if(cn.play("tap",.4),e==="close")Jl();else if(e==="resume")Ri="",Le.close(),wr=performance.now(),Fe==="end"&&$i(N.i);else if(e==="back")tc();else if(e.startsWith("stage"))$i(+t.dataset.stage-1);else if(e==="endless")$i(N.i,!0);else if(e==="next")cn.play("bell"),$i((N.i+1)%18,Xe||N.i===17,Xe?Tr+1:0);else if(e==="retry")$i(N.i,Xe);else if(e==="closet")Dx();else if(e.startsWith("glove"))Ft.glove=+e.slice(5),Rs(),$i(N.i,Xe);else if(e==="help")Ux();else if(e==="noteEdit")Yh();else if(t.dataset.job){let n=ic(t.dataset.job);He=n===N.choice.job?N.choice:sc(Ft,n),Hh()}else if(e==="reroll")He={...He,index:(He.index+1)%He.job.lines.length},He.line=He.job.lines[He.index],Hh();else if(e==="write")Lx();else if(e==="pick")Gh(Cr(Ft,He)),Rs(),Jl();else if(e==="clear")Ot("#memo").value="",Ot("#memo").focus();else if(e==="saveNote")Ft.memo=Ot("#memo").value.trim().slice(0,8),Ft.memoOn=!!Ft.memo,Ft.job=He.job.id,Gh(Ft.memoOn?He:Cr(Ft,He)),Rs(),Jl();else if(e==="share")Fx();else if(e==="download"){let n=document.createElement("a");n.href=Vh,n.download="\u4E0B\u73ED\u62F3\u9986-"+jl(N.i)+".png",n.click()}else if(e==="copy")try{await navigator.clipboard.writeText(So),t.textContent="\u5DF2\u590D\u5236"}catch{Ot("#url")||Le.insertAdjacentHTML("beforeend",'<p>\u957F\u6309\u590D\u5236\u94FE\u63A5</p><input id="url" readonly>'),Ot("#url").value=So,Ot("#url").select()}else if(e==="native")try{await navigator.share({title:"\u4E0B\u73ED\u62F3\u9986",text:"\u6765\u6253\u4E00\u573A\u300C"+Sr+"\u300D"+(Fe==="end"?"\uFF0C\u80FD\u8D85\u8FC7\u6211\u7684 "+N.points+" \u5206\u5417\uFF1F":"\uFF01"),url:So})}catch(n){n.name!=="AbortError"&&Ot("#copy").click()}});var Td=-10;function Ar(){Be.clear(),hn.reset(),In()}function In(i=performance.now()){let t=hn.update(i);bo!==t&&(t&&(Td=N.time),bo=t,Ot("#guard").classList.toggle("on",t),Ot("#guard").setAttribute("aria-pressed",String(t)))}function Ii(){let i=N.hp/N.max,t={stage:N.i+1,hp:N.hp,progress:N.progress,health:N.health,taken:N.taken,collected:N.extra.collected,doubles:N.extra.doubles,max:N.max,charge:N.charge,streak:N.streak,hits:N.hits,counters:N.counters,breaks:N.breaks,blocks:N.blocks,state:Fe,warning:N.warning.toFixed(2),guarding:+N.guarding};for(let a in t)wo.dataset[a]!==String(t[a])&&(wo.dataset[a]=t[a]);ue("#percent",Math.ceil(i*100)+"%"),Ot("#bar u").style.transform="scaleX("+i+")",Ot("#bar").classList.toggle("critical",i<.28),ue("#score b",String(N.points).padStart(5,"0"));let e=Ot("#vital"),n=N.health/N.capacity;(e.getAttribute("aria-valuenow")!==String(N.health)||e.getAttribute("aria-valuemax")!==String(N.capacity))&&(e.setAttribute("aria-valuenow",N.health),e.setAttribute("aria-valuemax",N.capacity),e.classList.toggle("low",n<=.34),e.classList.toggle("endless",Xe),Ot("#vital u").style.transform="scaleX("+n+")",ue("#vital b",Xe?N.health+"/3":N.health)),ue("#round",Xe?"\u221E "+(Tr+1):"R "+jl(N.i)),ue("#armor",N.armor>N.phase?"\u62A4\u7532 "+(N.armor-N.phase)+" / "+N.armor:""),Ot("#super").classList.toggle("full",N.charge>=100),Ot("#super i").style.transform="scaleX("+N.charge/100+")",ue("#super span",N.charge>=100?"GO!":N.charge+"%"),N.streak<2?ue("#combo",""):Ot("#combo b")?.textContent!==String(N.streak)&&(Ot("#combo").innerHTML="<b>"+N.streak+"</b>\u8FDE\u51FB");let s=N.trial.steps[N.progress],r=s==="\u7834"?N.guarding?"\u4E0A\u5212\u7834\u9632":"\u7B49\u5B83\u62B1\u81C2":Ro[s];ue("#trial b",N.trial.name),ue("#trial span",s?r:"\u2605 +1500"),ue("#trial i",N.progress+"/"+N.trial.steps.length);let o=N.warning;Ot("#trial").hidden=o>0||N.perfect>0&&s!=="\u53CD"||N.guarding&&s!=="\u7834",o>0&&!Zl&&(cn.play("alert",.42),Zl=!0),o||(Zl=!1),ue("#warning",o>0?o>.52?"\u53CD\u51FB\uFF01":"\u53CC\u6307\u70B9\u6309\u683C\u6321":N.perfect>0?s==="\u53CD"?"":"\u5FEB\u53CD\u51FB\uFF01":N.guarding?s==="\u7834"?"":"\u4E0A\u5212\u7834\u9632":""),Ot("#warning").style.background=o?"linear-gradient(to right,#f74d20 "+Math.round(o*100)+"%,#791530 0)":"#124956"}function Bx(i,t){let e=document.createElement("div");e.innerHTML="<small>"+(t.sheared?"\u88C5\u7532\u788E\u88C2":t.fault||(t.counter?"\u5B8C\u7F8E\u53CD\u51FB":t.crush?"\u7834\u9632\uFF01":t.deflect?"\u88AB\u6321\u4F4F":Jf[i.kind]))+"</small>\u2212"+t.dmg,e.style.left=ce(50+100*i.x/Yt.view.w+14*i.side,15,85)+"%",e.style.top=ce(46-100*i.y/Yt.view.h,32,63)+"%",Ot("#float").append(e),setTimeout(()=>e.remove(),700)}function Ox(i){if(i.where=Yt.rival.root.position.clone(),i.aim===null){let r=i.x+.48*Yt.lean-i.where.x;i.x=ce(r,-1.2,1.2),i.aim=Math.abs(r)>1.15?0:1-.21*Math.abs(r)}let t=N.extra.strike(N,i.item,i.kind);if(t){i.result=t,We(t.tip,1150),i.item.gone&&(Yt.fx.burst(i.where.clone().set(i.x,i.y,1.2),t.bad?16717633:16767821,.85,!1,i.item.side),cn.play(t.bad?"alert":t.pair?"bell":"counter",.76),Yt.hitstop=.045),Ii();return}let e=N.punch(i.kind,i.side,i.aim,i.hold);if(i.result=e,!e)return;if(e.miss){We("\u6325\u7A7A\u4E86\uFF0C\u7784\u51C6\u673A\u5934",640);return}let n=Yt.tag?.parent===Yt.rival.root,s=Yt.recoil(e,i.x,i.y);n&&Yt.tag.parent!==Yt.rival.root&&!e.ko&&We(N.reply+"\uFF01",1150),e.ult&&We(""),cn.play(e.ko?"ko":e.deflect?"guard":e.counter?"counter":"smack",.49+.67*e.force,i.side*.4),s&&cn.play("break",e.ko?1:.52),e.ko||Bx(i,e),navigator.vibrate&&navigator.userActivation?.hasBeenActive&&matchMedia("(pointer:coarse)").matches&&navigator.vibrate(e.ko?[32,35,57]:e.ult?32:e.force>.5?17:7),Yl=!1,vr=e.ko?.53:e.ult?.33:.12*e.force,e.ko?(Fe="ko",ue("#ko","K.O."),ln=[],Kl=1.76,Ar(),We("")):N.progress===N.trial.steps.length&&!N.bonus?(N.bonus=N.aware=!0,wo.classList.add("bonus"),Yt.slow=.55,cn.play("bell",.6),We("\u6311\u6218\u8FBE\u6210 \xB7 \u4E0B\u73ED\u62F3\u5DF2\u5C31\u7EEA",1300)):e.heal?We("\u9632\u5B88\u53CD\u51FB \xB7 \u56DE\u8840 +"+e.heal,900):N.charge===100&&!N.supers&&!N.aware?(We("\u6012\u6C14\u5DF2\u6EE1 \xB7 \u70B9\u4EAE\u4E0B\u73ED\u62F3",1250),N.aware=!0):N.i===0&&N.hits===3&&We("\u6309\u4F4F\u84C4\u529B\uFF0C\u677E\u5F00\u6253\u91CD\u62F3",1200),Ii()}function Ki(i,t,e=0,n=0,s=0,r=1,o=null){if(!(!N||N.over||Le.open)){if(i==="super"){if(N.charge<100){We("\u8FDE\u7EED\u51FA\u62F3\u6512\u6012\u6C14",900);return}ln=[]}if(hn.cancelTouch(),In(),i!=="super"){let a=ln.filter(l=>l.side===t&&l.kind!=="super");a.length>=2&&ln.splice(ln.indexOf(a[0]),1)}si(),Fe==="idle"&&(Fe="fight",N.begin(),Ii()),Is=t,ln.push({item:o,kind:i,side:t,x:e,y:n,hold:s,aim:r,dur:{jab:.226,hook:.28,up:.298,heavy:.357,super:.44}[i]*(N.g===1?.9:1),t:0})}}function wd(i){return Yt.target(i.clientX,i.clientY)}ji.onpointerdown=i=>{if(Be.size>=2||Le.open||N.over||i.button>0)return;i.preventDefault(),si(),ji.setPointerCapture(i.pointerId);let t=Be.values().next().value;t&&(t.paired=!0);let e={touch:i.pointerType==="touch",paired:!!t,id:i.pointerId,item:Yt.loot.pick(i.clientX,i.clientY),pt:wd(i),x:i.clientX,y:i.clientY,t:i.timeStamp,side:t?-t.side:i.clientX<innerWidth*.48?-1:i.clientX>innerWidth*.52?1:-Is};Be.set(i.pointerId,e),hn.touch(t,e),In(e.t)};function Ad(i){let t=Be.get(i.pointerId);!t?.touch||t.moved||Math.hypot(i.clientX-t.x,i.clientY-t.y)>18&&(t.moved=!0,In(i.timeStamp))}ji.onpointermove=Ad;ji.onpointerup=i=>{let t=Be.get(i.pointerId);if(!t||(Ad(i),In(i.timeStamp),hn.consume(Be)))return;Be.delete(i.pointerId);let e=i.clientX-t.x,n=i.clientY-t.y,s=(i.timeStamp-t.t)/1e3,r=$f(e,n,s,Math.min(innerWidth,innerHeight));if(n>42&&n>Math.abs(e)*1.1&&s<.56){vd(t.x<innerWidth/2?-1:1);return}if(t.item&&!t.item.gone&&(r==="hook"||r==="up"||t.item.type==="A")){Ki(r,t.side,ce(t.pt.x,-1.26,1.26),ce(t.pt.y,-.95,1.05),s,1,t.item);return}let o=wd(i),a=r==="hook"||r==="up"?t.pt.clone().lerp(o,.6):t.pt;if(Math.abs(a.x)>1.84||a.y>1.3||a.y<-2.15){Ki(r,t.side,ce(a.x,-1.5,1.5),ce(a.y,-1.5,1.15),s,0);return}let l=ce(a.x,-.94,.94),c=ce(a.y,-.97,.58);Ki(r,r==="hook"&&!t.paired?-Math.sign(e):t.side,l,c,s,Math.max(.23,1-ce(Math.hypot(a.x-l,a.y-c))))};ji.onpointercancel=ji.onlostpointercapture=i=>{Be.has(i.pointerId)&&(hn.consume(Be)?hn.cancelTouch():Be.delete(i.pointerId),In())};ji.oncontextmenu=i=>i.preventDefault();Ot("#sound").onclick=()=>{Ft.muted=!Ft.muted,Sd(),Ft.muted?Mr.pause():si(),Rs(),cn.play("tap")};Ot("#menu").onclick=()=>{N.over||(si(),tc())};Ot("#note").onclick=()=>{si(),Yh()};Ot("#guard").onpointerdown=i=>{si(),i.currentTarget.setPointerCapture(i.pointerId),hn.buttons.add(i.pointerId),In()};Ot("#guard").onlostpointercapture=Ot("#guard").onpointerup=Ot("#guard").onpointercancel=i=>{hn.buttons.delete(i.pointerId),In()};Ot("#super").onclick=()=>Ki("super",-Is);addEventListener("keydown",i=>{if(!N||i.repeat||i.ctrlKey||i.altKey||i.metaKey)return;if(Le.open){i.key==="Enter"&&!i.isComposing&&i.target.id==="memo"&&Ot("#saveNote").click();return}if(N.over)return;let t=i.code;if(t==="KeyZ"||t==="KeyX"){let e=t==="KeyZ"?-1:1,n=N.extra.lanes.find(s=>s.side===e&&!s.gone);n&&Ki(n.type==="C"?"up":"hook",e,e,0,0,1,n);return}if(t==="Escape"){tc();return}if((t==="ArrowLeft"||t==="ArrowRight")&&vd(t==="ArrowLeft"?-1:1),t==="Space"&&(i.preventDefault(),Ki("super",-Is)),t==="KeyS"&&(si(),hn.buttons.add("key"),In()),t==="KeyF"&&!Be.size&&!N.over&&(si(),Be.set("key",{id:"key",side:-Is,t:performance.now()})),["KeyA","KeyD","KeyW","KeyQ","KeyE"].includes(t)){let e=t==="KeyW"?-Is:["KeyA","KeyQ"].includes(t)?-1:1;Ki(t==="KeyW"?"up":["KeyQ","KeyE"].includes(t)?"hook":"jab",e,e*.37,-.07,0,null)}});addEventListener("keyup",i=>{if(i.code==="KeyS"&&(hn.buttons.delete("key"),In()),i.code==="KeyF"&&Be.has("key")){let t=Be.get("key");Be.delete("key"),Ki("heavy",t.side,0,0,(performance.now()-t.t)*.001,null)}});addEventListener("blur",()=>{Ar(),ln=[]});document.addEventListener("visibilitychange",()=>{wr=performance.now(),document.hidden&&(Ar(),Mr.pause(),Fe==="fight"&&!Le.open&&tc())});addEventListener("resize",()=>Yt?.resize());function Ed(i){if(requestAnimationFrame(Ed),document.hidden||Le.open)return;let t=Math.min(.052,(i-wr)/1e3);if(t<.012)return;wr=i,In(i);let e={"-1":0,1:0},n=[];for(let s of Be.values()){if(hn.pair)continue;let r=(i-s.t)*.001;e[s.side]=ce(r/.65),!(r<=.22)&&(s.began||cn.play("charge",.6,s.side*.4),s.began=!0,n.push((s.side<0?"\u5DE6":"\u53F3")+(r>=.62?"\u91CD\u62F3 \xB7 \u677E\u5F00\uFF01":"\u84C4\u529B "+Math.round(r/.0062)+"%")))}ue("#hold",bo&&!n.length?"\u683C\u6321":n.join("\u3000"));for(let s=0;s<ln.length;){let r=ln[s];if(r.kind==="super"&&Yt.swings.length)break;if(Yt.swings.some(o=>o.kind==="super"||o.side===r.side)){s++;continue}ln.splice(s,1),Yt.swings.push(r),cn.play("whoosh",r.kind==="jab"?.55:.95,r.side*.55)}if(Yt.hitstop<=0){for(let s of Yt.swings)s.t+=t,!s.result&&!N.over&&s.t>=s.dur*.4&&Ox(s);Yt.swings.length&&(Yt.swings=Yt.swings.filter(s=>s.t<s.dur&&!(s.t>s.dur*.77&&ln.some(r=>r.side===s.side||r.kind==="super"))))}if(Fe==="fight"){let s=N.tick(Yt.hitstop>0?0:t,bo,yr>0);s&&(Yt.attack=N.cycle%2===0?1:-1,Yt.sway=s==="stagger"?.41:.15,s==="block"&&hn.consume(Be),s==="block"&&N.time-Td<=.24&&(Yt.slow=.68,N.perfect=1.6,N.charge=Math.min(100,N.charge+12),We("\u6781\u9650\u683C\u6321 \xB7 \u53CD\u51FB\uFF01",720)),cn.play(s==="block"?"guard":s==="dodge"?"dodge":"smack",.8),Yl=s==="stagger",vr=.29,s==="dodge"&&We("\u6F02\u4EAE\u95EA\u907F\uFF01\u53CD\u51FB\u52A0\u6210",730),Yl&&(Ii(),navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate([35,28,55]),N.lost?(Fe="down",Kl=1.2,ln=[],Ar(),ue("#ko","\u5012\u5730"),We(""),Ii()):We("\u8840\u91CF \u2212"+N.damage+(N.health<=N.damage?" \xB7 \u518D\u6328\u4E00\u62F3\u5C31\u5012\uFF01":" \xB7 \u53CC\u6307\u683C\u6321"),1150)))}if((Fe==="ko"||Fe==="down")&&(Kl-=t)<=0){Nx();return}Fe==="fight"&&Ii(),vr*=Math.exp(-t*14),Ot("#flash").style.opacity=vr<.005?0:vr*(matchMedia("(prefers-reduced-motion: reduce)").matches?.26:1),Ot("#flash").style.background=Yl?"#ff2600":"#fff4d2",yr=Math.max(0,yr-t),Yt.lean=yd*Math.sin(Math.PI*yr/.44),Yt.step(t,bo,e),Fe==="ko"&&!N.captured&&Yt.kot>.39&&(qh=Yt.picture(),N.captured=!0)}async function zx(){try{Yt=new Hl(ji),Sd(),await document.fonts.load('900 20px "Grain Sans"');let i=Number(Ql.get("round"));$i(Number.isInteger(i)&&i>0&&i<19?i-1:ce(Ft.stage,0,17)),i&&history.replaceState(null,"",location.pathname),Ot("#boot").hidden=!0,!i&&!Ft.job&&Yh(),requestAnimationFrame(Ed)}catch(i){console.error(i),ue("#boot span","\u65E0\u6CD5\u6253\u5F00\u62F3\u53F0\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u540E\u91CD\u8BD5")}}zx();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
