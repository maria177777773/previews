// Концепция 2 «Комната»: развёртка складывается в комнату вокруг зрителя, по полу вглубь идёт воронка кандидатов из лент.
// Все предметы заданы точкой опоры на экране (sx) и масштабом глубины s: 1 у переднего края, меньше вглубь.
(()=>{'use strict';
const {el,img,chat,SC,otr,mix,vyh,vhvyh,start,scena,hero}=HERO;
const PUTI={chel:["32 -590 6185 607",10.189,"M284 -149Q162 -149 97 -217Q32 -285 32 -414V-573H261V-424Q261 -322 356 -322Q401 -322 442 -348Q482 -374 508 -424L520 -281Q497 -219 434 -184Q372 -149 284 -149ZM485 0V-573H714V0ZM1162 17Q1056 17 973 -21Q890 -59 842 -128Q794 -197 794 -289Q794 -379 840 -447Q887 -515 968 -552Q1048 -590 1148 -590Q1253 -590 1327 -546Q1401 -501 1440 -418Q1480 -336 1480 -224H981V-355H1348L1281 -310Q1277 -349 1261 -376Q1245 -404 1218 -418Q1192 -432 1156 -432Q1115 -432 1086 -416Q1057 -400 1042 -372Q1026 -343 1026 -307Q1026 -256 1048 -221Q1071 -186 1117 -168Q1163 -149 1231 -149Q1293 -149 1354 -164Q1415 -179 1465 -208V-66Q1404 -26 1328 -4Q1253 17 1162 17ZM1658 -573H2299V0H2070V-508L2174 -404H1772L1869 -494Q1875 -435 1878 -390Q1881 -345 1881 -308Q1881 -138 1828 -62Q1774 13 1653 13Q1617 13 1586 6Q1554 -2 1523 -19V-181Q1541 -174 1558 -170Q1576 -167 1590 -167Q1636 -167 1655 -207Q1674 -247 1674 -339Q1674 -385 1670 -444Q1666 -502 1658 -573ZM2751 17Q2640 17 2556 -21Q2472 -59 2425 -128Q2378 -196 2378 -286Q2378 -378 2425 -446Q2472 -515 2556 -552Q2640 -590 2752 -590Q2863 -590 2947 -552Q3031 -515 3078 -446Q3124 -378 3124 -286Q3124 -196 3078 -128Q3031 -59 2947 -21Q2863 17 2751 17ZM2752 -151Q2797 -151 2828 -167Q2860 -183 2876 -214Q2893 -244 2893 -286Q2893 -329 2876 -360Q2860 -390 2828 -406Q2797 -422 2752 -422Q2707 -422 2675 -406Q2643 -390 2626 -360Q2610 -329 2610 -287Q2610 -244 2626 -214Q2643 -183 2675 -167Q2707 -151 2752 -151ZM3190 0 3227 -287 3190 -573H3673Q3756 -573 3806 -534Q3856 -496 3856 -430Q3856 -368 3806 -329Q3755 -290 3666 -281L3680 -316Q3783 -311 3837 -272Q3891 -233 3891 -164Q3891 -89 3835 -44Q3779 0 3686 0ZM3410 -46 3322 -139H3606Q3633 -139 3647 -152Q3661 -164 3661 -186Q3661 -208 3646 -221Q3631 -234 3601 -234H3366V-347H3576Q3601 -347 3614 -359Q3627 -371 3627 -391Q3627 -411 3614 -422Q3602 -434 3578 -434H3323L3410 -527L3444 -287ZM4312 17Q4206 17 4123 -21Q4040 -59 3992 -128Q3944 -197 3944 -289Q3944 -379 3990 -447Q4037 -515 4118 -552Q4198 -590 4298 -590Q4403 -590 4477 -546Q4551 -501 4590 -418Q4630 -336 4630 -224H4131V-355H4498L4431 -310Q4427 -349 4411 -376Q4395 -404 4368 -418Q4342 -432 4306 -432Q4265 -432 4236 -416Q4207 -400 4192 -372Q4176 -343 4176 -307Q4176 -256 4198 -221Q4221 -186 4267 -168Q4313 -149 4381 -149Q4443 -149 4504 -164Q4565 -179 4615 -208V-66Q4554 -26 4478 -4Q4403 17 4312 17ZM4711 0V-573H4940V-176L4874 -199L5178 -573H5416L4913 0ZM5175 0 5016 -278 5191 -395 5431 0ZM5473 0V-573H5699V-127L5654 -142L5924 -573H6217V0H5992V-461L6036 -445L5758 0Z"],anim:["30 -590 6621 755",8.77,"M563 0 536 -204 564 -286 536 -367 563 -573H801L763 -287L801 0ZM614 -286Q602 -195 562 -126Q521 -58 458 -20Q394 17 312 17Q229 17 165 -21Q101 -59 66 -128Q30 -196 30 -286Q30 -378 66 -446Q101 -515 165 -552Q229 -590 312 -590Q394 -590 458 -553Q521 -516 562 -448Q603 -379 614 -286ZM261 -286Q261 -248 276 -219Q292 -190 320 -173Q348 -156 384 -156Q421 -156 455 -173Q489 -190 515 -219Q541 -248 553 -286Q541 -324 515 -354Q489 -383 455 -400Q421 -417 384 -417Q348 -417 320 -400Q292 -383 276 -354Q261 -324 261 -286ZM891 -573H1120V0H891ZM1362 -573H1591V0H1362ZM1023 -379H1447V-209H1023ZM1695 0V-573H1921V-127L1876 -142L2146 -573H2439V0H2214V-461L2258 -445L1980 0ZM2543 0V-573H2888L3044 -128H2986L3139 -573H3484V0H3269V-485H3303L3117 0H2911L2725 -483L2758 -484V0ZM4099 0 4072 -204 4100 -286 4072 -367 4099 -573H4337L4299 -287L4337 0ZM4150 -286Q4138 -195 4098 -126Q4057 -58 3994 -20Q3930 17 3848 17Q3765 17 3701 -21Q3637 -59 3602 -128Q3566 -196 3566 -286Q3566 -378 3602 -446Q3637 -515 3701 -552Q3765 -590 3848 -590Q3930 -590 3994 -553Q4057 -516 4098 -448Q4139 -379 4150 -286ZM3797 -286Q3797 -248 3812 -219Q3828 -190 3856 -173Q3884 -156 3920 -156Q3957 -156 3991 -173Q4025 -190 4051 -219Q4077 -248 4089 -286Q4077 -324 4051 -354Q4025 -383 3991 -400Q3957 -417 3920 -417Q3884 -417 3856 -400Q3828 -383 3812 -354Q3797 -324 3797 -286ZM4601 -494H4830V0H4601ZM4390 -573H5041V-402H4390ZM5455 17Q5344 17 5260 -21Q5176 -59 5129 -128Q5082 -196 5082 -286Q5082 -378 5129 -446Q5176 -515 5260 -552Q5344 -590 5456 -590Q5567 -590 5651 -552Q5735 -515 5782 -446Q5828 -378 5828 -286Q5828 -196 5782 -128Q5735 -59 5651 -21Q5567 17 5455 17ZM5456 -151Q5501 -151 5532 -167Q5564 -183 5580 -214Q5597 -244 5597 -286Q5597 -329 5580 -360Q5564 -390 5532 -406Q5501 -422 5456 -422Q5411 -422 5379 -406Q5347 -390 5330 -360Q5314 -329 5314 -287Q5314 -244 5330 -214Q5347 -183 5379 -167Q5411 -151 5456 -151ZM5908 -573H6137V-420L6128 -394V-219L6137 -168V165H5908ZM6067 -286Q6079 -379 6120 -448Q6160 -516 6224 -553Q6288 -590 6369 -590Q6453 -590 6516 -552Q6580 -515 6616 -446Q6651 -378 6651 -286Q6651 -196 6616 -128Q6580 -59 6516 -21Q6453 17 6369 17Q6287 17 6224 -20Q6160 -58 6120 -126Q6080 -195 6067 -286ZM6420 -286Q6420 -324 6404 -354Q6389 -383 6361 -400Q6333 -417 6297 -417Q6260 -417 6226 -400Q6192 -383 6166 -354Q6141 -324 6129 -286Q6141 -248 6166 -219Q6192 -190 6226 -173Q6260 -156 6297 -156Q6333 -156 6361 -173Q6389 -190 6404 -219Q6420 -248 6420 -286Z"],ofi:["27 -770 6937 935",7.419,"M400 17Q289 17 205 -21Q121 -59 74 -128Q27 -196 27 -286Q27 -378 74 -446Q121 -515 205 -552Q289 -590 401 -590Q512 -590 596 -552Q680 -515 726 -446Q773 -378 773 -286Q773 -196 726 -128Q680 -59 596 -21Q512 17 400 17ZM401 -151Q446 -151 478 -167Q509 -183 526 -214Q542 -244 542 -286Q542 -329 526 -360Q509 -390 478 -406Q446 -422 401 -422Q356 -422 324 -406Q292 -390 276 -360Q259 -329 259 -287Q259 -244 276 -214Q292 -183 324 -167Q356 -151 401 -151ZM1332 165V-129L1347 -157V-421L1332 -448V-770H1557V-448L1542 -421V-157L1557 -129V165ZM1490 -286Q1502 -379 1540 -448Q1578 -516 1640 -553Q1703 -590 1782 -590Q1866 -590 1928 -552Q1990 -515 2024 -446Q2058 -378 2058 -286Q2058 -196 2024 -128Q1989 -59 1927 -21Q1865 17 1782 17Q1702 17 1640 -20Q1579 -58 1540 -126Q1502 -195 1490 -286ZM1827 -286Q1827 -324 1812 -354Q1798 -383 1772 -400Q1746 -417 1710 -417Q1656 -417 1611 -380Q1566 -343 1548 -286Q1566 -230 1611 -193Q1656 -156 1710 -156Q1746 -156 1772 -173Q1798 -190 1812 -219Q1827 -248 1827 -286ZM1399 -286Q1388 -195 1349 -126Q1310 -58 1249 -20Q1188 17 1107 17Q1024 17 962 -21Q900 -59 866 -128Q831 -196 831 -286Q831 -378 866 -446Q900 -515 962 -552Q1024 -590 1107 -590Q1188 -590 1250 -553Q1311 -516 1350 -448Q1389 -379 1399 -286ZM1062 -286Q1062 -248 1076 -219Q1091 -190 1118 -173Q1144 -156 1179 -156Q1233 -156 1278 -193Q1323 -230 1341 -286Q1323 -343 1278 -380Q1233 -417 1179 -417Q1144 -417 1118 -400Q1091 -383 1076 -354Q1062 -324 1062 -286ZM2140 0V-573H2366V-127L2321 -142L2591 -573H2884V0H2659V-461L2703 -445L2425 0ZM3676 -573V-128L3624 -170H3780V135H3583V-51L3625 0H2988V-573H3217V-128L3181 -170H3494L3447 -128V-573ZM3859 0V-573H4085V-127L4040 -142L4310 -573H4603V0H4378V-461L4422 -445L4144 0ZM5218 0 5191 -204 5219 -286 5191 -367 5218 -573H5456L5418 -287L5456 0ZM5269 -286Q5257 -195 5216 -126Q5176 -58 5112 -20Q5049 17 4967 17Q4884 17 4820 -21Q4756 -59 4720 -128Q4685 -196 4685 -286Q4685 -378 4720 -446Q4756 -515 4820 -552Q4884 -590 4967 -590Q5049 -590 5112 -553Q5176 -516 5217 -448Q5258 -379 5269 -286ZM4916 -286Q4916 -248 4932 -219Q4947 -190 4975 -173Q5003 -156 5039 -156Q5076 -156 5110 -173Q5144 -190 5170 -219Q5196 -248 5208 -286Q5196 -324 5170 -354Q5144 -383 5110 -400Q5076 -417 5039 -417Q5003 -417 4975 -400Q4947 -383 4932 -354Q4916 -324 4916 -286ZM5546 -573H5775V0H5546ZM6017 -573H6246V0H6017ZM5678 -379H6102V-209H5678ZM6524 -494H6753V0H6524ZM6313 -573H6964V-402H6313Z"],help:["-14 -590 4678 755",6.196,"M-14 0 248 -319V-261L1 -573H253L404 -386H342L492 -573H743L486 -258L473 -341L758 0H498L336 -199H402L241 0ZM1138 17Q1032 17 949 -21Q866 -59 818 -128Q770 -197 770 -289Q770 -379 816 -447Q863 -515 944 -552Q1024 -590 1124 -590Q1229 -590 1303 -546Q1377 -501 1416 -418Q1456 -336 1456 -224H957V-355H1324L1257 -310Q1253 -349 1237 -376Q1221 -404 1194 -418Q1168 -432 1132 -432Q1091 -432 1062 -416Q1033 -400 1018 -372Q1002 -343 1002 -307Q1002 -256 1024 -221Q1047 -186 1093 -168Q1139 -149 1207 -149Q1269 -149 1330 -164Q1391 -179 1441 -208V-66Q1380 -26 1304 -4Q1229 17 1138 17ZM1634 -573H2275V0H2046V-508L2150 -404H1748L1845 -494Q1851 -435 1854 -390Q1857 -345 1857 -308Q1857 -138 1804 -62Q1750 13 1629 13Q1593 13 1562 6Q1530 -2 1499 -19V-181Q1517 -174 1534 -170Q1552 -167 1566 -167Q1612 -167 1631 -207Q1650 -247 1650 -339Q1650 -385 1646 -444Q1642 -502 1634 -573ZM3075 -573V0H2846V-508L2950 -404H2504L2608 -508V0H2379V-573ZM3522 17Q3416 17 3333 -21Q3250 -59 3202 -128Q3154 -197 3154 -289Q3154 -379 3200 -447Q3247 -515 3328 -552Q3408 -590 3508 -590Q3613 -590 3687 -546Q3761 -501 3800 -418Q3840 -336 3840 -224H3341V-355H3708L3641 -310Q3637 -349 3621 -376Q3605 -404 3578 -418Q3552 -432 3516 -432Q3475 -432 3446 -416Q3417 -400 3402 -372Q3386 -343 3386 -307Q3386 -256 3408 -221Q3431 -186 3477 -168Q3523 -149 3591 -149Q3653 -149 3714 -164Q3775 -179 3825 -208V-66Q3764 -26 3688 -4Q3613 17 3522 17ZM3921 -573H4150V-420L4141 -394V-219L4150 -168V165H3921ZM4080 -286Q4092 -379 4132 -448Q4173 -516 4237 -553Q4301 -590 4382 -590Q4466 -590 4530 -552Q4593 -515 4628 -446Q4664 -378 4664 -286Q4664 -196 4628 -128Q4593 -59 4530 -21Q4466 17 4382 17Q4300 17 4236 -20Q4173 -58 4133 -126Q4093 -195 4080 -286ZM4433 -286Q4433 -324 4418 -354Q4402 -383 4374 -400Q4346 -417 4310 -417Q4273 -417 4239 -400Q4205 -383 4180 -354Q4154 -324 4142 -286Q4154 -248 4180 -219Q4205 -190 4239 -173Q4273 -156 4310 -156Q4346 -156 4374 -173Q4402 -190 4418 -219Q4433 -248 4433 -286Z"],ch1:["45 -1031 4681 1031",4.54,"M368 0V-335Q341 -330 321 -328Q301 -326 278 -326Q171 -326 108 -378Q45 -429 45 -534V-810H224V-573Q224 -523 232 -492Q240 -462 260 -449Q280 -436 314 -436Q325 -436 340 -438Q355 -440 368 -443V-810H547V0ZM672 0V-810H813V-346L1020 -810H1136V0H992V-472L781 0ZM1332 0V-677H1210V-810H1633V-677H1512V0ZM1665 0 1818 -810H2022L2173 0H2008L1981 -171H1862L1834 0ZM1878 -278H1964L1921 -594ZM2258 0V-810H2399V-346L2606 -810H2722V0H2578V-472L2367 0ZM2503 -875Q2432 -875 2389 -915Q2346 -955 2346 -1031H2438Q2438 -994 2452 -976Q2467 -958 2503 -958Q2538 -958 2553 -976Q2568 -995 2568 -1031H2660Q2660 -955 2617 -915Q2574 -875 2503 -875ZM3104 0V-810H3283V-489H3301L3420 -810H3598L3450 -430L3603 0H3419L3301 -353H3283V0ZM3634 0 3787 -810H3991L4142 0H3977L3950 -171H3831L3803 0ZM3847 -278H3933L3890 -594ZM4227 0V-810H4406V-489H4424L4543 -810H4721L4573 -430L4726 0H4542L4424 -353H4406V0Z"],ch2:["45 -810 4161 810",5.137,"M368 0V-335Q341 -330 321 -328Q301 -326 278 -326Q171 -326 108 -378Q45 -429 45 -534V-810H224V-573Q224 -523 232 -492Q240 -462 260 -449Q280 -436 314 -436Q325 -436 340 -438Q355 -440 368 -443V-810H547V0ZM669 0V-810H1033V-688H848V-487H989V-363H848V-121H1035V0ZM1119 0V-810H1495V-677H1298V0ZM1580 0V-810H1944V-688H1759V-487H1900V-363H1759V-121H1946V0ZM2027 0V-810H2238Q2290 -810 2336 -802Q2383 -794 2419 -772Q2455 -749 2476 -708Q2496 -666 2496 -598Q2496 -549 2482 -516Q2467 -482 2440 -462Q2414 -442 2377 -435Q2424 -429 2456 -404Q2488 -380 2504 -339Q2521 -298 2521 -240Q2521 -177 2504 -132Q2488 -86 2457 -57Q2426 -28 2380 -14Q2335 0 2276 0ZM2206 -125H2244Q2303 -125 2326 -155Q2348 -185 2348 -243Q2348 -289 2338 -316Q2328 -343 2305 -356Q2282 -368 2243 -368H2206ZM2206 -486H2241Q2282 -486 2303 -498Q2324 -511 2332 -535Q2339 -559 2339 -593Q2339 -625 2328 -646Q2316 -668 2294 -679Q2271 -690 2237 -690H2206ZM2576 0 2729 -810H2933L3084 0H2919L2892 -171H2773L2745 0ZM2789 -278H2875L2832 -594ZM3166 0V-810H3438Q3511 -810 3558 -782Q3605 -755 3628 -702Q3651 -650 3651 -575Q3651 -481 3620 -432Q3589 -382 3536 -363Q3483 -344 3417 -344H3345V0ZM3345 -469H3405Q3438 -469 3455 -481Q3472 -493 3478 -517Q3483 -541 3483 -578Q3483 -609 3478 -632Q3474 -656 3457 -670Q3440 -684 3404 -684H3345ZM3698 0 3851 -810H4055L4206 0H4041L4014 -171H3895L3867 0ZM3911 -278H3997L3954 -594Z"]};
const svg=(k,c)=>{const [vb,,d]=PUTI[k],e=el('div');e.innerHTML=`<svg viewBox="${vb}" preserveAspectRatio="none"><path fill="${c}" d="${d}"/></svg>`;return e;};
const gr=()=>{const m=el('div','k2-mir'),g=el('div','k2');m.append(g);scena.append(m);return[m,g];};
const dob=(r,e,c)=>{if(c)e.className=c;r.append(e);return e;};
const cl=x=>Math.max(0,Math.min(1,x)),gl01=(x,a,b)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
const zapas=(x,c=1.25)=>x<=0?0:x>=1?1:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);

// ---------- разметка
const [mirA,A]=gr(),holst=dob(scena,el('canvas','k2-lenty')),[mirB,B]=gr();
const pol=dob(A,el('div','k2-pol')),stL=dob(A,el('div','k2-stena k2-l')),stP=dob(A,el('div','k2-stena k2-p'));
const slovo=dob(stL,svg('chel','#fff')),ch1=dob(stP,svg('ch1','#111')),chg=dob(stP,el('div','k2-chg')),ch2=dob(stP,svg('ch2','#d4ff3a'));
const teni=[0,1,2,3].map(()=>dob(A,el('div','k2-ten')));
const lyudi=[['l5',439,527],['l2',464,640]].map(([f,w,h])=>{const e=dob(A,el('div','k2-lyud')),i=img(`v2-${f}.webp`,w,h);e.append(i);return{e,i,a:w/h};});
const krug=dob(A,el('div','k2-krug')),che=dob(A,el('div','k2-lyud')),cheI=img('v2-che.svg',1092,1400);che.append(cheI);
const hr=dob(B,el('div','k2-hr')),hrI=img('v2-hr.webp',880,900);hr.append(hrI);
const ch=dob(B,el('div')),chF=chat(ch,SC.kp);
const ETAPY=[[480,'откликов'],[210,'приглашений'],[96,'записались'],[42,'пришли']];
const et=ETAPY.map(([n,t])=>{const e=dob(B,el('div','k2-et')),b=el('b','','0'),s=el('span','',t);e.append(b,s);return{e,b,s,n,bylo:-1};});
const uzel=dob(B,el('div','k2-uzel'));
const IMENA=[['A','Анна'],['C','Олег'],['B','София'],['A','Вера'],['C','Павел'],['B','Артём'],['A','Иван']];
const kand=IMENA.map(([o,n],i)=>{const e=dob(B,el('div','k2-kand')),b=el('i',o,o);e.append(b,el('span','',n));return{e,o,l:i%3,f:i/IMENA.length};});

// ---------- геометрия
let G=null;const HRV=450/440;
const pos=(e,w,h)=>{e.style.width=w+'px';e.style.height=h+'px';e.style.left=-w/2+'px';e.style.top=-h+'px';};
const tz=s=>G.P-G.P/s;
const razmer=(W,H,mob)=>{
  const Hr=mob?H-Math.max(218,Math.min(W*.53,290)):H, u=Math.min(W/100,Hr/62.5);
  const c=mob?{hy:.17,s0:.5,P:1.5*W,cx:.53,zaz:0}:{hy:.25,s0:.55,P:.92*W,cx:.5,zaz:.208};
  const P=c.P,hy=c.hy*Hr,cx=c.cx*W,yf=Hr-hy,yt=-hy*(mob?1.02:.98),zf=P-P/c.s0,bw=c.zaz*W/c.s0;
  G={W,H,Hr,mob,P,hy,cx,yf,yt,zf,bw,s0:c.s0,u};
  for(const [m,g] of[[mirA,A],[mirB,B]]){g.style.left=cx+'px';g.style.top=hy+'px';}
  scena.style.clipPath=mob?`inset(0 0 ${H-Hr}px 0)`:''; // на узком экране слова лежат ниже комнаты
  // стены
  const HH=yf-yt,zn=P*.2;pol.op=[0,yf];stL.op=[-bw,yt+HH/2];stP.op=[bw,yt+HH/2];
  const stena=(e,x1,znak)=>{const dx=Math.abs(x1)-bw,ugol=Math.atan2(-zf,dx),L0=Math.hypot(dx,zf),L=L0*(zn-zf)/-zf;
    e.style.width=L+'px';e.style.height=HH+'px';e.style.top=yt+'px';if(znak<0)e.style.right=bw+'px';else e.style.left=bw+'px';return{ugol,L0,L,dx};};
  G.l=stena(stL,-cx,-1);G.p=stena(stP,W-cx,1);
  const vst=(e,l,t,w,h)=>{Object.assign(e.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px'});};
  {const {L,L0}=G.l,w=L0*(mob?.86:.85),h=w/PUTI.chel[1]*(mob?1.5:1.42);vst(slovo,L-L0*.05-w,HH*(mob?.13:.135),w,h);}
  {const {L0}=G.p,w=L0*(mob?.8:.8),x=L0*.07,h2=w/PUTI.ch2[1]*(mob?.95:.86),w1=w*.86,h1=w1/PUTI.ch1[1]*(mob?.95:.86),p=h2*.2,y=HH*(mob?.085:.075);
   vst(ch1,x,y,w1,h1);const y2=y+h1+h2*.3;vst(chg,x-p*.6,y2,w+p*1.6,h2+2*p);vst(ch2,x+p*.2,y2+p,w,h2);G.cheNiz=y2+h2+2*p;}
  // пол: дальний край на линии стен, ближний за нижней кромкой экрана
  {const Lp=zn-zf,kr=w=>bw+w.dx*w.L/w.L0,a=kr(G.l)+9,b=kr(G.p)+9;
   Object.assign(pol.style,{left:-a+'px',width:a+b+'px',top:yf+'px',height:Lp+'px',clipPath:`polygon(${a-bw-3}px 0,${a+bw+3}px 0,100% 100%,0 100%)`});}
  const T=(sx,s,x=0)=>({x:(sx*W-cx)/s+x,s,z:tz(s)});
  // фигуры у стен
  const lm=mob?[{...T(.405,.52),h:.49*W/.52},{...T(.17,.52),h:.525*W/.52}]:[{...T(.238,.68),h:.405*Hr/.68},{...T(.106,.79),h:.51*Hr/.79}];
  lyudi.forEach((o,i)=>{const m=lm[i],w=m.h*o.a;Object.assign(o,m);pos(o.e,w,m.h);});
  const c0=mob?{...T(.745,.5),h:.315*W/.5}:{...T(.792,.70),h:.33*Hr/.70};
  G.che=c0;pos(che,c0.h*.78,c0.h);G.kr=c0.h*.94;Object.assign(krug.style,{width:G.kr+'px',height:G.kr+'px',left:-G.kr/2+'px',top:-G.kr+'px'});krug.op=[0,-G.kr/2];
  // панель подбора и бот
  const h0=mob?{...T(.262,.74),w:.475*W/.74}:{...T(.135,.95),w:Math.min(.238*W,.39*Hr)/.95};
  const b0=mob?{...T(.768,.74),w:.425*W/.74,h:.445*W/.74}:{...T(.868,.95),w:Math.min(.232*W,.39*Hr)/.95,h:.30*Hr/.95};
  G.hr=h0;G.bot=b0;pos(hr,h0.w,h0.w*HRV);pos(ch,b0.w,b0.h);ch.style.fontSize=(mob?b0.w/12.6:b0.w/18.6)+'px';hr.style.borderRadius=h0.w*.055+'px';
  // лента: передний край, схождение
  G.lx0=mob?(.27*W-cx):(.385*W-cx);G.lx1=mob?0:0;G.sA=1.16;G.sB=mob?.56:c.s0+.012;G.lw=mob?.32*W:.235*W;
  G.gs=mob?[.985,.925,.866,.808]:[.985,.845,.735,.645];
  et.forEach((o,i)=>{const s=G.gs[i],f=mob?[30,27,24,22][i]:[5,4.3,3.7,3.2][i]*u;o.e.style.left='0px';o.e.style.bottom='0px';o.b.style.fontSize=f/s+'px';o.s.style.fontSize=(mob?[17,16,16,16][i]:Math.max(16,[1.75,1.6,1.45,1.3][i]*u))/s+'px';});
  const d=(mob?12:1.7*u)/G.sB;pos(uzel,d,d);uzel.op=[0,-d/2];
  kand.forEach((o,i)=>{o.net=mob&&i%2;o.e.style.display=o.net?'none':'';o.m=mob?.62:Math.max(.8,u/14);});
  teni.forEach((e,i)=>{const o=[lyudi[0],lyudi[1],h0,b0][i],w=(o.w||o.h*.7)*1.25;pos(e,w,w*.42);e.style.top=-w*.21+'px';});
  // слова между стенами
  const sl=hero.querySelector('.slova').style;
  if(mob){sl.left=sl.top=sl.right='';hero.style.removeProperty('--k2h');}
  else{const x=.5*W-c.zaz*W,w=2*c.zaz*W;sl.left=x+w*.085+'px';sl.right=x+w*.06+'px';hero.style.setProperty('--k2h',Math.min(w*.2,Hr*.135)+'px');sl.top=(hy*(1-c.s0)+hy+c.s0*yf)*.5-.27*Hr+'px';}
  const q=HERO.dpr();holst.width=Math.round(W*q);holst.height=Math.round(H*q);if(gl)gl.viewport(0,0,holst.width,holst.height);
};

// ---------- ленты: сетка считается здесь, видеокарта только красит
const gl=holst.getContext('webgl',{antialias:true,depth:false,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
let bufer=null;const N=72,Q=5,MAX=20000,dan=new Float32Array(MAX*8);let nv=0;
if(gl){
  const V='attribute vec3 p;attribute vec4 c;attribute float q;varying vec4 C;varying float K;void main(){gl_Position=vec4(p.xy*p.z,0.,p.z);C=c;K=q;}';
  const F='precision mediump float;varying vec4 C;varying float K;void main(){float a=C.a*(1.-smoothstep(.62,1.,abs(K)));gl_FragColor=vec4(C.rgb*a,a);}';
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,V));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,dan.byteLength,gl.DYNAMIC_DRAW);
  [['p',3,0],['c',4,12],['q',1,28]].forEach(([n,k,o])=>{const a=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,k,gl.FLOAT,false,32,o);});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);bufer=true;
}
let M=new DOMMatrix();
const pr=(x,y,z)=>{const X=M.m11*x+M.m21*y+M.m31*z+M.m41,Y=M.m12*x+M.m22*y+M.m32*z+M.m42,Z=M.m13*x+M.m23*y+M.m33*z+M.m43,w=G.P/(G.P-Z);return[G.cx+X*w,G.hy+Y*w,w];};
const CV=[[[.10,.82,.93],[.30,.40,1]],[[.62,.42,1],[1,.36,.80]],[[1,.33,.50],[1,.62,.16]]];
const SH=[1,.56,.32,.17,.05];
// ширина потока на глубине s: ступени приходятся между подписями этапов
const shir=s=>{const g=G.gs;let w=SH[0];for(let i=0;i<4;i++){const a=i<3?(g[i]+g[i+1])/2:mix(g[3],G.sB,.45),b=i<3?(g[i]-g[i+1])*.42:(g[3]-G.sB)*.4;w=mix(w,SH[i+1],1-gl01(s,a-b,a+b));}return w;};
const osx=s=>{const v=(G.sA-s)/(G.sA-G.sB)*(G.mob?1.5:1);return mix(G.lx0,G.lx1,Math.pow(cl(v),.85));};
const tochka=(r,s,t,k)=>{ // ось ленты r на глубине s
  const w=shir(s),v=(G.sA-s)/(G.sA-G.sB),L=G.lw*w,tt=t/1000;
  const z=v*9+r*2.1-tt*.95,vz=Math.exp(-Math.pow((s-k.s)/.09,2))*k.sila;
  return{x:osx(s)+(r-1)*.3*L+.15*L*Math.sin(z)+vz*k.dx*L*.35,h:L*(.05+.13*(1+Math.sin(z*1.0+1.3)))+vz*L*.22,hw:Math.max(L*.21,G.mob?1.6:3),f:.75*Math.sin(v*7.5+r*1.9-tt*.7)};};
