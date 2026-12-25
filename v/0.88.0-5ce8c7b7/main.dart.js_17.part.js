((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,A={xw:function xw(d,e){this.a=d
this.b=e},a1Z:function a1Z(d){this.a=d},aql:function aql(d){this.a=d},ap5:function ap5(d,e){this.a=d
this.b=e},
oP(d,e,f,g){var x
if(g)x=d<0||e<0
else x=d<1||e<1
if(x)throw C.o(C.bW("Invalid image dimensions "+d+"x"+e))
if(f>0&&d*e>f)throw C.o(C.bW("Image dimensions "+d+"x"+e+" exceed the maximum of "+f+" pixels"))},
Bt:function Bt(d){this.a=d
this.c=0},
cZB(d){var x,w,v=new A.b1p()
if(!A.cZC(d))C.Y(C.bW("Not a bitmap file."))
d.d+=2
x=d.a_()
w=$.hy()
w.$flags&2&&C.A(w)
w[0]=x
x=$.kT()
d.d+=4
w[0]=d.a_()
v.b=x[0]
return v},
cZC(d){if(d.c-d.d<2)return!1
return A.dp(d,null,0).aa()===19778},
dmA(d,e){var x,w,v,u,t=e==null?A.cZB(d):e,s=d.d,r=d.a_(),q=d.a_(),p=$.hy()
p.$flags&2&&C.A(p)
p[0]=q
q=$.kT()
x=q[0]
p[0]=d.a_()
q=q[0]
w=d.aa()
v=d.aa()
u=d.a_()
if(u>=14)C.Y(C.bW("Unsupported BMP compression type: "+u))
u=B.Z4[u]
d.a_()
p[0]=d.a_()
p[0]=d.a_()
p=d.a_()
d.a_()
s=new A.Ae(t,x,q,r,w,v,u,p,s)
s.aZr(d,e)
return s},
mY:function mY(d,e){this.a=d
this.b=e},
b1p:function b1p(){this.b=$},
Ae:function Ae(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.z=k
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=l},
dmz(d,e){return new A.ap8(d,e==null?268435456:e)},
ap8:function ap8(d,e){var _=this
_.a=$
_.b=null
_.c=d
_.d=e},
b1o:function b1o(d,e){this.a=d
this.b=e},
b1m:function b1m(d,e){this.a=d
this.b=e},
b1l:function b1l(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b1n:function b1n(d,e,f){this.a=d
this.b=e
this.c=f},
b6v:function b6v(d,e){var _=this
_.a=$
_.b=null
_.c=d
_.d=e},
a2o:function a2o(){},
b96:function b96(){},
asc:function asc(d,e){this.b=d
this.c=e},
aus:function aus(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
JG:function JG(d,e){this.a=d
this.b=e},
JF:function JF(d,e){this.a=d
this.b=e},
asd:function asd(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
d0p(d,e,f,g){var x,w
switch(d.a){case 1:return new A.bhM(f,e)
case 2:return new A.auu(f,g==null?1:g,e)
case 3:return new A.auu(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.bhK(f,x,e)
w.bAU(e,f,x)
return w
case 5:return new A.bhL(f,g==null?16:g,e)
case 6:return new A.aus(f,g==null?32:g,!1,e)
case 7:return new A.aus(f,g==null?32:g,!0,e)
default:throw C.o(C.bW("Invalid compression type: "+d.k(0)))}},
vs:function vs(d,e){this.a=d
this.b=e},
b9Y:function b9Y(){},
bhJ:function bhJ(){},
dpD(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.o(C.bW("Incomplete huffman data"))
return}x=d.d
w=d.a_()
v=d.a_()
d.d+=4
u=d.a_()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.o(C.bW("Invalid huffman table size"))
d.d+=4
s=C.bx(65537,0,!1,y.q)
r=J.l7(16384,y.D)
for(q=0;q<16384;++q)r[q]=new A.ase()
A.dpE(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.o(C.bW("Error in header for Huffman-encoded data (invalid number of bits)."))
A.dpA(s,w,v,r)
A.dpC(s,r,d,u,v,g,f)},
dpC(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.a([0,0],y.t),n=f.d+D.c.ab(g+7,8)
for(x=0;f.d<n;){A.cQd(o,f)
while(w=o[1],w>=14){v=e[D.c.lK(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cQe(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.o(C.bW(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
for(;;){w=o[1]
if(!(w<s&&f.d<n))break
A.cQd(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.c.lK(o[0],w)&D.c.cd(1,s)-1)>>>0){o[1]=w
r=A.cQe(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.o(C.bW(p))}}}q=8-g&7
o[0]=D.c.U(o[0],q)
o[1]=o[1]-q
while(w=o[1],w>0){v=e[D.c.c2(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cQe(v.b,h,o,f,j,x,i)}else throw C.o(C.bW(p))}if(x!==i)throw C.o(C.bW("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cQe(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cQd(f,g)
x=f[1]-8
f[1]=x
w=D.c.lK(f[0],x)&255
if(i+w>j)throw C.o(C.bW(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.A(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.A(h)
h[i]=d}else throw C.o(C.bW(s))
i=t}return i},
dpA(d,e,f,g){var x,w,v,u,t,s,r,q="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t;e<=f;++e){w=d[e]
v=w>>>6
u=w&63
if(D.c.fp(v,u)!==0)throw C.o(C.bW(q))
if(u>14){t=g[D.c.dZ(v,u-14)]
if(t.a!==0)throw C.o(C.bW(q));++t.b
w=t.c;(w==null?t.c=C.a([],x):w).push(e)}else if(u!==0){w=14-u
s=D.c.c2(v,w)
for(r=D.c.c2(1,w);r>0;--r,++s){t=g[s]
if(t.a!==0||t.c!=null)throw C.o(C.bW(q))
t.a=u
t.b=e}}}},
dpE(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.a([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.o(C.bW(s))
w=A.d0q(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.o(C.bW(s))
v=A.d0q(8,p,d)+6
if(f+v>x)throw C.o(C.bW(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.o(C.bW(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.dpB(h)},
dpB(d){var x,w,v,u,t,s=C.bx(59,0,!1,y.q)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cQd(d,e){d[0]=((d[0]<<8|e.b6())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
d0q(d,e,f){var x
while(x=e[1],x<d){e[0]=((e[0]<<8|J.S(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.c.lK(e[0],x)&D.c.cd(1,d)-1)>>>0},
ase:function ase(){this.b=this.a=0
this.c=null},
dpF(d){var x
if(d.length<8)return!1
x=C.dd(d,!1,null,0)
if(x.a_()!==20000630)return!1
if(x.b6()!==2)return!1
if((x.tl()&4294967289)>>>0!==0)return!1
return!0},
ba2:function ba2(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
d29(d,e,f,g){var x=new A.aut(d,C.a([],y.h),C.r(y.N,y.n),B.Pf,e)
x.bAC(d,e,f,g)
return x},
a3l:function a3l(){},
ba3:function ba3(d,e){this.a=d
this.b=e},
aut:function aut(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=0
_.e=f
_.r=$
_.x=_.w=0
_.at=$
_.ax=g
_.ay=null
_.ch=$
_.CW=null
_.cx=0
_.cy=null
_.db=h
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.k2=$
_.k3=null},
bhK:function bhK(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aMj:function aMj(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
bhL:function bhL(d,e,f){var _=this
_.r=d
_.w=e
_.x=null
_.b=_.a=0
_.c=f},
bhM:function bhM(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
auu:function auu(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b9Z:function b9Z(d){this.a=null
this.b=d},
ba1:function ba1(d,e){this.a=d
this.b=e},
ba_:function ba_(d,e){this.a=d
this.b=e},
ba0:function ba0(d,e,f){this.a=d
this.b=e
this.c=f},
d1a(d){var x=new Uint8Array(d*3)
return new A.a41(A.dqA(d),d,null,new C.yv(x,d,3))},
dqz(d){return new A.a41(d.a,d.b,d.c,C.d44(d.d))},
dqA(d){var x
for(x=1;x<=8;++x)if(D.c.cd(1,x)>=d)return x
return 0},
a41:function a41(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a42:function a42(){},
auv:function auv(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=-1
_.y=$},
Sg:function Sg(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
bcW:function bcW(d){var _=this
_.a=null
_.b=d
_.f=_.e=_.d=_.c=0
_.r=null
_.w=0
_.x=null
_.z=_.y=$
_.Q=null
_.as=0
_.at=null
_.ch=_.ay=_.ax=0
_.CW=null
_.fr=_.dy=_.dx=_.db=_.cy=_.cx=0},
bcZ:function bcZ(d,e){this.a=d
this.b=e},
bcX:function bcX(d,e){this.a=d
this.b=e},
bcY:function bcY(d,e,f){this.a=d
this.b=e
this.c=f},
d1s(d){var x,w,v,u,t,s
if(d.aa()!==0)return null
x=d.aa()
if(x>=3)return null
w=B.aAw[x]
if(w===B.PW)return null
v=d.aa()
u=J.hH(v,y.W)
for(t=0;t<v;++t){J.S(d.a,d.d++)
s=J.S(d.a,d.d++)
J.S(d.a,d.d++);++d.d
d.aa()
d.aa()
u[t]=new A.atX(s,d.a_(),d.a_())}return new A.bf3(w,v,u)},
Sw:function Sw(d,e){this.a=d
this.b=e},
bf3:function bf3(d,e,f){this.c=d
this.d=e
this.e=f},
atX:function atX(d,e,f){this.b=d
this.d=e
this.e=f},
beZ:function beZ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.z=k
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=l},
bf_:function bf_(d){this.b=this.a=null
this.c=d},
bf2:function bf2(d,e){this.a=d
this.b=e},
bf1:function bf1(d,e,f){this.a=d
this.b=e
this.c=f},
bf0:function bf0(d,e){this.a=d
this.b=e},
d2q(d){var x=new Uint8Array(64),w=new Uint8Array(64),v=new Float32Array(64),u=new Float32Array(64),t=new Int32Array(64),s=new Int32Array(64)
x=new A.bie(x,w,v,u,t,s,new Int32Array(2048))
x.e=x.awP(B.a_O,B.wu)
x.f=x.awP(B.UX,B.wu)
x.r=x.awP(B.RR,B.Tn)
x.w=x.awP(B.TR,B.WK)
x.bTd()
x.bt2(d)
return x},
drT(d,e){return d>0?d:d+D.c.c2(1,e)-1},
bi9:function bi9(d,e){this.a=d
this.b=e},
bie:function bie(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.w=_.r=_.f=_.e=$
_.x=h
_.y=i
_.z=j
_.Q=null
_.at=_.as=0},
c8F:function c8F(d,e){this.a=d
this.b=e},
Ue:function Ue(d,e){this.a=d
this.b=e},
a72:function a72(d,e){this.a=d
this.b=e},
a73:function a73(){},
auw:function auw(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
FK:function FK(d,e){this.a=d
this.b=e},
bu7:function bu7(){},
bhN:function bhN(d,e,f){var _=this
_.c=_.b=_.a=0
_.d=-1
_.r=_.f=0
_.z=_.x=_.w=null
_.Q=""
_.at=null
_.ax=d
_.CW=1
_.cy=e
_.db=f},
d4f(d){var x=y.N,w=C.a([],y.d),v=C.a([],y.t),u=d==null?268435456:d
return new A.bu2(new A.bhN(C.r(x,x),w,v),u)},
bu2:function bu2(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=0
_.e=$
_.f=0},
bu5:function bu5(d,e){this.a=d
this.b=e},
bu3:function bu3(d,e){this.a=d
this.b=e},
bu4:function bu4(d,e,f){this.a=d
this.b=e
this.c=f},
akR:function akR(){},
FL:function FL(d,e){this.a=d
this.b=e},
LG:function LG(d){this.b=this.a=0
this.e=d},
bu8:function bu8(d,e){var _=this
_.b=_.a=null
_.c=d
_.d=e},
bub:function bub(d,e,f){this.a=d
this.b=e
this.c=f},
buc:function buc(d,e){this.a=d
this.b=e},
bua:function bua(d,e){this.a=d
this.b=e},
bu9:function bu9(){},
axm:function axm(){this.b=this.a=null},
axn:function axn(){this.b=this.a=null},
yB:function yB(){},
axp:function axp(){this.b=this.a=null},
axq:function axq(){this.b=this.a=null},
axt:function axt(){this.b=this.a=null},
axu:function axu(){this.b=this.a=null},
a7n:function a7n(d){this.b=d},
axs:function axs(){this.b=$
this.c=null},
bvI:function bvI(){var _=this
_.w=_.r=_.f=_.e=$},
Uw:function Uw(d){this.a=d
this.c=null},
d4w(d,e){var x=C.a([],y.l),w=e==null?268435456:e
w=new A.bvN(x,C.r(y.q,y.j),d.length,w)
w.bB9(d,e)
return w},
cRM(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.e.I(D.e.aB((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bvO(d,e){if(e===0)return 0
return D.c.I(D.c.aB(D.e.I(255*(1-(1-d/255)/(e/255))),0,255))},
bvQ(d,e){return D.c.I(D.c.aB(d+e-255,0,255))},
cRO(d,e){return D.c.I(D.c.aB(255-(255-e)*(255-d),0,255))},
bvP(d,e){if(e===255)return 255
return D.e.I(D.e.aB(d/255/(1-e/255)*255,0,255))},
cRP(d,e){var x=d/255,w=e/255,v=1-w
return D.e.ar(255*(v*w*x+w*(1-v*(1-x))))},
cRK(d,e){var x=e/255,w=d/255
if(w<0.5)return D.e.ar(510*x*w)
else return D.e.ar(255*(1-2*(1-x)*(1-w)))},
cRQ(d,e){if(e<128)return A.bvO(d,2*e)
else return A.bvP(d,2*(e-128))},
cRL(d,e){var x
if(e<128)return A.bvQ(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cRN(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cRJ(d,e){return D.e.ar(e+d-2*e*d/255)},
qs(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
d4x(b5,b6,b7,b8,b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=C.r(y.q,y.e)
for(x=b9.length,w=0;v=b9.length,w<v;b9.length===x||(0,C.q)(b9),++w){u=b9[w]
b4.j(0,u.a,u)}if(b6===8)t=1
else t=b6===16?2:-1
s=C.hR(b3,b3,D.am,0,D.bP,b8,b3,0,v,b3,D.am,b7,!1)
if(t===-1)throw C.o(C.bW("PSD: unsupported bit depth: "+C.v(b6)))
r=b4.h(0,0)
q=b4.h(0,1)
p=b4.h(0,2)
o=b4.h(0,-1)
n=C.a([0,0,0],y.t)
m=-t
for(x=s.a,x=x.gJ(x),l=v>=5,k=v===4,j=v>=2,v=v>=4;x.l();){i=x.gq()
m+=t
switch(b5){case B.aaL:i.saF(A.qs(r.c,m,t))
i.saO(A.qs(q.c,m,t))
i.saN(A.qs(p.c,m,t))
i.saL(v?A.qs(o.c,m,t):255)
if(i.gaL()!==0){i.saF((i.gaF()+i.gaL()-255)*255/i.gaL())
i.saO((i.gaO()+i.gaL()-255)*255/i.gaL())
i.saN((i.gaN()+i.gaL()-255)*255/i.gaL())}break
case B.aaN:h=A.qs(r.c,m,t)
g=A.qs(q.c,m,t)
f=A.qs(p.c,m,t)
e=v?A.qs(o.c,m,t):255
d=((h*100>>>8)+16)/116
a0=(g-128)/500+d
a1=d-(f-128)/200
a2=Math.pow(d,3)
d=a2>0.008856?a2:(d-0.13793103448275862)/7.787
a3=Math.pow(a0,3)
a0=a3>0.008856?a3:(a0-0.13793103448275862)/7.787
a4=Math.pow(a1,3)
a1=a4>0.008856?a4:(a1-0.13793103448275862)/7.787
a0=a0*95.047/100
d=d*100/100
a1=a1*108.883/100
a5=a0*3.240454836+d*-1.53713885+a1*-0.498531547
a6=a0*-0.96926639+d*1.87601093+a1*0.041556082
a7=a0*0.05564342+d*-0.20402585+a1*1.05722516
a5=a5>0.0031308?1.055*Math.pow(a5,0.4166666666666667)-0.055:12.92*a5
a6=a6>0.0031308?1.055*Math.pow(a6,0.4166666666666667)-0.055:12.92*a6
a7=a7>0.0031308?1.055*Math.pow(a7,0.4166666666666667)-0.055:12.92*a7
a8=[D.e.ar(D.e.aB(a5*255,0,255)),D.e.ar(D.e.aB(a6*255,0,255)),D.e.ar(D.e.aB(a7*255,0,255))]
i.saF(a8[0])
i.saO(a8[1])
i.saN(a8[2])
i.saL(e)
break
case B.aaK:a9=A.qs(r.c,m,t)
e=j?A.qs(o.c,m,t):255
i.saF(a9)
i.saO(a9)
i.saN(a9)
i.saL(e)
break
case B.aaM:b0=A.qs(r.c,m,t)
b1=A.qs(q.c,m,t)
d=A.qs(p.c,m,t)
b2=A.qs(b4.h(0,k?-1:3).c,m,t)
e=l?A.qs(o.c,m,t):255
A.dch(255-b0,255-b1,255-d,255-b2,n)
i.saF(n[0])
i.saO(n[1])
i.saN(n[2])
i.saL(e)
break
default:throw C.o(C.bW("Unhandled color mode: "+C.v(b5)))}}return s},
w6:function w6(d,e){this.a=d
this.b=e},
bvN:function bvN(d,e,f,g){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.w=d
_.x=$
_.y=null
_.z=e
_.as=$
_.at=f
_.ch=_.ay=_.ax=null
_.CW=g},
axo:function axo(d){this.a=d},
axr:function axr(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
duE(d,e){var x,w
switch(d){case"lsct":x=new A.axs()
w=e.c-e.d
x.b=e.a_()
if(w>=12){if(e.iH(4)!=="8BIM")C.Y(C.bW("Invalid key in layer additional data"))
x.c=e.iH(4)}if(w>=16)e.a_()
return x
default:return new A.a7n(e)}},
Ux:function Ux(){},
bvJ:function bvJ(d){this.a=null
this.b=d},
bvL:function bvL(d,e,f){this.a=d
this.b=e
this.c=f},
bvM:function bvM(d,e){this.a=d
this.b=e},
bvK:function bvK(d,e){this.a=d
this.b=e},
axx:function axx(){},
BI:function BI(d,e,f){this.a=d
this.b=e
this.c=f},
ns:function ns(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a7p:function a7p(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
Uz:function Uz(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
axw:function axw(){this.y=this.b=this.a=0},
BJ(d,e){return(B.z9[d>>>8]<<17|B.z9[e>>>8]<<16|B.z9[d&255]<<1|B.z9[e&255])>>>0},
u7:function u7(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bwc:function bwc(d){this.b=this.a=null
this.c=d},
bwf:function bwf(d,e){this.a=d
this.b=e},
bwd:function bwd(d,e){this.a=d
this.b=e},
bwe:function bwe(d,e,f){this.a=d
this.b=e
this.c=f},
aBJ:function aBJ(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
pw:function pw(d,e){this.a=d
this.b=e},
bLv:function bLv(d){this.a=null
this.b=$
this.c=d},
bLx:function bLx(d,e,f){this.a=d
this.b=e
this.c=f},
bLy:function bLy(d,e){this.a=d
this.b=e},
bLw:function bLw(d,e){this.a=d
this.b=e},
bLF:function bLF(d){this.a=d
this.c=this.b=0},
aBL:function aBL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cSW(d,e,f){var x=new A.bLJ(e,f,d),w=y.I
x.e=C.bx(e,null,!1,w)
x.f=C.bx(e,null,!1,w)
return x},
bLJ:function bLJ(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.f=_.e=null
_.r=$
_.x=_.w=null
_.y=0
_.z=2
_.as=0
_.at=null},
aBM:function aBM(d,e,f,g){var _=this
_.a=d
_.c=_.b=0
_.d=e
_.w=_.r=_.f=_.e=1
_.x=f
_.y=g
_.z=!1
_.Q=1
_.at=_.as=$
_.ch=_.ay=0
_.cx=_.CW=null
_.db=_.cy=$
_.dy=1
_.fx=_.fr=0
_.id=null
_.k3=_.k2=_.k1=$},
Nl:function Nl(d,e){this.a=d
this.b=e},
ll:function ll(d,e){this.a=d
this.b=e},
uq:function uq(d,e){this.a=d
this.b=e},
bLK:function bLK(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
d35(){return new A.bnj(new Uint8Array(4096))},
bnj:function bnj(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bLG:function bLG(d){this.a=null
this.c=$
this.d=d},
bLH:function bLH(d,e){this.a=d
this.b=e},
bLI:function bLI(d,e,f){this.a=d
this.b=e
this.c=f},
cT7(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.bx(8,null,!1,y.ak),s=C.bx(4,null,!1,y.Z)
return new A.bNW(d,e,new A.bO3(),new A.bO6(),new A.bNY(x,w),new A.bO8(v,u),t,s,new Uint8Array(4))},
py(d,e,f,g,h){var x,w,v
for(x=d.$flags|0,w=0;w<h;++w){v=f[g+w]
x&2&&C.A(d)
d[e+w]=v}},
d7V(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bNW:function bNW(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.e=$
_.f=f
_.r=g
_.w=h
_.x=i
_.as=_.Q=_.z=_.y=0
_.ax=_.at=null
_.ch=_.ay=$
_.cx=_.CW=null
_.cy=$
_.db=j
_.dy=k
_.fr=null
_.fy=_.fx=$
_.go=null
_.id=l
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=$
_.R8=_.p4=null
_.x2=_.x1=_.to=_.ry=_.rx=_.RG=$
_.xr=null
_.y2=_.y1=0
_.bE=$
_.bu=null
_.L=$
_.a7=_.a6=null
_.ah=$},
d7T(d){var x=new A.abP(d)
x.b=254
x.c=0
x.d=-8
return x},
abP:function abP(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
eE(d,e,f){return D.c.nP(D.c.U(d+2*e+f+2,2),32)},
dzE(d){var x,w=C.a([A.eE(J.S(d.a,d.d+-33),J.S(d.a,d.d+-32),J.S(d.a,d.d+-31)),A.eE(J.S(d.a,d.d+-32),J.S(d.a,d.d+-31),J.S(d.a,d.d+-30)),A.eE(J.S(d.a,d.d+-31),J.S(d.a,d.d+-30),J.S(d.a,d.d+-29)),A.eE(J.S(d.a,d.d+-30),J.S(d.a,d.d+-29),J.S(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.aEl(x*32,4,w)},
dzw(d){var x=J.S(d.a,d.d+-33),w=J.S(d.a,d.d+-1),v=J.S(d.a,d.d+31),u=J.S(d.a,d.d+63),t=J.S(d.a,d.d+95),s=A.dp(d,null,0),r=s.aGj(),q=A.eE(x,w,v)
r.$flags&2&&C.A(r)
r[0]=16843009*q
s.d+=32
q=s.aGj()
r=A.eE(w,v,u)
q.$flags&2&&C.A(q)
q[0]=16843009*r
s.d+=32
r=s.aGj()
q=A.eE(v,u,t)
r.$flags&2&&C.A(r)
r[0]=16843009*q
s.d+=32
q=s.aGj()
r=A.eE(u,t,t)
q.$flags&2&&C.A(q)
q[0]=16843009*r},
dzu(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.S(d.a,d.d+(w-32))+J.S(d.a,d.d+(-1+w*32))
x=D.c.U(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.Dx(v,u,u+4,x)}},
cT8(d,e){var x,w,v,u,t,s=255-J.S(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.S(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.cO8()[v+J.S(d.a,d.d+(-32+u))]
J.dF(d.a,d.d+(x+u),t)}x+=32}},
dzC(d){A.cT8(d,4)},
dzD(d){A.cT8(d,8)},
dzB(d){A.cT8(d,16)},
dzA(d){var x,w=J.S(d.a,d.d+-1),v=J.S(d.a,d.d+31),u=J.S(d.a,d.d+63),t=J.S(d.a,d.d+95),s=J.S(d.a,d.d+-33),r=J.S(d.a,d.d+-32),q=J.S(d.a,d.d+-31),p=J.S(d.a,d.d+-30),o=J.S(d.a,d.d+-29)
d.j(0,96,A.eE(v,u,t))
x=A.eE(w,v,u)
d.j(0,97,x)
d.j(0,64,x)
x=A.eE(s,w,v)
d.j(0,98,x)
d.j(0,65,x)
d.j(0,32,x)
x=A.eE(r,s,w)
d.j(0,99,x)
d.j(0,66,x)
d.j(0,33,x)
d.j(0,0,x)
x=A.eE(q,r,s)
d.j(0,67,x)
d.j(0,34,x)
d.j(0,1,x)
x=A.eE(p,q,r)
d.j(0,35,x)
d.j(0,2,x)
d.j(0,3,A.eE(o,p,q))},
dzz(d){var x,w=J.S(d.a,d.d+-32),v=J.S(d.a,d.d+-31),u=J.S(d.a,d.d+-30),t=J.S(d.a,d.d+-29),s=J.S(d.a,d.d+-28),r=J.S(d.a,d.d+-27),q=J.S(d.a,d.d+-26),p=J.S(d.a,d.d+-25)
d.j(0,0,A.eE(w,v,u))
x=A.eE(v,u,t)
d.j(0,32,x)
d.j(0,1,x)
x=A.eE(u,t,s)
d.j(0,64,x)
d.j(0,33,x)
d.j(0,2,x)
x=A.eE(t,s,r)
d.j(0,96,x)
d.j(0,65,x)
d.j(0,34,x)
d.j(0,3,x)
x=A.eE(s,r,q)
d.j(0,97,x)
d.j(0,66,x)
d.j(0,35,x)
x=A.eE(r,q,p)
d.j(0,98,x)
d.j(0,67,x)
d.j(0,99,A.eE(q,p,p))},
dzG(d){var x=J.S(d.a,d.d+-1),w=J.S(d.a,d.d+31),v=J.S(d.a,d.d+63),u=J.S(d.a,d.d+-33),t=J.S(d.a,d.d+-32),s=J.S(d.a,d.d+-31),r=J.S(d.a,d.d+-30),q=J.S(d.a,d.d+-29),p=D.c.nP(D.c.U(u+t+1,1),32)
d.j(0,65,p)
d.j(0,0,p)
p=D.c.nP(D.c.U(t+s+1,1),32)
d.j(0,66,p)
d.j(0,1,p)
p=D.c.nP(D.c.U(s+r+1,1),32)
d.j(0,67,p)
d.j(0,2,p)
d.j(0,3,D.c.nP(D.c.U(r+q+1,1),32))
d.j(0,96,A.eE(v,w,x))
d.j(0,64,A.eE(w,x,u))
p=A.eE(x,u,t)
d.j(0,97,p)
d.j(0,32,p)
p=A.eE(u,t,s)
d.j(0,98,p)
d.j(0,33,p)
p=A.eE(t,s,r)
d.j(0,99,p)
d.j(0,34,p)
d.j(0,35,A.eE(s,r,q))},
dzF(d){var x,w=J.S(d.a,d.d+-32),v=J.S(d.a,d.d+-31),u=J.S(d.a,d.d+-30),t=J.S(d.a,d.d+-29),s=J.S(d.a,d.d+-28),r=J.S(d.a,d.d+-27),q=J.S(d.a,d.d+-26),p=J.S(d.a,d.d+-25)
d.j(0,0,D.c.nP(D.c.U(w+v+1,1),32))
x=D.c.nP(D.c.U(v+u+1,1),32)
d.j(0,64,x)
d.j(0,1,x)
x=D.c.nP(D.c.U(u+t+1,1),32)
d.j(0,65,x)
d.j(0,2,x)
x=D.c.nP(D.c.U(t+s+1,1),32)
d.j(0,66,x)
d.j(0,3,x)
d.j(0,32,A.eE(w,v,u))
x=A.eE(v,u,t)
d.j(0,96,x)
d.j(0,33,x)
x=A.eE(u,t,s)
d.j(0,97,x)
d.j(0,34,x)
x=A.eE(t,s,r)
d.j(0,98,x)
d.j(0,35,x)
d.j(0,67,A.eE(s,r,q))
d.j(0,99,A.eE(r,q,p))},
dzx(d){var x,w=J.S(d.a,d.d+-1),v=J.S(d.a,d.d+31),u=J.S(d.a,d.d+63),t=J.S(d.a,d.d+95)
d.j(0,0,D.c.nP(D.c.U(w+v+1,1),32))
x=D.c.nP(D.c.U(v+u+1,1),32)
d.j(0,32,x)
d.j(0,2,x)
x=D.c.nP(D.c.U(u+t+1,1),32)
d.j(0,64,x)
d.j(0,34,x)
d.j(0,1,A.eE(w,v,u))
x=A.eE(v,u,t)
d.j(0,33,x)
d.j(0,3,x)
x=A.eE(u,t,t)
d.j(0,65,x)
d.j(0,35,x)
d.j(0,99,t)
d.j(0,98,t)
d.j(0,97,t)
d.j(0,96,t)
d.j(0,66,t)
d.j(0,67,t)},
dzv(d){var x=J.S(d.a,d.d+-1),w=J.S(d.a,d.d+31),v=J.S(d.a,d.d+63),u=J.S(d.a,d.d+95),t=J.S(d.a,d.d+-33),s=J.S(d.a,d.d+-32),r=J.S(d.a,d.d+-31),q=J.S(d.a,d.d+-30),p=D.c.nP(D.c.U(x+t+1,1),32)
d.j(0,34,p)
d.j(0,0,p)
p=D.c.nP(D.c.U(w+x+1,1),32)
d.j(0,66,p)
d.j(0,32,p)
p=D.c.nP(D.c.U(v+w+1,1),32)
d.j(0,98,p)
d.j(0,64,p)
d.j(0,96,D.c.nP(D.c.U(u+v+1,1),32))
d.j(0,3,A.eE(s,r,q))
d.j(0,2,A.eE(t,s,r))
p=A.eE(x,t,s)
d.j(0,35,p)
d.j(0,1,p)
p=A.eE(w,x,t)
d.j(0,67,p)
d.j(0,33,p)
p=A.eE(v,w,x)
d.j(0,99,p)
d.j(0,65,p)
d.j(0,97,A.eE(u,v,w))},
dzR(d){var x
for(x=0;x<16;++x)d.Tp(x*32,16,d,-32)},
dzP(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.S(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.Dx(u,t,t+16,v)
x+=32}},
bO1(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.Dx(w,v,v+16,d)}},
dzH(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.S(d.a,d.d+(-1+w*32))+J.S(d.a,d.d+(w-32))
A.bO1(D.c.U(x,5),d)},
dzJ(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.S(d.a,d.d+(-1+w*32))
A.bO1(D.c.U(x,4),d)},
dzI(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.S(d.a,d.d+(w-32))
A.bO1(D.c.U(x,4),d)},
dzK(d){A.bO1(128,d)},
dzS(d){var x
for(x=0;x<8;++x)d.Tp(x*32,8,d,-32)},
dzQ(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.S(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.Dx(u,t,t+8,v)
x+=32}},
bO2(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.Dx(w,v,v+8,d)}},
dzL(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.S(d.a,d.d+(w-32))+J.S(d.a,d.d+(-1+w*32))
A.bO2(D.c.U(x,4),d)},
dzM(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.S(d.a,d.d+(w-32))
A.bO2(D.c.U(x,3),d)},
dzN(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.S(d.a,d.d+(-1+w*32))
A.bO2(D.c.U(x,3),d)},
dzO(d){A.bO2(128,d)},
bNZ(d,e){return D.c.U(d*e+1073741824,16)-16384},
bO_(d,e,f,g,h){var x=e+f+g*32
d.j(0,x,A.dzt(J.S(d.a,d.d+x)+(D.c.U(h+65536,3)-8192)))},
bO0(d,e,f,g,h){A.bO_(d,0,0,e,f+g)
A.bO_(d,0,1,e,f+h)
A.bO_(d,0,2,e,f-h)
A.bO_(d,0,3,e,f-g)},
dzy(){var x,w,v,u
if(!$.d7U){for(x=-255;x<=255;++x){w=$.cX8()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.A(w)
w[v]=u
u=$.cX9()
w=D.c.U(w[v],1)
u.$flags&2&&C.A(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cXa()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.A(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cXb()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.A(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.cO8()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.A(w)
w[255+x]=v}$.d7U=!0}},
dzt(d){var x
if((d&-256)>>>0===0)x=d
else x=d<0?0:255
return x},
bNX:function bNX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dzs(){var x,w=J.l7(3,y.p)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.abO(w)},
dA7(){var x,w,v,u,t=new Uint8Array(3),s=J.l7(4,y.B)
for(x=y.V,w=0;w<4;++w){v=J.l7(8,x)
for(u=0;u<8;++u)v[u]=A.dzs()
s[w]=v}D.p.dt(t,0,3,255)
return new A.bO7(t,s)},
bO3:function bO3(){this.d=$},
bO6:function bO6(){this.b=null},
bO8:function bO8(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
abO:function abO(d){this.a=d},
bO7:function bO7(d,e){this.a=d
this.b=e},
bNY:function bNY(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
GW:function GW(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
aCo:function aCo(){this.b=this.a=0},
aCq:function aCq(d,e,f){this.a=d
this.b=e
this.c=f},
aCp:function aCp(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
aCr:function aCr(d,e,f){this.a=d
this.b=e
this.c=f},
cT9(d,e){var x,w=C.a([],y.A),v=C.a([],y.F),u=new Uint32Array(2),t=new A.aCm(d,u)
u=t.e=J.cU(D.bj.ga8(u),0,null)
x=d.b6()
u.$flags&2&&C.A(u)
u[0]=x
x=d.b6()
u.$flags&2&&C.A(u)
u[1]=x
x=d.b6()
u.$flags&2&&C.A(u)
u[2]=x
x=d.b6()
u.$flags&2&&C.A(u)
u[3]=x
x=d.b6()
u.$flags&2&&C.A(u)
u[4]=x
x=d.b6()
u.$flags&2&&C.A(u)
u[5]=x
x=d.b6()
u.$flags&2&&C.A(u)
u[6]=x
x=d.b6()
u.$flags&2&&C.A(u)
u[7]=x
t.b=!1
return new A.abQ(t,e,w,v)},
GX(d,e){return D.c.U(d+D.c.cd(1,e)-1,e)},
abQ:function abQ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=null
_.w=_.r=_.f=0
_.x=null
_.Q=_.z=_.y=0
_.as=null
_.at=0
_.ax=f
_.ay=null
_.ch=g
_.CW=0
_.cx=null
_.cy=$
_.db=0
_.dx=null
_.fr=_.dy=0},
auA:function auA(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=null
_.w=_.r=_.f=0
_.x=null
_.Q=_.z=_.y=0
_.as=null
_.at=0
_.ax=f
_.ay=null
_.ch=g
_.CW=0
_.cx=null
_.cy=$
_.db=0
_.dx=null
_.fr=_.dy=0},
aCm:function aCm(d,e){var _=this
_.a=0
_.b=!0
_.c=d
_.d=e
_.e=$},
bO4:function bO4(d,e){this.a=d
this.b=e},
Cv(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
NH(d){if(d<0)return 0
if(d>255)return 255
return d},
bO5(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
dzT(d,e,f){return 4278190080},
dzU(d,e,f){return d},
dzZ(d,e,f){return e[f]},
dA_(d,e,f){return e[f+1]},
dA0(d,e,f){return e[f-1]},
dA1(d,e,f){var x=e[f]
return A.Cv(A.Cv(d,e[f+1]),x)},
dA2(d,e,f){return A.Cv(d,e[f-1])},
dA3(d,e,f){return A.Cv(d,e[f])},
dA4(d,e,f){return A.Cv(e[f-1],e[f])},
dA5(d,e,f){return A.Cv(e[f],e[f+1])},
dzV(d,e,f){var x=e[f-1],w=e[f],v=e[f+1]
return A.Cv(A.Cv(d,x),A.Cv(w,v))},
dzW(d,e,f){var x=e[f],w=e[f-1]
return A.bO5(x>>>24,d>>>24,w>>>24)+A.bO5(x>>>16&255,d>>>16&255,w>>>16&255)+A.bO5(x>>>8&255,d>>>8&255,w>>>8&255)+A.bO5(x&255,d&255,w&255)<=0?x:d},
dzX(d,e,f){var x=e[f],w=e[f-1]
return(A.NH((d>>>24)+(x>>>24)-(w>>>24))<<24|A.NH((d>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.NH((d>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.NH((d&255)+(x&255)-(w&255)))>>>0},
dzY(d,e,f){var x,w,v,u=e[f],t=e[f-1],s=A.Cv(d,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.NH(u+D.c.ab(u-(t>>>24),2))<<24|A.NH(x+D.c.ab(x-(t>>>16&255),2))<<16|A.NH(w+D.c.ab(w-(t>>>8&255),2))<<8|A.NH(v+D.c.ab(v-(t&255),2)))>>>0},
NG:function NG(d,e){this.a=d
this.b=e},
aCn:function aCn(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bQ3:function bQ3(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
ac4:function ac4(){},
auB:function auB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=_.f=$
_.w=1
_.y=_.x=$},
cQz(d){var x,w=J.hH(d,y.R)
for(x=0;x<d;++x)w[x]=new A.atC()
return new A.a4n(w,0)},
dqI(){var x,w,v=J.l7(5,y.O)
for(x=0;x<5;++x)v[x]=A.cQz(0)
w=J.l7(64,y.u)
for(x=0;x<64;++x)w[x]=new A.atD()
return new A.a4b(v,w)},
atC:function atC(){this.b=this.a=0},
atD:function atD(){this.b=this.a=0},
a4n:function a4n(d,e){this.a=d
this.b=e},
a4b:function a4b(d,e){var _=this
_.a=d
_.b=!1
_.c=0
_.e=_.d=!1
_.f=e},
a4o:function a4o(){var _=this
_.b=_.a=null
_.e=_.d=0},
atE:function atE(d){this.a=d
this.b=null},
Xh:function Xh(d,e){this.a=d
this.b=e},
Xi:function Xi(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.r=null
_.w=""
_.y=0
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
auC:function auC(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.r=null
_.w=""
_.y=0
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
bQ4:function bQ4(d){this.a=null
this.b=d
this.c=null},
bQ7:function bQ7(d,e){this.a=d
this.b=e},
bQ5:function bQ5(d,e){this.a=d
this.b=e},
bQ6:function bQ6(d,e,f){this.a=d
this.b=e
this.c=f},
dcd(d,e){var x
if(e===D.qv)x=A.qU(d)>0
else x=d.gct()===D.am&&!d.gz9()
return x},
ddA(d,e){return e>=5&&e<=8?d.gaX():d.gc1()},
ddz(d,e){return e>=5&&e<=8?d.gc1():d.gaX()},
dOe(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.dcd(d,f))return!1
x=d.bU()
w=A.qU(d)
v=new A.cfT(x,w,A.ddA(d,o),A.ddz(d,o))
v.bBs(d,o)
u=e.bU()
t=e.a.gjU()
if(f===D.qv){if(A.qU(e)!==w)return!1
A.dHM(v,u,t,g,h,i,j,m,n)
return!0}if(e.gct()!==D.am||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.dHL(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.dHJ(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.dHK(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
dHM(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
for(x=d.f,w=0;w<i;++w){v=a1[w]
x===$&&C.d()
j[w]=v*x}for(x=e.$flags|0,v=d.e,u=d.r,t=g*l,s=0;s<a0;++s){r=a2[s]
v===$&&C.d()
u===$&&C.d()
q=v+r*u
p=(h+s)*f+t
for(w=0;w<i;++w){o=q+j[w]
for(n=0;n<l;++n,p=m){m=p+1
r=k[o+n]
x&2&&C.A(e)
e[p]=r}}}},
dHL(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=D.e.I(w)
h[x]=w-v
u=d.f
u===$&&C.d()
j[x]=v*u
i[x]=D.c.aB(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=D.e.I(r)
p=D.c.aB(q+1,0,k)
o=d.e
o===$&&C.d()
n=d.r
n===$&&C.d()
A.dGH(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
dGH(d,e,f,g,h,i,j,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=g.$flags|0,w=0;w<j;++w){v=a0[w]
u=e+v
t=a1[w]
s=e+t
r=f+v
q=f+t
p=a2[w]
for(o=0;o<i;++o,h=k){n=d[u+o]
m=d[s+o]
l=d[r+o]
k=h+1
v=D.e.I(n+p*(m-n+a3*(n+d[q+o]-l-m))+a3*(l-n))
x&2&&C.A(g)
g[h]=v}}},
dHJ(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=D.e.I(x*b1)
v=x+1
u=D.e.I(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}t=new Int32Array(a1)
for(s=a5.$flags|0,r=a4.a,q=a7*a1,p=0;p<b0;p=n){o=D.e.I(p*b2)
n=p+1
m=D.e.I(n*b2)
if(m===o)++m
l=(a8+p)*a6+q
for(k=m-o,x=0;x<a9;++x){w=a2[x]
u=a3[x]
for(j=0;j<a1;++j)t[j]=0
for(i=u-w,h=o;h<m;++h){g=a4.e
g===$&&C.d()
f=a4.r
f===$&&C.d()
e=a4.f
e===$&&C.d()
A.dIp(r,g+h*f+w*e,i,e,a1,t)}d=1/(k*i)
for(j=0;j<a1;++j,l=a0){a0=l+1
i=D.e.I(t[j]*d)
s&2&&C.A(a5)
a5[l]=i}}}},
dIp(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&C.A(i)
i[v]=u+t}},
dHK(b4,b5,b6,b7,b8,b9,c0,c1,c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=b4.b,a9=b4.a,b0=b9*4,b1=new Int32Array(b0),b2=new Uint8Array(b0),b3=new Float64Array(b9)
for(b0=b4.f,x=b4.c,w=0;w<b9;++w){v=w*c1
u=D.e.I(v)
b3[w]=v-u
for(t=w*4,s=0;s<4;++s){r=u+s-1
q=t+s
b0===$&&C.d()
b1[q]=r*b0
b2[q]=r<0||r>=x?0:1}}p=new Int32Array(4)
o=new Uint8Array(4)
n=new Int32Array(16)
m=new Float64Array(4)
for(b0=b5.$flags|0,x=b7*a8,t=b4.e,q=b4.r,l=b4.d,k=0;k<c0;++k){j=k*c2
i=D.e.I(j)
h=j-i
for(s=0;s<4;++s){g=i+s-1
t===$&&C.d()
q===$&&C.d()
p[s]=t+g*q
o[s]=g<0||g>=l?0:1}f=(b8+k)*b6+x
for(w=0;w<b9;++w){e=w*4
d=p[1]+b1[e+1]
for(a0=0;a0<4;++a0)for(a1=a0*4,s=0;s<4;++s){a2=o[a0]===0||b2[e+s]===0?d:p[a0]+b1[e+s]
n[a1+s]=a2}a3=b3[w]
for(a4=0;a4<a8;++a4,f=a7){for(a0=0;a0<4;++a0){a5=a0*4
m[a0]=A.dag(a3,a9[n[a5]+a4],a9[n[a5+1]+a4],a9[n[a5+2]+a4],a9[n[a5+3]+a4])}a6=A.dag(h,m[0],m[1],m[2],m[3])
a7=f+1
if(a6<0)e=0
else e=a6>255?255:D.e.I(a6)
b0&2&&C.A(b5)
b5[f]=e}}}},
dag(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
cfT:function cfT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
cG6(e8,e9,f0,f1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=null,e6="ifd0",e7={}
e7.a=f0
if(e8.gz9())e7.a=D.qv
x=1
if(e8.gut().h(0,e6).a.R(274)&&e8.gut().h(0,e6).ghO()!==1){w=e8.gut().h(0,e6).ghO()
w.toString
if(w>=2&&w<=8&&D.b.cX(e8.gi0(),new A.cG7(e7)))x=w
else e8=A.cFa(e8)}v=A.ddA(e8,x)
u=A.ddz(e8,x)
if(e9<=0)e9=D.e.ar(f1*(u/v))
if(f1<=0)f1=D.e.ar(e9*(v/u))
if(f1===v&&e9===u)return x===1?C.tP(e8,!1,!1):A.cFa(e8)
t=new Int32Array(f1)
for(s=0;s<f1;++s)t[s]=D.c.dr(s*v,f1)
r=new Int32Array(e9)
for(q=0;q<e9;++q)r[q]=D.c.dr(q*u,e9)
p=e8.gi0().length
for(w=x>=5,o=y.g,n=x<=8,m=e5,l=0;l<p;++l){k=e8.x
j=(k===$?e8.x=C.a([],o):k)[l]
i=A.a4t(j,e9,!0,f1)
h=m==null
if(!h)m.qh(i)
if(h)m=i
h=w&&n
g=j.a
if(h){h=g==null?e5:g.a
if(h==null)h=0}else{h=g==null?e5:g.b
if(h==null)h=0}f=h/e9
if(w&&n){h=g==null?e5:g.b
if(h==null)h=0}else{h=g==null?e5:g.a
if(h==null)h=0}e=h/f1
if(A.dOe(j,i,e7.a,0,0,f1,e9,e,f,t,r,x))continue
h=e7.a
if(h===D.vB){d=j.iv(0,0)
for(q=0;q<e9;q=a1){a0=D.e.I(q*f)
a1=q+1
a2=D.e.I(a1*f)
if(a2===a0)++a2
for(s=0;s<f1;s=a4){a3=D.e.I(s*e)
a4=s+1
a5=D.e.I(a4*e)
if(a5===a3)++a5
for(a6=a0,a7=0,a8=0,a9=0,b0=0,b1=0;a6<a2;++a6)for(b2=a3;b2<a5;++b2,++b1){h=j.a
if(h!=null)h.d6(b2,a6,d)
a7+=d.gaF()
a8+=d.gaO()
a9+=d.gaN()
b0+=d.gaL()}b3=1/b1
h=i.a
if(h!=null)h.j1(s,q,a7*b3,a8*b3,a9*b3,b0*b3)}}}else if(h===D.qv){h=j.a
if((h==null?e5:h.ge9())!=null)for(q=0;q<e9;++q){b4=r[q]
for(s=0;s<f1;++s){h=t[s]
g=j.a
h=g==null?e5:D.e.I(g.nU(h,b4).gcZ())
if(h==null)h=0
g=i.a
if(g!=null)g.mk(s,q,h)}}else{d=j.iv(0,0)
for(q=0;q<e9;++q){a6=r[q]
for(s=0;s<f1;++s){h=t[s]
g=j.a
if(g!=null)g.d6(h,a6,d)
h=d.gaF()
g=d.gaO()
b5=d.gaN()
b6=d.gaL()
b7=i.a
if(b7!=null)b7.j1(s,q,h,g,b5,b6)}}}}else if(h===D.azq){b8=j.iv(0,0)
b9=j.iv(0,0)
c0=j.iv(0,0)
c1=j.iv(0,0)
h=j.a
g=h==null
b5=g?e5:h.a
c2=(b5==null?0:b5)-1
h=g?e5:h.b
c3=(h==null?0:h)-1
for(q=0;q<e9;++q){c4=q*f
c5=D.e.I(c4)
c6=c4-c5
c7=D.c.aB(c5+1,0,c3)
for(s=0;s<f1;++s){c8=s*e
c9=D.e.I(c8)
d0=c8-c9
d1=D.c.aB(c9+1,0,c2)
h=j.a
if(h!=null)h.d6(c9,c5,b8)
h=j.a
if(h!=null)h.d6(c9,c7,b9)
h=j.a
if(h!=null)h.d6(d1,c5,c0)
h=j.a
if(h!=null)h.d6(d1,c7,c1)
h=b8.gaF()
g=c0.gaF()
b5=b9.gaF()
b6=c1.gaF()
b7=b8.gaO()
d2=c0.gaO()
d3=b9.gaO()
d4=c1.gaO()
d5=b8.gaN()
d6=c0.gaN()
d7=b9.gaN()
d8=c1.gaN()
d9=b8.gaL()
e0=c0.gaL()
e1=b9.gaL()
e2=c1.gaL()
e3=i.a
if(e3!=null)e3.j1(s,q,h+d0*(g-h+c6*(h+b6-b5-g))+c6*(b5-h),b7+d0*(d2-b7+c6*(b7+d4-d3-d2))+c6*(d3-b7),d5+d0*(d6-d5+c6*(d5+d8-d7-d6))+c6*(d7-d5),d9+d0*(e0-d9+c6*(d9+e2-e1-e0))+c6*(e1-d9))}}}else for(q=0;q<e9;++q){e4=q*f
for(s=0;s<f1;++s)i.EF(s,q,j.aWO(s*e,e4,e7.a))}}if(x!==1)m.gut().h(0,e6).shO(e5)
m.toString
return m},
cG7:function cG7(d){this.a=d},
dLk(d,e){switch(e.a){case 0:A.cHn(d)
break
case 1:A.dcL(d)
break
case 2:A.dLn(d)
break}return d},
dcL(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gi0().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=C.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=D.c.ab(q,2)
if(!s){o=J.dG(t.ga8(t))
if(o==null){t=u.a
t=t==null?d:t.ga8(t)
if(t==null)t=D.p.ga8(new Uint8Array(0))
o=J.dG(t)}n=u.a.gjU()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
D.p.c_(m,0,n,o,j)
D.p.c_(o,j,j+n,o,i)
D.p.d8(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.ge9())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.d6(h,k,d)
if(g==null)g=new C.ft()
t=u.a
f=t==null?d:t.d6(h,l,d)
if(f==null)f=new C.ft()
e=g.gcZ()
g.scZ(f.gcZ())
f.scZ(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.d6(h,k,d)
if(g==null)g=new C.ft()
t=u.a
f=t==null?d:t.d6(h,l,d)
if(f==null)f=new C.ft()
e=g.gaF()
g.saF(f.gaF())
f.saF(e)
e=g.gaO()
g.saO(f.gaO())
f.saO(e)
e=g.gaN()
g.saN(f.gaN())
f.saN(e)
e=g.gaL()
g.saL(f.gaL())
f.saL(e)}}return a1},
cHn(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gi0().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=C.a([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=D.c.ab(r,2)
o=A.qU(u)
if(o>0){t=u.a
n=t==null?e:J.dG(t.ga8(t))
if(n==null){t=u.a
t=t==null?e:t.ga8(t)
if(t==null)t=D.p.ga8(new Uint8Array(0))
n=J.dG(t)}m=u.a.gjU()
for(l=0;l<q;++l)A.de4(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.ge9())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.d6(i,l,e)
if(h==null)h=new C.ft()
t=u.a
g=t==null?e:t.d6(j,l,e)
if(g==null)g=new C.ft()
f=h.gcZ()
h.scZ(g.gcZ())
g.scZ(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.d6(i,l,e)
if(h==null)h=new C.ft()
t=u.a
g=t==null?e:t.d6(j,l,e)
if(g==null)g=new C.ft()
f=h.gaF()
h.saF(g.gaF())
g.saF(f)
f=h.gaO()
h.saO(g.gaO())
g.saO(f)
f=h.gaN()
h.saN(g.gaN())
g.saN(f)
f=h.gaL()
h.saL(g.gaL())
g.saL(f)}}return a0},
dLn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gi0().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=C.a([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.qU(u)
if(p>0){t=u.a
t=t==null?f:J.dG(t.ga8(t))
if(t==null){t=u.a
t=t==null?f:t.ga8(t)
if(t==null)t=D.p.ga8(new Uint8Array(0))
t=J.dG(t)}A.de4(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.ge9())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?D.c.ab(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.d6(j,m,f)
if(i==null)i=new C.ft()
t=u.a
h=t==null?f:t.d6(k,o,f)
if(h==null)h=new C.ft()
g=i.gcZ()
i.scZ(h.gcZ())
h.scZ(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?D.c.ab(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.d6(j,m,f)
if(i==null)i=new C.ft()
t=u.a
h=t==null?f:t.d6(k,o,f)
if(h==null)h=new C.ft()
g=i.gaF()
i.saF(h.gaF())
h.saF(g)
g=i.gaO()
i.saO(h.gaO())
h.saO(g)
g=i.gaN()
i.saN(h.gaN())
h.saN(g)
g=i.gaL()
i.saL(h.gaL())
h.saL(g)}}}return d},
baT:function baT(d,e){this.a=d
this.b=e},
a6D(d,e){return new A.bsH(d,new Uint8Array(e))},
bsH:function bsH(d,e){this.a=0
this.b=d
this.c=e},
cV_(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc1()
if(k==null)k=e.gaX()
if(h==null)h=d.gc1()<e.gc1()?d.gc1():e.gc1()
if(g==null)g=d.gaX()<e.gaX()?d.gaX():e.gaX()
x=f===B.tH
if(!x&&d.gz9())d=d.bg9(d.gqI())
w=k/g
v=l/h
u=y.q
t=J.l7(g,u)
for(s=0;s<g;++s)t[s]=n+D.e.I(s*w)
r=J.l7(h,u)
for(q=0;q<h;++q)r[q]=m+D.e.I(q*v)
if(x)A.dF6(e,d,i,j,h,g,r,t,null,D.N8)
else A.dEy(e,d,i,j,h,g,r,t,f,!1,null,D.N8)
return d},
dF6(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a2.gc1(),d=a2.gaX(),a0=A.qU(a1)
if(a0>0&&A.qU(a2)===a0&&a1.gct()===a2.gct()&&a1.gz9()===a2.gz9()&&a3>=0&&a4>=0){x=a1.bU()
w=a2.bU()
v=a1.a.gjU()
u=a2.a.gjU()
t=Math.min(a5,e-a3)
s=w.$flags|0
r=a3*a0
q=0
for(;;){if(!(q<a6&&a4+q<d))break
p=a8[q]*v
o=(a4+q)*u+r
for(n=0;n<t;++n){m=p+a7[n]*a0
for(l=0;l<a0;++l,o=k){k=o+1
j=x[m+l]
s&2&&C.A(w)
w[o]=j}}++q}return}for(i=null,q=0;q<a6;++q)for(h=a4+q,s=h>=d,n=0;n<a5;++n){g=a3+n
if(g>=e||s)continue
r=a7[n]
j=a8[q]
f=a1.a
i=f==null?null:f.d6(r,j,i)
if(i==null)i=new C.ft()
a2.EF(g,h,i)}},
dEy(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.d6(t,s,x)
if(x==null)x=new C.ft()
A.dKQ(e,f+u,v,x,l,!1,n,o)}},
dKQ(a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
if(!a6.bjN(a7,a8))return a6
if(b0===B.tH||a6.gz9())if(a6.bjN(a7,a8)){a6.nU(a7,a8).fA(a9)
return a6}x=a9.ght()
w=a9.ghf()
v=a9.ghk()
u=a9.gt(a9)<4?1:a9.geA()
if(u===0)return a6
t=a6.nU(a7,a8)
s=t.ght()
r=t.ghf()
q=t.ghk()
p=t.geA()
switch(b0.a){case 0:return a6
case 1:break
case 2:x=Math.max(s,x)
w=Math.max(r,w)
v=Math.max(q,v)
break
case 3:x=1-(1-x)*(1-s)
w=1-(1-w)*(1-r)
v=1-(1-v)*(1-q)
break
case 4:o=u*p
n=1-p
m=1-u
l=x*n+s*m
k=w*n+r*m
j=v*n+q*m
m=D.e.aB(u,0.01,1)
n=u<0
i=n?0:1
h=D.e.aB(x/m*i,0,0.99)
i=D.e.aB(u,0.01,1)
m=n?0:1
g=D.e.aB(w/i*m,0,0.99)
m=D.e.aB(u,0.01,1)
n=n?0:1
f=D.e.aB(v/m*n,0,0.99)
n=s*u
m=r*u
i=q*u
e=o<x*p+n?0:1
d=o<w*p+m?0:1
a0=o<v*p+i?0:1
x=(o+l)*(1-e)+(n/(1-h)+l)*e
w=(o+k)*(1-d)+(m/(1-g)+k)*d
v=(o+j)*(1-a0)+(i/(1-f)+j)*a0
break
case 5:x=s+x
w=r+w
v=q+v
break
case 6:x=Math.min(s,x)
w=Math.min(r,w)
v=Math.min(q,v)
break
case 7:x=s*x
w=r*w
v=q*v
break
case 8:x=x!==0?1-(1-s)/x:0
w=w!==0?1-(1-r)/w:0
v=v!==0?1-(1-q)/v:0
break
case 9:n=1-p
m=1-u
i=x*n
a1=s*m
x=2*s<p?2*x*s+i+a1:u*p-2*(p-s)*(u-x)+i+a1
i=w*n
a1=r*m
w=2*r<p?2*w*r+i+a1:u*p-2*(p-r)*(u-w)+i+a1
n=v*n
m=q*m
v=2*q<p?2*v*q+n+m:u*p-2*(p-q)*(u-v)+n+m
break
case 10:n=p===0
if(n)x=0
else{m=s/p
x=s*(u*m+2*x*(1-m))+x*(1-p)+s*(1-u)}if(n)w=0
else{m=r/p
w=r*(u*m+2*w*(1-m))+w*(1-p)+r*(1-u)}if(n)v=0
else{n=q/p
v=q*(u*n+2*v*(1-n))+v*(1-p)+q*(1-u)}break
case 11:n=2*x
m=1-p
i=1-u
a1=x*m
a2=s*i
x=n<u?n*s+a1+a2:u*p-2*(p-s)*(u-x)+a1+a2
n=2*w
a1=w*m
a2=r*i
w=n<u?n*r+a1+a2:u*p-2*(p-r)*(u-w)+a1+a2
n=2*v
m=v*m
i=q*i
v=n<u?n*q+m+i:u*p-2*(p-q)*(u-v)+m+i
break
case 12:x=Math.abs(x-s)
w=Math.abs(w-r)
v=Math.abs(v-q)
break
case 13:x=s-x
w=r-w
v=q-v
break
case 14:x=x!==0?s/x:0
w=w!==0?r/w:0
v=v!==0?q/v:0
break}a3=1-u
a4=u+p*a3
a5=a4>0?1/a4:0
t.sht((x*u+s*p*a3)*a5)
t.shf((w*u+r*p*a3)*a5)
t.shk((v*u+q*p*a3)*a5)
t.seA(a4)
return a6},
dcJ(d,e,f,g,h,i,j){var x,w=D.e.aB(Math.min(g,h),0,d.gc1()-1),v=D.e.aB(Math.min(i,j),0,d.gaX()-1),u=D.e.aB(Math.max(g,h),0,d.gc1()-1),t=D.e.aB(Math.max(i,j),0,d.gaX()-1),s=d.a.qW(0,w,v,u-w+1,t-v+1)
for(x=s.a;s.l();)x.fA(f)
return d},
cQa(d){var x=new C.JC(C.r(y.N,y.P))
x.bg(d)
return x},
dpG(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
for(x=1;x<=a3;)x=x<<1>>>0
x=x>>>1
w=x>>>1
v=C.a([0,0],y.t)
for(u=a4.$flags|0,t=x,x=w;x>=1;t=x,x=w){s=a5+a9*(a8-t)
r=a9*x
q=a9*t
p=a7*x
o=a7*t
for(n=(a6&x)>>>0!==0,m=a7*(a6-t),l=a5;l<=s;l+=q){k=l+m
for(j=l;j<=k;j+=o){i=j+p
h=j+r
g=h+p
if(a2){A.a3m(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.a3m(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.a3m(f,d,v)
a1=v[0]
u&2&&C.A(a4)
a4[j]=a1
a4[i]=v[1]
A.a3m(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.a3n(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.a3n(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.a3n(f,d,v)
a1=v[0]
u&2&&C.A(a4)
a4[j]=a1
a4[i]=v[1]
A.a3n(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.a3m(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.A(a4)
a4[h]=a1}else{A.a3n(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.A(a4)
a4[h]=a1}u&2&&C.A(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.a3m(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.A(a4)
a4[i]=n}else{A.a3n(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.A(a4)
a4[i]=n}u&2&&C.A(a4)
a4[j]=f}}w=x>>>1}},
a3m(d,e,f){var x,w,v,u,t=$.oW()
t.$flags&2&&C.A(t)
t[0]=d
x=$.pQ()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.c.U(v,1)
f[0]=u
f[1]=u-v},
a3n(d,e,f){var x=d-D.c.U(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
dLj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=268435456,j=C.cQU()
if(j.lz(d))return j
x=A.d4f(l)
if(x.lz(d))return x
w=new A.bcW(k)
if(w.lz(d))return w
v=new A.bQ4(k)
if(v.lz(d))return v
u=new A.bLG(k)
if(u.bbT(C.dd(d,!1,l,0),!0)!=null)return u
t=new A.bvJ(k)
if(t.lz(d))return t
if(A.dpF(d))return new A.b9Z(k)
s=A.dmz(!1,l)
if(s.lz(d))return s
r=C.tT(l,y.N)
q=new A.bu8(r,k)
if(q.lz(d))return q
p=new A.bLv(k)
o=C.dd(d,!1,l,0)
r=p.a=new A.aBJ(B.Cz)
r.bg(o)
if(r.bkb())return p
n=new A.bf_(k)
if(n.lz(d))return n
m=new A.bwc(k)
if(m.lz(d))return m
return l},
dcB(d){var x=A.dLj(d)
return x==null?null:x.pr(d,null)},
an6(d,e){return(d&65535)*e+((d>>>16)*e&65535)*65536>>>0},
dAw(d,e,f,g,h,i){A.dAt(i,d,e,f,g,h,!0,i)},
dAx(d,e,f,g,h,i){A.dAu(i,d,e,f,g,h,!0,i)},
dAv(d,e,f,g,h,i){A.dAs(i,d,e,f,g,h,!0,i)},
Xg(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.S(d.a,d.d+x)
v=J.S(e.a,e.d+x)
J.dF(f.a,f.d+x,w+v)}},
dAt(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=C.dd(d,!1,v,u),r=C.dd(k,!1,v,u),q=A.dp(r,v,0)
if(h===0){r.j(0,0,J.S(s.a,s.d))
A.Xg(A.dp(s,v,1),q,A.dp(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.Xg(s,A.dp(q,v,x),r,1,!0)
A.Xg(A.dp(s,v,1),q,A.dp(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
dAu(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=C.dd(d,!1,x,w),t=C.dd(k,!1,x,w),s=A.dp(t,x,0)
if(h===0){t.j(0,0,J.S(u.a,u.d))
A.Xg(A.dp(u,x,1),s,A.dp(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
while(h<v){A.Xg(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
dAs(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=C.dd(d,!1,s,r),o=C.dd(k,!1,s,r),n=A.dp(o,s,0)
if(h===0){o.j(0,0,J.S(p.a,p.d))
A.Xg(A.dp(p,s,1),n,A.dp(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.Xg(p,A.dp(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.S(n.a,n.d+(w-1))+J.S(n.a,n.d+v)-J.S(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.S(p.a,p.d+w)
J.dF(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
a4t(d,e,f,g){var x,w,v,u,t=null,s=d.e
s=s==null?t:C.a3h(s)
x=d.c
x=x==null?t:C.d1r(x)
w=d.w
v=d.r
u=d.f
u=u==null?t:new C.vg(new Uint8Array(C.bp(u.a)))
w=new C.mk(t,x,s,u,v,w,d.y,d.z)
w.bAT(d,e,f,g)
return w},
d1I(d,e,f,g,h){var x=null,w=new C.mk(x,x,x,x,0,D.bP,0,0)
w.bAS(x,d,0,x,D.am,0,0,D.bP,e,x,0,f,g,x,D.am,x,x,h,!1)
return w},
qU(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.grw()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=D.c.U(w,3)
return u.gjU()===d.gc1()*v?v:0},
dP1(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&C.A(d)
d[v]=s
d[t]=u}},
de4(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.dP1(d,w,x,g)},
cFa(d){var x,w="ifd0"
if(!d.gut().h(0,w).a.R(274)||d.gut().h(0,w).ghO()===1)return C.tP(d,!1,!1)
switch(d.gut().h(0,w).ghO()){case 2:x=A.cHn(C.tP(d,!1,!1))
break
case 3:x=A.dLk(C.tP(d,!1,!1),B.avl)
break
case 4:x=A.dcL(C.tP(d,!1,!1))
break
case 5:x=A.cHn(A.cG8(d,90))
break
case 6:x=A.cG8(d,90)
break
case 7:x=A.cHn(A.cG8(d,-90))
break
case 8:x=A.cG8(d,-90)
break
default:x=C.tP(d,!1,!1)
break}x.e=C.a3h(d.gut())
x.gut().h(0,w).shO(null)
return x},
dcm(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
a2=D.c.I(D.c.aB(a2,0,d.gc1()-1))
a3=D.c.I(D.c.aB(a3,0,d.gaX()-1))
if(a2+a1>d.gc1())a1=d.gc1()-a2
if(a3+a0>d.gaX())a0=d.gaX()-a3
x=d.gi0().length
for(w=y.g,v=e,u=0;u<x;++u){t=d.x
s=(t===$?d.x=C.a([],w):t)[u]
r=v==null
q=r?e:v.a5O()
if(q==null)q=A.a4t(s,a0,!0,a1)
if(r)v=q
p=A.qU(s)
r=!1
if(p>0)if(A.qU(q)===p){r=q.a
r=r==null?e:r.gct()
if(r==null)r=D.am
o=s.a
o=o==null?e:o.gct()
r=r===(o==null?D.am:o)}if(r){r=s.a
n=r==null?e:J.dG(r.ga8(r))
if(n==null){r=s.a
r=r==null?e:r.ga8(r)
if(r==null)r=D.p.ga8(new Uint8Array(0))
n=J.dG(r)}r=q.a
m=r==null?e:J.dG(r.ga8(r))
if(m==null){r=q.a
r=r==null?e:r.ga8(r)
if(r==null)r=D.p.ga8(new Uint8Array(0))
m=J.dG(r)}l=s.a.gjU()
k=a1*p
for(r=a2*p,j=0;j<a0;j=i){i=j+1
D.p.c_(m,j*k,i*k,n,(a3+j)*l+r)}}else for(r=q.a,r=r.gJ(r);r.l();){h=r.gq()
o=h.glF()
g=h.gmh()
f=s.a
o=f==null?e:f.d6(a2+o,a3+g,e)
h.fA(o==null?new C.ft():o)}}v.toString
return v},
cG8(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=D.c.a0(b0,360)
a9.gz9()
if(D.c.a0(a8,90)===0)switch(D.c.ab(a8,90)){case 1:return A.dI0(a9)
case 2:return A.dHZ(a9)
case 3:return A.dI_(a9)
default:return C.tP(a9,!1,!1)}x=a8*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a9.gc1()
t=a9.gc1()
s=a9.gaX()
r=a9.gaX()
q=0.5*a9.gc1()
p=0.5*a9.gaX()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a9.gi0().length
for(u=y.g,l=a9.f,k=a7,j=0;j<m;++j){i=a9.x
h=(i===$?a9.x=C.a([],u):i)[j]
t=k==null
g=t?a7:k.a5O()
if(g==null){f=D.e.I(s)
g=A.a4t(a9,D.e.I(r),!0,f)}if(t)k=g
e=h.f
if(e==null)e=l
if(e!=null){t=g.a
if(t!=null)t.ol(0,e)}for(t=g.a,t=t.gJ(t);t.l();){d=t.gq()
a0=d.glF()
a1=d.gmh()
f=a0-o
a2=a1-n
a3=q+f*w+a2*v
a4=p-f*v+a2*w
f=!1
if(a3>=0)if(a4>=0){a2=h.a
a5=a2==null
a6=a5?a7:a2.a
if(a3<(a6==null?0:a6)){f=a5?a7:a2.b
f=a4<(f==null?0:f)}}if(f)g.EF(a0,a1,h.aWO(a3,a4,D.qv))}}k.toString
return k},
dI0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gi0(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,C.q)(x),++u){t=x[u]
s=v==null
r=s?g:v.a5O()
if(r==null){q=t.a
p=q==null
o=p?g:q.b
if(o==null)o=0
q=p?g:q.a
r=A.a4t(t,q==null?0:q,!0,o)}if(s)v=r
s=t.a
s=s==null?g:s.b
n=(s==null?0:s)-1
m=A.qU(t)
if(m>0&&A.qU(r)===m){s=t.a
q=s==null
p=q?g:s.a
l=-(p==null?0:p)*m
k=q?g:J.dG(s.ga8(s))
if(k==null){s=t.a
s=s==null?g:s.ga8(s)
if(s==null)s=D.p.ga8(new Uint8Array(0))
k=J.dG(s)}s=r.a
j=s==null?g:J.dG(s.ga8(s))
if(j==null){s=r.a
s=s==null?g:s.ga8(s)
if(s==null)s=D.p.ga8(new Uint8Array(0))
j=J.dG(s)}i=0
for(;;){s=r.a
q=s==null
p=q?g:s.b
if(!(i<(p==null?0:p)))break
p=t.a
p=p==null?g:p.a
if(p==null)p=0
o=q?g:s.a
if(o==null)o=0
s=q?g:s.a
if(s==null)s=0
A.cUe(k,(n*p+i)*m,l,j,i*o*m,s,m);++i}continue}i=0
for(;;){s=r.a
s=s==null?g:s.b
if(!(i<(s==null?0:s)))break
h=0
for(;;){s=r.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.d6(i,n-h,g)
r.EF(h,i,s==null?new C.ft():s);++h}++i}}v.toString
return v},
dHZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gi0(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,C.q)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
s=v==null
n=s?h:v.a5O()
if(n==null)n=C.tP(t,!0,!0)
if(s)v=n
m=A.qU(t)
if(m>0&&A.qU(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.dG(s.ga8(s))
if(s==null){s=t.a
s=s==null?h:s.ga8(s)
if(s==null)s=D.p.ga8(new Uint8Array(0))
s=J.dG(s)}r=n.a
r=r==null?h:J.dG(r.ga8(r))
if(r==null){r=n.a
r=r==null?h:r.ga8(r)
if(r==null)r=D.p.ga8(new Uint8Array(0))
r=J.dG(r)}A.cUe(s,(k-1)*m,-m,r,0,k,m)
continue}j=0
for(;;){s=n.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=o-j
i=0
for(;;){r=n.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.d6(p-i,s,h)
n.EF(i,j,r==null?new C.ft():r);++i}++j}}v.toString
return v},
dI_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gi0(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,C.q)(x),++u){t=x[u]
s=d.a
s=s==null?g:s.a
r=(s==null?0:s)-1
s=v==null
q=s?g:v.a5O()
if(q==null){p=t.a
o=p==null
n=o?g:p.b
if(n==null)n=0
p=o?g:p.a
q=A.a4t(t,p==null?0:p,!0,n)}if(s)v=q
m=A.qU(t)
s=!1
if(m>0)if(A.qU(q)===m){s=t.a
s=s==null?g:s.a
if(s==null)s=0
p=d.a
p=p==null?g:p.a
s=s===(p==null?0:p)}if(s){s=t.a
p=s==null
o=p?g:s.a
l=(o==null?0:o)*m
k=p?g:J.dG(s.ga8(s))
if(k==null){s=t.a
s=s==null?g:s.ga8(s)
if(s==null)s=D.p.ga8(new Uint8Array(0))
k=J.dG(s)}s=q.a
j=s==null?g:J.dG(s.ga8(s))
if(j==null){s=q.a
s=s==null?g:s.ga8(s)
if(s==null)s=D.p.ga8(new Uint8Array(0))
j=J.dG(s)}i=0
for(;;){s=q.a
p=s==null
o=p?g:s.b
if(!(i<(o==null?0:o)))break
o=p?g:s.a
if(o==null)o=0
s=p?g:s.a
if(s==null)s=0
A.cUe(k,(r-i)*m,l,j,i*o*m,s,m);++i}continue}i=0
for(;;){s=q.a
s=s==null?g:s.b
if(!(i<(s==null?0:s)))break
s=r-i
h=0
for(;;){p=q.a
p=p==null?g:p.a
if(!(h<(p==null?0:p)))break
p=t.a
p=p==null?g:p.d6(s,h,g)
q.EF(h,i,p==null?new C.ft():p);++h}++i}}v.toString
return v},
cUe(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&C.A(g)
g[h]=t}},
cG9(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dch(d,e,f,g,h){var x=1-g/255
h[0]=D.e.ar(255*(1-d/255)*x)
h[1]=D.e.ar(255*(1-e/255)*x)
h[2]=D.e.ar(255*(1-f/255)*x)},
dp(d,e,f){var x=d.a,w=d.d,v=J.aL(x),u=e==null?d.c:d.d+f+e
return new C.mm(x,d.b,Math.min(v,u),w+f,d.e)}},B,E
J=c[1]
C=c[0]
D=c[2]
A=a.updateHolder(c[7],A)
B=c[8]
E=c[22]
A.xw.prototype={
P(){return"ChannelOrder."+this.b}}
A.a1Z.prototype={
dn(){return new A.a1Z(this.a)},
gct(){return D.am},
gt(d){return 4},
ge9(){return null},
h(d,e){var x
if(e>=0&&e<4){x=e<<3>>>0
x=D.c.fp((this.a&D.c.cd(255,x))>>>0,x)}else x=0
return x},
j(d,e,f){},
gcZ(){return this.h(0,0)},
gaF(){return this.h(0,0)},
gaO(){return this.h(0,1)},
gaN(){return this.h(0,2)},
gaL(){return this.h(0,3)},
geA(){return this.gaL()/255},
giD(){return C.jB(this)},
gJ(d){return new C.hZ(this)},
m(d,e){var x,w,v=this
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===v.gt(v)){x=e.gD(e)
w=C.O(v,C.z(v).i("G.E"))
x=x===C.aZ(w)}return x},
gD(d){var x=C.O(this,C.z(this).i("G.E"))
return C.aZ(x)},
$idH:1}
A.aql.prototype={
gaL(){return 255},
geA(){return 1},
gt(d){return 3}}
A.ap5.prototype={
P(){return"BlendMode."+this.b}}
A.Bt.prototype={
ja(d,e,f){var x,w=this.c+e*f
this.c=w
x=this.a
if(x>0&&w>x)throw C.o(C.bW("Animation frames exceed the maximum of "+x+" pixels"))}}
A.mY.prototype={
P(){return"BmpCompression."+this.b}}
A.b1p.prototype={}
A.Ae.prototype={
aZr(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.DL||x===B.DM}else x=!0
if(x){x=q.as=d.a_()
w=A.cG9(x)
q.CW=w
v=D.c.dZ(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.a_()
u=A.cG9(w)
q.cy=u
t=D.c.dZ(w,u)
q.db=x?255/t:0
w=q.ax=d.a_()
u=A.cG9(w)
q.dx=u
s=D.c.dZ(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.DM){o=q.ay=d.a_()
x=A.cG9(o)
q.fr=x
r=D.c.dZ(o,x)
q.fx=r>0?255/r:0}else if(q.f===16){q.ay=4278190080
q.fr=24
q.fx=1}else{q.ay=4278190080
q.fr=24
q.fx=1}}else if(q.f===16){q.as=31744
q.CW=10
q.cx=8.225806451612904
q.at=992
q.cy=5
q.db=8.225806451612904
q.ax=31
q.dx=0
q.dy=8.225806451612904
q.fx=q.fr=q.ay=0}else{q.as=16711680
q.CW=16
q.cx=1
q.at=65280
q.cy=8
q.db=1
q.ax=255
q.dx=0
q.dy=1
q.ay=4278190080
q.fr=24
q.fx=1}o=d.d
d.d=o+(p-(o-q.fy))
if(q.f<=8)q.ctk(d)},
gagH(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.d()
x=x===0}else x=!1
else x=!0
return x},
gaX(){return Math.abs(this.c)},
ctk(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.c.cd(1,s.f)
s.ch=new C.yv(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.S(d.a,d.d++)
v=J.S(d.a,d.d++)
u=J.S(d.a,d.d++)
t=J.S(d.a,d.d++)
s.ch.avp(x,u,v,w,t)}},
cgQ(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.b6()
for(v=7;v>=0;--v)e.$4(D.c.lK(w,v)&1,0,0,0)
return}else if(x===2){w=d.b6()
for(v=6;v>=0;v-=2)e.$4(D.c.lK(w,v)&2,0,0,0)}else if(x===4){w=d.b6()
e.$4(D.c.U(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.b6(),0,0,0)
return}}x=o.r
if(x===B.DL&&o.f===32){u=d.a_()
x=o.as
x===$&&C.d()
t=o.CW
t===$&&C.d()
t=D.c.dZ((u&x)>>>0,t)
x=o.cx
x===$&&C.d()
s=D.e.I(t*x)
x=o.at
x===$&&C.d()
t=o.cy
t===$&&C.d()
t=D.c.dZ((u&x)>>>0,t)
x=o.db
x===$&&C.d()
r=D.e.I(t*x)
x=o.ax
x===$&&C.d()
t=o.dx
t===$&&C.d()
t=D.c.dZ((u&x)>>>0,t)
x=o.dy
x===$&&C.d()
q=D.e.I(t*x)
if(o.gagH())p=255
else{x=o.ay
x===$&&C.d()
t=o.fr
t===$&&C.d()
t=D.c.dZ((u&x)>>>0,t)
x=o.fx
x===$&&C.d()
p=D.e.I(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.M5){q=d.b6()
r=d.b6()
s=d.b6()
p=d.b6()
return e.$4(s,r,q,o.gagH()?255:p)}else if(t===24){q=d.b6()
r=d.b6()
return e.$4(d.b6(),r,q,255)}else if(t===16){u=d.aa()
x=o.as
x===$&&C.d()
t=o.CW
t===$&&C.d()
t=D.c.dZ((u&x)>>>0,t)
x=o.cx
x===$&&C.d()
s=D.e.I(t*x)
x=o.at
x===$&&C.d()
t=o.cy
t===$&&C.d()
t=D.c.dZ((u&x)>>>0,t)
x=o.db
x===$&&C.d()
r=D.e.I(t*x)
x=o.ax
x===$&&C.d()
t=o.dx
t===$&&C.d()
t=D.c.dZ((u&x)>>>0,t)
x=o.dy
x===$&&C.d()
q=D.e.I(t*x)
if(o.gagH())p=255
else{x=o.ay
x===$&&C.d()
t=o.fr
t===$&&C.d()
t=D.c.dZ((u&x)>>>0,t)
x=o.fx
x===$&&C.d()
p=D.e.I(t*x)}return e.$4(s,r,q,p)}else throw C.o(C.bW("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gc1(){return this.b}}
A.ap8.prototype={
lz(d){var x,w
if(!A.cZC(C.dd(d,!1,null,0))||d.length<18)return!1
x=C.dd(d,!1,null,0)
x.d+=14
w=x.a_()
return w>=12&&w<=124},
jY(d){return C.h6(new A.b1o(this,d))},
bDv(d){var x
if(!this.lz(d))return null
x=C.dd(d,!1,null,0)
this.a=x
return this.b=A.dmA(x,null)},
ik(d){return C.h6(new A.b1m(this,d))},
bDu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new C.mk(f,f,f,f,0,D.bP,0,0)
x=g.a
x===$&&C.d()
w=e.a.b
w===$&&C.d()
x.d=w
w=e.b
A.oP(w,e.gaX(),g.d,!1)
v=e.f
u=D.c.ab(w*v+31,32)*4
x=e.gaX()
t=g.a
if(u*x>t.c-t.d)throw C.o(C.bW("Truncated BMP data"))
x=g.c
if(x)s=4
else if(v===1||v===4||v===8)s=1
else{t=v===32?4:3
s=t}if(x)r=D.am
else if(v===1)r=D.fY
else{if(v===2)t=D.hy
else if(v===4)t=D.hz
else t=D.am
r=t}q=x?f:e.ch
p=C.hR(f,f,r,0,D.bP,e.gaX(),f,0,s,q,D.am,w,!1)
for(o=p.gaX()-1,x=e.c,w=1/x<0,t=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:t))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.hi(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.d6(0,m,f)
if(h==null)h=new C.ft()
while(n.a<i)e.cgQ(k,new A.b1l(n,g,i,e,h))}return p},
pr(d,e){return C.h6(new A.b1n(this,d,e))},
bDt(d,e){var x=this.jY(d)
if(x==null||x.b<1||x.gaX()<1)return null
return this.ik(0)}}
A.b6v.prototype={}
A.a2o.prototype={}
A.b96.prototype={}
A.asc.prototype={}
A.aus.prototype={
alr(){return this.w},
tu(d,e,f,g,h){throw C.o(C.bW("B44 compression not yet supported."))},
W2(d,e,f){return this.tu(d,e,f,null,null)},
k(d){return C.v(this.r)+" "+this.x}}
A.JG.prototype={
P(){return"ExrChannelType."+this.b}}
A.JF.prototype={
P(){return"ExrChannelName."+this.b}}
A.asd.prototype={
bAA(d){var x=this,w=d.ap6()
x.a=w
if(w.length===0)return
x.c=B.aFU[d.a_()]
d.b6()
d.d+=3
x.f=d.a_()
x.r=d.a_()
w=x.a
if(w==="R"){x.w=!0
x.b=B.auO}else if(w==="G"){x.w=!0
x.b=B.auP}else if(w==="B"){x.w=!0
x.b=B.auQ}else if(w==="A"){x.w=!0
x.b=B.auR}else{x.w=!1
x.b=B.auS}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break}}}
A.vs.prototype={
P(){return"ExrCompressorType."+this.b}}
A.b9Y.prototype={
tu(d,e,f,g,h){throw C.o(C.bW("Unsupported compression type"))},
W2(d,e,f){return this.tu(d,e,f,null,null)}}
A.bhJ.prototype={}
A.ase.prototype={}
A.ba2.prototype={
bAB(d,e){var x,w,v,u,t,s=this,r=C.dd(d,!1,null,0)
if(r.a_()!==20000630)throw C.o(C.bW("File is not an OpenEXR image file."))
x=s.d=r.b6()
if(x!==2)throw C.o(C.bW("Cannot read version "+x+" image files."))
x=s.e=r.tl()
if((x&4294967289)>>>0!==0)throw C.o(C.bW("The file format version number's flag field contains unrecognized flags."))
w=new A.Bt(e)
if((x&16)===0){v=s.c
u=A.d29(v.length,(x&2)!==0,r,e)
if(u.w>0)v.push(u)}else for(x=s.c;;){u=A.d29(x.length,(s.e&2)!==0,r,e)
v=u.w
if(v<=0)break
w.ja(0,v,u.x)
x.push(u)}x=s.c
v=x.length
if(v===0)throw C.o(C.bW("Error reading image header"))
for(t=0;t<x.length;x.length===v||(0,C.q)(x),++t)x[t].cti(r)
s.c0S(r)},
c0S(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.q)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.c18(u,d)
else t.c13(u,d)}},
c18(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
b3===$&&C.d()
x=(b3&16)!==0
b3=b4.b
b3.toString
w=b4.CW
v=b4.ay
u=A.dp(b5,b2,0)
t=b4.c
s=b4.a
r=0
q=0
for(;;){p=b4.k1
p.toString
if(!(r<p))break
o=0
for(;;){p=b4.id
p.toString
if(!(o<p))break
for(p=q!==0,n=0,m=0;n<b4.go[r];++n)for(l=0;l<b4.fy[o];++l,++m){if(p)break
u.d=v[q][m]
if(x)if(u.a_()!==s)throw C.o(C.bW("Invalid Image Data"))
k=u.a_()
j=u.a_()
u.a_()
u.a_()
i=u.hi(u.a_())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.tu(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new C.mm(h,0,f,0,!1)
d=w.a
a0=w.b
a1=t.length
a2=0
a3=0
for(;;){if(!(a3<a0&&g<this.b))break
for(a4=0;a4<a1;++a4){if(a2>=f)break
a5=t[a4]
h=b4.dx
h.toString
a6=k*h
for(a7=0;a7<d;++a7,++a6){h=a5.c
h===$&&C.d()
switch(h.a){case 1:h=e.aa()
a8=$.fI
a9=(a8!=null?a8:C.hl())[h]
break
case 2:a9=e.aa()
break
case 0:a9=e.a_()
break
default:a9=b2}h=a5.d
h===$&&C.d()
a2+=h
h=a5.w
h===$&&C.d()
if(h){h=b3.a
b0=h==null?b2:h.d6(a6,g,b2)
if(b0==null)b0=new C.ft()
h=a5.b
h===$&&C.d()
b0.j(0,h.a,a9)}else{h=a5.a
h===$&&C.d()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.kf(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
c13(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.d()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.dp(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.a_()!==3.141592653589793)throw C.o(C.bW("Invalid Image Data"))
n=t.a_()
m=$.hy()
m.$flags&2&&C.A(m)
m[0]=n
n=$.kT()
m[0]=t.a_()
l=t.hi(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.W2(l,0,p)
m=n.length
k=new C.mm(n,0,Math.min(m,m),0,!1)}else k=l
j=k.c-k.d
i=r.length
h=0
for(;;){if(!(h<u&&p<this.b))break
g=a6.cy[p]
if(g>=j)break
for(f=0;f<i;++f){if(g>=j)break
e=r[f]
d=a6.w
for(a0=0;a0<d;++a0){n=e.c
n===$&&C.d()
switch(n.a){case 1:n=k.aa()
m=$.fI
a1=(m!=null?m:C.hl())[n]
break
case 2:a1=k.aa()
break
case 0:a1=k.a_()
break
default:a1=a4}n=e.d
n===$&&C.d()
g+=n
n=e.w
n===$&&C.d()
if(n){n=a5.a
a2=n==null?a4:n.d6(a0,p,a4)
if(a2==null)a2=new C.ft()
n=e.b
n===$&&C.d()
a2.j(0,n.a,a1)}else{n=e.a
n===$&&C.d()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.kf(a0,p,a1,0,0)}}}++h;++p}}},
gc1(){return this.a},
gaX(){return this.b}}
A.a3l.prototype={
bAC(b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=C.r(y.N,y.v)
for(x=a9.e,w=y.t,v=a9.c,u=D.ip;;){t=b4.ap6()
if(t.length===0)break
s=b4.ap6()
r=b4.a_()
q=b4.hi(r)
b4.d=b4.d+(q.c-q.d)
x.j(0,t,new A.asc(s,r))
switch(t){case"channels":for(;;){p=new A.asd()
p.bAA(q)
o=p.a
o===$&&C.d()
if(o.length===0)break
n=p.w
n===$&&C.d()
if(n){++a9.d
o=p.c
o===$&&C.d()
if(o===B.Pd)u=D.ip
else u=o===B.Pe?D.jb:D.k3}else{n=p.c
n===$&&C.d()
b1.j(0,o,n)}v.push(p)}break
case"chromaticities":o=new Float32Array(8)
a9.at=o
n=q.a_()
m=$.hy()
m.$flags&2&&C.A(m)
m[0]=n
n=$.I9()
o[0]=n[0]
o=a9.at
m[0]=q.a_()
l=n[0]
o.$flags&2&&C.A(o)
o[1]=l
l=a9.at
m[0]=q.a_()
o=n[0]
l.$flags&2&&C.A(l)
l[2]=o
o=a9.at
m[0]=q.a_()
l=n[0]
o.$flags&2&&C.A(o)
o[3]=l
l=a9.at
m[0]=q.a_()
o=n[0]
l.$flags&2&&C.A(l)
l[4]=o
o=a9.at
m[0]=q.a_()
l=n[0]
o.$flags&2&&C.A(o)
o[5]=l
l=a9.at
m[0]=q.a_()
o=n[0]
l.$flags&2&&C.A(l)
l[6]=o
o=a9.at
m[0]=q.a_()
n=n[0]
o.$flags&2&&C.A(o)
o[7]=n
break
case"compression":a9.ax=B.aIB[J.S(q.a,q.d++)]
break
case"dataWindow":o=q.a_()
n=$.hy()
n.$flags&2&&C.A(n)
n[0]=o
o=$.kT()
m=o[0]
n[0]=q.a_()
l=o[0]
n[0]=q.a_()
k=o[0]
n[0]=q.a_()
o=a9.r=C.a([m,l,k,o[0]],w)
a9.w=o[2]-o[0]+1
a9.x=o[3]-o[1]+1
break
case"displayWindow":o=q.a_()
n=$.hy()
n.$flags&2&&C.A(n)
n[0]=o
$.kT()
n[0]=q.a_()
n[0]=q.a_()
n[0]=q.a_()
break
case"lineOrder":break
case"pixelAspectRatio":o=q.a_()
n=$.hy()
n.$flags&2&&C.A(n)
n[0]=o
$.I9()
break
case"screenWindowCenter":o=q.a_()
n=$.hy()
n.$flags&2&&C.A(n)
n[0]=o
$.I9()
n[0]=q.a_()
break
case"screenWindowWidth":o=q.a_()
n=$.hy()
n.$flags&2&&C.A(n)
n[0]=o
$.I9()
break
case"tiles":a9.dx=q.a_()
a9.dy=q.a_()
j=J.S(q.a,q.d++)
a9.fr=j&15
a9.fx=D.c.U(j,4)&15
break
case"type":i=q.ap6()
if(i!=="deepscanline")if(i!=="deeptile")throw C.o(C.bW("EXR Invalid type: "+i))
break
default:break}}x=a9.w
if(x===0&&a9.x===0)return
A.oP(x,a9.x,b5,!1)
x=a9.w
a9.b=C.hR(b0,b0,u,0,D.bP,a9.x,b0,0,a9.d,b0,D.am,x,!1)
for(x=new C.aM(b1,b1.$ti.i("aM<1,2>")).gJ(0);x.l();){h=x.d
switch(h.b.a){case 1:w=a9.w
o=a9.x
w=new C.SF(new Uint16Array(w*o),w,o,1)
break
case 2:w=a9.w
o=a9.x
w=new C.SG(new Float32Array(w*o),w,o,1)
break
case 0:w=a9.w
o=a9.x
w=new C.SJ(new Uint32Array(w*o),w,o,1)
break
default:w=b0}o=a9.b
o.toString
o.bsC(h.a,w)}if(a9.db){g={}
f=a9.dx
if(f==null)f=0
e=a9.dy
if(e==null)e=0
if(f<1||e<1)throw C.o(C.bW("Invalid EXR tile size"))
A.oP(f,e,b5,!1)
x=a9.r
x===$&&C.d()
a9.id=a9.bEt(x[0],x[2],x[1],x[3])
x=a9.r
a9.k1=a9.bEu(x[0],x[2],x[1],x[3])
if(a9.fr!==2)a9.k1=1
x=a9.id
x.toString
w=a9.r
a9.fy=a9.b04(x,w[0],w[2],a9.dx,a9.fx)
w=a9.k1
w.toString
x=a9.r
a9.go=a9.b04(w,x[1],x[3],a9.dy,a9.fx)
x=a9.bEp()
a9.k2=x
w=a9.dx
w.toString
w=x*w
a9.k3=w
a9.CW=A.d0p(a9.ax,a9,w,a9.dy)
x=a9.k1
x.toString
w=a9.id
v=a9.fy
o=a9.go
d=0
a0=0
for(;a0<x;++a0){w.toString
a1=0
for(;a1<w;++a1)d+=v[a1]*o[a0]}if(d*8>b4.c-b4.d)throw C.o(C.bW("Truncated EXR data"))
g.a=g.b=0
x=a9.id
x.toString
w=a9.k1
w.toString
a9.ay=C.a5C(x*w,new A.ba3(g,a9),!0,y.E)}else{x=a9.x
w=a9.ch=new Uint32Array(x+1)
for(o=v.length,n=a9.r,m=a9.w,a2=0;a2<o;++a2){a3=v[a2]
l=a3.d
l===$&&C.d()
k=a3.f
k===$&&C.d()
a4=D.c.dr(l*m,k)
for(l=a3.r,a5=0;a5<x;++a5){n===$&&C.d()
k=n[1]
l===$&&C.d()
if(D.c.a0(a5+k,l)===0)w[a5]=w[a5]+a4}}for(a6=0,a5=0;a5<x;++a5)a6=Math.max(a6,w[a5])
x=A.d0p(a9.ax,a9,a6,b0)
a9.CW=x
x=a9.cx=x.alr()
w=a9.ch
v=w.length
o=new Uint32Array(v)
a9.cy=o
for(--v,a7=0,a8=0;a8<=v;++a8){if(D.c.a0(a8,x)===0)a7=0
o[a8]=a7
a7+=w[a8]}x=D.c.dr(a9.x+x,x)
a9.ay=C.a([new Uint32Array(x-1)],y.w)}},
bEt(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.axv(w):u.awA(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.axv(v):u.awA(v))+1
break
default:throw C.o(C.bW("Unknown LevelMode format."))}return x},
bEu(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.axv(w):u.awA(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.axv(v):u.awA(v))+1
break
default:throw C.o(C.bW("Unknown LevelMode format."))}return x},
axv(d){var x
for(x=0;d>1;){++x
d=D.c.U(d,1)}return x},
awA(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.c.U(d,1)}return x+w},
bEp(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.d()
v+=t}return v},
b04(d,e,f,g,h){var x,w,v,u,t,s,r=J.l7(d,y.q)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.c.cd(1,v)
t=D.c.dr(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.c.dr(s+g-1,g)}return r}}
A.aut.prototype={
cti(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.mZ()
v.$flags&2&&C.A(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.mZ()
v.$flags&2&&C.A(v)
v[x]=u}}}}
A.bhK.prototype={
bAU(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.l7(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aMj()
u.y=s
w=u.w
w.toString
v=D.c.ab(w*u.x,2)
u.z=new Uint16Array(v)},
alr(){return this.x},
tu(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
if(a7==null)a7=a3.c.w
if(a8==null)a8=a3.c.cx
x=a5+a7-1
w=a6+a8-1
v=a3.c
u=v.w
if(x>u)x=u-1
u=v.x
if(w>u)w=u-1
a3.a=x-a5+1
a3.b=w-a6+1
t=v.c
s=t.length
for(r=0,q=0;q<s;++q){p=t[q]
v=a3.y
v===$&&C.d()
o=v[q]
o.b=o.a=r
v=p.f
v===$&&C.d()
n=D.c.dr(a5,v)
m=D.c.dr(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.d()
n=D.c.dr(a6,u)
m=D.c.dr(w,u)
l=n*u<a6?0:1
l=m-n+l
o.d=l
o.e=u
u=p.d
u===$&&C.d()
u=u/2|0
o.f=u
r+=v*l*u}k=a4.aa()
j=a4.aa()
if(j>=8192)throw C.o(C.bW("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.dl(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.S(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.c2I(i,d)
A.dpD(a4,a4.a_(),a3.z,r)
for(q=0;q<s;++q){v=a3.y
v===$&&C.d()
o=v[q]
f=0
for(;;){v=o.f
v===$&&C.d()
if(!(f<v))break
u=a3.z
u.toString
l=o.a
l===$&&C.d()
a1=o.c
a1===$&&C.d()
a2=o.d
a2===$&&C.d()
A.dpG(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.bCT(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.a6D(!1,v*a3.x+73728)}v.a=0
for(;a6<=w;++a6)for(q=0;q<s;++q){v=a3.y
v===$&&C.d()
o=v[q]
v=o.e
v===$&&C.d()
if(D.c.a0(a6,v)!==0)continue
v=o.c
v===$&&C.d()
u=o.f
u===$&&C.d()
a5=v*u
for(;a5>0;--a5){v=a3.r
v.toString
u=a3.z
u.toString
l=o.b
l===$&&C.d()
o.b=l+1
v.kL(u[l])}}v=a3.r
return J.cU(D.p.ga8(v.c),0,v.a)},
W2(d,e,f){return this.tu(d,e,f,null,null)},
bCT(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.A(e)
e[w]=v}},
c2I(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.A(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.A(e)
e[u]=0}return w-1}}
A.aMj.prototype={}
A.bhL.prototype={
alr(){return this.w},
tu(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.bU(),d=f.r
d.toString
d=f.w*d
x=C.aXe(e,d)
e=f.x;(e==null?f.x=A.a6D(!1,d):e).a=0
w=C.a([0,0,0,0],y.t)
v=new Uint32Array(1)
u=J.cU(D.bj.ga8(v),0,null)
if(a3==null)a3=f.c.w
if(a4==null)a4=f.c.cx
t=a1+a3-1
s=a2+a4-1
e=f.c
d=e.w
if(t>d)t=d-1
d=e.x
if(s>d)s=d-1
f.a=t-a1+1
f.b=s-a2+1
e=e.c
r=e.length
for(q=a2,p=0;q<=s;++q)for(o=0;o<r;++o){n=e[o]
d=n.r
d===$&&C.d()
if(D.c.a0(a2,d)!==0)continue
d=n.f
d===$&&C.d()
m=D.c.dr(a1,d)
l=D.c.dr(t,d)
d=m*d<a1?0:1
k=l-m+d
v[0]=0
d=n.c
d===$&&C.d()
switch(d.a){case 0:w[0]=p
d=p+k
w[1]=d
d+=k
w[2]=d
p=d+k
for(j=0;j<k;++j){d=w[0]
w[0]=d+1
d=x[d]
i=w[1]
w[1]=i+1
i=x[i]
h=w[2]
w[2]=h+1
h=x[h]
v[0]=v[0]+((d<<24|i<<16|h<<8)>>>0)
for(g=0;g<4;++g)f.x.b5(u[g])}break
case 1:w[0]=p
d=p+k
w[1]=d
p=d+k
for(j=0;j<k;++j){d=w[0]
w[0]=d+1
d=x[d]
i=w[1]
w[1]=i+1
i=x[i]
v[0]=v[0]+((d<<8|i)>>>0)
for(g=0;g<2;++g)f.x.b5(u[g])}break
case 2:w[0]=p
d=p+k
w[1]=d
d+=k
w[2]=d
p=d+k
for(j=0;j<k;++j){d=w[0]
w[0]=d+1
d=x[d]
i=w[1]
w[1]=i+1
i=x[i]
h=w[2]
w[2]=h+1
h=x[h]
v[0]=v[0]+((d<<24|i<<16|h<<8)>>>0)
for(g=0;g<4;++g)f.x.b5(u[g])}break}}e=f.x
return J.cU(D.p.ga8(e.c),0,e.a)},
W2(d,e,f){return this.tu(d,e,f,null,null)}}
A.bhM.prototype={
alr(){return 1},
tu(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.a6D(!1,(h-d.d)*2)
if(a0==null)a0=i.c.w
if(a1==null)a1=i.c.cx
x=e+a0-1
w=f+a1-1
v=i.c
u=v.w
if(x>u)x=u-1
v=v.x
if(w>v)w=v-1
i.a=x-e+1
i.b=w-f+1
while(v=d.d,v<h){u=d.a
d.d=v+1
v=J.S(u,v)
u=$.oX()
u.$flags&2&&C.A(u)
u[0]=v
t=$.pR()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.b5(J.S(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.b5(J.S(d.a,d.d++))}q=J.cU(D.p.ga8(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.A(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.c.ab(p+1,2)
for(n=0,m=0;;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.A(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
W2(d,e,f){return this.tu(d,e,f,null,null)},
k(d){return C.v(this.w)}}
A.auu.prototype={
alr(){return this.x},
tu(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=d.bU(),k=m.w
if(k==null)k=0
x=C.aXe(l,k*m.x)
if(g==null)g=m.c.w
if(h==null)h=m.c.cx
w=e+g-1
v=f+h-1
l=m.c
k=l.w
if(w>k)w=k-1
l=l.x
if(v>l)v=l-1
m.a=w-e+1
m.b=v-f+1
u=x.length
for(l=x.$flags|0,t=1;t<u;++t){k=x[t-1]
s=x[t]
l&2&&C.A(x)
x[t]=k+s-128}l=m.y
if(l==null||l.length!==u)l=m.y=new Uint8Array(u)
k=D.c.ab(u+1,2)
for(r=0,q=0;;k=n,r=o){if(q<u){p=q+1
o=r+1
s=x[r]
l.$flags&2&&C.A(l)
l[q]=s}else break
if(p<u){q=p+1
n=k+1
l[p]=x[k]}else break}return l},
W2(d,e,f){return this.tu(d,e,f,null,null)},
k(d){return C.v(this.w)}}
A.b9Z.prototype={
jY(d){return C.h6(new A.ba1(this,d))},
ik(d){return C.h6(new A.ba_(this,d))},
bKH(d){var x=this.a
if(x==null)return null
return x.c[d].b},
pr(d,e){return C.h6(new A.ba0(this,d,e))},
bKG(d,e){if(this.jY(d)==null)return null
return this.ik(0)}}
A.a41.prototype={
cjY(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(g===0&&j.c!=null){x=j.c
x.toString
return x}for(x=j.b,w=j.d,v=-1,u=-1,t=0;t<x;++t){s=w.oS(t)
r=w.oQ(t)
q=w.oN(t)
p=w.oM(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
aWM(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new C.yv(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.oS(u)
s=x.oQ(u)
r=x.oN(u)
v.avp(u,t,s,r,u===q.c?0:255)}return v}}
A.a42.prototype={
bAE(d){var x,w,v,u,t,s,r=this
r.a=d.aa()
r.b=d.aa()
r.c=d.aa()
r.d=d.aa()
x=d.b6()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.d1a(D.c.cd(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.S(d.a,d.d++)
t=J.S(d.a,d.d++)
s=J.S(d.a,d.d++)
v.d.r1(w,u,t,s)}}r.y=d.d-d.b}}
A.auv.prototype={}
A.Sg.prototype={
gc1(){return this.a},
gaX(){return this.b}}
A.bcW.prototype={
lz(d){var x,w
this.r=C.dd(d,!1,null,0)
this.a=new A.Sg(C.a([],y.b))
try{x=this.b4c()
return x}catch(w){return!1}},
jY(d){return C.h6(new A.bcZ(this,d))},
bMT(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.r=C.dd(d,!1,null,0)
n.a=new A.Sg(C.a([],y.b))
if(!n.b4c())return null
u=n.a
A.oP(u.a,u.b,n.b,!0)
try{while(u=n.r,t=u.d,t<u.c){s=u.a
u.d=t+1
x=J.S(s,t)
switch(x){case 44:w=n.baR()
if(w==null){u=n.a
return u}u=w
u.r=n.f
u.w=n.d
if(n.c!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.a41(t,s,r,new C.yv(new Uint8Array(C.bp(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.e}n.a.r.push(w)
break
case 33:u=n.r
v=J.S(u.a,u.d++)
if(J.p(v,255)){u=n.r
if(u.iH(J.S(u.a,u.d++))==="NETSCAPE2.0"){q=J.S(u.a,u.d++)
p=J.S(u.a,u.d++)
if(q===3&&p===1)n.w=u.aa()}else n.azW()}else if(J.p(v,249)){u=n.r
u.toString
n.c0J(u)}else n.azW()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
c0J(d){var x,w,v,u=this
d.b6()
x=d.b6()
u.f=d.aa()
u.e=d.b6()
d.b6()
u.d=D.c.U(x,2)&7
u.c=x&1
w=d.avJ(1,0)
if(J.S(w.a,w.d)===44){++d.d
v=u.baR()
if(v==null)return
v.r=u.f
v.w=u.d
w=u.c!==0
v.x=w?u.e:-1
if(w){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.dqz(w)}if(w!=null)w.c=u.e}u.a.r.push(v)}},
ik(d){return C.h6(new A.bcX(this,d))},
bMS(d){var x,w,v,u=this,t=u.r
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.y
x===$&&C.d()
t.d=x
return u.bHP(v)},
pr(d,e){return C.h6(new A.bcY(this,d,e))},
bMR(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a2.jY(a4)==null)return a3
x=a2.a
w=x.r.length
if(w===1)return a2.ik(0)
new A.Bt(a2.b).ja(0,x.a*w,x.b)
for(x=y.q,v=a3,u=v,t=0;w=a2.a.r,t<w.length;++t){a5=w[t]
s=a2.ik(t)
if(s==null)return a3
s.y=a5.r*10
if(u==null||v==null){s.r=a2.w
v=s
u=v
continue}w=s.a
r=w==null
q=r?a3:w.a
if(q==null)q=0
p=v.a
o=p==null
n=o?a3:p.a
m=!1
if(q===(n==null?0:n)){w=r?a3:w.b
if(w==null)w=0
r=o?a3:p.b
if(w===(r==null?0:r)){w=a5.a
w===$&&C.d()
if(w===0){w=a5.b
w===$&&C.d()
w=w===0&&a5.w===2}else w=m}else w=m}else w=m
if(w){u.qh(s)
v=s
continue}l=a5.f
if(!(l!=null)){w=a2.a.e
w.toString
l=w}w=o?a3:p.a
if(w==null)w=0
r=o?a3:p.b
if(r==null)r=0
k=C.hR(a3,a3,D.am,0,D.bP,r,a3,0,1,l.aWM(),D.am,w,!1)
w=a5.w
if(w===2){w=k.a
j=w==null?a3:J.dG(w.ga8(w))
if(j==null){w=k.a
w=w==null?a3:w.ga8(w)
if(w==null)w=D.p.ga8(new Uint8Array(0))
j=J.dG(w)}w=a5.x
r=j.length
if(w!==-1)D.p.dt(j,0,r,w)
else{w=a2.a.c.a
D.p.dt(j,0,r,!D.p.gY(w)?w[0]:0)}}else if(w!==3)if(a5.f!=null){w=v.a
i=w==null?a3:w.ge9()
h=C.r(x,x)
for(w=i.a,g=0;g<w;++g)h.j(0,g,l.cjY(i.oS(g),i.oQ(g),i.oN(g),i.oM(g)))
w=k.a
f=w==null?a3:J.dG(w.ga8(w))
if(f==null){w=k.a
w=w==null?a3:w.ga8(w)
if(w==null)w=D.p.ga8(new Uint8Array(0))
f=J.dG(w)}w=v.a
e=w==null?a3:J.dG(w.ga8(w))
if(e==null){w=v.a
w=w==null?a3:w.ga8(w)
if(w==null)w=D.p.ga8(new Uint8Array(0))
e=J.dG(w)}for(d=f.length,w=f.$flags|0,a0=0;a0<d;++a0){a1=h.h(0,e[a0])
if(a1!=null&&a1!==-1){w&2&&C.A(f)
f[a0]=a1}}}k.y=s.y
w=a5.a
w===$&&C.d()
r=a5.b
r===$&&C.d()
a2.bG5(s,k,w,r)
u.qh(k)
v=k}return u},
baR(){var x,w=this.r
if(w.d>=w.c)return null
x=new A.auv()
x.bAE(w);++this.r.d
this.azW()
return x},
bHP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(k.x==null){k.x=new Uint8Array(256)
k.y=new Uint8Array(4095)
k.z=new Uint8Array(4096)
k.Q=new Uint32Array(4096)}x=k.as=k.r.b6()
w=D.c.c2(1,x)
k.fr=w;++w
k.dy=w
k.dx=w+1;++x
k.db=x
k.cy=D.c.c2(1,x)
k.ch=0
k.cx=4098
k.ax=k.ay=0
x=k.x
x.toString
x.$flags&2&&C.A(x)
x[0]=0
x=k.Q
x.toString
D.bj.dt(x,0,4096,4098)
x=d.c
x===$&&C.d()
w=d.d
w===$&&C.d()
v=d.a
v===$&&C.d()
u=k.a
if(v+x<=u.a){v=d.b
v===$&&C.d()
v=v+w>u.b}else v=!0
if(v)return j
t=d.f
if(!(t!=null)){v=u.e
v.toString
t=v}k.at=x*w
s=C.hR(j,j,D.am,0,D.bP,w,j,0,1,t.aWM(),D.am,x,!1)
r=new Uint8Array(x)
v=d.e
v===$&&C.d()
if(v){v=d.b
v===$&&C.d()
for(w=v+w,q=0,p=0;q<4;++q)for(o=v+B.aAs[q];o<w;o+=B.aE8[q],++p){if(!k.b3I(r))return s
u=s.a
n=u==null
m=n?j:u.a
l=o*(m==null?0:m)
u=n?j:J.dG(u.ga8(u))
if(u==null){u=s.a
u=u==null?j:u.ga8(u)
if(u==null)u=D.p.ga8(new Uint8Array(0))
u=J.dG(u)}D.p.d8(u,l,l+x,r)}}else for(o=0;o<w;++o){if(!k.b3I(r))return s
v=s.a
u=v==null
n=u?j:v.a
l=o*(n==null?0:n)
v=u?j:J.dG(v.ga8(v))
if(v==null){v=s.a
v=v==null?j:v.ga8(v)
if(v==null)v=D.p.ga8(new Uint8Array(0))
v=J.dG(v)}D.p.d8(v,l,l+x,r)}return s},
bG5(d,e,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.a,h=i==null?null:i.ge9(),g=h.a,f=J.hH(g,y.cB)
for(x=0;x<g;++x)f[x]=h.oM(x)!==0
w=d.bU()
v=e.bU()
u=d.gc1()
t=e.gc1()
s=e.gaX()
i=d.a
r=f.length
q=v.$flags|0
p=i==null
o=0
for(;;){n=p?null:i.b
if(!(o<(n==null?0:n)))break
m=o+a1
if(m>=s)break
for(l=o*u,n=m*t,k=0;k<u;++k,++l){j=k+a0
if(j>=t)break
x=w[l]
if(x<r&&f[x]){q&2&&C.A(v)
v[n+j]=x}}++o}},
b4c(){var x,w,v,u,t,s=this,r=s.r.iH(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.r.aa()
x=s.a
x.toString
x.b=s.r.aa()
w=s.r.b6()
x=s.a
x.toString
x.c=new C.vg(new Uint8Array(C.bp(C.a([s.r.b6()],y.t))));++s.r.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.d1a(D.c.cd(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.r
u=J.S(x.a,x.d++)
x=s.r
t=J.S(x.a,x.d++)
x=s.r
w=J.S(x.a,x.d++)
s.a.e.d.r1(v,u,t,w)}}s.a.toString
return!0},
b3I(d){var x=this,w=x.at
w.toString
x.at=w-d.length
if(!x.bIa(d))return!1
if(x.at===0)x.azW()
return!0},
azW(){var x,w,v,u=this.r
if(u.d>=u.c)return!0
x=u.b6()
for(;;){if(x!==0){u=this.r
u=u.d<u.c}else u=!1
if(!u)break
u=this.r
w=u.d+=x
if(w>=u.c)return!0
v=u.a
u.d=w+1
x=J.S(v,w)}return!0},
bIa(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ch
if(k>4095)return!1
x=d.length
w=0
if(k!==0){v=d.$flags|0
for(;;){if(!(k!==0&&w<x))break
u=w+1
t=l.y
t===$&&C.d()
k=l.ch=k-1
t=t[k]
v&2&&C.A(d)
d[w]=t
w=u}}for(k=d.$flags|0;w<x;){s=l.CW=l.bI9()
if(s==null)return!1
v=l.dy
if(s===v)return!1
t=l.fr
if(s===t){for(t=l.Q,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.A(t)
t[r]=4098}l.dx=v+1
v=l.as+1
l.db=v
l.cy=D.c.c2(1,v)
l.cx=4098}else{if(s<t){u=w+1
k&2&&C.A(d)
d[w]=s
w=u}else{v=l.Q
if(v[s]===4098){q=l.dx-2
if(s===q){s=l.cx
p=l.z
p===$&&C.d()
o=l.y
o===$&&C.d()
n=l.ch++
t=l.aL3(v,s,t)
o.$flags&2&&C.A(o)
o[n]=t
p.$flags&2&&C.A(p)
p[q]=t}else return!1}r=0
for(;;){m=r+1
if(!(r<=4095&&s>l.fr&&s<=4095))break
v=l.y
v===$&&C.d()
t=l.ch++
q=l.z
q===$&&C.d()
q=q[s]
v.$flags&2&&C.A(v)
v[t]=q
s=l.Q[s]
r=m}if(m>=4095||s>4095)return!1
v=l.y
v===$&&C.d()
t=l.ch
q=l.ch=t+1
v.$flags&2&&C.A(v)
v[t]=s
t=q
for(;;){if(!(t!==0&&w<x))break
u=w+1
t=l.ch=t-1
q=v[t]
k&2&&C.A(d)
d[w]=q
w=u}}v=l.cx
if(v!==4098&&l.Q[l.dx-2]===4098){t=l.Q
t.toString
q=l.dx-2
t.$flags&2&&C.A(t)
t[q]=v
p=l.CW
o=l.z
n=l.fr
if(p===q){o===$&&C.d()
v=l.aL3(t,v,n)
o.$flags&2&&C.A(o)
o[q]=v}else{o===$&&C.d()
p.toString
v=l.aL3(t,p,n)
o.$flags&2&&C.A(o)
o[q]=v}}v=l.CW
v.toString
l.cx=v}}return!0},
bI9(){var x,w,v,u,t=this
if(t.db>12)return null
while(x=t.ay,w=t.db,x<w){x=t.bDI()
x.toString
w=t.ax
v=t.ay
t.ax=(w|D.c.c2(x,v))>>>0
t.ay=v+8}v=t.ax
u=B.aEH[w]
t.ax=D.c.dZ(v,w)
t.ay=x-w
x=t.dx
if(x<4097){++x
t.dx=x
x=x>t.cy&&w<12}else x=!1
if(x){t.cy=t.cy<<1>>>0
t.db=w+1}return v&u},
aL3(d,e,f){var x,w,v=0
for(;;){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
bDI(){var x,w,v=this,u=v.x,t=u[0],s=u.$flags|0
if(t===0){t=v.r.b6()
s&2&&C.A(u)
u[0]=t
u=v.x
t=u[0]
if(t===0)return null
D.p.d8(u,1,1+t,v.r.dl(t).bU())
u=v.x
x=u[1]
u.$flags&2&&C.A(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.A(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Sw.prototype={
P(){return"IcoType."+this.b}}
A.bf3.prototype={
gc1(){return 0},
gaX(){return 0}}
A.atX.prototype={}
A.beZ.prototype={
gaX(){return D.c.ab(A.Ae.prototype.gaX.call(this),2)},
gagH(){return!(this.d===40&&this.f===32)&&A.Ae.prototype.gagH.call(this)}}
A.bf_.prototype={
lz(d){var x,w=this,v=C.dd(d,!1,null,0)
w.a=v
try{w.b=A.d1s(v)}catch(x){w.b=null}return w.b!=null},
jY(d){return C.h6(new A.bf2(this,d))},
pr(d,e){return C.h6(new A.bf1(this,d,e))},
bSC(d,e){var x,w,v,u,t,s,r=this,q=null
if(r.jY(d)==null)return q
x=r.b.e.length
if(x===1)return r.ik(0)
w=new A.Bt(r.c)
for(v=q,u=0;u<r.b.e.length;++u){e=r.ik(u)
if(e==null)continue
x=e.a
t=x==null
s=t?q:x.a
if(s==null)s=0
x=t?q:x.b
w.ja(0,s,x==null?0:x)
if(v==null){e.w=D.bP
v=e}else v.qh(e)}return v},
ik(d){return C.h6(new A.bf0(this,d))},
bSD(b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.a
if(a9!=null){x=a7.b
x=x==null||b0>=x.d}else x=!0
if(x)return a8
w=a7.b.e[b0]
x=a9.a
a9=a9.b+w.e
v=w.d
u=J.DA(x,a9,a9+v)
a9=a7.c
t=A.d4f(a9)
y.p.a(u)
if(t.lz(u))return t.pr(u,0)
s=A.a6D(!1,14)
s.kL(19778)
s.kM(v)
s.kM(0)
s.kM(0)
x=C.dd(u,!1,a8,0)
v=A.cZB(C.dd(J.cU(D.p.ga8(s.c),0,s.a),!1,a8,0))
r=x.d
q=x.a_()
p=x.a_()
o=$.hy()
o.$flags&2&&C.A(o)
o[0]=p
p=$.kT()
n=p[0]
o[0]=x.a_()
p=p[0]
m=x.aa()
l=x.aa()
k=x.a_()
if(k>=14)C.Y(C.bW("Unsupported BMP compression type: "+k))
k=B.Z4[k]
x.a_()
o[0]=x.a_()
o[0]=x.a_()
o=x.a_()
x.a_()
j=new A.beZ(v,n,p,q,m,l,k,o,r)
j.aZr(x,v)
if(q!==40&&m!==1)return a8
i=o===0&&l<=8?40+4*D.c.cd(1,l):40+4*o
v.b=i
s.a-=4
s.kM(i)
h=C.dd(u,!1,a8,0)
g=new A.b6v(!0,a9)
g.a=h
g.b=j
f=g.ik(0)
if(l>=32)return f
e=32-D.c.a0(n,32)
d=D.c.ab(e===32?n:n+e,8)
for(a9=p<0,x=p===0,p=1/p<0,a0=0;a0<D.c.ab(A.Ae.prototype.gaX.call(j),2);++a0){if(!(x?p:a9))a1=a0
else{v=f.a
v=v==null?a8:v.b
a1=(v==null?0:v)-1-a0}a2=h.hi(d)
h.d=h.d+(a2.c-a2.d)
v=f.a
a3=v==null?a8:v.d6(0,a1,a8)
if(a3==null)a3=new C.ft()
for(a4=0;a4<n;){a5=J.S(a2.a,a2.d++)
a6=7
for(;;){if(!(a6>-1&&a4<n))break
if((a5&D.c.c2(1,a6))>>>0!==0)a3.saL(0)
a3.l();++a4;--a6}}}return f}}
A.bi9.prototype={
P(){return"JpegChroma."+this.b}}
A.bie.prototype={
bt2(d){d=D.c.I(D.c.aB(d,1,100))
if(this.Q===d)return
this.bTc(d<50?D.e.dC(5000/d):D.c.dC(200-d*2))
this.Q=d},
bhC(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this
if(b4.gc1()<1||b4.gaX()<1||b4.a==null)C.Y(C.bW("Cannot encode an empty image"))
x=A.a6D(!0,8192)
b3.yj(x,216)
b3.yj(x,224)
x.kL(16)
x.b5(74)
x.b5(70)
x.b5(73)
x.b5(70)
x.b5(0)
x.b5(1)
x.b5(1)
x.b5(0)
x.kL(1)
x.kL(1)
x.b5(0)
x.b5(0)
b3.caj(x,b4.gut())
w=b4.c
if(w!=null){b3.yj(x,226)
v=w.cgY()
u=C.a([73,67,67,95,80,82,79,70,73,76,69,0],y.t)
x.kL(14+v.length)
x.ia(u)
x.ia(v)}b3.cai(x)
w=b4.gc1()
t=b4.gaX()
b3.yj(x,192)
x.kL(17)
x.b5(8)
x.kL(t)
x.kL(w)
x.b5(3)
x.b5(1)
w=b5===B.GC
x.b5(w?17:34)
x.b5(0)
x.b5(2)
x.b5(17)
x.b5(1)
x.b5(3)
x.b5(17)
x.b5(1)
b3.cah(x)
b3.yj(x,218)
x.kL(12)
x.b5(3)
x.b5(1)
x.b5(0)
x.b5(2)
x.b5(17)
x.b5(3)
x.b5(17)
x.b5(0)
x.b5(63)
x.b5(0)
b3.at=b3.as=0
s=b4.gc1()
r=b4.gaX()
q=b4.f
if(q==null)q=B.aqR
if(w){p=new Float32Array(64)
o=new Float32Array(64)
n=new Float32Array(64)
for(w=b3.c,t=b3.d,m=0,l=0,k=0,j=0;j<r;j+=8)for(i=0;i<s;i+=8){b3.a_K(b4,i,j,s,r,p,o,n,q)
h=b3.e
h===$&&C.d()
g=b3.r
g===$&&C.d()
m=b3.y3(x,p,w,m,h,g)
g=b3.f
g===$&&C.d()
h=b3.w
h===$&&C.d()
l=b3.y3(x,o,t,l,g,h)
k=b3.y3(x,n,t,k,b3.f,b3.w)}}else{w=y.z
p=J.hH(4,w)
for(f=0;f<4;++f)p[f]=new Float32Array(64)
o=J.hH(4,w)
for(f=0;f<4;++f)o[f]=new Float32Array(64)
n=J.hH(4,w)
for(f=0;f<4;++f)n[f]=new Float32Array(64)
e=new Float32Array(64)
d=new Float32Array(64)
for(w=b3.c,t=b3.d,m=0,l=0,k=0,j=0;j<r;j+=16)for(h=j+8,i=0;i<s;i+=16){g=p[0]
a0=o[0]
a1=n[0]
b3.a_K(b4,i,j,s,r,g,a0,a1,q)
a2=i+8
a3=p[1]
a4=o[1]
a5=n[1]
b3.a_K(b4,a2,j,s,r,a3,a4,a5,q)
a6=p[2]
a7=o[2]
a8=n[2]
b3.a_K(b4,i,h,s,r,a6,a7,a8,q)
a9=p[3]
b0=o[3]
b1=n[3]
b3.a_K(b4,a2,h,s,r,a9,b0,b1,q)
b3.b2m(e,a0,a4,a7,b0)
b3.b2m(d,a1,a5,a8,b1)
b1=b3.e
b1===$&&C.d()
a8=b3.r
a8===$&&C.d()
m=b3.y3(x,a9,w,b3.y3(x,a6,w,b3.y3(x,a3,w,b3.y3(x,g,w,m,b1,a8),b3.e,b3.r),b3.e,b3.r),b3.e,b3.r)
a8=b3.f
a8===$&&C.d()
b1=b3.w
b1===$&&C.d()
l=b3.y3(x,e,t,l,a8,b1)
k=b3.y3(x,d,t,k,b3.f,b3.w)}}b2=8-b3.at
b3.yi(x,D.c.c2(1,b2)-1,b2)
b3.yj(x,217)
return J.cU(D.p.ga8(x.c),0,x.a)},
a_K(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
if(d.gct()===D.am&&!d.gz9()&&d.gqI()>=3){x=d.a
this.bEw(J.dG(x.ga8(x)),d.a.gjU(),d.gqI(),e,f,g,a0,a1,a2,a3,a4)
return}for(x=this.z,w=a1.$flags|0,v=a2.$flags|0,u=a3.$flags|0,t=f+1,s=null,r=0;r<64;++r){q=r>>>3
p=f+q
o=e+(r&7)
if(p>=a0)p-=t+q-a0
if(o>=g)o-=o-g+1
n=d.a
s=n==null?null:n.d6(o,p,s)
if(s==null)s=new C.ft()
m=s.gct()!==D.am?s.qq(D.am):s
l=D.e.I(m.gaF())
k=D.e.I(m.gaO())
j=D.e.I(m.gaN())
if(m.gt(m)>3){i=m.geA()
h=1-i
l=D.c.aB(D.e.ar(l*i+a4.gaF()*h),0,255)
k=D.c.aB(D.e.ar(k*i+a4.gaO()*h),0,255)
j=D.c.aB(D.e.ar(j*i+a4.gaN()*h),0,255)}n=D.c.U(x[l]+x[k+256]+x[j+512],16)
w&2&&C.A(a1)
a1[r]=n-128
n=D.c.U(x[l+768]+x[k+1024]+x[j+1280],16)
v&2&&C.A(a2)
a2[r]=n-128
n=D.c.U(x[l+1280]+x[k+1536]+x[j+1792],16)
u&2&&C.A(a3)
a3[r]=n-128}},
bEw(a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this.z,d=b2.gaF(),a0=b2.gaO(),a1=b2.gaN()
for(x=a9.$flags|0,w=b0.$flags|0,v=b1.$flags|0,u=a4>3,t=a7-1,s=a8-1,r=0,q=0;r<8;++r){p=a6+r
o=(p<a8?p:s)*a3
for(n=0;n<8;++n,++q){m=a5+n
l=o+(m<a7?m:t)*a4
k=a2[l]
j=a2[l+1]
i=a2[l+2]
if(u){h=a2[l+3]/255
g=1-h
k=D.c.aB(D.e.ar(k*h+d*g),0,255)
j=D.c.aB(D.e.ar(j*h+a0*g),0,255)
i=D.c.aB(D.e.ar(i*h+a1*g),0,255)}f=D.c.U(e[k]+e[j+256]+e[i+512],16)
x&2&&C.A(a9)
a9[q]=f-128
f=D.c.U(e[k+768]+e[j+1024]+e[i+1280],16)
w&2&&C.A(b0)
b0[q]=f-128
f=D.c.U(e[k+1280]+e[j+1536]+e[i+1792],16)
v&2&&C.A(b1)
b1[q]=f-128}}},
b2m(d,e,f,g,h){var x,w,v,u,t,s,r,q
for(x=d.$flags|0,w=0;w<64;++w){if(w<32)v=D.c.a0(w,8)<4?e:f
else v=D.c.a0(w,8)<4?g:h
u=(D.c.ab(D.c.a0(w,32),8)<<4>>>0)+(D.c.a0(w,4)<<1>>>0)
t=v[u]
s=v[u+1]
r=v[u+8]
q=v[u+9]
x&2&&C.A(d)
d[w]=(t+s+r+q)/4}},
yj(d,e){d.b5(255)
d.b5(e&255)},
bTc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.a,w=x.$flags|0,v=0;v<64;++v){u=D.e.dC((B.aKw[v]*d+50)/100)
if(u<1)u=1
else if(u>255)u=255
t=B.x2[v]
w&2&&C.A(x)
x[t]=u}for(w=g.b,t=w.$flags|0,s=0;s<64;++s){r=D.e.dC((B.aDG[s]*d+50)/100)
if(r<1)r=1
else if(r>255)r=255
q=B.x2[s]
t&2&&C.A(w)
w[q]=r}for(t=g.c,q=t.$flags|0,p=g.d,o=p.$flags|0,n=0,m=0;m<8;++m)for(l=0;l<8;++l){k=B.x2[n]
j=x[k]
i=B.T0[m]
h=B.T0[l]
q&2&&C.A(t)
t[n]=1/(j*i*h*8)
k=w[k]
o&2&&C.A(p)
p[n]=1/(k*i*h*8);++n}},
awP(d,e){var x,w,v,u,t,s=new Int32Array(256),r=new Uint8Array(256)
for(x=0,w=0,v=1;v<=16;++v){for(u=1;u<=d[v];++u){t=e[w]
s[t]=x
r[t]=v;++w;++x}x*=2}return new A.c8F(s,r)},
bTd(){var x,w,v
for(x=this.z,w=x.$flags|0,v=0;v<256;++v){w&2&&C.A(x)
x[v]=19595*v
x[v+256]=38470*v
x[v+512]=7471*v+32768
x[v+768]=-11059*v
x[v+1024]=-21709*v
x[v+1280]=32768*v+8421375
x[v+1536]=-27439*v
x[v+1792]=-5329*v}},
bKL(d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3
for(x=d4.$flags|0,w=0,v=0;v<8;++v){u=d4[w]
t=w+1
s=d4[t]
r=w+2
q=d4[r]
p=w+3
o=d4[p]
n=w+4
m=d4[n]
l=w+5
k=d4[l]
j=w+6
i=d4[j]
h=w+7
g=d4[h]
f=u+g
e=u-g
d=s+i
a0=s-i
a1=q+k
a2=q-k
a3=o+m
a4=f+a3
a5=f-a3
a6=d+a1
x&2&&C.A(d4)
d4[w]=a4+a6
d4[n]=a4-a6
a7=(d-a1+a5)*0.707106781
d4[r]=a5+a7
d4[j]=a5-a7
a4=o-m+a2
a8=a0+e
a9=(a4-a8)*0.382683433
b0=0.5411961*a4+a9
b1=1.306562965*a8+a9
b2=(a2+a0)*0.707106781
b3=e+b2
b4=e-b2
d4[l]=b4+b0
d4[p]=b4-b0
d4[t]=b3+b1
d4[h]=b3-b1
w+=8}for(w=0,v=0;v<8;++v){u=d4[w]
t=w+8
s=d4[t]
r=w+16
q=d4[r]
p=w+24
o=d4[p]
n=w+32
m=d4[n]
l=w+40
k=d4[l]
j=w+48
i=d4[j]
h=w+56
g=d4[h]
b5=u+g
b6=u-g
b7=s+i
b8=s-i
b9=q+k
c0=q-k
c1=o+m
c2=b5+c1
c3=b5-c1
c4=b7+b9
x&2&&C.A(d4)
d4[w]=c2+c4
d4[n]=c2-c4
c5=(b7-b9+c3)*0.707106781
d4[r]=c3+c5
d4[j]=c3-c5
c2=o-m+c0
c6=b8+b6
c7=(c2-c6)*0.382683433
c8=0.5411961*c2+c7
c9=1.306562965*c6+c7
d0=(c0+b8)*0.707106781
d1=b6+d0
d2=b6-d0
d4[l]=d2+c8
d4[p]=d2-c8
d4[t]=d1+c9
d4[h]=d1-c9;++w}for(x=this.x,v=0;v<64;++v){d3=d4[v]*d5[v]
t=d3>0?D.e.I(d3+0.5):D.e.I(d3-0.5)
x.$flags&2&&C.A(x)
x[v]=t}return x},
caj(d,e){var x,w
if(e.gY(0))return
x=A.a6D(!1,8192)
e.bY(x)
w=J.cU(D.p.ga8(x.c),0,x.a)
this.yj(d,225)
d.kL(w.length+8)
d.kM(1165519206)
d.kL(0)
d.ia(w)},
cai(d){var x,w,v
this.yj(d,219)
d.kL(132)
d.b5(0)
for(x=this.a,w=0;w<64;++w)d.b5(x[w])
d.b5(1)
for(x=this.b,v=0;v<64;++v)d.b5(x[v])},
cah(d){var x,w,v,u,t,s,r,q
this.yj(d,196)
d.kL(418)
d.b5(0)
for(x=0;x<16;){++x
d.b5(B.a_O[x])}for(w=0;w<=11;++w)d.b5(B.wu[w])
d.b5(16)
for(v=0;v<16;){++v
d.b5(B.RR[v])}for(u=0;u<=161;++u)d.b5(B.Tn[u])
d.b5(1)
for(t=0;t<16;){++t
d.b5(B.UX[t])}for(s=0;s<=11;++s)d.b5(B.wu[s])
d.b5(17)
for(r=0;r<16;){++r
d.b5(B.TR[r])}for(q=0;q<=161;++q)d.b5(B.WK[q])},
y3(d,e,f,g,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.bKL(e,f),h=j.y
for(x=h.$flags|0,w=0;w<64;++w){v=B.x2[w]
u=i[w]
x&2&&C.A(h)
h[v]=u}x=h[0]
t=x-g
if(t===0)j.yi(d,a0.a[0],a0.b[0])
else{s=D.c.gua(t<0?-t:t)
j.yi(d,a0.a[s],a0.b[s])
j.yi(d,A.drT(t,s),s)}r=63
for(;;){if(!(r>0&&h[r]===0))break;--r}if(r===0){j.yi(d,a1.a[0],a1.b[0])
return x}for(v=a1.a,u=a1.b,q=1;q<=r;){p=q
for(;;){if(!(h[p]===0&&p<=r))break;++p}o=p-q
if(o>=16){n=D.c.U(o,4)
for(m=1;m<=n;++m)j.yi(d,v[240],u[240])
o&=15}l=h[p]
s=D.c.gua(l<0?-l:l)
k=(o<<4>>>0)+s
j.yi(d,v[k],u[k])
j.yi(d,l>0?l:l+D.c.c2(1,s)-1,s)
q=p+1}if(r!==63)j.yi(d,v[0],u[0])
return x},
yi(d,e,f){var x,w,v=this
v.as=(D.c.c2(v.as,f)|e)>>>0
v.at+=f
while(x=v.at,x>=8){x-=8
v.at=x
w=D.c.dZ(v.as,x)&255
d.b5(w)
if(w===255)d.b5(0)}v.as=(v.as&D.c.c2(1,x)-1)>>>0}}
A.c8F.prototype={
gt(d){return this.b}}
A.Ue.prototype={
P(){return"PngDisposeMode."+this.b}}
A.a72.prototype={
P(){return"PngBlendMode."+this.b}}
A.a73.prototype={}
A.auw.prototype={}
A.FK.prototype={
P(){return"PngFilterType."+this.b}}
A.bu7.prototype={
gc1(){return this.a},
gaX(){return this.b}}
A.bhN.prototype={}
A.bu2.prototype={
lz(d){var x
if(d.length<8)return!1
for(x=0;x<8;++x)if(d[x]!==B.Zh[x])return!1
return!0},
jY(d){return C.h6(new A.bu5(this,d))},
c_i(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=null,b5=C.dd(b6,!0,b4,0)
b3.e=b5
x=b5.dl(8)
for(w=0;w<8;++w)if(J.S(x.a,x.d+w)!==B.Zh[w])return b4
for(b5=b3.a,v=b5.cy,u=y.t,t=b5.db,s=y.H,r=b3.b,q=b5.ax;;){p=b3.e
o=p.d-p.b
n=p.a_()
m=b3.e.iH(4)
switch(m){case"tEXt":p=b3.e
l=p.hi(n)
p.d=p.d+(l.c-l.d)
k=l.bU()
j=k.length
for(w=0;w<j;++w)if(k[w]===0){p=w+1
q.j(0,D.eO.cr(new Uint8Array(k.subarray(0,C.oN(0,w,j)))),D.eO.cr(new Uint8Array(k.subarray(p,C.oN(p,b4,j)))))
break}b3.e.d+=4
break
case"pHYs":p=b3.e
l=p.hi(n)
p.d=p.d+(l.c-l.d)
i=A.dp(l,b4,0)
i.a_()
i.a_()
J.S(i.a,i.d++)
b3.e.d+=4
break
case"IHDR":p=b3.e
l=p.hi(n)
p.d=p.d+(l.c-l.d)
h=A.dp(l,b4,0)
g=h.bU()
b5.a=h.a_()
p=h.a_()
b5.b=p
A.oP(b5.a,p,r,!1)
b5.c=J.S(h.a,h.d++)
b5.d=J.S(h.a,h.d++)
J.S(h.a,h.d++)
b5.f=J.S(h.a,h.d++)
b5.r=J.S(h.a,h.d++)
p=b5.d
if(!(p===0||p===2||p===3||p===4||p===6))return b4
if(b5.f!==0)return b4
switch(p){case 0:if(!D.b.n(C.a([1,2,4,8,16],u),b5.c))return b4
break
case 2:if(!D.b.n(C.a([8,16],u),b5.c))return b4
break
case 3:if(!D.b.n(C.a([1,2,4,8],u),b5.c))return b4
break
case 4:if(!D.b.n(C.a([8,16],u),b5.c))return b4
break
case 6:if(!D.b.n(C.a([8,16],u),b5.c))return b4
break}if(b3.e.a_()!==C.oQ(g,C.oQ(new C.f6(m),0)))throw C.o(C.bW("Invalid "+m+" checksum"))
break
case"PLTE":p=b3.e
l=p.hi(n)
p.d=p.d+(l.c-l.d)
b5.w=l.bU()
if(b3.e.a_()!==C.oQ(s.a(b5.w),C.oQ(new C.f6(m),0)))throw C.o(C.bW("Invalid "+m+" checksum"))
break
case"tRNS":p=b3.e
l=p.hi(n)
p.d=p.d+(l.c-l.d)
b5.x=l.bU()
f=b3.e.a_()
p=b5.x
p.toString
if(f!==C.oQ(p,C.oQ(new C.f6(m),0)))throw C.o(C.bW("Invalid "+m+" checksum"))
break
case"IEND":b3.e.d+=4
break
case"gAMA":if(n!==4)throw C.o(C.bW("Invalid gAMA chunk"))
b3.e.a_()
b3.e.d+=4
break
case"IDAT":t.push(o)
p=b3.e
p.d=(p.d+=n)+4
break
case"acTL":b5.CW=b3.e.a_()
b3.e.a_()
b3.e.d+=4
break
case"fcTL":b3.e.a_()
e=b3.e.a_()
d=b3.e.a_()
a0=b3.e.a_()
a1=b3.e.a_()
a2=b3.e.aa()
a3=b3.e.aa()
p=b3.e
a4=J.S(p.a,p.d++)
p=b3.e
a5=J.S(p.a,p.d++)
p=B.aBf[a4]
a6=B.aHG[a5]
v.push(new A.auw(C.a([],u),e,d,a0,a1,a2,a3,p,a6))
b3.e.d+=4
break
case"fdAT":b3.e.a_()
D.b.ga9(v).y.push(o)
p=b3.e
p.d=(p.d+=n-4)+4
break
case"bKGD":p=b5.d
if(p===3){p=b3.e
a7=J.S(p.a,p.d++);--n
a8=a7*3
p=b5.w
a9=p[a8]
b0=p[a8+1]
b1=p[a8+2]
p=b5.x
if(p!=null){p=D.p.n(p,a7)?0:255
a6=new Uint8Array(4)
a6[0]=a9
a6[1]=b0
a6[2]=b1
a6[3]=p
b5.z=new C.IZ(a6)}else{p=new Uint8Array(3)
p[0]=a9
p[1]=b0
p[2]=b1
b5.z=new C.aq5(p)}}else if(p===0||p===4){b3.e.aa()
n-=2}else if(p===2||p===6){p=b3.e
p.aa()
p.aa()
p.aa()
n-=24}if(n>0)b3.e.d+=n
b3.e.d+=4
break
case"iCCP":b5.Q=b3.e.ap6()
p=b3.e
J.S(p.a,p.d++)
p=b5.Q
a6=b3.e
l=a6.hi(n-(p.length+2))
a6.d=a6.d+(l.c-l.d)
b5.at=l.bU()
b3.e.d+=4
break
case"cICP":p=b3.e
a6=p.d
if(n===4){b2=p.a
p.d=a6+1
J.S(b2,a6)
a6=b3.e
J.S(a6.a,a6.d++)
a6=b3.e
J.S(a6.a,a6.d++)
a6=b3.e
J.S(a6.a,a6.d++)}else p.d=a6+n
b3.e.d+=4
break
default:p=b3.e
p.d=(p.d+=n)+4
break}if(m==="IEND")break
p=b3.e
if(p.d>=p.c)return b4}return b5},
ik(d){return C.h6(new A.bu3(this,d))},
c_g(b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=b1.a,b4=b3.a,b5=b3.b,b6=b3.cy,b7=b6.length
if(b7===0||b8===0){r=C.a([],y.a)
b6=b3.db
q=b6.length
for(p=0,o=0;o<q;++o){b7=b1.e
b7===$&&C.d()
b7.d=b6[o]
n=b7.a_()
m=b1.e.iH(4)
b7=b1.e
l=b7.hi(n)
b7.d=b7.d+(l.c-l.d)
k=l.bU()
p+=k.length
r.push(k)
if(b1.e.a_()!==C.oQ(k,C.oQ(new C.f6(m),0)))throw C.o(C.bW("Invalid "+m+" checksum"))}j=new Uint8Array(p)
for(b6=r.length,i=0,h=0;h<r.length;r.length===b6||(0,C.q)(r),++h){k=r[h]
D.p.hT(j,i,k)
i+=k.length}}else{if(b8>=b7)throw C.o(C.bW("Invalid Frame Number: "+b8))
g=b6[b8]
b4=g.b
b5=g.c
A.oP(b4,b5,b1.b,!1)
r=C.a([],y.a)
for(b6=g.y,p=0,o=0;o<b6.length;++o){b7=b1.e
b7===$&&C.d()
b7.d=b6[o]
n=b7.a_()
b7=b1.e
b7.iH(4)
b7.d+=4
b7=b1.e
l=b7.hi(n-4)
b7.d=b7.d+(l.c-l.d)
k=l.bU()
p+=k.length
r.push(k)}j=new Uint8Array(p)
for(b6=r.length,i=0,h=0;h<r.length;r.length===b6||(0,C.q)(r),++h){k=r[h]
D.p.hT(j,i,k)
i+=k.length}}b6=b3.d
f=1
if(!(b6===3))if(!(b6===0)){if(b6===4)b6=2
else b6=b6===6?4:3
f=b6}b6=C.kE(j,D.aD,b2,b2)
x=C.d24(new C.aum(b6,D.nR,!1,D.Lp))
b1.d=b1.c=0
e=b2
if(b3.d===3){b6=b3.w
if(b6!=null){d=b6.length/3|0
a0=b3.x
b7=a0!=null
a1=b7?a0.length:0
a2=b7?4:3
e=new C.yv(new Uint8Array(d*a2),d,a2)
for(b7=a2===4,o=0,a3=0;o<d;++o,a3+=3){a4=b7&&o<a1?a0[o]:255
e.avp(o,b6[a3],b6[a3+1],b6[a3+2],a4)}}}if(b3.d===0&&b3.x!=null&&e==null&&b3.c<=8){a0=b3.x
a5=a0.length
b6=b3.c
d=D.c.c2(1,b6)
b7=new Uint8Array(d*4)
e=new C.yv(b7,d,4)
if(b6===1)a6=255
else if(b6===2)a6=85
else{b6=b6===4?17:1
a6=b6}for(o=0;o<d;++o){a7=o*a6
e.avp(o,a7,a7,a7,255)}for(o=0;o<a5;o+=2){a8=(a0[o]&255)<<8|a0[o+1]&255
if(a8<d)b7[a8*4+3]=0}}b6=b3.c
if(b6===1)a9=D.fY
else if(b6===2)a9=D.hy
else{if(b6===4)b7=D.hz
else b7=b6===16?D.dx:D.am
a9=b7}b7=b3.d
if(b7===0&&b3.x!=null&&b6>8)f=4
w=C.hR(b2,b2,a9,0,D.bP,b5,b2,0,b7===2&&b3.x!=null?4:f,e,D.am,b4,!1)
v=b3.a
u=b3.b
b3.a=b4
b3.b=b5
t=b4
s=b5
b1.f=0
try{if(b3.r!==0){b1.FT(x,w,0,0,8,8,D.e.U(t+7,3),D.e.U(s+7,3))
b1.FT(x,w,4,0,8,8,D.e.U(t+3,3),D.e.U(s+7,3))
b1.FT(x,w,0,4,4,8,D.e.U(t+3,2),D.e.U(s+3,3))
b1.FT(x,w,2,0,4,4,D.e.U(t+1,2),D.e.U(s+3,2))
b1.FT(x,w,0,2,2,4,D.e.U(t+1,1),D.e.U(s+1,2))
b1.FT(x,w,1,0,2,2,D.e.U(t,1),D.e.U(s+1,1))
b1.FT(x,w,0,1,1,2,t,D.e.U(s,1))}else b1.c_h(x,w)}catch(b0){b6=C.Z(b0)
if(b6 instanceof C.v6)return b2
else if(y.Y.b(b6))return b2
else if(b6 instanceof A.akR)return b2
else throw b0}finally{x.GV()
b3.a=v
b3.b=u}b6=b3.at
if(b6!=null)w.c=new C.AW(b3.Q,B.awc,b6)
b3=b3.ax
if(b3.a!==0)w.cbz(b3)
return w},
pr(d,e){return C.h6(new A.bu4(this,d,e))},
c_f(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(f.jY(d)==null)return e
x=f.a
w=x.cy
v=w.length
if(v===0||a0!=null)return f.ik(a0==null?0:a0)
u=Math.min(x.CW,v)
new A.Bt(f.b).ja(0,x.a*u,x.b)
for(v=y.g,t=e,s=t,r=0;r<u;++r){a0=w[r]
q=f.ik(r)
if(q==null)continue
if(s==null||t==null){s=q.bg9(q.gqI())
p=a0.f
s.y=D.e.I((p===0||a0.r===0?0:p/a0.r)*1000)
t=s
continue}p=r-1
o=w[p]
n=q.a
m=n==null
l=m?e:n.a
if(l==null)l=0
k=t.a
j=k==null
i=j?e:k.a
if(l===(i==null?0:i)){n=m?e:n.b
if(n==null)n=0
m=j?e:k.b
n=n===(m==null?0:m)&&a0.d===0&&a0.e===0&&a0.x===B.aas}else n=!1
if(n){p=a0.f
q.y=D.e.I((p===0||a0.r===0?0:p/a0.r)*1000)
s.qh(q)
t=q
continue}h=s.x
t=C.tP((h===$?s.x=C.a([],v):h)[p],!1,!1)
g=o.w
if(g===B.aau){p=o.d
n=o.e
m=x.z
if(m==null){m=new Uint8Array(4)
l=new C.IZ(m)
m[0]=0
m[1]=0
m[2]=0
m[3]=0
m=l}A.dcJ(t,!1,m,p,p+o.b-1,n,n+o.c-1)}else if(g===B.aav&&r>1){h=s.x
if(h===$)h=s.x=C.a([],v)
p=o.d
n=o.e
m=o.b
l=o.c
t=A.cV_(t,h[r-2],B.DK,l,m,p,n,l,m,p,n)}p=a0.f
t.y=D.e.I((p===0||a0.r===0?0:p/a0.r)*1000)
p=a0.x===B.aat?B.DK:B.tH
t=A.cV_(t,q,p,e,e,a0.d,a0.e,e,e,e,e)
s.qh(t)}return s},
gaMR(){var x=this.a.d
if(x===4)x=2
else if(x===2)x=3
else x=x===6?4:1
return x},
FT(d,e,f,g,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this
if(a2===0||a3===0)return
x=h.gaMR()
w=h.a.c
v=x*w
u=D.c.U(v+7,3)
t=D.c.ab(v*a2+7,8)
s=w===8||w===16
r=C.a([0,0,0,0],y.t)
for(q=g,p=null,o=null,n=0;n<a3;++n,q+=a1,++h.f,o=l){m=B.Yt[d.b6()]
l=d.dl(t).bU()
x=l.length
if(x!==t)throw C.o(B.N_)
h.bcj(m,u,l,o)
if(s){h.bdV(l,e,q,f,a0,a2)
continue}h.d=h.c=0
k=new C.mm(l,0,Math.min(x,x),0,!0)
for(j=f,i=0;i<a2;++i,j+=a0){h.b8y(k,r)
x=e.a
p=x==null?null:x.d6(j,q,p)
if(p==null)p=new C.ft()
h.bau(p,r)}}},
c_h(d,e){var x,w,v,u,t,s,r,q=this,p=q.gaMR(),o=q.a,n=o.c,m=p*n,l=o.a,k=o.b,j=D.c.ab(l*m+7,8),i=D.c.U(m+7,3),h=n===8||n===16,g=C.a([0,0,0,0],y.t)
p=e.a
x=p.gJ(p)
x.l()
for(w=null,v=0;v<k;++v,w=t){u=B.Yt[d.b6()]
t=d.dl(j).bU()
p=t.length
if(p!==j)throw C.o(B.N_)
q.bcj(u,i,t,w)
if(h){q.bdV(t,e,v,0,1,l)
continue}q.d=q.c=0
s=new C.mm(t,0,Math.min(p,p),0,!0)
for(r=0;r<l;++r){q.b8y(s,g)
q.bau(x.gq(),g)
x.l()}}},
bdV(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this.gaMR(),i=e.a,h=i.c,g=this.a,f=g.x
if(g.c===8){x=J.dG(i.ga8(i))
w=a0*e.a.gjU()+a1*h
v=a2*h
if(h===j){if(a2===1){D.p.d8(x,w,w+a3*j,d)
return}for(i=x.$flags|0,u=0,t=0;u<a3;++u,w+=v)for(s=0;s<j;++s,t=r){r=t+1
g=d[t]
i&2&&C.A(x)
x[w+s]=g}return}q=(f[0]&255)<<8|f[1]&255
p=(f[2]&255)<<8|f[3]&255
o=(f[4]&255)<<8|f[5]&255
for(i=x.$flags|0,u=0,t=0;u<a3;++u,t+=3,w+=v){n=d[t]
m=d[t+1]
l=d[t+2]
i&2&&C.A(x)
x[w]=n
x[w+1]=m
x[w+2]=l
g=n===q&&m===p&&l===o?0:255
x[w+3]=g}return}x=y.Q.a(i).d
w=(a0*e.gc1()+a1)*h
v=a2*h
if(h===j)for(i=x.$flags|0,u=0,t=0;u<a3;++u,w+=v)for(s=0;s<j;++s,t+=2){g=d[t]
k=d[t+1]
i&2&&C.A(x)
x[w+s]=(g<<8|k)>>>0}else if(j===3){q=(f[0]&255)<<8|f[1]&255
p=(f[2]&255)<<8|f[3]&255
o=(f[4]&255)<<8|f[5]&255
for(i=x.$flags|0,u=0,t=0;u<a3;++u,t+=6,w+=v){n=(d[t]<<8|d[t+1])>>>0
m=(d[t+2]<<8|d[t+3])>>>0
l=(d[t+4]<<8|d[t+5])>>>0
i&2&&C.A(x)
x[w]=n
x[w+1]=m
x[w+2]=l
g=n===q&&m===p&&l===o?0:65535
x[w+3]=g}}else{p=(f[0]&255)<<8|f[1]&255
for(i=x.$flags|0,u=0,t=0;u<a3;++u,t+=2,w+=v){m=(d[t]<<8|d[t+1])>>>0
i&2&&C.A(x)
x[w]=m
x[w+1]=m
x[w+2]=m
g=m===p?0:65535
x[w+3]=g}}},
bcj(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=f.length,l=e<m?e:m
switch(d.a){case 0:break
case 1:for(x=f.$flags|0,w=e;w<m;++w){v=f[w]
u=f[w-e]
x&2&&C.A(f)
f[w]=v+u}break
case 2:if(g!=null)for(x=f.$flags|0,w=0;w<m;++w){v=f[w]
u=g[w]
x&2&&C.A(f)
f[w]=v+u}break
case 3:if(g==null)for(x=f.$flags|0,w=e;w<m;++w){v=f[w]
u=f[w-e]
x&2&&C.A(f)
f[w]=v+(u>>>1)}else{for(x=f.$flags|0,w=0;w<l;++w){v=f[w]
u=g[w]
x&2&&C.A(f)
f[w]=v+(u>>>1)}for(w=e;w<m;++w){v=f[w]
u=f[w-e]
t=g[w]
x&2&&C.A(f)
f[w]=v+(u+t>>>1)}}break
case 4:if(g==null)for(x=f.$flags|0,w=e;w<m;++w){v=f[w]
u=f[w-e]
x&2&&C.A(f)
f[w]=v+u}else{for(x=f.$flags|0,w=0;w<l;++w){v=f[w]
u=g[w]
x&2&&C.A(f)
f[w]=v+u}for(w=e;w<m;++w){v=w-e
s=f[v]
r=g[w]
q=g[v]
p=r-q
o=s-q
n=p+o
if(p<0)p=-p
if(o<0)o=-o
if(n<0)n=-n
v=f[w]
if(p<=o&&p<=n)u=s
else u=o<=n?r:q
x&2&&C.A(f)
f[w]=v+u}}break}},
tZ(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.b6()
if(e===16)return d.aa()
for(x=d.c;w=s.d,w<e;){w=d.d
if(w>=x)throw C.o(C.bW("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.S(v,w)
w=s.d
s.c=D.c.c2(u,w)
s.d=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.c.dZ(s.c,x)
s.d=x
return w&t},
b8y(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.tZ(d,w.c)
return
case 2:e[0]=x.tZ(d,w.c)
e[1]=x.tZ(d,w.c)
e[2]=x.tZ(d,w.c)
return
case 3:e[0]=x.tZ(d,w.c)
return
case 4:e[0]=x.tZ(d,w.c)
e[1]=x.tZ(d,w.c)
return
case 6:e[0]=x.tZ(d,w.c)
e[1]=x.tZ(d,w.c)
e[2]=x.tZ(d,w.c)
e[3]=x.tZ(d,w.c)
return}throw C.o(C.bW("Invalid color type: "+v+"."))},
bau(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.iw(x,x,x,x!==((q&255)<<8|p&255)?d.gbT():0)
return}d.kg(e[0],0,0)
return
case 2:w=e[0]
x=e[1]
v=e[2]
q=q.x
if(q!=null){p=q[0]
u=q[1]
t=q[2]
s=q[3]
r=q[4]
q=q[5]
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.iw(w,x,v,d.gbT())
return}}d.kg(w,x,v)
return
case 3:d.scZ(e[0])
return
case 4:d.iw(e[0],0,0,e[1])
return
case 6:d.iw(e[0],e[1],e[2],e[3])
return}throw C.o(C.bW("Invalid color type: "+p+"."))}}
A.akR.prototype={$iaS:1}
A.FL.prototype={
P(){return"PnmFormat."+this.b}}
A.LG.prototype={
gc1(){return this.a},
gaX(){return this.b}}
A.bu8.prototype={
lz(d){var x
this.b=C.dd(d,!1,null,0)
x=this.axL()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
pr(d,e){return C.h6(new A.bub(this,d,e))},
c_j(d,e){if(this.jY(d)==null)return null
return this.ik(0)},
jY(d){return C.h6(new A.buc(this,d))},
c_l(d){var x,w,v,u=this
u.b=C.dd(d,!1,null,0)
x=u.axL()
if(x==="P1"){w=u.a=new A.LG(B.rk)
w.e=B.aaw}else if(x==="P2"){w=u.a=new A.LG(B.rk)
w.e=B.aax}else if(x==="P5"){w=u.a=new A.LG(B.rk)
w.e=B.Ip}else if(x==="P3"){w=u.a=new A.LG(B.rk)
w.e=B.aay}else if(x==="P6"){w=u.a=new A.LG(B.rk)
w.e=B.Iq}else return u.b=null
w.a=u.a1w()
w=u.a
w.toString
w.b=u.a1w()
w=u.a
v=w.a
if(v<1||w.b<1)return u.a=u.b=null
A.oP(v,w.b,u.d,!1)
return u.a},
ik(d){return C.h6(new A.bua(this,d))},
c_k(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
q=q.e
if(q===B.aaw){s.aJm(1)
q=s.a
x=q.a
w=C.hR(r,r,D.fY,0,D.bP,q.b,r,0,1,r,D.am,x,!1)
for(q=w.a,q=q.gJ(q);q.l();){v=q.gq()
if(s.axL()==="1")v.kg(1,1,1)
else v.kg(0,0,0)}return w}else if(q===B.aax||q===B.Ip){u=s.a1w()
if(u===0)return r
s.aJm(1)
q=s.a
x=q.a
q=q.b
w=C.hR(r,r,s.bis(u),0,D.bP,q,r,0,1,r,D.am,x,!1)
for(q=w.a,q=q.gJ(q);q.l();){v=q.gq()
t=s.azj(s.a.e,u)
v.kg(t,t,t)}return w}else if(q===B.aay||q===B.Iq){u=s.a1w()
if(u===0)return r
s.aJm(3)
q=s.a
x=q.a
q=q.b
w=C.hR(r,r,s.bis(u),0,D.bP,q,r,0,3,r,D.am,x,!1)
for(q=w.a,q=q.gJ(q);q.l();)q.gq().kg(s.azj(s.a.e,u),s.azj(s.a.e,u),s.azj(s.a.e,u))
return w}return r},
aJm(d){var x,w=this.a,v=w.a
w=w.b
x=this.b
if(x.c-x.d+this.c.gt(0)<v*w*d)throw C.o(C.bW("Truncated PNM data"))},
bis(d){if(d>255)return D.dx
if(d>15)return D.am
if(d>3)return D.hz
if(d>1)return D.hy
return D.fY},
azj(d,e){if(d===B.Ip||d===B.Iq)return this.b.b6()
return this.a1w()},
a1w(){var x,w,v=this.axL()
if(J.aL(v)===0)return 0
try{x=C.c2(v,null,null)
return x}catch(w){return 0}},
axL(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(!x.gY(0))return x.x7()
w=D.d.X(t.ctm())
if(w.length===0)return""
while(D.d.ak(w,"#"))w=D.d.X(this.b.bmp(70))
t=y.U
v=C.O(new C.aA(C.a(w.split(" "),y.s),new A.bu9(),t),t.i("G.E"))
for(t=v.length,u=0;u<t;++u)if(D.d.ak(v[u],"#")){D.b.st(v,u)
break}x.B(0,v)
if(x.b===x.c)return""
return x.x7()}}
A.axm.prototype={}
A.axn.prototype={}
A.yB.prototype={}
A.axp.prototype={}
A.axq.prototype={}
A.axt.prototype={}
A.axu.prototype={}
A.a7n.prototype={}
A.axs.prototype={}
A.bvI.prototype={
bB8(d){var x,w,v,u,t=this
d.aa()
d.aa()
d.aa()
d.aa()
x=D.c.ab(d.c-d.d,8)
if(x>0){t.e=new Uint16Array(x)
t.f=new Uint16Array(x)
t.r=new Uint16Array(x)
t.w=new Uint16Array(x)
for(w=0;w<x;++w){v=t.e
u=d.aa()
v.$flags&2&&C.A(v)
v[w]=u
u=t.f
v=d.aa()
u.$flags&2&&C.A(u)
u[w]=v
v=t.r
u=d.aa()
v.$flags&2&&C.A(v)
v[w]=u
u=t.w
v=d.aa()
u.$flags&2&&C.A(u)
u[w]=v}}}}
A.Uw.prototype={
bml(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.aa()
switch(h){case 0:g.toString
this.c10(d,e,f,g)
break
case 1:if(i==null)i=this.c0V(d,f)
g.toString
this.c1_(d,e,f,g,i,j)
break
default:throw C.o(C.bW("Unsupported compression: "+h))}},
ctl(d,e,f,g){return this.bml(d,e,f,g,null,null,0)},
c0V(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.aa()
return w},
c10(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.p.dt(x,0,w,255)
return}this.c=d.dl(w).bU()},
c1_(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.p.dt(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.hi(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.bHX(s,x,v)
v+=e}},
bHX(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.S(t,u)
t=$.oX()
t.$flags&2&&C.A(t)
t[0]=u
s=$.pR()[0]
if(s<0){s=1-s
u=d.d
if(u>=x)break
t=d.a
d.d=u+1
r=J.S(t,u)
if(f+s>v)s=v-f
for(q=0;q<s;++q,f=p){p=f+1
w&2&&C.A(e)
e[f]=r}}else{++s
if(f+s>v)s=v-f
s=Math.min(s,x-d.d)
for(q=0;q<s;++q,f=p){p=f+1
u=J.S(d.a,d.d++)
w&2&&C.A(e)
e[f]=u}}}},
gaz(){return this.a}}
A.w6.prototype={
P(){return"PsdColorMode."+this.b}}
A.bvN.prototype={
gcds(){var x=this.e
x===$&&C.d()
return x},
bB9(d,e){var x,w,v=this
v.as=C.dd(d,!0,null,0)
v.c_X()
if(v.c!==943870035)return
x=v.as.a_()
v.as.dl(x)
x=v.as.a_()
v.ax=v.as.dl(x)
x=v.as.a_()
v.ay=v.as.dl(x)
w=v.as
v.ch=w.dl(w.c-w.d)},
op(){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.d()
x=x==null}else x=!0
if(x)return!1
A.oP(w.a,w.b,w.CW,!1)
x=w.e
x===$&&C.d()
if(x<1||x>56)throw C.o(C.bW("Invalid number of PSD channels: "+w.gcds()))
w.c0T()
w.c0U()
w.c0X()
w.ch=w.ay=w.ax=w.as=null
return!0},
cgN(){if(!this.op())return null
return this.cug()},
cug(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.y
if(a0!=null)return a0
a0=e.a
a0=C.hR(d,d,D.am,0,D.bP,e.b,d,0,4,d,D.am,a0,!1)
e.y=a0
a0.a4(0)
for(a0=e.w,x=0;x<a0.length;++x){w=a0[x]
v=w.y
v===$&&C.d()
if((v&2)!==0)continue
v=w.w
v===$&&C.d()
u=v/255
t=w.r
s=w.cx
v=w.a
v.toString
r=v
q=0
for(;;){v=w.f
v===$&&C.d()
if(!(q<v))break
v=w.a
v.toString
p=v+q
o=w.b
v=r>=0
n=0
for(;;){m=w.e
m===$&&C.d()
if(!(n<m))break
m=s.a
l=m==null?d:m.d6(n,q,d)
if(l==null)l=new C.ft()
k=D.e.I(l.gaF())
j=D.e.I(l.gaO())
i=D.e.I(l.gaN())
h=D.e.I(l.gaL())
o.toString
if(o>=0&&o<e.a&&v&&r<e.b){m=w.b
m.toString
g=e.y.a
f=g==null?d:g.d6(m+n,p,d)
if(f==null)f=new C.ft()
e.bDq(D.e.I(f.gaF()),D.e.I(f.gaO()),D.e.I(f.gaN()),D.e.I(f.gaL()),k,j,i,h,t,u,f)}++n;++o}++q;++r}}a0=e.y
a0.toString
return a0},
bDq(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
switch(l){case 1885434739:x=g
w=f
v=e
u=d
break
case 1852797549:x=k
w=j
v=i
u=h
break
case 1684632435:x=k
w=j
v=i
u=h
break
case 1684107883:u=Math.min(d,h)
v=Math.min(e,i)
w=Math.min(f,j)
x=k
break
case 1836411936:u=D.c.U(d*h,8)
v=D.c.U(e*i,8)
w=D.c.U(f*j,8)
x=k
break
case 1768188278:u=A.bvO(d,h)
v=A.bvO(e,i)
w=A.bvO(f,j)
x=k
break
case 1818391150:u=A.bvQ(d,h)
v=A.bvQ(e,i)
w=A.bvQ(f,j)
x=k
break
case 1684751212:x=k
w=j
v=i
u=h
break
case 1818850405:u=Math.max(d,h)
v=Math.max(e,i)
w=Math.max(f,j)
x=k
break
case 1935897198:u=A.cRO(d,h)
v=A.cRO(e,i)
w=A.cRO(f,j)
x=k
break
case 1684633120:u=A.bvP(d,h)
v=A.bvP(e,i)
w=A.bvP(f,j)
x=k
break
case 1818518631:u=h+d>255?255:d+h
v=i+e>255?255:e+i
w=j+f>255?255:f+j
x=k
break
case 1818706796:x=k
w=j
v=i
u=h
break
case 1870030194:u=A.cRM(d,h,g,k)
v=A.cRM(e,i,g,k)
w=A.cRM(f,j,g,k)
x=k
break
case 1934387572:u=A.cRP(d,h)
v=A.cRP(e,i)
w=A.cRP(f,j)
x=k
break
case 1749838196:u=A.cRK(d,h)
v=A.cRK(e,i)
w=A.cRK(f,j)
x=k
break
case 1984719220:u=A.cRQ(d,h)
v=A.cRQ(e,i)
w=A.cRQ(f,j)
x=k
break
case 1816947060:u=A.cRL(d,h)
v=A.cRL(e,i)
w=A.cRL(f,j)
x=k
break
case 1884055924:u=A.cRN(d,h)
v=A.cRN(e,i)
w=A.cRN(f,j)
x=k
break
case 1749903736:u=h<255-d?0:255
v=i<255-e?0:255
w=j<255-f?0:255
x=k
break
case 1684629094:u=Math.abs(h-d)
v=Math.abs(i-e)
w=Math.abs(j-f)
x=k
break
case 1936553316:u=A.cRJ(d,h)
v=A.cRJ(e,i)
w=A.cRJ(f,j)
x=k
break
case 1718842722:x=k
w=j
v=i
u=h
break
case 1717856630:x=k
w=j
v=i
u=h
break
case 1752524064:x=k
w=j
v=i
u=h
break
case 1935766560:x=k
w=j
v=i
u=h
break
case 1668246642:x=k
w=j
v=i
u=h
break
case 1819634976:x=k
w=j
v=i
u=h
break
default:x=k
w=j
v=i
u=h}t=1-s
n.saF(D.e.I(d*t+u*s))
n.saO(D.e.I(e*t+v*s))
n.saN(D.e.I(f*t+w*s))
n.saL(D.e.I(g*t+x*s))},
c_X(){var x,w,v=this,u=v.as
u===$&&C.d()
v.c=u.a_()
u=v.as.aa()
v.d=u
if(u!==1){v.c=0
return}x=v.as.dl(6)
for(w=0;w<6;++w)if(J.S(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.aa()
v.b=v.as.a_()
v.a=v.as.a_()
v.f=v.as.aa()
v.r=B.aZI[v.as.aa()]},
c0T(){var x,w,v,u,t,s=this,r=s.ax
r.d=r.b
for(r=s.z;x=s.ax,x.d<x.c;){w=x.a_()
v=s.ax.aa()
x=s.ax
u=J.S(x.a,x.d++)
s.ax.iH(u)
if((u&1)===0)++s.ax.d
u=s.ax.a_()
x=s.ax
t=x.hi(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.ax.d
if(w===943868237)r.j(0,v,new A.axo(v))}},
c0U(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.ay
h.d=h.b
x=h.a_()
if((x&1)!==0)++x
w=i.ay.dl(x)
h=i.w
D.b.a4(h)
if(x>0){v=w.aa()
u=$.oW()
u.$flags&2&&C.A(u)
u[0]=v
t=$.pQ()[0]
if(t<0)t=-t
for(v=y.N,u=y.c,s=y.l,r=y.x,q=0;q<t;++q){p=new A.axr(C.r(v,u),C.a([],s),C.a([],r))
p.bBa(w)
h.push(p)}}v=i.CW
o=new A.Bt(v)
n=i.f===16?2:1
u=i.a
s=i.b
r=i.e
r===$&&C.d()
m=u*s*r*n
for(u=h.length,l=0;l<h.length;h.length===u||(0,C.q)(h),++l){p=h[l]
s=p.e
s===$&&C.d()
r=p.f
r===$&&C.d()
A.oP(s,r,v,!0)
o.ja(0,p.e,p.f)
r=p.e
s=p.f
k=p.as
k===$&&C.d()
m+=r*s*k.length*n}if(m>Math.max(128*i.at,16777216))throw C.o(C.bW("PSD data is too small for its size"))
for(q=0;q<h.length;++q)h[q].ctd(w,i)
x=i.ay.a_()
j=i.ay.dl(x)
if(x>0){j.aa()
j.aa()
j.aa()
j.aa()
j.aa()
j.aa()
j.b6()}},
c0X(){var x,w,v,u,t,s,r=this,q=r.ch
q.d=q.b
x=q.aa()
if(x===1){q=r.b
w=r.e
w===$&&C.d()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ch.aa()}else u=null
r.x=C.a([],y.X)
t=0
for(;;){q=r.e
q===$&&C.d()
if(!(t<q))break
q=r.x
w=r.ch
w.toString
s=t===3?-1:t
s=new A.Uw(s)
s.bml(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.d4x(r.r,r.f,r.a,r.b,r.x)},
gc1(){return this.a},
gaX(){return this.b}}
A.axo.prototype={
gaz(){return this.a}}
A.axr.prototype={
bBa(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.a_(),a0=$.hy()
a0.$flags&2&&C.A(a0)
a0[0]=d
d=$.kT()
e.a=d[0]
a0[0]=a1.a_()
e.b=d[0]
a0[0]=a1.a_()
e.c=d[0]
a0[0]=a1.a_()
d=d[0]
e.d=d
a0=e.b
a0.toString
e.e=d-a0
a0=e.c
d=e.a
d.toString
e.f=a0-d
e.as=C.a([],y.X)
x=a1.aa()
for(w=0;w<x;++w){d=a1.aa()
a0=$.oW()
a0.$flags&2&&C.A(a0)
a0[0]=d
v=$.pQ()[0]
a1.a_()
e.as.push(new A.Uw(v))}u=a1.a_()
if(u!==943868237)throw C.o(C.bW("Invalid PSD layer signature: "+D.c.hu(u,16)))
e.r=a1.a_()
e.w=a1.b6()
a1.b6()
e.y=a1.b6()
if(a1.b6()!==0)throw C.o(C.bW("Invalid PSD layer data"))
t=a1.a_()
s=a1.dl(t)
if(t>0){t=s.a_()
if(t>0){r=s.dl(t)
d=r.d
r.a_()
r.a_()
r.a_()
r.a_()
r.b6()
r.b6()
if(r.c-d===20)r.d+=2
else{r.b6()
r.b6()
r.a_()
r.a_()
r.a_()
r.a_()}}t=s.a_()
if(t>0)new A.bvI().bB8(s.dl(t))
t=s.b6()
s.iH(t)
q=4-D.c.a0(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.C;s.d<d;){u=s.a_()
if(u!==943868237)throw C.o(C.bW("PSD invalid signature for layer additional data: "+D.c.hu(u,16)))
n=s.iH(4)
t=s.a_()
m=s.hi(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.j(0,n,A.duE(n,m))
if(n==="lrFX"){k=A.dp(o.a(a0.h(0,"lrFX")).b,null,0)
k.aa()
j=k.aa()
for(i=0;i<j;++i){k.iH(4)
h=k.iH(4)
g=k.a_()
if(h==="dsdw"){f=new A.axn()
p.push(f)
f.a=k.a_()
k.a_()
k.a_()
k.a_()
k.a_()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.iH(8)
f.b=J.S(k.a,k.d++)!==0
J.S(k.a,k.d++)
J.S(k.a,k.d++)
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()}else if(h==="isdw"){f=new A.axq()
p.push(f)
f.a=k.a_()
k.a_()
k.a_()
k.a_()
k.a_()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.iH(8)
f.b=J.S(k.a,k.d++)!==0
J.S(k.a,k.d++)
J.S(k.a,k.d++)
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()}else if(h==="oglw"){f=new A.axt()
p.push(f)
f.a=k.a_()
k.a_()
k.a_()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.iH(8)
f.b=J.S(k.a,k.d++)!==0
J.S(k.a,k.d++)
if(f.a===2){k.aa()
k.aa()
k.aa()
k.aa()
k.aa()}}else if(h==="iglw"){f=new A.axp()
p.push(f)
f.a=k.a_()
k.a_()
k.a_()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.iH(8)
f.b=J.S(k.a,k.d++)!==0
J.S(k.a,k.d++)
if(f.a===2){J.S(k.a,k.d++)
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()}}else if(h==="bevl"){f=new A.axm()
p.push(f)
f.a=k.a_()
k.a_()
k.a_()
k.a_()
k.iH(8)
k.iH(8)
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
J.S(k.a,k.d++)
J.S(k.a,k.d++)
J.S(k.a,k.d++)
f.b=J.S(k.a,k.d++)!==0
J.S(k.a,k.d++)
J.S(k.a,k.d++)
if(f.a===2){k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()}}else if(h==="sofi"){f=new A.axu()
p.push(f)
f.a=k.a_()
k.iH(4)
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
J.S(k.a,k.d++)
f.b=J.S(k.a,k.d++)!==0
k.aa()
k.aa()
k.aa()
k.aa()
k.aa()}else k.d+=g}}}}},
ctd(d,e){var x,w,v,u,t,s=this,r=0
for(;;){x=s.as
x===$&&C.d()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.d()
v=s.f
v===$&&C.d()
x.ctl(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.d()
t=s.f
t===$&&C.d()
s.cx=A.d4x(w,v,u,t,x)}}
A.Ux.prototype={}
A.bvJ.prototype={
lz(d){var x,w
try{x=A.d4w(d,null).c
return x===943870035}catch(w){return!1}},
pr(d,e){return C.h6(new A.bvL(this,d,e))},
c_W(d,e){var x,w,v,u=this
if(u.jY(d)==null)return null
x=u.a==null?null:1
if(x==null)x=0
if(x===1)return u.ik(0)
for(w=null,v=0;v<x;++v){e=u.ik(v)
if(e==null)continue
if(w==null){e.w=B.PN
w=e}else w.qh(e)}return w},
jY(d){return C.h6(new A.bvM(this,d))},
ik(d){return C.h6(new A.bvK(this,d))}}
A.axx.prototype={}
A.BI.prototype={
aQ(d,e){return new A.BI(this.a*e,this.b*e,this.c*e)},
ag(d,e){return new A.BI(this.a+e.a,this.b+e.b,this.c+e.c)},
aH(d,e){return new A.BI(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.ns.prototype={
aQ(d,e){var x=this
return new A.ns(x.a*e,x.b*e,x.c*e,x.d*e)},
ag(d,e){var x=this
return new A.ns(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aH(d,e){var x=this
return new A.ns(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a7p.prototype={
gc1(){return this.a},
gaX(){return this.b}}
A.Uz.prototype={
gaX(){return this.f},
gc1(){return this.r}}
A.axw.prototype={
gc1(){return this.a},
gaX(){return this.b}}
A.u7.prototype={
sa9q(d){var x=this.a,w=this.b
x.$flags&2&&C.A(x)
x[w+1]=d},
auH(){var x=this.e,w=this.d
if(x)return new A.BI(B.iH[w>>>9],B.iH[w>>>4&31],B.h7[w&15])
else return new A.BI(B.h7[w>>>7&15],B.h7[w>>>3&15],B.AX[w&7])},
auJ(){var x=this.e,w=this.d
if(x)return new A.ns(B.iH[w>>>9],B.iH[w>>>4&31],B.h7[w&15],255)
else return new A.ns(B.h7[w>>>7&15],B.h7[w>>>3&15],B.AX[w&7],B.AX[w>>>11&7])},
auI(){var x=this.r,w=this.f
if(x)return new A.BI(B.iH[w>>>10],B.iH[w>>>5&31],B.iH[w&31])
else return new A.BI(B.h7[w>>>8&15],B.h7[w>>>4&15],B.h7[w&15])},
auK(){var x=this.r,w=this.f
if(x)return new A.ns(B.iH[w>>>10],B.iH[w>>>5&31],B.iH[w&31],255)
else return new A.ns(B.h7[w>>>8&15],B.h7[w>>>4&15],B.h7[w&15],B.AX[w>>>12&7])},
a0w(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
vE(){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sa9q(x.a0w())
x.d=w>>>1&16383
x.sa9q(x.a0w())
x.e=(w>>>15&1)===1
x.sa9q(x.a0w())
x.f=w>>>16&32767
x.sa9q(x.a0w())
x.r=(w>>>31&1)===1
x.sa9q(x.a0w())}}
A.bwc.prototype={
lz(d){var x,w
try{x=this.jY(d)
return x!=null}catch(w){return!1}},
jY(d){return C.h6(new A.bwf(this,d))},
c6b(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.bHy(d)
if(x!=null){w.a=d
return w.b=x}}x=w.bHW(d)
if(x!=null){w.a=d
return w.b=x}x=w.bHU(d)
if(x!=null){w.a=d
return w.b=x}return null},
bHW(d){var x,w,v=C.dd(d,!1,null,0)
if(v.c-v.d<52)return null
if(v.a_()!==55727696)return null
x=C.a([0,0,0,0],y.t)
w=new A.Uz(x)
v.a_()
w.b=v.a_()
x[0]=v.b6()
x[1]=v.b6()
x[2]=v.b6()
x[3]=v.b6()
v.a_()
v.a_()
w.f=v.a_()
w.r=v.a_()
v.a_()
v.a_()
v.a_()
v.a_()
w.Q=v.a_()
return w},
bHU(d){var x,w,v=C.dd(d,!1,null,0)
if(v.a_()!==52)return null
x=new A.a7p()
x.b=v.a_()
x.a=v.a_()
v.a_()
x.d=v.a_()
v.a_()
x.f=v.a_()
v.a_()
v.a_()
v.a_()
x.y=v.a_()
w=v.a_()
x.z=w
x.Q=v.a_()
if(w!==559044176)return null
return x},
bHy(d){var x,w,v,u,t,s,r=null,q=d.length,p=C.dd(d,!1,r,0)
if(p.a_()!==0)return r
x=new A.axw()
x.b=p.a_()
x.a=p.a_()
p.a_()
p.a_()
p.a_()
p.a_()
p.a_()
p.a_()
p.a_()
w=p.a_()
x.y=w
if(w===559044176)return r
v=0
u=8
if(!(q===32)){t=0
for(;;){if(!(t<10)){v=1
break}s=t<<1>>>0
if((D.c.cd(64,s)&q)>>>0!==0){u=D.c.cd(16,t)
v=1
break}if((D.c.cd(128,s)&q)>>>0!==0){u=D.c.cd(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
ik(d){return C.h6(new A.bwd(this,d))},
bHM(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
A.oP(u.gc1(),v.b.gaX(),v.c,!1)
u=v.b
if(u instanceof A.axw){u=u.a
x=v.b.gaX()
w=v.a
w.toString
return v.aJV(u,x,w)}else if(u instanceof A.a7p){u=v.a
u.toString
return v.bHT(u)}else if(u instanceof A.Uz){u=v.a
u.toString
return v.bHV(u)}return null},
pr(d,e){return C.h6(new A.bwe(this,d,e))},
c07(d,e){if(this.jY(d)==null)return null
return this.ik(0)},
bHT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.T.a(x)
w=C.dd(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=C.hR(k,k,D.am,0,D.bP,t,k,0,4,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
q=J.S(w.a,w.d++)
p=J.S(w.a,w.d++)
r.saF(p&240)
r.saO((p&15)<<4)
r.saN(q&240)
r.saL((q&15)<<4)}return s
case 17:s=C.hR(k,k,D.am,0,D.bP,t,k,0,4,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
o=w.aa()
n=(o&1)!==0?255:0
r.saF(o>>>8&248)
r.saO(o>>>3&248)
r.saN((o&62)<<2)
r.saL(n)}return s
case 18:s=C.hR(k,k,D.am,0,D.bP,t,k,0,4,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
r.saF(J.S(w.a,w.d++))
r.saO(J.S(w.a,w.d++))
r.saN(J.S(w.a,w.d++))
r.saL(J.S(w.a,w.d++))}return s
case 19:s=C.hR(k,k,D.am,0,D.bP,t,k,0,3,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
o=w.aa()
r.saF(o>>>8&248)
r.saO(o>>>3&252)
r.saN((o&31)<<3)}return s
case 20:s=C.hR(k,k,D.am,0,D.bP,t,k,0,3,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
o=w.aa()
r.saF((o&31)<<3)
r.saO(o>>>2&248)
r.saN(o>>>7&248)}return s
case 21:s=C.hR(k,k,D.am,0,D.bP,t,k,0,3,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
r.saF(J.S(w.a,w.d++))
r.saO(J.S(w.a,w.d++))
r.saN(J.S(w.a,w.d++))}return s
case 22:s=C.hR(k,k,D.am,0,D.bP,t,k,0,1,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();)x.gq().saF(J.S(w.a,w.d++))
return s
case 23:s=C.hR(k,k,D.am,0,D.bP,t,k,0,4,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
n=J.S(w.a,w.d++)
m=J.S(w.a,w.d++)
r.saF(m)
r.saO(m)
r.saN(m)
r.saL(n)}return s
case 24:return k
case 25:return x.y===0?l.b1L(u,t,w.bU()):l.aJV(u,t,w.bU())}return k},
bHV(d){var x,w,v,u=this
if(!(u.b instanceof A.Uz))return null
x=C.dd(d,!1,null,0)
w=x.d+=52
v=y.k.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.b1L(v.r,v.f,x.bU())
case 3:return u.aJV(v.r,v.f,x.bU())}return null},
b1L(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=C.hR(b5,b5,D.am,0,D.bP,c6,b5,0,3,b5,D.am,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.mU(D.p.ga8(c7),0,null),c0=new A.u7(b9),c1=new A.u7(J.mU(D.p.ga8(c7),0,null)),c2=new A.u7(J.mU(D.p.ga8(c7),0,null)),c3=new A.u7(J.mU(D.p.ga8(c7),0,null)),c4=new A.u7(J.mU(D.p.ga8(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.BJ(v,x)<<1>>>0
c0.vE()
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.BJ(l,p)<<1>>>0
c1.vE()
c2.b=A.BJ(k,p)<<1>>>0
c2.vE()
c3.b=A.BJ(l,o)<<1>>>0
c3.vE()
c4.b=A.BJ(k,o)<<1>>>0
c4.vE()
j=c1.auH()
i=B.ez[r][0]
h=c2.auH()
g=B.ez[r][1]
f=c3.auH()
e=B.ez[r][2]
d=c4.auH()
a0=B.ez[r][3]
a1=c1.auI()
a2=B.ez[r][0]
a3=c2.auI()
a4=B.ez[r][1]
a5=c3.auI()
a6=B.ez[r][2]
a7=c4.auI()
a8=B.ez[r][3]
a9=B.X2[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.c.U((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.c.U((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.c.U((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.kf(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
aJV(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=C.hR(a4,a4,D.am,0,D.bP,b5,a4,0,4,a4,D.am,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.mU(D.p.ga8(b6),0,null),a9=new A.u7(a8),b0=new A.u7(J.mU(D.p.ga8(b6),0,null)),b1=new A.u7(J.mU(D.p.ga8(b6),0,null)),b2=new A.u7(J.mU(D.p.ga8(b6),0,null)),b3=new A.u7(J.mU(D.p.ga8(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.BJ(v,x)<<1>>>0
a9.vE()
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.BJ(l,p)<<1>>>0
b0.vE()
b1.b=A.BJ(k,p)<<1>>>0
b1.vE()
b2.b=A.BJ(l,o)<<1>>>0
b2.vE()
b3.b=A.BJ(k,o)<<1>>>0
b3.vE()
j=b0.auJ()
i=B.ez[r][0]
h=b1.auJ()
g=B.ez[r][1]
g=new A.ns(j.a*i,j.b*i,j.c*i,j.d*i).ag(0,new A.ns(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.auJ()
i=B.ez[r][2]
i=g.ag(0,new A.ns(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.auJ()
g=B.ez[r][3]
f=i.ag(0,new A.ns(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.auK()
h=B.ez[r][0]
i=b1.auK()
j=B.ez[r][1]
j=new A.ns(g.a*h,g.b*h,g.c*h,g.d*h).ag(0,new A.ns(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.auK()
h=B.ez[r][2]
h=j.ag(0,new A.ns(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.auK()
j=B.ez[r][3]
e=h.ag(0,new A.ns(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.X2[s+t&3]
j=d[0]
i=d[1]
a0=D.c.U(f.a*j+e.a*i,7)
a1=D.c.U(f.b*j+e.b*i,7)
a2=D.c.U(f.c*j+e.c*i,7)
a3=D.c.U(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.j1(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.aBJ.prototype={
bg(d){var x,w=this
if(d.c-d.d<18)return
w.a=d.b6()
w.b=d.b6()
x=d.b6()
w.c=x<12?B.aIZ[x]:B.Cz
d.aa()
w.e=d.aa()
w.f=d.b6()
d.aa()
d.aa()
w.x=d.aa()
w.y=d.aa()
w.z=d.b6()
w.Q=d.b6()},
bkb(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.l3||w===B.l4){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc1(){return this.x},
gaX(){return this.y}}
A.pw.prototype={
P(){return"TgaImageType."+this.b}}
A.bLv.prototype={
pr(d,e){return C.h6(new A.bLx(this,d,e))},
c7i(d,e){if(this.jY(d)==null)return null
return this.ik(0)},
jY(d){return C.h6(new A.bLy(this,d))},
c7k(d){var x,w,v,u,t=this
t.a=new A.aBJ(B.Cz)
x=C.dd(d,!1,null,0)
t.b=x
w=x.dl(18)
t.a.bg(w)
x=t.a
if(!x.bkb()||x.x<1||x.y<1)return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.l3||u===B.l4)x.as=v.dl(x.e*D.c.U(x.f,3)).bU()
x=t.a
x.ax=t.b.d
return x},
ik(d){return C.h6(new A.bLw(this,d))},
c7j(d){var x=this,w=x.a
if(w==null)return null
A.oP(w.x,w.y,x.c,!1)
w=x.a.c
if(w===B.ae3)return x.b1K()
else if(w===B.ae2||w===B.l4)return x.bHZ()
else if(w===B.l3)return x.b1K()
return null},
b1A(d,e){var x,w,v,u,t,s,r,q=this,p=C.dd(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.d()
x=o.aa()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.v7(s,w)
e.v6(s,v)
e.v5(s,u)
e.v4(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.S(p.a,p.d++)
v=J.S(p.a,p.d++)
w=J.S(p.a,p.d++)
t=r?J.S(p.a,p.d++):255
e.v7(s,w)
e.v6(s,v)
e.v5(s,u)
e.v4(s,t)}}},
bHZ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=C.hR(i,i,D.am,0,D.bP,a0,i,0,a1,i,D.am,d,h===B.l3||h===B.l4)
h=x.a
if((h==null?i:h.ge9())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.ge9()
d.toString
j.b1A(h,d)}w=x.gc1()
v=x.gaX()-1
h=g===8
u=0
for(;;){d=j.b
d===$&&C.d()
a0=d.d
if(!(a0<d.c&&v>=0))break
a1=d.a
d.d=a0+1
t=J.S(a1,a0)
s=(t&127)+1
r=0
if((t&128)!==0)if(h){d=j.b
q=J.S(d.a,d.d++)
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.mk(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{d=j.b
if(f){n=d.aa()
q=n>>>7&248
m=n>>>2&248
l=(n&31)<<3
k=(n&32768)!==0?0:255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.j1(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{l=J.S(d.a,d.d++)
d=j.b
m=J.S(d.a,d.d++)
d=j.b
q=J.S(d.a,d.d++)
if(e){d=j.b
k=J.S(d.a,d.d++)}else k=255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.j1(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.S(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.mk(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.aa()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.j1(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
d=j.b
if(d.d>=d.c){u=o
break}if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else for(p=0;p<s;++p){d=j.b
l=J.S(d.a,d.d++)
d=j.b
m=J.S(d.a,d.d++)
d=j.b
q=J.S(d.a,d.d++)
if(e){d=j.b
k=J.S(d.a,d.d++)}else k=255
o=u+1
d=x.a
if(d!=null)d.j1(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
b1K(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.d()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.l3||u===B.l4){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=C.hR(h,h,D.am,0,D.bP,t,h,0,s,h,D.am,u,x===B.l3||x===B.l4)
x=i.a
u=x.c
if(u===B.l3||u===B.l4){x=x.as
x.toString
u=r.a
u=u==null?h:u.ge9()
u.toString
i.b1A(x,u)}if(w===8)for(q=r.gaX()-1;q>=0;--q){p=0
for(;;){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.S(g.a,g.d++)
g=r.a
if(g!=null)g.mk(p,q,o);++p}}else if(g)for(q=r.gaX()-1;q>=0;--q){p=0
for(;;){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.aa()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.j1(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gaX()-1;q>=0;--q){p=0
for(;;){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
l=J.S(g.a,g.d++)
g=i.b
k=J.S(g.a,g.d++)
g=i.b
j=J.S(g.a,g.d++)
if(v){g=i.b
m=J.S(g.a,g.d++)}else m=255
g=r.a
if(g!=null)g.j1(p,q,j,k,l,m);++p}}return r}}
A.bLF.prototype={
dF(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.b6()}for(x=t.a,w=0;v=t.c,d>v;){w=D.c.c2(w,v)+(t.b&E.m1[v])
d-=v
t.c=8
t.b=J.S(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.b6()}x=D.c.c2(w,d)
v=t.b
u=t.c-d
w=x+(D.c.lK(v,u)&E.m1[d])
t.c=u}return w}}
A.aBL.prototype={
k(d){var x=this,w=x.a,v=$.cOw().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
h2(){var x,w,v,u,t,s=this,r=s.e
if(r!=null)return r
r=s.f
x=s.d
r.d=x
w=s.c
v=s.b
u=v!==D.al
if(w*(u?D.ke[v.a]:0)>r.c-x)throw C.o(C.bW("Invalid TIFF tag "+s.a+" count: "+w))
t=r.dl(w*(u?D.ke[v.a]:0))
switch(v.a){case 1:return s.e=new C.AY(new Uint8Array(C.bp(t.dl(w).bU())))
case 2:return s.e=new C.Km(w===0?"":t.iH(w-1))
case 7:return s.e=new C.AY(new Uint8Array(C.bp(t.dl(w).bU())))
case 3:return s.e=C.d1F(t,w)
case 4:return s.e=C.d1A(t,w)
case 5:return s.e=C.d1B(t,w)
case 11:return s.e=C.d1G(t,w)
case 12:return s.e=C.d1z(t,w)
case 6:return s.e=new C.EN(new Int8Array(C.bp(J.cOT(D.p.ga8(t.bU()),0,w))))
case 8:return s.e=C.d1E(t,w)
case 9:return s.e=C.d1C(t,w)
case 10:return s.e=C.d1D(t,w)
case 13:case 0:return null}}}
A.bLJ.prototype={
cgE(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.c.ab(u.a+7,8)
for(w=0,v=0;v<g;++v){u.aJT(d,w,f)
w+=x}},
aJT(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){while(w){v=p.Bx(10)
u=B.Xw[v]
t=D.c.U(u,1)&15
if(t===12){u=B.zh[(v<<2&12|p.pa(2))>>>0]
s=D.c.U(u,1)
f+=D.c.U(u,4)&4095
p.kX(4-(s&7))}else if(t===0)throw C.o(C.bW("TIFFFaxDecoder0"))
else if(t===15)throw C.o(C.bW("TIFFFaxDecoder1"))
else{f+=D.c.U(u,5)&2047
p.kX(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}while(!w){u=B.RU[p.pa(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.TE[p.Bx(9)]
t=D.c.U(u,1)&15
r=D.c.U(u,5)&2047
if(t===12){p.kX(5)
u=B.zh[p.pa(4)]
s=D.c.U(u,1)
r=D.c.U(u,4)&4095
p.qd(d,e,f,r)
f+=r
p.kX(4-(s&7))}else if(t===15)throw C.o(C.bW("TIFFFaxDecoder2"))
else{p.qd(d,e,f,r)
f+=r
p.kX(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.RQ[p.pa(2)]
r=u>>>5&2047
p.qd(d,e,f,r)
f+=r
p.kX(2-(u>>>1&15))
p.f[p.d++]=f}else{p.qd(d,e,f,r)
f+=r
p.kX(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
cgF(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.c.ab(x+7,8)
v=C.bx(2,null,!1,y.I)
e.at=a3&1
e.as=a3>>>2&1
if(e.b8s()!==1)throw C.o(C.bW("TIFFFaxDecoder3"))
e.aJT(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.b8s()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
for(;;){r.toString
if(!(r<x))break
e.b3M(q,p,v)
n=v[0]
m=v[1]
l=B.Xc[e.pa(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.qd(d,u,r,m-r)}e.kX(7-j)
r=m
q=r}else if(k===1){e.kX(7-j)
i=o+1
h=i+1
if(p){r+=e.awZ()
e.f[o]=r
g=e.awY()
e.qd(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.awY()
e.qd(d,u,r,g)
r+=g
e.f[o]=r
r+=e.awZ()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.qd(d,u,r,f-r)
e.kX(7-j)}else throw C.o(C.bW("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.aJT(d,u,a1)
u+=w}},
cgX(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.c.ab(x+7,8)
v=C.bx(2,null,!1,y.I)
u=a2.f
a2.d=0
a2.d=1
u[0]=x
a2.d=2
u[1]=x
for(t=0,s=0;s<a6;++s){r=a2.e
a2.e=a2.f
a2.f=r
a2.y=0
q=a5
p=-1
o=!0
n=0
for(;;){q.toString
if(!(q<x))break
a2.b3M(p,o,v)
m=v[0]
l=v[1]
k=B.Xc[a2.pa(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.qd(a3,t,q,l-q)}a2.kX(7-i)
q=l
p=q}else if(j===1){a2.kX(7-i)
h=n+1
g=h+1
if(o){q+=a2.awZ()
r[n]=q
f=a2.awY()
a2.qd(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.awY()
a2.qd(a3,t,q,f)
q+=f
r[n]=q
q+=a2.awZ()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.qd(a3,t,q,e-q)
a2.kX(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.pa(3)!==7)throw C.o(C.bW("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){while(a2.pa(1)!==1)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.pa(1)===0
if(a1){if(!o){h=n+1
r[n]=q
n=h}}else if(o){h=n+1
r[n]=q
n=h}o=a1
a0=!0}a1=d===5
if(a1){if(!o){h=n+1
r[n]=q
n=h}q+=d}else{q+=d
h=n+1
r[n]=q
a2.qd(a3,t,q,1);++q
n=h}}}else throw C.o(C.bW("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
awZ(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.Bx(10)
u=B.Xw[v]
t=D.c.U(u,1)&15
if(t===12){u=B.zh[(v<<2&12|r.pa(2))>>>0]
s=D.c.U(u,1)
x+=D.c.U(u,4)&4095
r.kX(4-(s&7))}else if(t===0)throw C.o(C.bW("TIFFFaxDecoder0"))
else if(t===15)throw C.o(C.bW("TIFFFaxDecoder1"))
else{x+=D.c.U(u,5)&2047
r.kX(10-t)
if((u&1)===0)w=!1}}return x},
awY(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.RU[r.pa(4)]
u=v>>>5&2047
if(u===100){v=B.TE[r.Bx(9)]
t=D.c.U(v,1)&15
s=D.c.U(v,5)
if(t===12){r.kX(5)
v=B.zh[r.pa(4)]
s=D.c.U(v,1)
x+=D.c.U(v,4)&4095
r.kX(4-(s&7))}else if(t===15)throw C.o(C.bW("TIFFFaxDecoder2"))
else{x+=s&2047
r.kX(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.RQ[r.pa(2)]
x+=v>>>5&2047
r.kX(2-(v>>>1&15))}else{x+=u
r.kX(4-(v>>>1&15))}w=!0}}return x},
b8s(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.Bx(12)!==1)throw C.o(C.bW("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.Bx(x)!==0)throw C.o(C.bW(u))
if(x<4)if(v.Bx(8)!==0)throw C.o(C.bW(u))
while(w=v.Bx(8),w!==1)if(w!==0)throw C.o(C.bW(u))}if(v.at===0)return 1
else return v.pa(1)},
b3M(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
qd(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.c.U(s,3),p=s&7
if(p>0){x=D.c.c2(1,7-p)
w=J.S(d.a,d.d+q)
for(;;){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.j(0,q,w)}q=D.c.U(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.dF(d.a,d.d+q,255)
s+=8}while(s<r){q=D.c.U(s,3)
v=J.S(d.a,d.d+q)
t=D.c.c2(1,7-(s&7))
J.dF(d.a,d.d+q,(v|t)>>>0);++s}},
Bx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
j===$&&C.d()
x=j.d
w=j.c-x-1
v=k.x
u=k.c
t=0
s=0
if(u===1){v.toString
r=J.S(j.a,x+v)
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=J.S(u,x+j)
else{t=J.S(u,x+j)
j=k.r
s=J.S(j.a,j.d+(v+2))}}}else if(u===2){v.toString
r=B.on[J.S(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.on[J.S(u,x+j)&255]
else{t=B.on[J.S(u,x+j)&255]
j=k.r
s=B.on[J.S(j.a,j.d+(v+2))&255]}}}else throw C.o(C.bW("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.c.c2(r&E.m1[q],p)
l=D.c.dZ(t&B.Hq[n],8-n)
if(o!==0){l=D.c.c2(l,o)|D.c.dZ(s&B.Hq[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
pa(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
m===$&&C.d()
x=m.d
w=m.c-x-1
v=n.x
u=n.c
t=0
if(u===1){v.toString
s=J.S(m.a,x+v)
if(!(v===w)){m=n.r
t=J.S(m.a,m.d+(v+1))}}else if(u===2){v.toString
s=B.on[J.S(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.on[J.S(m.a,m.d+(v+1))&255]}}else throw C.o(C.bW("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.c.dZ(s&E.m1[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.c.c2(s&E.m1[r],-p)|D.c.dZ(t&B.Hq[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kX(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.aBM.prototype={
bBj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.dp(d,h,0),f=d.aa()
for(x=i.a,w=0;w<f;++w){v=d.aa()
u=d.aa()
t=d.a_()
if(u>13){d.d+=4
continue}s=D.VD[u]
if(t*D.ke[u]>4)r=d.a_()
else{r=d.d
d.d=r+4}q=new A.aBL(v,s,t,r,g)
x.j(0,v,q)
if(v===256){p=q.h2()
p=p==null?h:p.I(0)
i.b=p==null?0:p}else if(v===257){p=q.h2()
p=p==null?h:p.I(0)
i.c=p==null?0:p}else if(v===262){o=q.h2()
n=o==null?h:o.I(0)
if(n==null)n=17
if(n<17)i.d=B.aHg[n]
else i.d=B.Kf}else if(v===259){p=q.h2()
p=p==null?h:p.I(0)
i.e=p==null?0:p}else if(v===258){p=q.h2()
p=p==null?h:p.I(0)
i.f=p==null?0:p}else if(v===277){p=q.h2()
p=p==null?h:p.I(0)
i.r=p==null?0:p}else if(v===317){p=q.h2()
p=p==null?h:p.I(0)
i.Q=p==null?0:p}else if(v===339){p=q.h2()
o=p==null?h:p.I(0)
i.x=B.aHK[o==null?0:o]}else if(v===320){o=q.h2()
if(o!=null){p=J.dlF(D.p.ga8(o.tt()))
i.id=p
i.k1=0
p=p.length/3|0
i.k2=p
i.k3=p*2}}}p=i.id
m=p!=null
if(m&&i.d===B.Kg)i.r=1
if(i.b===0||i.c===0)return
if(m&&i.f===8){l=p.length
for(m=p.$flags|0,w=0;w<l;++w){k=p[w]
m&2&&C.A(p)
p[w]=k>>>8}}if(i.d===B.Ke)i.z=!0
i.w=i.r
if(x.R(324)){i.ay=i.MW(322)
i.ch=i.MW(323)
i.CW=i.azi(324)
i.cx=i.azi(325)}else{i.ay=i.azh(322,i.b)
if(!x.R(278))p=i.ch=i.azh(323,i.c)
else{j=i.MW(278)
if(j===-1){p=i.c
i.ch=p}else{i.ch=j
p=j}}m=i.c
if(p>m)i.ch=m
i.CW=i.azi(273)
i.cx=i.azi(279)}p=i.b
m=i.ay
i.cy=D.c.dr(p+m-1,m)
m=i.c
p=i.ch
i.db=D.c.dr(m+p-1,p)
i.dy=i.azh(266,1)
i.fr=i.MW(292)
i.fx=i.MW(293)
i.MW(338)
switch(i.d.a){case 0:case 1:x=i.f
if(x===1&&i.r===1)i.y=B.Kd
else if(x===4&&i.r===1)i.y=B.bjS
else if(D.c.a0(x,8)===0){x=i.r
if(x===1)i.y=B.bjT
else if(x===2)i.y=B.bjU
else i.y=B.t4}break
case 2:if(D.c.a0(i.f,8)===0){x=i.r
if(x===3)i.y=B.ae5
else if(x===4)i.y=B.bjW
else i.y=B.t4}break
case 3:x=!1
if(i.r===1)if(i.id!=null){x=i.f
x=x===4||x===8||x===16}if(x)i.y=B.bjV
break
case 4:if(i.f===1&&i.r===1)i.y=B.Kd
break
case 6:if(i.e===7&&i.f===8&&i.r===3)i.y=B.ae5
else{if(x.R(530)){o=x.h(0,530).h2()
i.as=o.I(0)
x=i.at=o.hQ(0,1)}else x=i.at=i.as=2
p=i.as
p===$&&C.d()
if(p*x===1)i.y=B.t4
else if(i.f===8&&i.r===3)i.y=B.bjX}break
case 5:if(D.c.a0(i.f,8)===0)i.y=B.t4
x=i.r
if(x===4)i.w=3
else if(x===5)i.w=4
break
default:if(D.c.a0(i.f,8)===0)i.y=B.t4
break}},
cr(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.x,d=e===B.t3,a0=e===B.bL
e=g.f
if(e===1)x=D.fY
else if(e===2)x=D.hy
else{if(e===4)e=D.hz
else if(d&&e===16)e=D.ip
else if(d&&e===32)e=D.jb
else if(d&&e===64)e=D.k2
else if(a0&&e===8)e=D.lJ
else if(a0&&e===16)e=D.lK
else if(a0&&e===32)e=D.lL
else if(e===16)e=D.dx
else e=e===32?D.k3:D.am
x=e}w=g.id!=null&&g.d===B.Kg
v=w?3:g.w
e=g.b
u=C.hR(f,f,x,0,D.bP,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.ge9()
e.toString
t=g.id
s=t.length
r=s/3|0
q=g.k1
q===$&&C.d()
p=g.k2
p===$&&C.d()
o=g.k3
o===$&&C.d()
for(n=o,m=p,l=q,k=0;k<r;++k,++l,++m,++n){if(n>=s)break
e.r1(k,t[l],t[m],t[n])}}j=0
i=0
for(;;){e=g.db
e===$&&C.d()
if(!(j<e))break
h=0
for(;;){e=g.cy
e===$&&C.d()
if(!(h<e))break
g.bI4(a1,u,h,j);++h;++i}++j}return u},
bI4(b3,b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null
if(b1.y===B.Kd){b1.bHD(b3,b4,b5,b6)
return}u=b1.cy
u===$&&C.d()
t=b6*u+b5
b3.d=b1.CW[t]
u=b1.ay
s=b5*u
r=b1.ch
q=b6*r
x=b1.cx[t]
p=u*r*b1.r
u=b1.f
r=u===16
if(r)p*=2
else if(u===32)p*=4
w=null
if(u===8||r||u===32||u===64){u=b1.e
if(u===1)w=b3
else if(u===5){w=C.dd(new Uint8Array(p),!1,b2,0)
v=A.d35()
try{v.PF(A.dp(b3,x,0),w.a)}catch(o){}if(b1.Q===2)for(n=0;n<b1.ch;++n){m=b1.r
u=b1.ay
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.S(u.a,u.d+l)
j=w
i=b1.r
i=J.S(j.a,j.d+(l-i))
J.dF(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=C.dd(new Uint8Array(p),!1,b2,0)
b1.b1H(b3,p,w.a)}else if(u===32946||u===8){h=b3.aVy(0,0,x)
u=b1.f
g=u<8?1:D.c.U(u+7,3)
w=C.dd(C.aXe(h,b1.ay*b1.ch*b1.r*g),!1,b2,0)}else if(u===6||u===7){h=b3.aVy(0,0,x)
f=C.cQU().cr(y.p.a(h))
if(f!=null)b1.bU_(f,b4,s,q,b1.ay,b1.ch)
return}else throw C.o(C.bW("Unsupported Compression Type: "+u))
e=C.a([0,0,0],y.t)
for(d=q,a0=0;a0<b1.ch;++a0,++d)for(a1=s,a2=0;a2<b1.ay;++a2,++a1){u=w
if(u.d>=u.c||a1>=b1.b||d>=b1.c)break
u=b1.r
if(u===1){u=b1.x
if(u===B.t3){u=b1.f
if(u===32){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a3=$.I9()[0]}else if(u===64)a3=w.aFx()
else if(u===16){u=w.aa()
r=$.fI
a3=(r!=null?r:C.hl())[u]}else a3=0
if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.mk(a1,d,a3)}}else{r=b1.f
if(r===8)if(u===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a3=$.pR()[0]}else{u=w
a3=J.S(u.a,u.d++)}else if(r===16)if(u===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a3=$.pQ()[0]}else a3=w.aa()
else if(r===32)if(u===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a3=$.kT()[0]}else a3=w.a_()
else a3=0
if(b1.d===B.Ke){u=b4.a
a4=u==null?b2:u.gbT()
a3=(a4==null?0:a4)-a3}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.mk(a1,d,a3)}}}else if(u===2){u=b1.f
if(u===8){if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a5=$.pR()[0]}else{u=w
a5=J.S(u.a,u.d++)}if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.pR()[0]}else{u=w
a6=J.S(u.a,u.d++)}}else if(u===16){if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a5=$.pQ()[0]}else a5=w.aa()
if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.pQ()[0]}else a6=w.aa()}else if(u===32){if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a5=$.kT()[0]}else a5=w.a_()
if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.kT()[0]}else a6=w.a_()}else{a5=0
a6=0}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.j1(a1,d,a5,0,0,a6)}}else if(u===3){u=b1.x
if(u===B.t3){u=b1.f
if(u===32){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
u=$.I9()
a7=u[0]
r[0]=w.a_()
a8=u[0]
r[0]=w.a_()
a9=u[0]}else{a8=0
a9=0
if(u===64)a7=w.aFx()
else if(u===16){u=w.aa()
r=$.fI
a7=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fI
a8=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fI
a9=(r!=null?r:C.hl())[u]}else a7=0}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.kf(a1,d,a7,a8,a9)}}else{r=b1.f
if(r===8){if(u===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.pR()[0]}else{u=w
a7=J.S(u.a,u.d++)}if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.pR()[0]}else{u=w
a8=J.S(u.a,u.d++)}if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.pR()[0]}else{u=w
a9=J.S(u.a,u.d++)}}else if(r===16){if(u===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.pQ()[0]}else a7=w.aa()
if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.pQ()[0]}else a8=w.aa()
if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.pQ()[0]}else a9=w.aa()}else if(r===32){if(u===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.kT()[0]}else a7=w.a_()
if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.kT()[0]}else a8=w.a_()
if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.kT()[0]}else a9=w.a_()}else{a7=0
a8=0
a9=0}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.kf(a1,d,a7,a8,a9)}}}else if(u>=4)if(b1.x===B.t3){u=b1.f
if(u===32){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
u=$.I9()
a7=u[0]
r[0]=w.a_()
a8=u[0]
r[0]=w.a_()
a9=u[0]
r[0]=w.a_()
b0=u[0]}else{a8=0
a9=0
b0=0
if(u===64)a7=w.aFx()
else if(u===16){u=w.aa()
r=$.fI
a7=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fI
a8=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fI
a9=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fI
b0=(r!=null?r:C.hl())[u]}else a7=0}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.j1(a1,d,a7,a8,a9,b0)}}else{u=b4.a
a6=u==null?b2:u.gbT()
if(a6==null)a6=0
u=b1.f
if(u===8){if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.pR()[0]}else{u=w
a7=J.S(u.a,u.d++)}if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.pR()[0]}else{u=w
a8=J.S(u.a,u.d++)}if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.pR()[0]}else{u=w
a9=J.S(u.a,u.d++)}if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
b0=$.pR()[0]}else{u=w
b0=J.S(u.a,u.d++)}if(b1.r===5)if(b1.x===B.bL){u=w
u=J.S(u.a,u.d++)
r=$.oX()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.pR()[0]}else{u=w
a6=J.S(u.a,u.d++)}}else if(u===16){if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.pQ()[0]}else a7=w.aa()
if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.pQ()[0]}else a8=w.aa()
if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.pQ()[0]}else a9=w.aa()
if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
b0=$.pQ()[0]}else b0=w.aa()
if(b1.r===5)if(b1.x===B.bL){u=w.aa()
r=$.oW()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.pQ()[0]}else a6=w.aa()}else if(u===32){if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.kT()[0]}else a7=w.a_()
if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.kT()[0]}else a8=w.a_()
if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.kT()[0]}else a9=w.a_()
if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
b0=$.kT()[0]}else b0=w.a_()
if(b1.r===5)if(b1.x===B.bL){u=w.a_()
r=$.hy()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.kT()[0]}else a6=w.a_()}else{a7=0
a8=0
a9=0
b0=0}if(b1.d===B.ae6){A.dch(a7,a8,a9,b0,e)
a7=e[0]
a8=e[1]
a9=e[2]
b0=a6}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.j1(a1,d,a7,a8,a9,b0)}}}}else throw C.o(C.bW("Unsupported bitsPerSample: "+u))},
bU_(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.d6(v,x,null)
if(u==null)u=new C.ft()
e.EF(v+f,w,u)}},
bHD(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cy
a2===$&&C.d()
w=a6*a2+a5
a3.d=a0.CW[w]
a2=a0.ay
v=a5*a2
u=a0.ch
t=a6*u
s=a0.cx[w]
x=null
r=a0.e
if(r===32773){q=D.c.a0(a2,8)===0?D.c.ab(a2,8)*u:(D.c.ab(a2,8)+1)*u
x=C.dd(new Uint8Array(a2*u),!1,a1,0)
a0.b1H(a3,q,x.a)}else if(r===5){x=C.dd(new Uint8Array(a2*u),!1,a1,0)
A.d35().PF(A.dp(a3,s,0),x.a)
if(a0.Q===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.S(a2.a,a2.d+n)
r=x
m=a0.r
m=J.S(r.a,r.d+(n-m))
J.dF(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=C.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cSW(a0.dy,a0.ay,a0.ch).cgE(x,a3,0,a0.ch)}catch(l){}}else if(r===3){x=C.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cSW(a0.dy,a0.ay,a0.ch).cgF(x,a3,0,a0.ch,a0.fr)}catch(l){}}else if(r===4){x=C.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cSW(a0.dy,a0.ay,a0.ch).cgX(x,a3,0,a0.ch,a0.fx)}catch(l){}}else if(r===8||r===32946)x=C.dd(C.aXe(a3.aVy(0,0,s),D.c.U(a0.ay+7,3)*a0.ch),!1,a1,0)
else if(r===1)x=a3
else throw C.o(C.bW("Unsupported Compression Type: "+r))
k=new A.bLF(x)
j=a4.gbT()
a2=a0.z
i=a2?j:0
h=a2?0:j
for(g=t,f=0;f<a0.ch;++f,++g){for(e=v,d=0;d<a0.ay;++d,++e){a2=a4.a
u=a2==null
r=u?a1:a2.b
if(g<(r==null?0:r)){a2=u?a1:a2.a
a2=e>=(a2==null?0:a2)}else a2=!0
if(a2)break
a2=k.dF(1)
u=a4.a
if(a2===0){if(u!=null)u.kf(e,g,i,0,0)}else if(u!=null)u.kf(e,g,h,0,0)}k.c=0}},
b1H(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.bT(f),w=0,v=0;v<e;){u=w+1
t=J.S(d.a,d.d+w)
s=$.oX()
s.$flags&2&&C.A(s)
s[0]=t
r=$.pR()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.j(f,v,J.S(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.S(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.j(f,v,o)}}}}},
azh(d,e){var x=this.a
if(!x.R(d))return e
x=x.h(0,d).h2()
x=x==null?null:x.I(0)
return x==null?0:x},
MW(d){return this.azh(d,0)},
azi(d){var x,w=this.a
if(!w.R(d))return null
x=w.h(0,d)
w=x.h2()
w.toString
return C.a5C(x.c,w.gxd(w),!0,y.q)}}
A.Nl.prototype={
P(){return"TiffFormat."+this.b}}
A.ll.prototype={
P(){return"TiffPhotometricType."+this.b}}
A.uq.prototype={
P(){return"TiffImageType."+this.b}}
A.bLK.prototype={
gc1(){return this.a},
gaX(){return this.b}}
A.bnj.prototype={
PF(d,e){var x,w,v,u,t,s,r=this
r.r=e
x=J.aL(e)
r.w=0
w=y.p.a(d.a)
r.e=w
r.f=w.length
r.b=d.d
if(w[0]===0&&w[1]===1)throw C.o(C.bW("Invalid LZW Data"))
r.b5L()
r.d=r.c=0
v=r.aL2()
w=r.x
u=0
for(;;){if(!(v!==257&&r.w<x))break
if(v===256){r.b5L()
v=r.aL2()
r.as=0
if(v===257)break
J.dF(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.b43(v)
t=r.as
t===$&&C.d()
s=t-1
for(;s>=0;--s)J.dF(r.r,r.w++,w[s])
r.aZZ(u,w[r.as-1])}else{r.b43(u)
t=r.as
t===$&&C.d()
s=t-1
for(;s>=0;--s)J.dF(r.r,r.w++,w[s])
J.dF(r.r,r.w++,w[r.as-1])
r.aZZ(u,w[r.as-1])}u=v}v=r.aL2()}},
aZZ(d,e){var x,w=this,v=w.y
v===$&&C.d()
x=w.Q
x.toString
v.$flags&2&&C.A(v)
v[x]=e
v=w.z
v===$&&C.d()
v.$flags&2&&C.A(v)
v[x]=d
x=w.Q=x+1
if(x===511)w.a=10
else if(x===1023)w.a=11
else if(x===2047)w.a=12},
b43(d){var x,w,v,u,t,s,r=this
r.as=0
x=r.x
r.as=1
w=r.y
w===$&&C.d()
v=w[d]
x.$flags&2&&C.A(x)
x[0]=v
v=r.z
v===$&&C.d()
u=v[d]
for(t=1;u!==4098;t=s){s=t+1
r.as=s
x[t]=w[u]
u=v[u]}},
aL2(){var x,w,v,u,t=this,s=t.b,r=t.f
r===$&&C.d()
if(s>=r)return 257
for(;x=t.d,w=t.a,x<w;s=u){if(s>=r)return 257
w=t.c
v=t.e
v===$&&C.d()
u=s+1
t.b=u
t.c=(w<<8>>>0)+v[s]>>>0
t.d=x+8}s=x-w
t.d=s
return D.c.dZ(t.c,s)&B.aCE[w-9]},
b5L(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.bj.dt(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.A(x)
x[w]=w}v.a=9
v.Q=258}}
A.bLG.prototype={
ik(d){return C.h6(new A.bLH(this,d))},
c7u(d){var x,w,v=this.a
if(v==null)return null
x=v.f[d]
v=this.d
A.oP(x.b,x.c,v,!1)
A.oP(x.ay,x.ch,v,!1)
v=this.c
v===$&&C.d()
w=x.cr(v)
return w},
pr(d,e){return C.h6(new A.bLI(this,d,e))},
c7t(d,e){var x,w,v,u,t,s,r=this,q=null,p=C.dd(d,!1,q,0)
r.c=p
p=r.a=r.c7v(p)
if(p==null)return q
p=p.f
x=p.length
w=new A.Bt(r.d)
for(v=0;v<p.length;p.length===x||(0,C.q)(p),++v){u=p[v]
w.ja(0,u.b,u.c)}t=r.ik(0)
if(t==null)return q
t.e=A.cQa(C.dd(d,!1,q,0))
t.w=B.PN
for(s=1;s<x;++s)t.qh(r.ik(s))
return t},
bbT(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=C.a([],y.M),k=new A.bLK(l),j=d.c
if(j-d.d<8)return m
v=d.aa()
if(v!==18761&&v!==19789)return m
if(v===19789)d.e=!0
else d.e=!1
u=d.aa()
k.d=u
if(u!==42)return m
t=d.a_()
s=A.dp(d,m,0)
s.d=t
x=s
u=y.q
r=C.a0(u)
q=y.r
for(;;){if(!(t!==0&&t<j&&l.length<1024&&r.v(0,t)))break
w=null
try{p=new A.aBM(C.r(u,q),B.Kf,B.ae4,B.bjY)
p.bBj(x)
w=p
o=w
if(!(o.b!==0&&o.c!==0))break}catch(n){break}l.push(w)
if(l.length===1){o=l[0]
k.a=o.b
k.b=o.c}if(e)break
t=x.a_()
if(t!==0)x.d=t}return l.length!==0?k:m},
c7v(d){return this.bbT(d,!1)}}
A.bNW.prototype={
a9Y(){var x,w=this.a,v=w.tl()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.tl()!==2752925)return!1
x=this.b
x.a=w.aa()
x.b=w.aa()
return!0},
op(){var x,w,v,u,t=this,s=null
if(!t.bMl())return s
x=t.b
w=x.a
t.d=C.hR(s,s,D.am,0,D.bP,x.b,s,0,4,s,D.am,w,!1)
t.bT7()
if(!t.bZe())return s
w=x.w
if(w.length!==0){v=C.dd(new C.f6(w),!1,s,0)
w=t.d
w.toString
w.e=A.cQa(v)}u=x.r
if(u!=null)t.d.c=new C.AW("ICC_PROFILE",D.nG,u)
return t.d},
bMl(){var x,w,v,u,t=this
if(!t.a9Y())return!1
t.fr=A.dA7()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.aCq(v,u,new Int32Array(2))}x=t.b
v=t.r.b=x.b
t.y=t.Q=0
x=x.a
t.z=x
t.as=v
t.at=x+15>>>4
t.ax=v+15>>>4
t.k1=0
v=t.a
x=t.f
u=x.d
u===$&&C.d()
u=A.d7T(v.hi(u))
t.c=u
v.d+=x.d
u.fi(1)
t.c.fi(1)
t.bZl(t.x,t.fr)
t.bZd()
if(!t.bZh(v))return!1
t.bZj()
t.c.fi(1)
t.bZi()
return!0},
bZl(d,e){var x,w,v,u=this,t=u.c
t===$&&C.d()
t=t.fi(1)!==0
d.a=t
if(t){d.b=u.c.fi(1)!==0
if(u.c.fi(1)!==0){d.c=u.c.fi(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fi(1)!==0){w=u.c
v=w.fi(7)
w=w.fi(1)===1?-v:v}else w=0
t.$flags&2&&C.A(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fi(1)!==0){w=u.c
v=w.fi(6)
w=w.fi(1)===1?-v:v}else w=0
t.$flags&2&&C.A(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fi(1)!==0?u.c.fi(8):255
t.$flags&2&&C.A(t)
t[x]=w}}else d.b=!1
return!0},
bZd(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.d()
t.a=s.fi(1)!==0
t.b=u.c.fi(6)
t.c=u.c.fi(3)
s=u.c.fi(1)!==0
t.d=s
if(s)if(u.c.fi(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fi(1)!==0){w=u.c
v=w.fi(6)
w=w.fi(1)===1?-v:v
s.$flags&2&&C.A(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fi(1)!==0){w=u.c
v=w.fi(6)
w=w.fi(1)===1?-v:v
s.$flags&2&&C.A(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bu=s
return!0},
bZh(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.d()
p=D.c.cd(1,p.fi(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.avJ(3,v)
s=w+((J.S(t.a,t.d)|J.S(t.a,t.d+1)<<8|J.S(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.abP(d.ET(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.d7T(d.ET(q-w,d.d-d.b+w))
return w<q},
bZj(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.d()
x=h.fi(7)
w=i.c.fi(1)!==0?i.c.X3(4):0
v=i.c.fi(1)!==0?i.c.X3(4):0
u=i.c.fi(1)!==0?i.c.X3(4):0
t=i.c.fi(1)!==0?i.c.X3(4):0
s=i.c.fi(1)!==0?i.c.X3(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.GW[j]
k.$flags&2&&C.A(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.GX[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.GW[k]
j.$flags&2&&C.A(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.GX[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.GW[j]
k.$flags&2&&C.A(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.GX[j]}},
bZi(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.d()
s=t.hS(B.aSr[x][w][v][u])!==0?r.c.fi(8):B.aCz[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.A(t)
t[u]=s}t=r.c
t===$&&C.d()
t=t.fi(1)!==0
r.fx=t
if(t)r.fy=r.c.fi(8)},
c_E(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bu
k.toString
if(k>0){x=l.w
for(k=x.e,w=x.f,v=l.x,u=v.e,t=0;t<4;++t){if(v.a){s=u[t]
if(!v.c){r=x.b
r.toString
s+=r}}else s=x.b
for(q=0;q<=1;++q){r=l.L
r===$&&C.d()
p=r[t][q]
r=x.d
r===$&&C.d()
if(r){s.toString
o=s+k[0]
if(q!==0)o+=w[0]}else o=s
o.toString
if(o<0)o=0
else if(o>63)o=63
if(o>0){r=x.c
r===$&&C.d()
if(r>0){n=r>4?D.c.U(o,2):D.c.U(o,1)
m=9-r
if(n>m)n=m}else n=o
if(n<1)n=1
p.b=n
p.a=2*o+n
if(o>=40)r=2
else r=o>=15?1:0
p.d=r}else p.a=0
p.c=q!==0}}}},
bT7(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b,h=i.at
if(h!=null)k.a7=h
x=J.l7(4,y.K)
for(h=y.i,w=0;w<4;++w)x[w]=C.a([new A.GW(),new A.GW()],h)
k.L=x
h=k.at
h.toString
x=J.l7(h,y.bt)
for(v=0;v<h;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.aCr(u,t,new Uint8Array(8))}k.k2=x
k.ok=new Uint8Array(832)
h=k.at
h.toString
k.go=new Uint8Array(4*h)
u=k.p4=16*h
h=8*h
k.R8=h
t=k.bu
t.toString
s=B.GM[t]
r=s*u
q=(s/2|0)*h
k.p1=C.dd(new Uint8Array(16*u+r),!1,j,r)
h=k.R8
h.toString
k.p2=C.dd(new Uint8Array(8*h+q),!1,j,q)
h=k.R8
h.toString
k.p3=C.dd(new Uint8Array(8*h+q),!1,j,q)
h=i.a
k.RG=C.dd(new Uint8Array(h),!1,j,0)
p=i.a+1>>>1
k.rx=C.dd(new Uint8Array(p),!1,j,0)
k.ry=C.dd(new Uint8Array(p),!1,j,0)
i=k.bu
i.toString
o=B.GM[i]
if(i===2)k.ch=k.ay=0
else{i=D.c.ab(k.y-o,16)
k.ay=i
h=D.c.ab(k.Q-o,16)
k.ch=h
if(i<0)k.ay=0
if(h<0)k.ch=0}i=D.c.ab(k.as+15+o,16)
k.cx=i
h=D.c.ab(k.z+15+o,16)
k.CW=h
u=k.at
u.toString
if(h>u)k.CW=u
h=k.ax
h.toString
if(i>h)k.cx=h
n=u+1
x=J.l7(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.aCo()
k.k3=x
i=k.at
i.toString
x=J.l7(i,y.bl)
for(v=0;v<i;++v){h=new Int16Array(384)
x[v]=new A.aCp(h,new Uint8Array(16))}k.bE=x
i=k.at
i.toString
x=J.l7(i,y.ac)
for(v=0;v<i;++v)x[v]=new A.GW()
k.k4=x
k.c_E()
i=$.cX8()
h=$.cX9()
u=$.cXa()
t=$.cXb()
m=$.cO8()
l=new Int32Array(16)
A.dzy()
k.e=new A.bNX(i,h,u,t,m,l)
return!0},
bZe(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
k.y2=0
x=k.id
w=k.x
v=k.db
u=0
for(;;){t=k.cx
t.toString
if(!(u<t))break
t=k.cy
t===$&&C.d()
s=v[(u&t-1)>>>0]
for(;;){u=k.y1
t=k.at
t.toString
if(!(u<t))break
t=k.k3
t===$&&C.d()
r=t[0]
q=t[1+u]
t=k.bE
t===$&&C.d()
p=t[u]
if(w.b){u=k.c
u===$&&C.d()
u=u.hS(k.fr.a[0])
t=k.c
o=k.fr
k.k1=u===0?t.hS(o.a[1]):2+t.hS(o.a[2])}u=k.fx
u===$&&C.d()
if(u){u=k.c
u===$&&C.d()
t=k.fy
t===$&&C.d()
n=u.hS(t)!==0}else n=!1
k.bZf()
if(!n)n=k.bZk(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.d()
if(!u)r.b=q.b=0
p.f=p.e=0}u=k.bu
u.toString
if(u>0){u=k.L
u===$&&C.d()
t=k.k1
t===$&&C.d()
t=u[t]
u=p.b
u===$&&C.d()
m=t[u?1:0]
t=k.k4
t===$&&C.d()
t=t[k.y1]
t.a=m.a
t.b=m.b
t.d=m.d
t.c=m.c||!n}++k.y1}u=k.k3
u===$&&C.d()
u=u[0]
u.b=u.a=0
D.p.dt(x,0,4,0)
k.y1=0
k.c1n()
u=k.bu
u.toString
l=!1
if(u>0){u=k.y2
t=k.ch
t===$&&C.d()
if(u>=t){t=k.cx
t.toString
t=u<=t
l=t}}if(!k.bLc(l))return!1
u=++k.y2}return!0},
c1n(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.y2,b0=a7.ok
b0===$&&C.d()
x=C.dd(b0,!1,a8,40)
w=C.dd(b0,!1,a8,584)
v=C.dd(b0,!1,a8,600)
u=a7.p1
u===$&&C.d()
t=y.p
s=t.a(u.a)
u=a7.p2
u===$&&C.d()
r=t.a(u.a)
u=a7.p3
u===$&&C.d()
q=t.a(u.a)
u=a7.p4
u.toString
t=a7.R8
t.toString
p=a9>0
o=b0.$flags|0
n=0
for(;;){m=a7.at
m.toString
if(!(n<m))break
m=a7.bE
m===$&&C.d()
l=m[n]
if(n>0){for(k=-1;k<16;++k){m=40+k*32
A.py(b0,m-4,b0,m+12,4)}for(k=-1;k<8;++k){m=k*32
j=584+m
A.py(b0,j-4,b0,j+4,4)
m=600+m
A.py(b0,m-4,b0,m+4,4)}}else{for(k=0;k<16;++k){o&2&&C.A(b0)
b0[40+k*32-1]=129}for(k=0;k<8;++k){m=k*32
o&2&&C.A(b0)
b0[584+m-1]=129
b0[600+m-1]=129}if(p){o&2&&C.A(b0)
b0[567]=129
b0[551]=129
b0[7]=129}}m=a7.k2
m===$&&C.d()
i=m[n]
h=l.a
g=l.e
if(p){A.py(b0,8,i.a,0,16)
A.py(b0,552,i.b,0,8)
A.py(b0,568,i.c,0,8)}else if(n===0){D.p.dt(b0,7,28,127)
D.p.dt(b0,551,560,127)
D.p.dt(b0,567,576,127)}m=l.b
m===$&&C.d()
if(m){if(p){m=a7.at
m.toString
if(n>=m-1)D.p.dt(b0,24,28,i.a[15])
else A.py(b0,24,a7.k2[n+1].a,0,4)}A.py(b0,152,b0,24,4)
A.py(b0,280,b0,24,4)
A.py(b0,408,b0,24,4)
for(m=l.c,f=0;f<16;++f,g=g<<2>>>0){e=A.dp(x,a8,B.a_5[f])
B.aJK[m[f]].$1(e)
g.toString
j=f*16
a7.b2l(g,new C.mm(h,j,Math.min(384,384),j,!1),e)}}else{m=A.d7V(n,a9,l.c[0])
m.toString
B.aYI[m].$1(x)
if(g!==0)for(f=0;f<16;++f,g=g<<2>>>0){e=A.dp(x,a8,B.a_5[f])
g.toString
m=f*16
a7.b2l(g,new C.mm(h,m,Math.min(384,384),m,!1),e)}}m=l.f
m===$&&C.d()
j=A.d7V(n,a9,l.d)
j.toString
B.Uv[j].$1(w)
B.Uv[j].$1(v)
j=Math.min(384,384)
d=new C.mm(h,256,j,256,!1)
if((m&255)!==0){a0=a7.e
if((m&170)!==0){a0===$&&C.d()
a0.xh(d,w)
a0.xh(A.dp(d,a8,16),A.dp(w,a8,4))
a1=A.dp(d,a8,32)
a2=A.dp(w,a8,128)
a0.xh(a1,a2)
a0.xh(A.dp(a1,a8,16),A.dp(a2,a8,4))}else{a0===$&&C.d()
a0.bnG(d,w)}}a3=new C.mm(h,320,j,320,!1)
m=m>>>8
if((m&255)!==0){j=a7.e
if((m&170)!==0){j===$&&C.d()
j.xh(a3,v)
j.xh(A.dp(a3,a8,16),A.dp(v,a8,4))
m=A.dp(a3,a8,32)
a0=A.dp(v,a8,128)
j.xh(m,a0)
j.xh(A.dp(m,a8,16),A.dp(a0,a8,4))}else{j===$&&C.d()
j.bnG(a3,v)}}m=a7.ax
m.toString
if(a9<m-1){A.py(i.a,0,b0,520,16)
A.py(i.b,0,b0,808,8)
A.py(i.c,0,b0,824,8)}a4=a7.p1.d+n*16
m=n*8
a5=a7.p2.d+m
a6=a7.p3.d+m
for(k=0;k<16;++k)A.py(s,a4+k*u,b0,40+k*32,16)
for(k=0;k<8;++k){m=k*t
j=k*32
A.py(r,a5+m,b0,584+j,8)
A.py(q,a6+m,b0,600+j,8)}++n}},
b2l(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.d()
x.cwh(e,f,!1)
break
case 2:this.e===$&&C.d()
w=J.S(e.a,e.d)+4
v=A.bNZ(J.S(e.a,e.d+4),35468)
u=A.bNZ(J.S(e.a,e.d+4),85627)
t=A.bNZ(J.S(e.a,e.d+1),35468)
s=A.bNZ(J.S(e.a,e.d+1),85627)
A.bO0(f,0,w+u,s,t)
A.bO0(f,1,w+v,s,t)
A.bO0(f,2,w-v,s,t)
A.bO0(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.d()
x.aru(e,f)
break
default:break}},
bJm(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.p4
i.toString
x=j.k4
x===$&&C.d()
w=x[d]
x=j.p1
x===$&&C.d()
v=y.p
u=v.a(x.a)
t=x.d+d*16
s=w.a
if(s===0)return
if(j.bu===1){if(d>0){x=j.e
x===$&&C.d()
x.aY_(u,t,i,s+4)}if(w.c){x=j.e
x===$&&C.d()
x.btV(u,t,i,s)}if(e>0){x=j.e
x===$&&C.d()
x.aY0(u,t,i,s+4)}if(w.c){x=j.e
x===$&&C.d()
x.btW(u,t,i,s)}}else{r=w.b
x=j.R8
x.toString
q=j.p2
q===$&&C.d()
p=v.a(q.a)
o=d*8
n=q.d+o
q=j.p3
q===$&&C.d()
m=v.a(q.a)
l=q.d+o
k=w.d
if(d>0){v=j.e
v===$&&C.d()
q=s+4
v.Mg(u,t,1,i,16,q,r,k)
v.Mg(p,n,1,x,8,q,r,k)
v.Mg(m,l,1,x,8,q,r,k)}if(w.c){v=j.e
v===$&&C.d()
v.ckx(u,t,i,s,r,k)
v.Mf(p,n+4,1,x,8,s,r,k)
v.Mf(m,l+4,1,x,8,s,r,k)}if(e>0){v=j.e
v===$&&C.d()
q=s+4
v.Mg(u,t,i,1,16,q,r,k)
v.Mg(p,n,x,1,8,q,r,k)
v.Mg(m,l,x,1,8,q,r,k)}if(w.c){v=j.e
v===$&&C.d()
v.cwT(u,t,i,s,r,k)
i=4*x
v.Mf(p,n+i,x,1,8,s,r,k)
v.Mf(m,l+i,x,1,8,s,r,k)}}},
bL_(){var x,w=this,v=w.ay
v===$&&C.d()
x=v
for(;;){v=w.CW
v.toString
if(!(x<v))break
w.bJm(x,w.y2);++x}},
bLc(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.bu
d.toString
x=B.GM[d]
d=f.p4
d.toString
w=x*d
d=f.R8
d.toString
v=(x/2|0)*d
d=f.p1
d===$&&C.d()
u=-w
t=A.dp(d,e,u)
d=f.p2
d===$&&C.d()
s=-v
r=A.dp(d,e,s)
d=f.p3
d===$&&C.d()
q=A.dp(d,e,s)
p=f.y2
d=f.cx
d.toString
o=p*16
n=(p+1)*16
if(a0)f.bL_()
if(p!==0){o-=x
f.to=A.dp(t,e,0)
f.x1=A.dp(r,e,0)
f.x2=A.dp(q,e,0)}else{f.to=A.dp(f.p1,e,0)
f.x1=A.dp(f.p2,e,0)
f.x2=A.dp(f.p3,e,0)}d=p<d-1
if(d)n-=x
m=f.as
if(n>m)n=m
f.xr=null
if(f.a7!=null&&o<n){l=f.xr=f.bI8(o,n-o)
if(l==null)return!1}else l=e
k=f.Q
if(o<k){j=k-o
i=f.to
i===$&&C.d()
h=i.d
g=f.p4
g.toString
i.d=h+g*j
g=f.x1
g===$&&C.d()
h=g.d
i=f.R8
i.toString
i*=D.c.U(j,1)
g.d=h+i
h=f.x2
h===$&&C.d()
h.d+=i
if(l!=null)l.d=l.d+f.b.a*j
o=k}if(o<n){i=f.to
i===$&&C.d()
h=i.d
g=f.y
i.d=h+g
h=f.x1
h===$&&C.d()
i=g>>>1
h.d=h.d+i
h=f.x2
h===$&&C.d()
h.d+=i
if(l!=null)l.d+=g
f.c9U(o-k,f.z-g,n-o)}if(d){d=f.p1
l=f.p4
l.toString
d.Tp(u,w,t,16*l)
l=f.p2
u=f.R8
u.toString
l.Tp(s,v,r,8*u)
u=f.p3
l=f.R8
l.toString
u.Tp(s,v,q,8*l)}return!0},
c9U(d,e,f){if(e<=0||f<=0)return!1
this.bK9(d,e,f)
this.bK8(d,e,f)
return!0},
aJu(d){var x
if((d&-4194304)>>>0===0)x=D.c.U(d,14)
else x=d<0?0:255
return x},
C5(d,e,f,g,h){var x=19077*d,w=this.aJu(x+26149*f+-3644112)
g.$flags&2&&C.A(g)
g[h]=w
g[h+1]=this.aJu(x-6419*e-13320*f+2229552)
g[h+2]=this.aJu(x+33050*e+-4527440)
g[h+3]=255},
aAq(b4,b5,b6,b7,b8,b9,c0,c1,c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=y.p,d=e.a(b4.a),a0=b4.d,a1=e.a(b6.a),a2=b6.d,a3=e.a(b7.a),a4=b7.d,a5=e.a(b8.a),a6=b8.d,a7=e.a(b9.a),a8=b9.d,a9=e.a(c0.a),b0=c0.d,b1=b5==null,b2=b1?f:e.a(b5.a),b3=b1?f:b5.d
if(b3==null)b3=0
b1=c1==null
x=b1?f:e.a(c1.a)
w=b1?f:c1.d
if(w==null)w=0
e=c2-1
v=D.c.U(e,1)
u=(a1[a2]|a3[a4]<<16)>>>0
t=(a5[a6]|a7[a8]<<16)>>>0
s=3*u+t+131074>>>2
g.C5(d[a0],s&255,s>>>16,a9,b0)
b1=b2!=null
if(b1){s=3*t+u+131074>>>2
r=b2[b3]
x.toString
g.C5(r,s&255,s>>>16,x,w)}for(q=1;q<=v;++q,t=o,u=p){p=(a1[a2+q]|a3[a4+q]<<16)>>>0
o=(a5[a6+q]|a7[a8+q]<<16)>>>0
n=u+p+t+o+524296
m=n+2*(p+t)>>>3
l=n+2*(u+o)>>>3
s=m+u>>>1
k=l+p>>>1
r=2*q
j=a0+r
i=(r-1)*4
g.C5(d[j-1],s&255,s>>>16,a9,b0+i)
h=r*4
g.C5(d[j],k&255,k>>>16,a9,b0+h)
if(b1){s=l+t>>>1
k=m+o>>>1
r=b3+r
j=b2[r-1]
x.toString
g.C5(j,s&255,s>>>16,x,w+i)
g.C5(b2[r],k&255,k>>>16,x,w+h)}}if((c2&1)===0){s=3*u+t+131074>>>2
e*=4
g.C5(d[a0+c2-1],s&255,s>>>16,a9,b0+e)
if(b1){s=3*t+u+131074>>>2
b1=b2[b3+c2-1]
x.toString
g.C5(b1,s&255,s>>>16,x,w+e)}}},
bK8(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.xr
if(l==null)return
x=y.p.a(l.a)
w=l.d
if(d===0){v=f-1
u=d}else{u=d-1
w-=m.b.a
v=f}l=m.Q
t=m.as
if(l+d+f===t)v=t-l-u
s=m.d.bU()
r=m.d.gc1()*4
for(l=m.b.a,t=s.$flags|0,q=0;q<v;++q){p=(q+u)*r+3
for(o=0;o<e;++o,p+=4){n=x[w+o]
t&2&&C.A(s)
s[p]=n}w+=l}},
bK9(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=C.dd(J.cU(l.d.ga8(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.d()
x=A.dp(h,k,0)
h=l.x1
h===$&&C.d()
w=A.dp(h,k,0)
h=l.x2
h===$&&C.d()
v=A.dp(h,k,0)
u=d+f
t=D.c.U(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.d()
r=A.dp(j,k,0)
j=l.ry
j===$&&C.d()
q=A.dp(j,k,0)
if(d===0){l.aAq(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.d()
l.aAq(j,x,r,q,w,v,A.dp(i,k,-s),i,e)
p=f+1}r.a=w.a
q.a=v.a
for(j=2*s,h=-s,o=d;o+=2,o<u;){r.d=w.d
q.d=v.d
n=w.d
m=l.R8
m.toString
w.d=n+m
v.d+=m
i.d+=j
m=x.d
n=l.p4
n.toString
x.d=m+2*n
l.aAq(A.dp(x,k,-n),x,r,q,w,v,A.dp(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
if(l.Q+u<l.as){j=l.RG
j===$&&C.d()
j.aEl(0,e,x)
l.rx.aEl(0,t,w)
l.ry.aEl(0,t,v);--p}else if((u&1)===0)l.aAq(x,k,w,v,w,v,A.dp(i,k,s),k,e)
return p},
bI8(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ah=new Uint8Array(n)
x=o.a7
w=new A.bQ3(x,m,l)
v=x.b6()
u=w.d=v&3
w.e=D.c.U(v,2)&3
w.f=D.c.U(v,4)&3
w.r=D.c.U(v,6)&3
if(w.ge8())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.Xi(B.tn,C.a([],y.J))
t.a=m
t.b=l
n=C.a([],y.A)
u=C.a([],y.F)
s=new Uint32Array(2)
r=new A.aCm(x,s)
s=r.e=J.cU(D.bj.ga8(s),0,null)
q=x.b6()
s.$flags&2&&C.A(s)
s[0]=q
q=x.b6()
s.$flags&2&&C.A(s)
s[1]=q
q=x.b6()
s.$flags&2&&C.A(s)
s[2]=q
q=x.b6()
s.$flags&2&&C.A(s)
s[3]=q
q=x.b6()
s.$flags&2&&C.A(s)
s[4]=q
q=x.b6()
s.$flags&2&&C.A(s)
s[5]=q
q=x.b6()
s.$flags&2&&C.A(s)
s[6]=q
x=x.b6()
s.$flags&2&&C.A(s)
s[7]=x
r.b=!1
u=new A.auA(r,t,n,u)
u.dy=m
u.fr=l
w.x=u
u.a06(m,l,!0)
n=w.x
x=n.ch
if(x.length===1&&x[0].a===B.aeT&&n.bTH()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.db=0
x=D.c.a0(p,4)
x=new Uint8Array(p+(4-x))
n.cy=x
n.cx=J.mU(D.p.ga8(x),0,null)}else{w.y=!1
w.x.b_9(m)}}else w.r=1
o.a6=w}n=o.a6
if(n!=null)if(!n.w){x=o.ah
x===$&&C.d()
if(!n.a9X(d,e,x))return null}n=o.ah
n===$&&C.d()
return C.dd(n,!1,null,d*m)},
bZk(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.d()
x=a1.dy[a3]
a3=a1.bE
a3===$&&C.d()
w=a3[a1.y1]
v=C.dd(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.d()
u=a3[0]
v.cp_(0,v.c-v.d,0)
a3=w.b
a3===$&&C.d()
if(!a3){t=C.dd(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.aKX(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.c80(t,v)
else{q=D.c.U(J.S(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.dF(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.aKX(a5,o,i+(m&1),x.a,n,v)
i=r>n?1:0
m=m>>>1|i<<7
a3=J.S(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=h<<2|a3
v.d+=16}m=m>>>4
l=l>>>1|i<<7
k=(k<<8|h)>>>0}f=l>>>4
for(e=m,d=0,a0=0;a0<4;a0+=2){a3=4+a0
m=D.c.fp(a4.a,a3)
l=D.c.fp(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.aKX(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.S(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.c.cd(h,4*a0))>>>0
e=(e|D.c.cd(m<<4>>>0,a0))>>>0
f=(f|D.c.cd(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
c80(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
for(x=0;x<4;++x){w=12+x
v=J.S(d.a,d.d+x)+J.S(d.a,d.d+w)
u=4+x
t=8+x
s=J.S(d.a,d.d+u)+J.S(d.a,d.d+t)
r=J.S(d.a,d.d+u)-J.S(d.a,d.d+t)
q=J.S(d.a,d.d+x)-J.S(d.a,d.d+w)
n[x]=v+s
n[t]=v-s
n[u]=q+r
n[w]=q-r}for(p=0,x=0;x<4;++x){w=x*4
o=n[w]+3
u=n[3+w]
v=o+u
t=n[1+w]
w=n[2+w]
s=t+w
r=t-w
q=o-u
u=D.c.U(v+s,3)
J.dF(e.a,e.d+p,u)
u=D.c.U(q+r,3)
J.dF(e.a,e.d+(p+16),u)
u=D.c.U(v-s,3)
J.dF(e.a,e.d+(p+32),u)
u=D.c.U(q-r,3)
J.dF(e.a,e.d+(p+48),u)
p+=64}},
bMp(d,e){var x,w,v,u,t,s
if(d.hS(e[3])===0)x=d.hS(e[4])===0?2:3+d.hS(e[5])
else if(d.hS(e[6])===0)x=d.hS(e[7])===0?5+d.hS(159):7+2*d.hS(165)+d.hS(145)
else{w=d.hS(e[8])
v=2*w+d.hS(e[9+w])
u=B.aEa[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hS(u[s])
x+=3+D.c.cd(8,v)}return x},
aKX(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hS(p[0])===0)return h
while(d.hS(p[1])===0){++h
p=e[B.Ys[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.Ys[x]].a
if(d.hS(p[2])===0){p=w[1]
v=1}else{v=this.bMp(d,p)
p=w[2]}u=B.aIy[h]
t=d.b
t===$&&C.d()
s=d.b_E(D.c.U(t,1))
t=d.b
r=B.Xj[t]
d.b=B.Xh[t]
t=d.d
t===$&&C.d()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.dF(i.a,i.d+u,t*q)}return 16},
bZf(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bE
j===$&&C.d()
x=j[n]
n=o.c
n===$&&C.d()
n=n.hS(145)===0
x.b=n
if(!n){if(o.c.hS(156)!==0)w=o.c.hS(128)!==0?1:3
else w=o.c.hS(163)!==0?2:0
n=x.c
n.$flags&2&&C.A(n)
n[0]=w
l.toString
D.p.dt(l,m,m+4,w)
D.p.dt(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.aIQ[l[j]][w]
q=B.Vz[o.c.hS(r[0])]
while(q>0)q=B.Vz[2*q+o.c.hS(r[q])]
w=-q
l.$flags&2&&C.A(l)
l[j]=w}p=u+4
l.toString
D.p.c_(v,u,p,l,m)
n&2&&C.A(k)
k[t]=w}}if(o.c.hS(142)===0)n=0
else if(o.c.hS(114)===0)n=2
else n=o.c.hS(183)!==0?1:3
x.d=n}}
A.abP.prototype={
fi(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.c.c2(this.hS(128),w))>>>0
return x},
X3(d){var x=this.fi(d)
return this.fi(1)===1?-x:x},
hS(d){var x,w=this,v=w.b
v===$&&C.d()
x=w.b_E(D.c.U(v*d,8))
if(w.b<=126)w.c5l()
return x},
b_E(d){var x,w,v,u,t,s=this,r=s.d
r===$&&C.d()
if(r<0){x=s.a
w=x.c
v=x.d
if(w-v>=1){u=x.b6()
r=s.c
r===$&&C.d()
s.c=(u|r<<8)>>>0
r=s.d+8
s.d=r
t=r}else{if(v<w){r=x.b6()
x=s.c
x===$&&C.d()
s.c=(r|x<<8)>>>0
x=s.d+8
s.d=x
r=x}else if(!s.e){x=s.c
x===$&&C.d()
s.c=x<<8>>>0
r+=8
s.d=r
s.e=!0}t=r}}else t=r
r=s.c
r===$&&C.d()
if(D.c.lK(r,t)>d){x=s.b
x===$&&C.d()
w=d+1
s.b=x-w
s.c=r-D.c.c2(w,t)
return 1}else{s.b=d
return 0}},
c5l(){var x,w=this,v=w.b
v===$&&C.d()
x=B.Xj[v]
w.b=B.Xh[v]
v=w.d
v===$&&C.d()
w.d=v-x}}
A.bNX.prototype={
aY0(d,e,f,g){var x,w
for(x=0;x<16;++x){w=e+x
if(this.b6P(d,w,f,g))this.ax7(d,w,f)}},
aY_(d,e,f,g){var x,w
for(x=0;x<16;++x){w=e+x*f
if(this.b6P(d,w,1,g))this.ax7(d,w,1)}},
btW(d,e,f,g){var x
for(x=1;x<=3;++x)this.aY0(d,e+4*x*f,f,g)},
btV(d,e,f,g){var x
for(x=1;x<=3;++x)this.aY_(d,e+4*x,f,g)},
cwT(d,e,f,g,h,i){var x
for(x=1;x<=3;++x)this.Mf(d,e+4*x*f,f,1,16,g,h,i)},
ckx(d,e,f,g,h,i){var x
for(x=1;x<=3;++x)this.Mf(d,e+4*x,1,f,16,g,h,i)},
Mg(a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this
for(x=3*a4,w=2*a4,v=a1.c,u=a1.e,t=a2.$flags|0,s=0;s<a6;++s,a3+=a5)if(a1.b6Q(a2,a3,a4,a7,a8))if(a1.b5h(a2,a3,a4,a9))a1.ax7(a2,a3,a4)
else{r=a3-x
q=a2[r]
p=a3-w
o=a2[p]
n=a3-a4
m=a2[n]
l=a2[a3]
k=a3+a4
j=a2[k]
i=a3+w
h=a2[i]
g=v[1020+3*(l-m)+v[1020+o-j]]
f=D.c.U(27*g+63+3456,7)-27
e=D.c.U(18*g+63+2304,7)-18
d=D.c.U(9*g+63+1152,7)-9
a0=u[255+q+d]
t&2&&C.A(a2)
a2[r]=a0
a2[p]=u[255+o+e]
a2[n]=u[255+m+f]
a2[a3]=u[255+l-f]
a2[k]=u[255+j-e]
a2[i]=u[255+h-d]}},
Mf(d,e,f,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=2*f,w=g.d,v=g.e,u=d.$flags|0,t=0;t<a1;++t,e+=a0)if(g.b6Q(d,e,f,a2,a3))if(g.b5h(d,e,f,a4))g.ax7(d,e,f)
else{s=e-x
r=d[s]
q=e-f
p=d[q]
o=d[e]
n=e+f
m=d[n]
l=3*(o-p)
k=w[D.c.U(l+4+1024,3)-128+112]
j=w[D.c.U(l+3+1024,3)-128+112]
i=D.c.U(k+1+16,1)-8
h=v[255+r+i]
u&2&&C.A(d)
d[s]=h
d[q]=v[255+p+j]
d[e]=v[255+o-k]
d[n]=v[255+m-i]}},
ax7(d,e,f){var x=d[e-2*f],w=e-f,v=d[w],u=d[e],t=3*(u-v)+this.c[1020+x-d[e+f]],s=this.d,r=s[D.c.U(t+4+1024,3)-128+112],q=this.e
s=q[255+v+s[D.c.U(t+3+1024,3)-128+112]]
d.$flags&2&&C.A(d)
d[w]=s
d[e]=q[255+u-r]},
b5h(d,e,f,g){var x=d[e-2*f],w=d[e-f],v=d[e],u=d[e+f],t=this.a
return t[255+x-w]>g||t[255+u-v]>g},
b6P(d,e,f,g){var x=d[e-2*f],w=d[e-f],v=d[e],u=d[e+f]
return 2*this.a[255+w-v]+this.b[255+x-u]<=g},
b6Q(d,e,f,g,h){var x=d[e-4*f],w=3*f,v=d[e-w],u=2*f,t=d[e-u],s=d[e-f],r=d[e],q=d[e+f],p=d[e+u],o=d[e+w]
w=this.a
u=255+t
if(2*w[255+s-r]+this.b[u-q]>g)return!1
return w[255+x-v]<=h&&w[255+v-t]<=h&&w[u-s]<=h&&w[255+o-p]<=h&&w[255+p-q]<=h&&w[255+q-r]<=h},
xh(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=y._.a(d.a),j=y.p.a(e.a),i=this.f,h=d.d
for(x=i.$flags|0,w=0,v=0;v<4;++v){u=k[h]
t=k[h+8]
s=u+t
r=u-t
t=k[h+4]
u=D.c.U(t*35468+1073741824,16)
q=k[h+12]
p=u-16384-(D.c.U(q*85627+1073741824,16)-16384)
o=D.c.U(t*85627+1073741824,16)-16384+(D.c.U(q*35468+1073741824,16)-16384)
n=w+1
x&2&&C.A(i)
i[w]=s+o
w=n+1
i[n]=r+p
n=w+1
i[w]=r-p
w=n+1
i[n]=s-o;++h}m=e.d
for(x=j.$flags|0,w=0,v=0;v<4;++v){l=i[w]+4
u=i[w+8]
s=l+u
r=l-u
u=i[w+4]
t=D.c.U(u*35468+1073741824,16)
q=i[w+12]
p=t-16384-(D.c.U(q*85627+1073741824,16)-16384)
o=D.c.U(u*85627+1073741824,16)-16384+(D.c.U(q*35468+1073741824,16)-16384)
q=j[m]+(D.c.U(s+o+65536,3)-8192)
if((q&-256)>>>0===0)u=q
else u=q<0?0:255
x&2&&C.A(j)
j[m]=u
u=m+1
t=j[u]+(D.c.U(r+p+65536,3)-8192)
if(!((t&-256)>>>0===0))t=t<0?0:255
j[u]=t
t=m+2
u=j[t]+(D.c.U(r-p+65536,3)-8192)
if(!((u&-256)>>>0===0))u=u<0?0:255
j[t]=u
u=m+3
t=j[u]+(D.c.U(s-o+65536,3)-8192)
if(!((t&-256)>>>0===0))t=t<0?0:255
j[u]=t;++w
m+=32}},
cwh(d,e,f){this.xh(d,e)
if(f)this.xh(A.dp(d,null,16),A.dp(e,null,4))},
aru(d,e){var x,w,v,u,t,s
for(x=J.S(d.a,d.d)+4+65536,w=0;w<4;++w)for(v=w*32,u=0;u<4;++u){t=u+v
s=J.S(e.a,e.d+t)+(D.c.U(x,3)-8192)
if(!((s&-256)>>>0===0))s=s<0?0:255
J.dF(e.a,e.d+t,s)}},
bnG(d,e){var x=this,w=null
if(J.S(d.a,d.d)!==0)x.aru(d,e)
if(J.S(d.a,d.d+16)!==0)x.aru(A.dp(d,w,16),A.dp(e,w,4))
if(J.S(d.a,d.d+32)!==0)x.aru(A.dp(d,w,32),A.dp(e,w,128))
if(J.S(d.a,d.d+48)!==0)x.aru(A.dp(d,w,48),A.dp(e,w,132))}}
A.bO3.prototype={}
A.bO6.prototype={}
A.bO8.prototype={}
A.abO.prototype={}
A.bO7.prototype={}
A.bNY.prototype={}
A.GW.prototype={}
A.aCo.prototype={}
A.aCq.prototype={}
A.aCp.prototype={}
A.aCr.prototype={}
A.abQ.prototype={
a9Y(){var x,w,v,u,t=this,s=t.b
if(s.dF(8)!==47)return!1
x=s.dF(14)+1
w=s.dF(14)+1
v=s.dF(1)
t.dy=x
t.fr=w
u=t.c
u.f=B.CV
u.a=x
u.b=w
u.d=v!==0
if(s.dF(3)!==0)return!1
return!0},
op(){var x,w,v,u,t,s,r=this,q=null
r.f=0
if(!r.a9Y())return q
r.a06(r.dy,r.fr,!0)
r.b_9(r.dy)
x=r.dy
r.d=C.hR(q,q,D.am,0,D.bP,r.fr,q,0,4,q,D.am,x,!1)
x=r.cx
x.toString
w=r.c
v=w.a
u=w.b
if(!r.aJS(x,v,u,u,r.gc_N()))return q
x=w.w
if(x.length!==0){t=C.dd(new C.f6(x),!1,q,0)
x=r.d
x.toString
x.e=A.cQa(t)}s=w.r
if(s!=null)r.d.c=new C.AW("ICC_PROFILE",D.nG,s)
return r.d},
b_9(d){var x,w=this,v=w.c
v=v.a*v.b+d
x=new Uint32Array(v+d*16)
w.cx=x
w.cy=J.cU(D.bj.ga8(x),0,null)
w.db=v
return!0},
c1a(d){var x,w,v,u=this,t=u.b,s=t.dF(2),r=u.CW,q=D.c.cd(1,s)
if((r&q)>>>0!==0)return!1
u.CW=(r|q)>>>0
x=new A.aCn(B.aeS)
u.ch.push(x)
r=B.aVM[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.dF(3)+2
x.e=t
x.d=u.a06(A.GX(x.b,t),A.GX(x.c,x.e),!1)
break
case 3:w=t.dF(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.GX(x.b,v)
x.e=v
x.d=u.a06(w,1,!1)
u.bKA(w,x)
break
case 2:break}return!0},
a06(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.dF(1)!==0;){t=C.a([u,v],w)
if(!p.c1a(t))throw C.o(C.bW("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.dF(1)!==0){s=x.dF(4)
if(!(s>=1&&s<=11))throw C.o(C.bW("Invalid Color Cache"))}else s=0
if(!p.c0P(u,v,s,f))throw C.o(C.bW("Invalid Huffman Codes"))
if(s>0){x=D.c.cd(1,s)
p.w=x
p.x=new A.bO4(new Uint32Array(x),32-s)}else p.w=0
x=p.c
x.a=u
x.b=v
r=p.z
p.Q=A.GX(u,r)
p.y=r===0?4294967295:D.c.cd(1,r)-1
if(f){p.f=0
return null}q=new Uint32Array(u*v)
if(!p.aJS(q,u,v,v,null))throw C.o(C.bW("Failed to decode image data."))
p.f=0
return q},
aJS(b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=506832829,a5=a3.f,a6=D.c.dr(a5,b1),a7=D.c.a0(a5,b1),a8=b1*b2,a9=b1*b3
if(a5>=a9){if(b4!=null)b4.$2(b3,!1)
return!0}x=a3.b3E(a7,a6)
w=a3.w
v=280+w
u=w>0?a3.x:null
t=a3.y
for(w=b0.$flags|0,s=a3.b,r=b4!=null,q=a5;q<a9;){if((a7&t)>>>0===0){p=a3.a0B(a3.as,a3.Q,a3.z,a7,a6)
x=a3.ax[p]}o=0
if(x.d){n=x.c
w&2&&C.A(b0)
b0[q]=n;++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dZ(A.an6(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}a7=o}continue}if(s.a>=32)s.G7()
if(x.e){i=x.f[s.an4()&63]
n=i.a
m=s.a
if(n<256){s.a=m+n
n=i.b
w&2&&C.A(b0)
b0[q]=n
h=0}else{s.a=m+(n-256)
h=i.b}if(s.b)break
if(h===0){++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dZ(A.an6(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}a7=o}continue}}else h=x.Jb(0,s)
if(h<256){if(x.b){n=x.c
w&2&&C.A(b0)
b0[q]=(n|h<<8)>>>0}else{g=x.Jb(1,s)
if(s.a>=32)s.G7()
f=C.de5(x.Jb(2,s),h,g,x.Jb(3,s))
w&2&&C.A(b0)
b0[q]=f}++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dZ(A.an6(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}a7=o}}else if(h<280){e=a3.axE(h-256)
d=x.Jb(4,s)
if(s.a>=32)s.G7()
a0=a3.b7Q(b1,a3.axE(d))
if(q<a0||a8-q<e)return!1
else{a1=q-a0
for(a2=0;a2<e;++a2){n=b0[a1+a2]
w&2&&C.A(b0)
b0[q+a2]=n}}q+=e
a7+=e
while(a7>=b1){a7-=b1;++a6
if(r&&a6<=b3)b4.$2(a6,!0)}if((a7&t)>>>0!==0){p=a3.a0B(a3.as,a3.Q,a3.z,a7,a6)
x=a3.ax[p]}if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dZ(A.an6(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}}else if(h<v){while(a5<q){n=b0[a5]
m=u.a
l=u.b
l=D.c.dZ(A.an6(n,a4),l)
m.$flags&2&&C.A(m)
m[l]=n;++a5}n=u.a
m=n[h-280]
w&2&&C.A(b0)
b0[q]=m;++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
for(m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dZ(A.an6(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}a7=o}}else return!1}if(r)b4.$2(a6>b3?b3:a6,!1)
a3.f=q
return!0},
bTH(){var x,w,v,u,t
if(this.w>0)return!1
for(x=this.at,w=this.ax,v=0;v<x;++v){u=w[v].a
t=u[1]
if(t.a[t.b].a>0)return!1
t=u[2]
if(t.a[t.b].a>0)return!1
t=u[3]
if(t.a[t.b].a>0)return!1}return!0},
bKJ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this
if(e&&D.c.a0(d,16)!==0)return
x=m.r
w=d-x
v=m.dy
u=v*x
while(w>0){t=w>16?16:w
s=v*t
r=v*x
q=m.db
m.b_k(x,t,u)
for(v=m.dx,p=m.cx,o=0;o<s;++o){v.toString
n=p[q+o]
v.$flags&2&&C.A(v)
v[r+o]=n>>>8&255}w-=t
v=m.dy
u+=t*v
x+=t}m.r=d},
bHx(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.f,j=D.c.dr(k,d),i=D.c.a0(k,d),h=d*e,g=d*f
if(k>=g){l.axo(j)
return!0}x=l.b3E(i,j)
w=l.y
v=l.b
for(;;){if(!(!v.b&&k<g))break
if((i&w)>>>0===0){u=l.a0B(l.as,l.Q,l.z,i,j)
x=l.ax[u]}if(v.a>=32)v.G7()
t=x.Jb(0,v)
if(t<256){s=l.cy
s===$&&C.d()
s.$flags&2&&C.A(s)
s[k]=t;++k;++i
if(i>=d){++j
if(D.c.a0(j,16)===0)l.axo(j)
i=0}}else if(t<280){r=l.axE(t-256)
q=x.Jb(4,v)
if(v.a>=32)v.G7()
p=l.b7Q(d,l.axE(q))
if(k>=p&&h-k>=r)for(s=l.cy,o=0;o<r;++o){s===$&&C.d()
n=k+o
m=s[n-p]
s.$flags&2&&C.A(s)
s[n]=m}else{l.f=k
return!0}k+=r
i+=r
while(i>=d){i-=d;++j
if(D.c.a0(j,16)===0)l.axo(j)}if(k<g&&(i&w)>>>0!==0){u=l.a0B(l.as,l.Q,l.z,i,j)
x=l.ax[u]}}else return!1}l.axo(j)
l.f=k
return!0},
axo(d){var x,w,v,u=this,t=u.r,s=d-t,r=u.cy
r===$&&C.d()
x=C.dd(r,!1,null,u.c.a*t)
if(s>0){w=u.r
t=u.dx
t.toString
v=C.dd(t,!1,null,u.dy*w)
u.ch[0].ce4(w,w+s,x,v)}u.r=d},
c_O(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.c.a,m=o.r
if(e)if(D.c.a0(d,16)!==0)return
x=d-m
if(x<=0){o.r=d
return}o.b_k(m,x,n*m)
n=o.cx
n.toString
w=o.d.bU()
m=o.r
v=o.dy
u=m*v*4
for(t=o.db,m=w.$flags|0,s=0;s<x;++s)for(r=0;r<v;++r,++t){q=n[t]
p=u+1
m&2&&C.A(w)
w[u]=q>>>16&255
u=p+1
w[p]=q>>>8&255
p=u+1
w[u]=q&255
u=p+1
w[p]=q>>>24&255}o.r=d},
b_k(d,e,f){var x,w=this,v=w.ch,u=v.length,t=w.c.a,s=d+e,r=w.db,q=w.cx
q.toString
D.bj.c_(q,r,r+t*e,q,f)
for(;x=u-1,u>0;u=x){t=v[x]
q=w.cx
q.toString
t.cmQ(d,s,q,r,q,r)}},
c0P(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=1,i=null
if(g&&k.b.dF(1)!==0){x=2+k.b.dF(3)
w=A.GX(d,x)
v=A.GX(e,x)
u=w*v
t=k.a06(w,v,!1)
if(t==null)return!1
k.z=x
for(s=t.$flags|0,r=j,q=0;q<u;++q){p=t[q]>>>8&65535
s&2&&C.A(t)
t[q]=p
if(p>=r)r=p+1}if(r>1000||r>d*e){i=new Int32Array(1)
D.dn.dt(i,0,1,255)
for(j=0,q=0;q<u;++q){o=t[q]
if(i[o]===-1){n=j+1
i[o]=j
j=n}m=i[o]
s&2&&C.A(t)
t[q]=m}}else j=r}else{t=null
r=1}if(k.b.b)return!1
l=k.c0Q(f,j,r,i)
if(l==null)return!1
k.as=t
k.at=j
k.ax=l
return!0},
aNq(d,e,f,g,h,i){var x,w=d.a,v=d.b,u=g
do{u-=f
x=w[v+(e+u)]
x.a=h
x.b=i}while(u>0)},
bWF(d,e,f){var x=D.c.c2(1,e-f)
while(e<15){x-=d[e]
if(x<=0)break;++e
x=x<<1>>>0}return e-f},
b3N(d,e){var x=D.c.c2(1,e-1)
while((d&x)>>>0!==0)x=x>>>1
return x!==0?((d&x-1)>>>0)+x:d},
bdF(a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=D.c.cd(1,a3),a0=new Int32Array(16),a1=new Int32Array(16)
for(x=0;x<a5;++x){w=a4[x]
if(w>15)return 0
a0[w]=a0[w]+1}if(a0[0]===a5)return 0
a1[1]=0
for(v=1;v<15;v=u){w=a0[v]
if(w>D.c.cd(1,v))return 0
u=v+1
a1[u]=a1[v]+w}for(w=a6!=null,x=0;x<a5;++x){t=a4[x]
if(t>0)if(w){s=a1[t]
if(s>=a5)return 0
a1[t]=s+1
a6.$flags&2&&C.A(a6)
a6[s]=x}else a1[t]=a1[t]+1}if(a1[15]===1){if(w){a2.toString
e.aNq(a2,0,1,d,0,a6[0])}return d}r=d-1
for(q=0,p=1,o=1,x=0,v=1,n=2;v<=a3;++v,n=n<<1>>>0){o=o<<1>>>0
p+=o
o-=a0[v]
if(o<0)return 0
if(a2==null)continue
for(m=v&255;a0[v]>0;a0[v]=a0[v]-1,x=l){l=x+1
e.aNq(a2,q,n,d,m,a6[x])
q=e.b3N(q,v)}}for(v=a3+1,w=a2!=null,k=d,j=0,i=4294967295,n=2;v<=15;++v,n=n<<1>>>0){o=o<<1>>>0
p+=o
o-=a0[v]
if(o<0)return 0
for(m=v-a3&255;a0[v]>0;a0[v]=a0[v]-1){h=(q&r)>>>0
if(h!==i){if(w)j+=k
g=e.bWF(a0,v,a3)
k=D.c.c2(1,g)
d+=k
if(w){s=a2.a[a2.b+h]
s.a=g+a3&255
s.b=j-h}i=h}if(w){l=x+1
f=a6[x]
e.aNq(a2,j+D.c.fp(q,a3),n,k,m,f)
x=l}q=e.b3N(q,v)}}if(p!==2*a1[15]-1)return 0
return d},
bdG(d,e,f,g){var x,w,v,u,t,s,r=this.bdF(null,e,f,g,null)
if(r===0||d==null)return r
x=d.b
w=x.d
v=x.e
if(w+r>=v){u=new A.a4o()
if(r>v)v=r
t=A.cQz(v)
u.e=v
u.b=u.a=t
d.b=u
x=u}s=new Uint16Array(g)
this.bdF(x.b,e,f,g,s)
return r},
c0O(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.atE(new A.a4o())
h.aZu(128)
if(this.bdG(h,7,d,19)===0)return!1
x=this.b
if(x.dF(1)!==0){w=2+x.dF(2+2*x.dF(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=8,t=0;t<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.G7()
r=h.b.a
r.toString
q=r.a[r.b+(x.an4()&127)]
x.a=x.a+q.a
p=q.b
if(p<16){o=t+1
v&2&&C.A(f)
f[t]=p
if(p!==0)u=p
t=o}else{n=p-16
m=B.aBr[n]
l=B.aBK[n]
k=x.dF(m)+l
if(t+k>e)return!1
j=p===16?u:0
for(;i=k-1,k>0;k=i,t=o){o=t+1
v&2&&C.A(f)
f[t]=j}}}return!0},
b8v(d,e,f){var x,w,v,u,t,s,r=this.b,q=r.dF(1)
D.dn.dt(e,0,d,0)
if(q!==0){x=r.dF(1)
w=r.dF(r.dF(1)===0?1:8)
e.$flags&2&&C.A(e)
e[w]=1
if(x+1===2)e[r.dF(8)]=1
v=!0}else{u=new Int32Array(19)
t=r.dF(4)+4
for(s=0;s<t;++s)u[B.aHR[s]]=r.dF(3)
v=this.c0O(u,d,e)}return v&&!r.b?this.bdG(f,8,e,d):0},
awb(d,e,f){var x=f.a,w=d.a
f.a=x+w
f.b=(f.b|D.c.cd(d.b,e))>>>0
return w},
bE2(d){var x,w,v,u,t,s,r,q=this
for(x=d.a,w=d.f,v=0;v<64;++v){u=w[v]
t=x[0]
s=t.a[t.b+v]
t=s.b
if(t>=256){u.a=s.a+256
u.b=t}else{u.b=u.a=0
r=D.c.fp(v,q.awb(s,8,u))
t=x[1]
r=D.c.fp(r,q.awb(t.a[t.b+r],16,u))
t=x[2]
r=D.c.fp(r,q.awb(t.a[t.b+r],0,u))
t=x[3]
D.c.fp(r,q.awb(t.a[t.b+r],24,u))}}},
c0Q(a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a5>0,a2=a1?D.c.cd(1,a5):0,a3=B.aF3[a5],a4=a8==null
if(a4&&a6!==a7)return a0
x=new Int32Array(280+a2)
w=J.l7(a6,y.f)
for(v=0;v<a6;++v)w[v]=A.dqI()
a2=new A.atE(new A.a4o())
a2.aZu(a6*a3)
d.ay=a2
for(a2=!a4,u=0;u<a7;++u)if(a2&&a8[u]===-1)for(t=0;t<5;++t){s=B.Tz[t]
if(d.b8v(t===0&&a1?s+D.c.cd(1,a5):s,x,a0)===0)return a0}else{r=w[a4?u:a8[u]]
q=r.a
for(p=0,o=!0,n=0,t=0;t<5;++t){s=B.Tz[t]
if(t===0&&a1)s+=D.c.cd(1,a5)
m=d.b8v(s,x,d.ay)
l=d.ay.b
k=l.b
k.toString
q[t]=k
if(m===0)return a0
if(o&&B.aJI[t]===1)o=k.a[k.b].a===0
j=k.a
k=k.b
n+=j[k].a
l.d+=m
l.b=new A.a4n(j,k+m)
if(t<=3){i=x[0]
for(h=1;h<s;++h){g=x[h]
if(g>i)i=g}p+=i}}r.b=o
r.d=!1
l=!1
if(o){k=q[1]
f=k.a[k.b].b
k=q[2]
e=k.a[k.b].b
k=q[3]
k=(k.a[k.b].b<<24|f<<16|e)>>>0
r.c=k
if(n===0){l=q[0]
l=l.a[l.b].b<256}if(l){r.d=!0
j=q[0]
r.c=(k|j.a[j.b].b<<8)>>>0}}l=!l&&p<6
r.e=l
if(l)d.bE2(r)}return w},
axE(d){var x
if(d<4)return d+1
x=D.c.U(d-2,1)
return D.c.cd(2+(d&1),x)+this.b.dF(x)+1},
b7Q(d,e){var x,w
if(e>120)return e-120
else{x=B.aFw[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
bKA(d,e){var x,w,v,u,t,s,r=D.c.cd(1,D.c.fp(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.cU(D.bj.ga8(p),0,null)
w=J.cU(D.bj.ga8(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.A(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.A(w)
w[u]=0}e.d=q
return!0},
a0B(d,e,f,g,h){if(f===0||d==null)return 0
return d[e*D.c.U(h,f)+D.c.U(g,f)]},
b3E(d,e){var x=this,w=x.a0B(x.as,x.Q,x.z,d,e)
return x.ax[w]}}
A.auA.prototype={
cjC(d,e){return this.bKJ(d,e)}}
A.aCm.prototype={
an4(){var x,w,v=this.a
if(v<32){x=this.d
w=D.c.dZ(x[0],v)+((x[1]&B.Hr[v])>>>0)*(B.Hr[32-v]+1)}else{x=this.d
w=v===32?x[1]:D.c.dZ(x[1],v-32)}return w},
dF(d){var x,w,v=this
if(!v.b&&d<25){x=v.an4()
w=B.Hr[d]
v.a+=d
v.G7()
return(x&w)>>>0}else{v.b=!0
throw C.o(C.bW("Not enough data in input."))}},
G7(){var x,w,v,u=this,t=u.c,s=u.d,r=s.$flags|0,q=t.c
for(;;){if(!(u.a>=8&&t.d<q))break
x=J.S(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.A(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bO4.prototype={}
A.NG.prototype={
P(){return"VP8LImageTransformType."+this.b}}
A.aCn.prototype={
cmQ(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.cba(h,i,(e-d)*s)
break
case 0:t.csg(d,e,f,g,h,i)
if(e!==t.c){x=i-s
D.bj.c_(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.ce5(d,e,f,g,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.GX(s,t.e)
u=i+w*s-v
D.bj.c_(h,u,u+v,f,i)
t.bfW(d,e,f,u,h,i)}else t.bfW(d,e,f,g,h,i)
break}},
ce4(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.c.fp(8,r),p=this.b,o=this.d
if(q<8){x=D.c.cd(1,r)-1
w=D.c.cd(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.S(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.dF(g.a,g.d,r>>>8&255);++g.d
u=D.c.U(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.S(f.a,f.d);++f.d
r=o[s]
J.dF(g.a,g.d,r>>>8&255);++g.d}},
bfW(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.c.fp(8,p),n=this.b,m=this.d
if(o<8){x=D.c.cd(1,p)-1
w=D.c.cd(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.A(h)
h[i]=q
u=D.c.fp(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.A(h)
h[i]=q}},
ce5(a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.b,f=h.e,e=D.c.cd(1,f)-1,d=A.GX(g,f),a0=D.c.U(a1,h.e)*d
for(f=a5.$flags|0,x=a1;x<a2;){w=new Uint8Array(3)
for(v=a0,u=0;u<g;++u){if((u&e)>>>0===0){t=v+1
s=h.d[v]
w[0]=s&255
w[1]=s>>>8&255
w[2]=s>>>16&255
v=t}s=a3[a4+u]
r=s>>>8&255
q=w[0]
p=$.oX()
p.$flags&2&&C.A(p)
p[0]=q
q=$.pR()
o=q[0]
p[0]=r
n=q[0]
m=$.aY2()
m.$flags&2&&C.A(m)
m[0]=o*n
l=$.cOb()
k=(s>>>16&255)+(l[0]>>>5)>>>0&255
p[0]=w[1]
o=q[0]
p[0]=r
m[0]=o*q[0]
j=l[0]
p[0]=w[2]
o=q[0]
p[0]=k
m[0]=o*q[0]
i=l[0]
f&2&&C.A(a5)
a5[a6+u]=(s&4278255360|k<<16|((s&255)+(j>>>5)>>>0)+(i>>>5)>>>0&255)>>>0}a6+=g
a4+=g;++x
if((x&e)>>>0===0)a0+=d}},
LL(d,e){return(((d&4278255360)>>>0)+((e&4278255360)>>>0)&4278255360|(d&16711935)+(e&16711935)&16711935)>>>0},
csg(a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=4278190080,a5=a3.b
if(a6===0){x=a3.LL(a8[a9],a4)
b0.$flags&2&&C.A(b0)
b0[b1]=x
w=a9+1
v=b1+1
u=a5-1
t=b0[b1]
for(s=0;s<u;++s){t=a3.LL(a8[w+s],t)
b0[v+s]=t}a9+=a5
b1+=a5;++a6}x=a3.e
r=D.c.cd(1,x)
q=r-1
p=A.GX(a5,x)
o=D.c.U(a6,a3.e)*p
for(x=~q,n=b0.$flags|0,m=a6;m<a7;){l=b0[b1-a5]
k=a3.LL(a8[a9],l)
n&2&&C.A(b0)
b0[b1]=k
for(j=o,i=1;i<a5;i=e,j=h){h=j+1
g=a3.d[j]>>>8&15
f=$.dA6[g]
e=((i&x)>>>0)+r
if(e>a5)e=a5
d=a9+i
k=b1+i
a0=k-a5
a1=e-i
if(g===0)for(s=0;s<a1;++s)b0[k+s]=a3.LL(a8[d+s],a4)
else if(g===1){t=b0[k-1]
for(s=0;s<a1;++s){t=a3.LL(a8[d+s],t)
b0[k+s]=t}}else for(s=0;s<a1;++s){a2=k+s
l=f.$3(b0[a2-1],b0,a0+s)
b0[a2]=a3.LL(a8[d+s],l)}}a9+=a5
b1+=a5;++m
if((m&q)>>>0===0)o+=p}},
cba(d,e,f){var x,w,v,u,t
for(x=d.$flags|0,w=0;w<f;++w){v=e+w
u=d[v]
t=u>>>8&255
x&2&&C.A(d)
d[v]=(u&4278255360|(u&16711935)+(t<<16|t)&16711935)>>>0}}}
A.bQ3.prototype={
ge8(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
a9X(d,e,f){var x,w,v,u,t,s,r=this
if(!r.ge8())return!1
x=B.aYS[r.e]
if(r.d===0){w=r.b
v=d*w
u=r.a
D.p.c_(f,v,v+e*w,u.a,u.d-u.b+v)}else{w=d+e
u=r.x
u===$&&C.d()
u.dx=f
t=u.c
if(r.y)w=u.bHx(t.a,t.b,w)
else{s=u.cx
s.toString
u=u.aJS(s,t.a,t.b,w,u.gcjB())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,d,e,f)}if(r.f===1)if(!r.bIu(f,r.b,r.c,d,e))return!1
if(d+e>=r.c)r.w=!0
return!0},
bIu(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.ac4.prototype={
bBm(d,e){var x=this,w=d.b6()
x.w=0
x.f=(w&1)!==0
x.r=(w&2)===0
x.x=d.d-d.b
x.y=e-16}}
A.auB.prototype={}
A.atC.prototype={}
A.atD.prototype={}
A.a4n.prototype={
gt(d){return this.a.length-this.b},
h(d,e){return this.a[this.b+e]},
j(d,e,f){var x=this.a,w=this.b
x[D.c.ag(w,e)].a=f.gP2()
x[D.c.ag(w,e)].b=f.gu()}}
A.a4b.prototype={
h(d,e){return this.a[e]},
Jb(d,e){var x,w=e.an4()&255,v=this.a,u=v[d],t=u.a[u.b+w].a-8
if(t>0){e.a+=8
x=e.an4()
v=v[d]
w=w+v.a[v.b+w].b+((x&D.c.c2(1,t)-1)>>>0)}else v=u
u=e.a
v=v.a[v.b+w]
e.a=u+v.a
return v.b}}
A.a4o.prototype={}
A.atE.prototype={
aZu(d){var x=this.b=this.a,w=A.cQz(d)
x.e=d
x.b=x.a=w}}
A.Xh.prototype={
P(){return"WebPFormat."+this.b}}
A.Xi.prototype={
gc1(){return this.a},
gaX(){return this.b}}
A.auC.prototype={}
A.bQ4.prototype={
lz(d){var x,w=C.dd(d,!1,null,0)
this.c=w
try{w=this.b3B(w)
return w}catch(x){return!1}},
jY(d){return C.h6(new A.bQ7(this,d))},
ca5(d){var x,w,v,u,t=this,s=null,r=C.dd(d,!1,s,0)
t.c=r
if(!t.b3B(r))return s
r=new A.auC(B.tn,C.a([],y.J))
t.a=r
x=t.c
x.toString
if(!t.b3F(x,r))return s
r=t.a
switch(r.f.a){case 3:x=t.b
A.oP(r.a,r.b,x,!1)
for(r=t.a.z,w=r.length,v=0;v<r.length;r.length===w||(0,C.q)(r),++v){u=r[v]
A.oP(u.c,u.d,x,!1)}r=t.a
r.as=r.z.length
return r
case 2:x=t.c
x.toString
x.d=r.ay
if(!A.cT9(x,r).a9Y())return s
r=t.a
A.oP(r.a,r.b,t.b,!1)
r=t.a
r.as=r.z.length
return r
case 1:x=t.c
x.toString
x.d=r.ay
if(!A.cT7(x,r).a9Y())return s
r=t.a
A.oP(r.a,r.b,t.b,!1)
r=t.a
r.as=r.z.length
return r
case 0:throw C.o(C.bW("Unknown format for WebP"))}},
ik(d){return C.h6(new A.bQ5(this,d))},
bHN(d){var x,w,v,u,t=this,s=t.c
if(s==null||t.a==null)return null
x=t.a
if(x.e){x=x.z
w=x.length
if(d>=w)return null
v=x[d]
x=v.y
x===$&&C.d()
w=v.x
w===$&&C.d()
return t.bdL(s.ET(x,w),d)}w=x.f
if(w===B.CV){u=s.ET(x.ch,x.ay)
s=t.a
s.toString
return A.cT9(u,s).op()}else if(w===B.KW){u=s.ET(x.ch,x.ay)
s=t.a
s.toString
return A.cT7(u,s).op()}return null},
pr(d,e){return C.h6(new A.bQ6(this,d,e))},
ca4(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null
if(d.jY(a1)==null)return a0
x=d.a
w=x.e
if(!w)return d.ik(0)
new A.Bt(d.b).ja(0,x.a*x.as,x.b)
for(x=y.N,w=y.P,v=a0,u=v,t=u,s=0;r=d.a,s<r.as;++s){a2=r.z[s]
q=d.ik(s)
if(q==null)continue
r=a2.e
q.y=r
if(t==null||u==null){p=d.a
o=p.a
p=p.b
n=q.gqI()
m=q.a
m=m==null?a0:m.gct()
if(m==null)m=D.am
l=q.y
k=d.a
j=k.y
i=k.c
k=k.w
if(k.length===0)k=a0
else{k=new C.f6(k)
h=k.gt(0)
g=k.gt(0)
f=new C.JC(C.r(x,w))
f.bg(new C.mm(k,0,Math.min(h,g),0,!1))
k=f}e=d.a.r
t=C.hR(i,k,m,l,D.bP,p,e==null?a0:new C.AW("ICC_PROFILE",D.nG,e),j,n,a0,D.am,o,!1)
u=t}else{u=C.tP(u,!1,!1)
if(v!=null){p=v.f
p===$&&C.d()}else p=!1
if(p){p=v.a
o=v.b
n=v.c
m=v.d
A.dcJ(u,!1,$.dhy(),p,p+n-1,o,o+m-1)}}u.y=r
r=a2.r
r===$&&C.d()
r=r?B.DK:B.tH
A.cV_(u,q,r,a0,a0,a2.a,a2.b,a0,a0,a0,a0)
if(u!==t)t.qh(u)
v=a2}return t},
bdL(d,e){var x,w,v,u=null,t=C.a([],y.J),s=new A.auC(B.tn,t)
if(!this.b3F(d,s))return u
if(s.f===B.tn)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.y
t===$&&C.d()
x=w.x
x===$&&C.d()
return this.bdL(d.ET(t,x),e)}else{v=d.ET(s.ch,s.ay)
t=s.f
if(t===B.CV)return A.cT9(v,s).op()
else if(t===B.KW)return A.cT7(v,s).op()}return u},
b3B(d){if(d.iH(4)!=="RIFF")return!1
d.a_()
if(d.iH(4)!=="WEBP")return!1
return!0},
b3F(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iH(4)
u=d.a_()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.bMO(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.KW
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.CV
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.av(s)
o=p.gt(s)
p=p.gt(s)
s=new C.mm(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.bnn
n=d.a_()
s=new Uint8Array(4)
s[0]=n>>>16&255
s[1]=n>>>8&255
s[2]=n&255
s[3]=n>>>24&255
e.c=new C.IZ(s)
e.y=d.aa()
break
case"ANMF":if(!this.bLV(d,e,u))return!1
break
case"ICCP":e.toString
m=d.hi(u)
d.d=d.d+(m.c-m.d)
e.r=m.bU()
break
case"EXIF":e.toString
e.w=d.iH(u)
break
case"XMP ":e.toString
d.iH(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.tn},
bMO(d,e){var x,w,v,u,t=d.b6()
if((t&192)!==0)return!1
x=D.c.U(t,4)
w=D.c.U(t,1)
if((t&1)!==0)return!1
if(d.tl()!==0)return!1
v=d.tl()
u=d.tl()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
bLV(d,e,f){var x=new A.auB(d.tl()*2,d.tl()*2,d.tl()+1,d.tl()+1,d.tl())
x.bBm(d,f)
if(x.w!==0)return!1
e.z.push(x)
return!0}}
A.cfT.prototype={
bBs(d,e){var x=this,w=d.a.gjU(),v=x.b,u=(d.gc1()-1)*v,t=(d.gaX()-1)*w,s=x.e
switch(e){case 2:s!==$&&C.b9()
x.e=u
x.f!==$&&C.b9()
x.f=-v
x.r!==$&&C.b9()
x.r=w
break
case 3:s!==$&&C.b9()
x.e=t+u
x.f!==$&&C.b9()
x.f=-v
x.r!==$&&C.b9()
x.r=-w
break
case 4:s!==$&&C.b9()
x.e=t
x.f!==$&&C.b9()
x.f=v
x.r!==$&&C.b9()
x.r=-w
break
case 5:s!==$&&C.b9()
x.e=0
x.f!==$&&C.b9()
x.f=w
x.r!==$&&C.b9()
x.r=v
break
case 6:s!==$&&C.b9()
x.e=t
x.f!==$&&C.b9()
x.f=-w
x.r!==$&&C.b9()
x.r=v
break
case 7:s!==$&&C.b9()
x.e=t+u
x.f!==$&&C.b9()
x.f=-w
x.r!==$&&C.b9()
x.r=-v
break
case 8:s!==$&&C.b9()
x.e=u
x.f!==$&&C.b9()
x.f=w
x.r!==$&&C.b9()
x.r=-v
break
default:s!==$&&C.b9()
x.e=0
x.f!==$&&C.b9()
x.f=v
x.r!==$&&C.b9()
x.r=w
break}}}
A.baT.prototype={
P(){return"FlipDirection."+this.b}}
A.bsH.prototype={
b5(d){var x,w=this,v=w.a
if(v===w.c.length)w.b7q(v+1)
v=w.c
x=w.a++
v.$flags&2&&C.A(v)
v[x]=d&255},
ia(d){var x,w=this,v=J.aL(d),u=w.a+v
if(u>w.c.length)w.b7q(u)
u=w.c
x=w.a
D.p.d8(u,x,x+v,d)
w.a+=v},
kL(d){var x=this
if(x.b){x.b5(D.c.U(d,8)&255)
x.b5(d&255)
return}x.b5(d&255)
x.b5(D.c.U(d,8)&255)},
kM(d){var x=this
if(x.b){x.b5(D.c.U(d,24)&255)
x.b5(D.c.U(d,16)&255)
x.b5(D.c.U(d,8)&255)
x.b5(d&255)
return}x.b5(d&255)
x.b5(D.c.U(d,8)&255)
x.b5(D.c.U(d,16)&255)
x.b5(D.c.U(d,24)&255)},
cxY(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.cU(D.hP.ga8(v),0,null)
if(w.b){w.b5(x[3])
w.b5(x[2])
w.b5(x[1])
w.b5(x[0])
return}w.b5(x[0])
w.b5(x[1])
w.b5(x[2])
w.b5(x[3])},
cxZ(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.cU(D.hb.ga8(v),0,null)
if(w.b){w.b5(x[7])
w.b5(x[6])
w.b5(x[5])
w.b5(x[4])
w.b5(x[3])
w.b5(x[2])
w.b5(x[1])
w.b5(x[0])
return}w.b5(x[0])
w.b5(x[1])
w.b5(x[2])
w.b5(x[3])
w.b5(x[4])
w.b5(x[5])
w.b5(x[6])
w.b5(x[7])},
b7q(d){var x=this.c,w=Math.max(x.length*3,d+8192),v=new Uint8Array(w)
D.p.d8(v,0,this.a,x)
this.c=v},
gt(d){return this.a}}
var z=a.updateTypes(["~(mm)","e(e,qD,e)","~(e,e,e,e,e,df)","~(e,y)","Ae?()","Sg?()","Xi?()"])
A.b1o.prototype={
$0(){return this.a.bDv(this.b)},
$S:z+4}
A.b1m.prototype={
$0(){return this.a.bDu(this.b)},
$S:1820}
A.b1l.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.iw(x.ch.oS(d),x.ch.oQ(d),x.ch.oN(d),x.ch.oM(d))}else w.iw(d,e,f,g)
w.l();++u.a}},
$S:1821}
A.b1n.prototype={
$0(){return this.a.bDt(this.b,this.c)},
$S:35}
A.ba3.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.fy,r=this.a,q=r.b
s=s[q]
x=t.go
w=r.a
x=x[w]
v=new Uint32Array(s*x)
u=q+1
r.b=u
if(u===t.id){r.b=0
r.a=w+1}return v},
$S:1822}
A.ba1.prototype={
$0(){var x=this.a,w=new A.ba2(C.a([],y.m))
w.bAB(this.b,x.b)
return x.a=w},
$S:100}
A.ba_.prototype={
$0(){return this.a.bKH(this.b)},
$S:35}
A.ba0.prototype={
$0(){return this.a.bKG(this.b,this.c)},
$S:35}
A.bcZ.prototype={
$0(){return this.a.bMT(this.b)},
$S:z+5}
A.bcX.prototype={
$0(){return this.a.bMS(this.b)},
$S:35}
A.bcY.prototype={
$0(){return this.a.bMR(this.b,this.c)},
$S:35}
A.bf2.prototype={
$0(){var x=this.a,w=C.dd(this.b,!1,null,0)
x.a=w
return x.b=A.d1s(w)},
$S:100}
A.bf1.prototype={
$0(){return this.a.bSC(this.b,this.c)},
$S:35}
A.bf0.prototype={
$0(){return this.a.bSD(this.b)},
$S:35}
A.bu5.prototype={
$0(){return this.a.c_i(this.b)},
$S:100}
A.bu3.prototype={
$0(){return this.a.c_g(this.b)},
$S:35}
A.bu4.prototype={
$0(){return this.a.c_f(this.b,this.c)},
$S:35}
A.bub.prototype={
$0(){return this.a.c_j(this.b,this.c)},
$S:35}
A.buc.prototype={
$0(){return this.a.c_l(this.b)},
$S:100}
A.bua.prototype={
$0(){return this.a.c_k(this.b)},
$S:35}
A.bu9.prototype={
$1(d){return d!==""},
$S:4}
A.bvL.prototype={
$0(){return this.a.c_W(this.b,this.c)},
$S:35}
A.bvM.prototype={
$0(){var x=this.a
return x.a=A.d4w(this.b,x.b)},
$S:100}
A.bvK.prototype={
$0(){var x=this.a.a
return x==null?null:x.cgN()},
$S:35}
A.bwf.prototype={
$0(){return this.a.c6b(this.b)},
$S:100}
A.bwd.prototype={
$0(){return this.a.bHM(this.b)},
$S:35}
A.bwe.prototype={
$0(){return this.a.c07(this.b,this.c)},
$S:35}
A.bLx.prototype={
$0(){return this.a.c7i(this.b,this.c)},
$S:35}
A.bLy.prototype={
$0(){return this.a.c7k(this.b)},
$S:100}
A.bLw.prototype={
$0(){return this.a.c7j(this.b)},
$S:35}
A.bLH.prototype={
$0(){return this.a.c7u(this.b)},
$S:35}
A.bLI.prototype={
$0(){return this.a.c7t(this.b,this.c)},
$S:35}
A.bQ7.prototype={
$0(){return this.a.ca5(this.b)},
$S:z+6}
A.bQ5.prototype={
$0(){return this.a.bHN(this.b)},
$S:35}
A.bQ6.prototype={
$0(){return this.a.ca4(this.b,this.c)},
$S:35}
A.cG7.prototype={
$1(d){return A.dcd(d,this.a.a)},
$S:1823};(function installTearOffs(){var x=a._static_1,w=a._instance_2u,v=a.installStaticTearOff
x(A,"dPV","dzE",0)
x(A,"dPO","dzw",0)
x(A,"dPM","dzu",0)
x(A,"dPT","dzC",0)
x(A,"dPU","dzD",0)
x(A,"dPS","dzB",0)
x(A,"dPR","dzA",0)
x(A,"dPQ","dzz",0)
x(A,"dPX","dzG",0)
x(A,"dPW","dzF",0)
x(A,"dPP","dzx",0)
x(A,"dPN","dzv",0)
x(A,"dQ7","dzR",0)
x(A,"dQ5","dzP",0)
x(A,"dPY","dzH",0)
x(A,"dQ_","dzJ",0)
x(A,"dPZ","dzI",0)
x(A,"dQ0","dzK",0)
x(A,"dQ8","dzS",0)
x(A,"dQ6","dzQ",0)
x(A,"dQ1","dzL",0)
x(A,"dQ2","dzM",0)
x(A,"dQ3","dzN",0)
x(A,"dQ4","dzO",0)
w(A.abQ.prototype,"gc_N","c_O",3)
w(A.auA.prototype,"gcjB","cjC",3)
v(A,"cW9",3,null,["$3"],["dzT"],1,0)
v(A,"dQ9",3,null,["$3"],["dzU"],1,0)
v(A,"dQe",3,null,["$3"],["dzZ"],1,0)
v(A,"dQf",3,null,["$3"],["dA_"],1,0)
v(A,"dQg",3,null,["$3"],["dA0"],1,0)
v(A,"dQh",3,null,["$3"],["dA1"],1,0)
v(A,"dQi",3,null,["$3"],["dA2"],1,0)
v(A,"dQj",3,null,["$3"],["dA3"],1,0)
v(A,"dQk",3,null,["$3"],["dA4"],1,0)
v(A,"dQl",3,null,["$3"],["dA5"],1,0)
v(A,"dQa",3,null,["$3"],["dzV"],1,0)
v(A,"dQb",3,null,["$3"],["dzW"],1,0)
v(A,"dQc",3,null,["$3"],["dzX"],1,0)
v(A,"dQd",3,null,["$3"],["dzY"],1,0)
v(A,"dQp",6,null,["$6"],["dAw"],2,0)
v(A,"dQq",6,null,["$6"],["dAx"],2,0)
v(A,"dQo",6,null,["$6"],["dAv"],2,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.CQ,[A.xw,A.ap5,A.mY,A.JG,A.JF,A.vs,A.Sw,A.bi9,A.Ue,A.a72,A.FK,A.FL,A.w6,A.pw,A.Nl,A.ll,A.uq,A.NG,A.Xh,A.baT])
w(A.a1Z,C.G)
w(A.aql,A.a1Z)
x(C.D,[A.Bt,A.b1p,A.Ae,A.a2o,A.b96,A.asc,A.b9Y,A.asd,A.ase,A.ba2,A.a3l,A.aMj,A.a41,A.a42,A.Sg,A.bf3,A.atX,A.c8F,A.a73,A.bu7,A.akR,A.yB,A.Ux,A.bvI,A.Uw,A.bvN,A.axo,A.axr,A.axx,A.a7p,A.Uz,A.axw,A.u7,A.aBJ,A.bLF,A.aBL,A.bLJ,A.aBM,A.bLK,A.bnj,A.bNW,A.abP,A.bNX,A.bO3,A.bO6,A.bO8,A.abO,A.bO7,A.bNY,A.GW,A.aCo,A.aCq,A.aCp,A.aCr,A.abQ,A.aCm,A.bO4,A.aCn,A.bQ3,A.ac4,A.atC,A.atD,A.a4n,A.a4b,A.a4o,A.atE,A.Xi,A.cfT,A.bsH])
x(C.aqZ,[A.ap8,A.b9Z,A.bcW,A.bf_,A.bu2,A.bu8,A.bvJ,A.bwc,A.bLv,A.bLG,A.bQ4])
x(C.xy,[A.b1o,A.b1m,A.b1n,A.ba1,A.ba_,A.ba0,A.bcZ,A.bcX,A.bcY,A.bf2,A.bf1,A.bf0,A.bu5,A.bu3,A.bu4,A.bub,A.buc,A.bua,A.bvL,A.bvM,A.bvK,A.bwf,A.bwd,A.bwe,A.bLx,A.bLy,A.bLw,A.bLH,A.bLI,A.bQ7,A.bQ5,A.bQ6])
x(C.q0,[A.b1l,A.ba3,A.bu9,A.cG7])
w(A.b6v,A.ap8)
w(A.bhJ,A.b9Y)
x(A.bhJ,[A.aus,A.bhK,A.bhL,A.bhM,A.auu])
w(A.aut,A.a3l)
w(A.auv,A.a42)
w(A.beZ,A.Ae)
w(A.bie,A.b96)
w(A.auw,A.a73)
w(A.bhN,A.bu7)
w(A.LG,A.a2o)
x(A.yB,[A.axm,A.axn,A.axp,A.axq,A.axt,A.axu])
x(A.Ux,[A.a7n,A.axs])
x(A.axx,[A.BI,A.ns])
w(A.auA,A.abQ)
w(A.auB,A.ac4)
w(A.auC,A.Xi)})()
C.zH(b.typeUniverse,JSON.parse('{"a1Z":{"dH":[],"G":["bl"],"G.E":"bl"},"aql":{"dH":[],"G":["bl"],"G.E":"bl"},"aut":{"a3l":[]},"auv":{"a42":[]},"auw":{"a73":[]},"akR":{"aS":[]},"axm":{"yB":[]},"axn":{"yB":[]},"axp":{"yB":[]},"axq":{"yB":[]},"axt":{"yB":[]},"axu":{"yB":[]},"a7n":{"Ux":[]},"axs":{"Ux":[]},"auB":{"ac4":[]}}'))
C.cy4(b.typeUniverse,JSON.parse('{"axx":1}'))
var y=(function rtii(){var x=C.ad
return{G:x("dH"),n:x("asc"),v:x("JG"),D:x("ase"),z:x("asv"),Y:x("ef"),f:x("a4b"),R:x("atC"),u:x("atD"),O:x("a4n"),W:x("atX"),P:x("qe"),Q:x("Ks"),_:x("B6"),h:x("B<asd>"),m:x("B<a3l>"),b:x("B<a42>"),A:x("B<a4b>"),g:x("B<mk>"),L:x("B<x<x<x<e>>>>"),o:x("B<x<x<e>>>"),S:x("B<x<e>>"),d:x("B<a73>"),X:x("B<Uw>"),x:x("B<yB>"),l:x("B<axr>"),s:x("B<l>"),M:x("B<aBM>"),a:x("B<df>"),i:x("B<GW>"),F:x("B<aCn>"),J:x("B<ac4>"),t:x("B<e>"),w:x("B<qD?>"),y:x("B<~(mm)>"),B:x("x<abO>"),K:x("x<GW>"),H:x("x<e>"),e:x("Uw"),j:x("axo"),C:x("a7n"),c:x("Ux"),T:x("a7p"),k:x("Uz"),N:x("l"),r:x("aBL"),E:x("qD"),p:x("df"),V:x("abO"),ac:x("GW"),bQ:x("aCo"),bl:x("aCp"),bt:x("aCr"),U:x("aA<l>"),bc:x("aMj"),cB:x("y"),q:x("e"),ak:x("abP?"),Z:x("aCq?"),I:x("e?")}})();(function constants(){var x=a.makeConstList
B.tH=new A.ap5(0,"direct")
B.DK=new A.ap5(1,"alpha")
B.M5=new A.mY(0,"none")
B.DL=new A.mY(3,"bitfields")
B.DM=new A.mY(6,"alphaBitfields")
B.N_=new A.akR()
B.u_=new A.xw(0,"rgba")
B.N3=new A.xw(1,"bgra")
B.N4=new A.xw(2,"abgr")
B.N5=new A.xw(3,"argb")
B.N6=new A.xw(4,"rgb")
B.N7=new A.xw(5,"bgr")
B.amB=new A.xw(6,"grayAlpha")
B.amC=new A.xw(7,"red")
B.aqR=new A.aql(4294967295)
B.auO=new A.JF(0,"red")
B.auP=new A.JF(1,"green")
B.auQ=new A.JF(2,"blue")
B.auR=new A.JF(3,"alpha")
B.auS=new A.JF(4,"other")
B.Pd=new A.JG(1,"half")
B.Pe=new A.JG(2,"float")
B.Pf=new A.vs(0,"none")
B.avl=new A.baT(2,"both")
B.PN=new C.asI(1,"page")
B.awc=new C.atW(1,"deflate")
B.PW=new A.Sw(2,"cur")
B.GC=new A.bi9(0,"yuv444")
B.GM=x([0,2,8],y.t)
B.aAs=x([0,4,2,1],y.t)
B.awd=new A.Sw(0,"invalid")
B.awe=new A.Sw(1,"ico")
B.aAw=x([B.awd,B.awe,B.PW],C.ad("B<Sw>"))
B.b7B=new A.Ue(0,"none")
B.aau=new A.Ue(1,"background")
B.aav=new A.Ue(2,"previous")
B.aBf=x([B.b7B,B.aau,B.aav],C.ad("B<Ue>"))
B.RQ=x([292,260,226,226],y.t)
B.RR=x([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],y.t)
B.aBr=x([2,3,7],y.t)
B.RU=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aBK=x([3,3,11],y.t)
B.Ho=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.SQ=x([B.Ho,B.Ho,B.Ho],y.S)
B.aE4=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.aGl=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.aGt=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.aKj=x([B.aE4,B.aGl,B.aGt],y.S)
B.aLf=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aC8=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aBR=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.aPu=x([B.aLf,B.aC8,B.aBR],y.S)
B.aDU=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.aKs=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.aVL=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.aJe=x([B.aDU,B.aKs,B.aVL],y.S)
B.aJs=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.aE1=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.aJJ=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aDb=x([B.aJs,B.aE1,B.aJJ],y.S)
B.aH9=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.aZb=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.aYV=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.aER=x([B.aH9,B.aZb,B.aYV],y.S)
B.aCP=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.aZD=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.aIX=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.aKi=x([B.aCP,B.aZD,B.aIX],y.S)
B.Tx=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.aNo=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.aIc=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.b0f=x([B.Tx,B.aNo,B.aIc],y.S)
B.aEF=x([B.SQ,B.aKj,B.aPu,B.aJe,B.aDb,B.aER,B.aKi,B.b0f],y.o)
B.aVY=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.aE2=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.aVW=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.aHz=x([B.aVY,B.aE2,B.aVW],y.S)
B.aPM=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.aRx=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.aI0=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.aTV=x([B.aPM,B.aRx,B.aI0],y.S)
B.aSq=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.aYE=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.aKn=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.aIi=x([B.aSq,B.aYE,B.aKn],y.S)
B.aFv=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.aSi=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aBj=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.aUL=x([B.aFv,B.aSi,B.aBj],y.S)
B.aCx=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.aAy=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.aSR=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.aJp=x([B.aCx,B.aAy,B.aSR],y.S)
B.aRw=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.aK6=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.aGc=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.aGB=x([B.aRw,B.aK6,B.aGc],y.S)
B.b0g=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.aEB=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.aSo=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aD1=x([B.b0g,B.aEB,B.aSo],y.S)
B.aAz=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aBA=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.aRF=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aCS=x([B.aAz,B.aBA,B.aRF],y.S)
B.aR6=x([B.aHz,B.aTV,B.aIi,B.aUL,B.aJp,B.aGB,B.aD1,B.aCS],y.o)
B.aF1=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.aNp=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.b0e=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.aLM=x([B.aF1,B.aNp,B.b0e],y.S)
B.aQm=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.aIA=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.aVK=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.aRv=x([B.aQm,B.aIA,B.aVK],y.S)
B.aHc=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.aOQ=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.aIz=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.aQc=x([B.aHc,B.aOQ,B.aIz],y.S)
B.aGo=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.aJH=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.aKB=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.aSp=x([B.aGo,B.aJH,B.aKB],y.S)
B.aHD=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.aEy=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.aE6=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aCy=x([B.aHD,B.aEy,B.aE6],y.S)
B.aKq=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.aMC=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.aVC=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aBF=x([B.aKq,B.aMC,B.aVC],y.S)
B.aUK=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.aK3=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.aZj=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.aKp=x([B.aUK,B.aK3,B.aZj],y.S)
B.aDM=x([B.aLM,B.aRv,B.aQc,B.aSp,B.aCy,B.aBF,B.aKp,B.SQ],y.o)
B.aK8=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.aE0=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aCB=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.aRc=x([B.aK8,B.aE0,B.aCB],y.S)
B.aIW=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aD_=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.aJx=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.aR8=x([B.aIW,B.aD_,B.aJx],y.S)
B.aJ5=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.aEN=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.aGb=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.aR7=x([B.aJ5,B.aEN,B.aGb],y.S)
B.aG8=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.aZg=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.b0x=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.aWG=x([B.aG8,B.aZg,B.b0x],y.S)
B.b0C=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.aSa=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.aV8=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.aSf=x([B.b0C,B.aSa,B.aV8],y.S)
B.aHU=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.aK_=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.aGg=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.aEp=x([B.aHU,B.aK_,B.aGg],y.S)
B.aHL=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.aJ8=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.aLD=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.aGI=x([B.aHL,B.aJ8,B.aLD],y.S)
B.b_2=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.aAu=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.aMH=x([B.Tx,B.b_2,B.aAu],y.S)
B.aBa=x([B.aRc,B.aR8,B.aR7,B.aWG,B.aSf,B.aEp,B.aGI,B.aMH],y.o)
B.aCz=x([B.aEF,B.aR6,B.aDM,B.aBa],y.L)
B.aCE=x([511,1023,2047,4095],y.t)
B.Sp=x([85,75,65,55,45,35],y.t)
B.aDG=x([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],y.t)
B.wu=x([0,1,2,3,4,5,6,7,8,9,10,11],y.t)
B.aE8=x([8,8,4,2],y.t)
B.aAN=x([173,148,140],y.t)
B.aAO=x([176,155,140,135],y.t)
B.aAL=x([180,157,141,134,130],y.t)
B.aBz=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.aEa=x([B.aAN,B.aAO,B.aAL,B.aBz],y.S)
B.T0=x([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],C.ad("B<U>"))
B.aEH=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Tn=x([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],y.t)
B.aF3=x([2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],y.t)
B.Tz=x([280,256,256,256,40],y.t)
B.x2=x([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],y.t)
B.TE=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.GW=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.aFw=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.GX=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.TR=x([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],y.t)
B.auT=new A.JG(0,"uint")
B.aFU=x([B.auT,B.Pd,B.Pe],C.ad("B<JG>"))
B.Uv=x([A.dQ1(),A.dPU(),A.dQ8(),A.dQ6(),A.dQ3(),A.dQ2(),A.dQ4()],y.y)
B.Ke=new A.ll(0,"whiteIsZero")
B.bjZ=new A.ll(1,"blackIsZero")
B.bk5=new A.ll(2,"rgb")
B.Kg=new A.ll(3,"palette")
B.bk6=new A.ll(4,"transparencyMask")
B.ae6=new A.ll(5,"cmyk")
B.bk7=new A.ll(6,"yCbCr")
B.bk8=new A.ll(7,"reserved7")
B.bk9=new A.ll(8,"cieLab")
B.bka=new A.ll(9,"iccLab")
B.bk_=new A.ll(10,"ituLab")
B.bk0=new A.ll(11,"logL")
B.bk1=new A.ll(12,"logLuv")
B.bk2=new A.ll(13,"colorFilterArray")
B.bk3=new A.ll(14,"linearRaw")
B.bk4=new A.ll(15,"depth")
B.Kf=new A.ll(16,"unknown")
B.aHg=x([B.Ke,B.bjZ,B.bk5,B.Kg,B.bk6,B.ae6,B.bk7,B.bk8,B.bk9,B.bka,B.bk_,B.bk0,B.bk1,B.bk2,B.bk3,B.bk4,B.Kf],C.ad("B<ll>"))
B.UX=x([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],y.t)
B.aas=new A.a72(0,"source")
B.aat=new A.a72(1,"over")
B.aHG=x([B.aas,B.aat],C.ad("B<a72>"))
B.bjR=new A.Nl(0,"invalid")
B.ae4=new A.Nl(1,"uint")
B.bL=new A.Nl(2,"int")
B.t3=new A.Nl(3,"float")
B.aHK=x([B.bjR,B.ae4,B.bL,B.t3],C.ad("B<Nl>"))
B.aHR=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.Vz=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.aIy=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.auU=new A.vs(1,"rle")
B.auV=new A.vs(2,"zips")
B.auW=new A.vs(3,"zip")
B.auX=new A.vs(4,"piz")
B.auY=new A.vs(5,"pxr24")
B.auZ=new A.vs(6,"b44")
B.av_=new A.vs(7,"b44a")
B.aIB=x([B.Pf,B.auU,B.auV,B.auW,B.auX,B.auY,B.auZ,B.av_],C.ad("B<vs>"))
B.aLu=x([231,120,48,89,115,113,120,152,112],y.t)
B.aBb=x([152,179,64,126,170,118,46,70,95],y.t)
B.aIx=x([175,69,143,80,85,82,72,155,103],y.t)
B.aCh=x([56,58,10,171,218,189,17,13,152],y.t)
B.aJu=x([114,26,17,163,44,195,21,10,173],y.t)
B.aJY=x([121,24,80,195,26,62,44,64,85],y.t)
B.aJn=x([144,71,10,38,171,213,144,34,26],y.t)
B.aTo=x([170,46,55,19,136,160,33,206,71],y.t)
B.aFy=x([63,20,8,114,114,208,12,9,226],y.t)
B.aHa=x([81,40,11,96,182,84,29,16,36],y.t)
B.aAA=x([B.aLu,B.aBb,B.aIx,B.aCh,B.aJu,B.aJY,B.aJn,B.aTo,B.aFy,B.aHa],y.S)
B.aEx=x([134,183,89,137,98,101,106,165,148],y.t)
B.aRV=x([72,187,100,130,157,111,32,75,80],y.t)
B.aKe=x([66,102,167,99,74,62,40,234,128],y.t)
B.aBE=x([41,53,9,178,241,141,26,8,107],y.t)
B.aGS=x([74,43,26,146,73,166,49,23,157],y.t)
B.aFO=x([65,38,105,160,51,52,31,115,128],y.t)
B.aG0=x([104,79,12,27,217,255,87,17,7],y.t)
B.aIv=x([87,68,71,44,114,51,15,186,23],y.t)
B.aRa=x([47,41,14,110,182,183,21,17,194],y.t)
B.aNm=x([66,45,25,102,197,189,23,18,22],y.t)
B.aVf=x([B.aEx,B.aRV,B.aKe,B.aBE,B.aGS,B.aFO,B.aG0,B.aIv,B.aRa,B.aNm],y.S)
B.aLj=x([88,88,147,150,42,46,45,196,205],y.t)
B.aJA=x([43,97,183,117,85,38,35,179,61],y.t)
B.aGe=x([39,53,200,87,26,21,43,232,171],y.t)
B.aI7=x([56,34,51,104,114,102,29,93,77],y.t)
B.aJi=x([39,28,85,171,58,165,90,98,64],y.t)
B.aFH=x([34,22,116,206,23,34,43,166,73],y.t)
B.aAB=x([107,54,32,26,51,1,81,43,31],y.t)
B.aTC=x([68,25,106,22,64,171,36,225,114],y.t)
B.aEw=x([34,19,21,102,132,188,16,76,124],y.t)
B.aW3=x([62,18,78,95,85,57,50,48,51],y.t)
B.aEX=x([B.aLj,B.aJA,B.aGe,B.aI7,B.aJi,B.aFH,B.aAB,B.aTC,B.aEw,B.aW3],y.S)
B.aJb=x([193,101,35,159,215,111,89,46,111],y.t)
B.aDL=x([60,148,31,172,219,228,21,18,111],y.t)
B.aCw=x([112,113,77,85,179,255,38,120,114],y.t)
B.aW_=x([40,42,1,196,245,209,10,25,109],y.t)
B.aHH=x([88,43,29,140,166,213,37,43,154],y.t)
B.aFJ=x([61,63,30,155,67,45,68,1,209],y.t)
B.aGs=x([100,80,8,43,154,1,51,26,71],y.t)
B.aBI=x([142,78,78,16,255,128,34,197,171],y.t)
B.aIS=x([41,40,5,102,211,183,4,1,221],y.t)
B.aFc=x([51,50,17,168,209,192,23,25,82],y.t)
B.aET=x([B.aJb,B.aDL,B.aCw,B.aW_,B.aHH,B.aFJ,B.aGs,B.aBI,B.aIS,B.aFc],y.S)
B.aG9=x([138,31,36,171,27,166,38,44,229],y.t)
B.aEP=x([67,87,58,169,82,115,26,59,179],y.t)
B.aPt=x([63,59,90,180,59,166,93,73,154],y.t)
B.aUP=x([40,40,21,116,143,209,34,39,175],y.t)
B.aBP=x([47,15,16,183,34,223,49,45,183],y.t)
B.aE_=x([46,17,33,183,6,98,15,32,183],y.t)
B.b0F=x([57,46,22,24,128,1,54,17,37],y.t)
B.aGx=x([65,32,73,115,28,128,23,128,205],y.t)
B.aKd=x([40,3,9,115,51,192,18,6,223],y.t)
B.aGP=x([87,37,9,115,59,77,64,21,47],y.t)
B.aIR=x([B.aG9,B.aEP,B.aPt,B.aUP,B.aBP,B.aE_,B.b0F,B.aGx,B.aKd,B.aGP],y.S)
B.aZZ=x([104,55,44,218,9,54,53,130,226],y.t)
B.aCZ=x([64,90,70,205,40,41,23,26,57],y.t)
B.aPr=x([54,57,112,184,5,41,38,166,213],y.t)
B.aFI=x([30,34,26,133,152,116,10,32,134],y.t)
B.aLN=x([39,19,53,221,26,114,32,73,255],y.t)
B.aFa=x([31,9,65,234,2,15,1,118,73],y.t)
B.aIP=x([75,32,12,51,192,255,160,43,51],y.t)
B.aFM=x([88,31,35,67,102,85,55,186,85],y.t)
B.aHm=x([56,21,23,111,59,205,45,37,192],y.t)
B.aHv=x([55,38,70,124,73,102,1,34,98],y.t)
B.b_I=x([B.aZZ,B.aCZ,B.aPr,B.aFI,B.aLN,B.aFa,B.aIP,B.aFM,B.aHm,B.aHv],y.S)
B.aHk=x([125,98,42,88,104,85,117,175,82],y.t)
B.aFT=x([95,84,53,89,128,100,113,101,45],y.t)
B.aJL=x([75,79,123,47,51,128,81,171,1],y.t)
B.aCU=x([57,17,5,71,102,57,53,41,49],y.t)
B.aOF=x([38,33,13,121,57,73,26,1,85],y.t)
B.aZf=x([41,10,67,138,77,110,90,47,114],y.t)
B.aIC=x([115,21,2,10,102,255,166,23,6],y.t)
B.aEz=x([101,29,16,10,85,128,101,196,26],y.t)
B.aGn=x([57,18,10,102,102,213,34,20,43],y.t)
B.aHF=x([117,20,15,36,163,128,68,1,26],y.t)
B.aIs=x([B.aHk,B.aFT,B.aJL,B.aCU,B.aOF,B.aZf,B.aIC,B.aEz,B.aGn,B.aHF],y.S)
B.aGM=x([102,61,71,37,34,53,31,243,192],y.t)
B.aYM=x([69,60,71,38,73,119,28,222,37],y.t)
B.aGQ=x([68,45,128,34,1,47,11,245,171],y.t)
B.aAK=x([62,17,19,70,146,85,55,62,70],y.t)
B.b0s=x([37,43,37,154,100,163,85,160,1],y.t)
B.aWJ=x([63,9,92,136,28,64,32,201,85],y.t)
B.aS_=x([75,15,9,9,64,255,184,119,16],y.t)
B.aEK=x([86,6,28,5,64,255,25,248,1],y.t)
B.aMJ=x([56,8,17,132,137,255,55,116,128],y.t)
B.aCG=x([58,15,20,82,135,57,26,121,40],y.t)
B.aJm=x([B.aGM,B.aYM,B.aGQ,B.aAK,B.b0s,B.aWJ,B.aS_,B.aEK,B.aMJ,B.aCG],y.S)
B.aJS=x([164,50,31,137,154,133,25,35,218],y.t)
B.aEJ=x([51,103,44,131,131,123,31,6,158],y.t)
B.aWC=x([86,40,64,135,148,224,45,183,128],y.t)
B.aIw=x([22,26,17,131,240,154,14,1,209],y.t)
B.aDS=x([45,16,21,91,64,222,7,1,197],y.t)
B.aUQ=x([56,21,39,155,60,138,23,102,213],y.t)
B.b_u=x([83,12,13,54,192,255,68,47,28],y.t)
B.aKf=x([85,26,85,85,128,128,32,146,171],y.t)
B.aId=x([18,11,7,63,144,171,4,4,246],y.t)
B.aEZ=x([35,27,10,146,174,171,12,26,128],y.t)
B.aHW=x([B.aJS,B.aEJ,B.aWC,B.aIw,B.aDS,B.aUQ,B.b_u,B.aKf,B.aId,B.aEZ],y.S)
B.aR5=x([190,80,35,99,180,80,126,54,45],y.t)
B.aTn=x([85,126,47,87,176,51,41,20,32],y.t)
B.aOS=x([101,75,128,139,118,146,116,128,85],y.t)
B.aRQ=x([56,41,15,176,236,85,37,9,62],y.t)
B.aCO=x([71,30,17,119,118,255,17,18,138],y.t)
B.aJl=x([101,38,60,138,55,70,43,26,142],y.t)
B.aI3=x([146,36,19,30,171,255,97,27,20],y.t)
B.aLh=x([138,45,61,62,219,1,81,188,64],y.t)
B.aW0=x([32,41,20,117,151,142,20,21,163],y.t)
B.aTv=x([112,19,12,61,195,128,48,4,24],y.t)
B.aQb=x([B.aR5,B.aTn,B.aOS,B.aRQ,B.aCO,B.aJl,B.aI3,B.aLh,B.aW0,B.aTv],y.S)
B.aIQ=x([B.aAA,B.aVf,B.aEX,B.aET,B.aIR,B.b_I,B.aIs,B.aJm,B.aHW,B.aQb],y.o)
B.Cz=new A.pw(0,"none")
B.l3=new A.pw(1,"palette")
B.ae3=new A.pw(2,"rgb")
B.bjH=new A.pw(3,"gray")
B.bjI=new A.pw(4,"reserved4")
B.bjJ=new A.pw(5,"reserved5")
B.bjK=new A.pw(6,"reserved6")
B.bjL=new A.pw(7,"reserved7")
B.bjM=new A.pw(8,"reserved8")
B.l4=new A.pw(9,"paletteRle")
B.ae2=new A.pw(10,"rgbRle")
B.bjG=new A.pw(11,"grayRle")
B.aIZ=x([B.Cz,B.l3,B.ae3,B.bjH,B.bjI,B.bjJ,B.bjK,B.bjL,B.bjM,B.l4,B.ae2,B.bjG],C.ad("B<pw>"))
B.WK=x([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],y.t)
B.aJI=x([0,1,1,1,0],y.t)
B.aJK=x([A.dPM(),A.dPT(),A.dPV(),A.dPO(),A.dPR(),A.dPX(),A.dPQ(),A.dPW(),A.dPN(),A.dPP()],y.y)
B.GU=x([8,0,8,0],y.t)
B.aCY=x([5,3,5,3],y.t)
B.aBL=x([3,5,3,5],y.t)
B.RE=x([0,8,0,8],y.t)
B.Sd=x([4,4,4,4],y.t)
B.aCu=x([4,4,0,0],y.t)
B.X2=x([B.GU,B.aCY,B.aBL,B.RE,B.GU,B.Sd,B.aCu,B.RE],y.S)
B.Xc=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.aKw=x([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],y.t)
B.z9=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.Xh=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.Xj=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.zh=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Xw=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.Ys=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.b7C=new A.FK(0,"none")
B.b7D=new A.FK(1,"sub")
B.b7E=new A.FK(2,"up")
B.b7F=new A.FK(3,"average")
B.b7G=new A.FK(4,"paeth")
B.Yt=x([B.b7C,B.b7D,B.b7E,B.b7F,B.b7G],C.ad("B<FK>"))
B.h4=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.om=x([B.h4,B.h4,B.h4],y.S)
B.aI6=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.aZB=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.aEm=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.aIM=x([B.aI6,B.aZB,B.aEm],y.S)
B.aHe=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.aGF=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.ZD=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.aEG=x([B.aHe,B.aGF,B.ZD],y.S)
B.aW9=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.aMq=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Z0=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.aRX=x([B.aW9,B.aMq,B.Z0],y.S)
B.UA=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.aFq=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.aJX=x([B.UA,B.aFq,B.h4],y.S)
B.GR=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.aJO=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.aFE=x([B.GR,B.aJO,B.Z0],y.S)
B.aCe=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.aH8=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.zC=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.aHI=x([B.aCe,B.aH8,B.zC],y.S)
B.aGm=x([B.om,B.aIM,B.aEG,B.aRX,B.aJX,B.aFE,B.aHI,B.om],y.o)
B.aB9=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.aI_=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.aPi=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.aTx=x([B.aB9,B.aI_,B.aPi],y.S)
B.Hv=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.aEq=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.aDT=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.aLH=x([B.Hv,B.aEq,B.aDT],y.S)
B.aGO=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.aW2=x([B.UA,B.aGO,B.h4],y.S)
B.aTK=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.aJM=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.aJq=x([B.aTK,B.aJM,B.h4],y.S)
B.aDH=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aBH=x([B.GR,B.aDH,B.h4],y.S)
B.ZO=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.aDQ=x([B.ZO,B.ZD,B.h4],y.S)
B.aLC=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.UU=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aDE=x([B.aLC,B.UU,B.zC],y.S)
B.aCj=x([B.aTx,B.aLH,B.aW2,B.aJq,B.aBH,B.aDQ,B.aDE,B.om],y.o)
B.aQd=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.aFf=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.aRZ=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.aFB=x([B.aQd,B.aFf,B.aRZ],y.S)
B.aFt=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.aLA=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.aHy=x([B.GR,B.aFt,B.aLA],y.S)
B.aR2=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.aFl=x([B.ZO,B.aR2,B.h4],y.S)
B.aSh=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.aFr=x([B.Hv,B.aSh,B.zC],y.S)
B.ZQ=x([B.h4,B.zC,B.h4],y.S)
B.aCg=x([B.aFB,B.aHy,B.aFl,B.aFr,B.ZQ,B.om,B.om,B.om],y.o)
B.aH1=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.aFS=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.aFb=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.aHA=x([B.aH1,B.aFS,B.aFb],y.S)
B.aBS=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.aUE=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.aFD=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.aUD=x([B.aBS,B.aUE,B.aFD],y.S)
B.b0i=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.aF5=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aDD=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.aK9=x([B.b0i,B.aF5,B.aDD],y.S)
B.b_r=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.aJd=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.aJk=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.aEe=x([B.b_r,B.aJd,B.aJk],y.S)
B.aEj=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.aHj=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.aRi=x([B.aEj,B.aHj,B.Hv],y.S)
B.aDe=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.aZK=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.aG4=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.aAJ=x([B.aDe,B.aZK,B.aG4],y.S)
B.b0u=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.aFp=x([B.b0u,B.UU,B.h4],y.S)
B.aDC=x([B.aHA,B.aUD,B.aK9,B.aEe,B.aRi,B.aAJ,B.aFp,B.ZQ],y.o)
B.aSr=x([B.aGm,B.aCj,B.aCg,B.aDC],y.L)
B.aiD=new A.mY(1,"rle8")
B.aiI=new A.mY(2,"rle4")
B.aiJ=new A.mY(4,"jpeg")
B.aiK=new A.mY(5,"png")
B.aiL=new A.mY(7,"reserved7")
B.aiM=new A.mY(8,"reserved8")
B.aiN=new A.mY(9,"reserved9")
B.aiE=new A.mY(10,"reserved10")
B.aiF=new A.mY(11,"cmyk")
B.aiG=new A.mY(12,"cmykRle8")
B.aiH=new A.mY(13,"cmykRle4")
B.Z4=x([B.M5,B.aiD,B.aiI,B.DL,B.aiJ,B.aiK,B.DM,B.aiL,B.aiM,B.aiN,B.aiE,B.aiF,B.aiG,B.aiH],C.ad("B<mY>"))
B.Hq=x([0,128,192,224,240,248,252,254,255],y.t)
B.Zh=x([137,80,78,71,13,10,26,10],y.t)
B.Hr=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.aeS=new A.NG(0,"predictor")
B.bmb=new A.NG(1,"crossColor")
B.bmc=new A.NG(2,"subtractGreen")
B.aeT=new A.NG(3,"colorIndexing")
B.aVM=x([B.aeS,B.bmb,B.bmc,B.aeT],C.ad("B<NG>"))
B.h7=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.aYI=x([A.dPY(),A.dPS(),A.dQ7(),A.dQ5(),A.dQ_(),A.dPZ(),A.dQ0()],y.y)
B.a_5=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.aYS=x([null,A.dQp(),A.dQq(),A.dQo()],C.ad("B<~(e,e,e,e,e,df)?>"))
B.AX=x([0,36,72,109,145,182,218,255],y.t)
B.iH=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.b8a=new A.w6(0,"bitmap")
B.aaK=new A.w6(1,"grayscale")
B.b8b=new A.w6(2,"indexed")
B.aaL=new A.w6(3,"rgb")
B.aaM=new A.w6(4,"cmyk")
B.b8c=new A.w6(5,"multiChannel")
B.b8d=new A.w6(6,"duoTone")
B.aaN=new A.w6(7,"lab")
B.aZI=x([B.b8a,B.aaK,B.b8b,B.aaL,B.aaM,B.b8c,B.b8d,B.aaN],C.ad("B<w6>"))
B.a_O=x([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],y.t)
B.aBv=x([2,6,2,6],y.t)
B.aDq=x([6,2,6,2],y.t)
B.aBo=x([2,2,6,6],y.t)
B.aB1=x([1,3,3,9],y.t)
B.aCl=x([4,0,12,0],y.t)
B.aBJ=x([3,1,9,3],y.t)
B.aE7=x([8,8,0,0],y.t)
B.aCn=x([4,12,0,0],y.t)
B.aAM=x([16,0,0,0],y.t)
B.aAH=x([12,4,0,0],y.t)
B.aDB=x([6,6,2,2],y.t)
B.aBM=x([3,9,1,3],y.t)
B.aAG=x([12,0,4,0],y.t)
B.aEk=x([9,3,3,1],y.t)
B.ez=x([B.Sd,B.aBv,B.GU,B.aDq,B.aBo,B.aB1,B.aCl,B.aBJ,B.aE7,B.aCn,B.aAM,B.aAH,B.aDB,B.aBM,B.aAG,B.aEk],y.S)
B.on=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.b3R=new C.dw([D.fY,1,D.hy,1,D.hz,1,D.am,1,D.dx,2,D.k3,4,D.lJ,1,D.lK,2,D.lL,4,D.ip,2,D.jb,4,D.k2,8],C.ad("dw<na,e>"))
B.rk=new A.FL(0,"invalid")
B.aaw=new A.FL(1,"pbm")
B.aax=new A.FL(2,"pgm2")
B.Ip=new A.FL(3,"pgm5")
B.aay=new A.FL(4,"ppm3")
B.Iq=new A.FL(5,"ppm6")
B.adv=new C.rW(null,null)
B.Kd=new A.uq(0,"bilevel")
B.bjS=new A.uq(1,"gray4bit")
B.bjT=new A.uq(2,"gray")
B.bjU=new A.uq(3,"grayAlpha")
B.bjV=new A.uq(4,"palette")
B.ae5=new A.uq(5,"rgb")
B.bjW=new A.uq(6,"rgba")
B.bjX=new A.uq(7,"yCbCrSub")
B.t4=new A.uq(8,"generic")
B.bjY=new A.uq(9,"invalid")
B.tn=new A.Xh(0,"undefined")
B.KW=new A.Xh(1,"lossy")
B.CV=new A.Xh(2,"lossless")
B.bnn=new A.Xh(3,"animated")})();(function staticFields(){$.d7U=!1
$.dA6=C.a([A.cW9(),A.dQ9(),A.dQe(),A.dQf(),A.dQg(),A.dQh(),A.dQi(),A.dQj(),A.dQk(),A.dQl(),A.dQa(),A.dQb(),A.dQc(),A.dQd(),A.cW9(),A.cW9()],C.ad("B<e(e,qD,e)>"))})();(function lazyInitializers(){var x=a.lazy,w=a.lazyFinal
x($,"dVe","cX8",()=>C.u0(511))
x($,"dVf","cX9",()=>C.u0(511))
x($,"dVh","cXa",()=>C.d3H(2041))
x($,"dVi","cXb",()=>C.d3H(225))
x($,"dVg","cO8",()=>C.u0(766))
w($,"dVq","dhy",()=>C.d_c(0,0,0,0))})()};
(a=>{a["lpjiU9zPLc9lKEM03kHxDq8FEm4="]=a.current})($__dart_deferred_initializers__);