const vert=(p,q,c,a)=>{const o=nv*8;dan[o]=p[0]/G.W*2-1;dan[o+1]=1-p[1]/G.H*2;dan[o+2]=1/p[2];dan[o+3]=c[0];dan[o+4]=c[1];dan[o+5]=c[2];dan[o+6]=a;dan[o+7]=q;nv++;};
const polosa=(n,f)=>{let pred=null;for(let i=0;i<=n;i++){const r=f(i/n);if(pred)for(let j=0;j<Q-1;j++){for(const v of[pred[j],r[j],pred[j+1],pred[j+1],r[j],r[j+1]])vert(...v);}pred=r;}};
const lenty=(t,k,rost)=>{
  nv=0;if(!gl||rost<=0){if(gl){gl.clear(gl.COLOR_BUFFER_BIT);}return;}
  const sK=mix(G.sA,G.sB,rost),yf=G.yf;
  for(const ten of[1,0]){
    for(let r=0;r<3;r++)polosa(N,v=>{const s=mix(G.sA,sK,v),o=tochka(r,s,t,k),z=tz(s),a=(rost<1?gl01(1-v,0,.06):1);const ar=[];
      for(let j=0;j<Q;j++){const q=j/(Q-1)*2-1;
        if(ten)ar.push([pr(o.x+q*o.hw*1.35+o.h*.35,yf-1,z),q,[.12,.07,.38],.26*a]);
        else{const y=o.h+q*o.hw*Math.sin(o.f)*.8,sv=.5+.5*Math.cos(o.f*2.2+q*1.35-.5),C=CV[r],m=cl(.5+q*.42+.35*Math.sin(v*6+r)),b=.80+.2*sv,bel=.26*Math.pow(sv,3);
          ar.push([pr(o.x+q*o.hw*Math.cos(o.f),yf-Math.max(1,y),z),q,[0,1,2].map(i=>mix(mix(C[0][i],C[1][i],m)*b,1,bel)),.95*a]);}
      }return ar;});
    // отсеянные: пряди уходят в сторону на каждом этапе
    for(let g=0;g<3;g++){const s0=(G.gs[g]+G.gs[g+1])/2+.035,p=cl((rost-(G.sA-s0)/(G.sA-G.sB))*4);if(p<=0)continue;
      for(let n=0;n<2;n++)polosa(26,v=>{const s=s0-v*(G.mob?.05:.075),o=tochka(n?1:0,s0,t,k),L=G.lw*SH[g],z=tz(s),u=v*p,ar=[];
        const x=o.x-L*(1.05-.3*n)*Math.pow(u,1.5),h=o.h*(1-u)+L*.06*Math.sin(u*5+t/900+n),hw=o.hw*(.5-.3*u),C=CV[n?1:0][0];
        for(let j=0;j<Q;j++){const q=j/(Q-1)*2-1;ar.push([pr(x+q*hw*.5,yf-(ten?1:Math.max(1,h)),z-q*hw*2.2),q,ten?[.12,.07,.38]:C.map(c=>mix(c,.86,.25+.5*u)),(ten?.1:.75)*Math.pow(1-v,1.1)*p]);}
        return ar;});}
  }
  gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferSubData(gl.ARRAY_BUFFER,0,dan.subarray(0,nv*8));gl.drawArrays(gl.TRIANGLES,0,nv);
};

// ---------- кадр
// каждый предмет проецируется своей матрицей и рисуется по порядку: в общей 3D-сцене Chrome режет плоскости друг о друга
let MS='';const st=(e,s)=>{const[x,y]=e.op||[0,0];e.style.transform=`translate(${-x}px,${-y}px) perspective(${G.P}px) ${MS} translate(${x}px,${y}px) ${s}`;};
let lv=0,pv=0;
const kadr=(t,d,k)=>{
  const {P,yf,yt,zf}=G,mob=G.mob,kx=k.x,ky=k.y;
  // камера
  const yaw=kx*(mob?2.2:4.2),tilt=-ky*(mob?1:2),zc=-P*.32,naezd=mix(-P*.10,0,vyh(otr(t,0,1500)));
  M=new DOMMatrix().translate(-kx*P*.008,0,naezd).translate(0,0,zc).rotateAxisAngle(0,1,0,yaw).rotateAxisAngle(1,0,0,tilt).translate(0,0,-zc);
  MS=M.toString();
  if(!mob){const a=[(P/(P-zf))*0,0],p=pr(0,(yf+yt)/2,zf),z0=P/(P-zf);hero.querySelector('.slova').style.transform=t>1500||1?`translate(${((p[0]-G.cx)*.8).toFixed(1)}px,${((p[1]-G.hy-(yf+yt)/2*z0)*(t<1500?otr(t,900,1500):1)*.8).toFixed(1)}px)`:'';}
  else hero.querySelector('.slova').style.transform='';
  // стены и пол складываются из плоской развёртки
  const f=zapas(otr(t,150,1350),.9),fp=vhvyh(otr(t,80,1080)),gr=180/Math.PI;
  st(stL,`translateZ(${zf}px) rotateY(${G.l.ugol*gr*f}deg)`);st(stP,`translateZ(${zf}px) rotateY(${-G.p.ugol*gr*f}deg)`);
  st(pol,`translateZ(${zf}px) rotateX(${90*fp}deg)`);
  // курсор у стены: её герои выходят вперёд
  const kl=k.est?gl01(-kx,.15,.8):0,kp=k.est?gl01(kx,.15,.8):0,pl=d?1-Math.pow(.9,d/16.7):1;lv+=(kl-lv)*pl;pv+=(kp-pv)*pl;
  const vst=(a,b)=>zapas(otr(t,a,b),1.5),dysh=Math.sin(t/1400);
  lyudi.forEach((o,i)=>{const q=vst(850+i*170,1500+i*170);o.e.style.visibility=q>0?'':'hidden';st(o.e,`translate3d(${o.x+lv*P*.02*(i+1)}px,${yf}px,${o.z+lv*P*(.05+.03*i)}px) rotateX(${(1-q)*88}deg) rotateZ(${(dysh*(i?.5:-.6)+lv*(i?-2.5:2)).toFixed(3)}deg)`);teni[i].style.opacity=q*.8;st(teni[i],`translate3d(${o.x}px,${yf}px,${o.z}px) rotateX(90deg)`);});
  {const o=G.che,q=vst(1000,1650),qk=vst(850,1400),n=yf-(mob?.0:.0)*o.h;krug.style.visibility=qk>0?'':'hidden';che.style.visibility=q>0?'':'hidden';
   const x=o.x-pv*P*.03,z=o.z+pv*P*.07;
   st(krug,`translate3d(${o.x}px,${n-o.h*.03}px,${o.z-14}px) rotateY(-16deg) scale(${qk})`);
   st(che,`translate3d(${x}px,${n}px,${z}px) rotateY(${-16+pv*10}deg) rotateX(${(1-q)*88}deg) rotateZ(${(-dysh*.5+pv*3).toFixed(3)}deg)`);}
  // панель подбора и бот встают с пола
  [[hr,G.hr,900,1650,1,lv,2],[ch,G.bot,1080,1830,-1,pv,3]].forEach(([e,o,a,b,z,n,i])=>{const q=vst(a,b);e.style.visibility=q>0?'':'hidden';
    st(e,`translate3d(${o.x+z*n*P*.012}px,${yf-n*P*.012}px,${o.z+n*P*.03}px) rotateY(${z*(mob?9:15)*(1-n*.75)}deg) rotateX(${(q-1)*86}deg)`);teni[i].style.opacity=cl(q);st(teni[i],`translate3d(${o.x}px,${yf}px,${o.z}px) rotateX(90deg)`);});
  chF(t);
  // поток
  const rost=vhvyh(otr(t,950,2300)),sy=cl((ky*.5+.5));
  const s=(sy*G.H-G.hy)/yf,vz={s:s,dx:0,sila:k.est&&s>G.sB-.05?1:0};if(vz.sila){const w=shir(Math.max(s,G.sB))*G.lw,x=((kx*.5+.5)*G.W-G.cx)/Math.max(s,.4)-osx(s);vz.dx=Math.max(-1,Math.min(1,x/w));vz.sila=Math.exp(-Math.pow(x/(w*1.1+60),2));}
  lenty(t,vz,rost);
  // подписи этапов и счёт
  et.forEach((o,i)=>{const s=G.gs[i],q=vst(1150+i*230,1600+i*230),n=Math.round(o.n*vyh(otr(t,1200+i*230,1950+i*180)));if(n!==o.bylo){o.bylo=n;o.b.textContent=n;}
    o.e.style.opacity=cl(q*2);const x=osx(s)+G.lw*shir(s)*(mob?.47:.5)+(mob?8:1.4*G.u);st(o.e,`translate3d(${x}px,${yf}px,${tz(s)}px) rotateX(${(q-1)*80}deg)`);});
  {const q=vst(2000,2400);uzel.style.opacity=cl(q*2);st(uzel,`translate3d(${osx(G.sB)}px,${yf}px,${tz(G.sB)}px) scale(${q*(1+.06*Math.sin(t/300))})`);}
  // кандидаты: C уходят после откликов, B после приглашений, A доходят до встречи
  const krugT=13000;kand.forEach(o=>{if(o.net)return;let v=((t-900)/krugT+o.f+.02)%1;if(v<0)v+=1;const s=mix(G.sA-.03,G.sB+.02,Math.pow(v,.9));
    const pred=o.o==='A'?G.sB+.03:(G.gs[o.o==='C'?0:1]+G.gs[o.o==='C'?1:2])/2+.03,uh=o.o==='A'?0:cl((pred-s)/.085),p=tochka(o.l,s,t,vz),L=G.lw*shir(uh?pred:s);
    let a=(1-gl01(s,.985,1.015))*(o.o==='A'?1-gl01(v,.93,.985):1-gl01(uh,.45,1));if((G.sA-s)/(G.sA-G.sB)>rost)a=0;a*=gl01(s,mob?.79:.60,mob?.84:.66);
    o.e.style.zIndex=Math.round(s*100);o.e.style.visibility=a>.01?'':'hidden';o.e.style.opacity=a;if(a<=.01)return;
    const w=o.w||(o.w=o.e.offsetWidth);o.e.style.left=-w/2+'px';o.e.style.bottom='0px';
    st(o.e,`translate3d(${p.x-uh*uh*L*1.1-(mob?w*.3:0)}px,${yf-p.h*.25-6*o.m}px,${tz(s)}px) rotateZ(${(p.f*7-uh*10).toFixed(2)}deg) scale(${o.m*mix(.86,1,cl(shir(s)*1.4))})`);});
};
start({zhdat:[...lyudi.map(o=>o.i),cheI,hrI],razmer,kadr});
})();
