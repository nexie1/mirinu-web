((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,A={xn:function xn(d,e){this.a=d
this.b=e},a1y:function a1y(d){this.a=d},apP:function apP(d){this.a=d},aoz:function aoz(d,e){this.a=d
this.b=e},
oG(d,e,f,g){var x
if(g)x=d<0||e<0
else x=d<1||e<1
if(x)throw C.o(C.bW("Invalid image dimensions "+d+"x"+e))
if(f>0&&d*e>f)throw C.o(C.bW("Image dimensions "+d+"x"+e+" exceed the maximum of "+f+" pixels"))},
Bi:function Bi(d){this.a=d
this.c=0},
cXT(d){var x,w,v=new A.b0P()
if(!A.cXU(d))C.X(C.bW("Not a bitmap file."))
d.d+=2
x=d.Z()
w=$.hx()
w.$flags&2&&C.A(w)
w[0]=x
x=$.kR()
d.d+=4
w[0]=d.Z()
v.b=x[0]
return v},
cXU(d){if(d.c-d.d<2)return!1
return A.dl(d,null,0).aa()===19778},
dkN(d,e){var x,w,v,u,t=e==null?A.cXT(d):e,s=d.d,r=d.Z(),q=d.Z(),p=$.hx()
p.$flags&2&&C.A(p)
p[0]=q
q=$.kR()
x=q[0]
p[0]=d.Z()
q=q[0]
w=d.aa()
v=d.aa()
u=d.Z()
if(u>=14)C.X(C.bW("Unsupported BMP compression type: "+u))
u=B.YW[u]
d.Z()
p[0]=d.Z()
p[0]=d.Z()
p=d.Z()
d.Z()
s=new A.A2(t,x,q,r,w,v,u,p,s)
s.aYK(d,e)
return s},
mT:function mT(d,e){this.a=d
this.b=e},
b0P:function b0P(){this.b=$},
A2:function A2(d,e,f,g,h,i,j,k,l){var _=this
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
dkM(d,e){return new A.aoC(d,e==null?268435456:e)},
aoC:function aoC(d,e){var _=this
_.a=$
_.b=null
_.c=d
_.d=e},
b0O:function b0O(d,e){this.a=d
this.b=e},
b0M:function b0M(d,e){this.a=d
this.b=e},
b0L:function b0L(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b0N:function b0N(d,e,f){this.a=d
this.b=e
this.c=f},
b5U:function b5U(d,e){var _=this
_.a=$
_.b=null
_.c=d
_.d=e},
a1Y:function a1Y(){},
b8w:function b8w(){},
arH:function arH(d,e){this.b=d
this.c=e},
au0:function au0(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
Jo:function Jo(d,e){this.a=d
this.b=e},
Jn:function Jn(d,e){this.a=d
this.b=e},
arI:function arI(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cZG(d,e,f,g){var x,w
switch(d.a){case 1:return new A.bh9(f,e)
case 2:return new A.au2(f,g==null?1:g,e)
case 3:return new A.au2(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.bh7(f,x,e)
w.bA7(e,f,x)
return w
case 5:return new A.bh8(f,g==null?16:g,e)
case 6:return new A.au0(f,g==null?32:g,!1,e)
case 7:return new A.au0(f,g==null?32:g,!0,e)
default:throw C.o(C.bW("Invalid compression type: "+d.k(0)))}},
vj:function vj(d,e){this.a=d
this.b=e},
b9n:function b9n(){},
bh6:function bh6(){},
dnQ(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.o(C.bW("Incomplete huffman data"))
return}x=d.d
w=d.Z()
v=d.Z()
d.d+=4
u=d.Z()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.o(C.bW("Invalid huffman table size"))
d.d+=4
s=C.by(65537,0,!1,y.q)
r=J.l4(16384,y.D)
for(q=0;q<16384;++q)r[q]=new A.arJ()
A.dnR(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.o(C.bW("Error in header for Huffman-encoded data (invalid number of bits)."))
A.dnN(s,w,v,r)
A.dnP(s,r,d,u,v,g,f)},
dnP(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.a([0,0],y.t),n=f.d+D.c.ac(g+7,8)
for(x=0;f.d<n;){A.cOz(o,f)
while(w=o[1],w>=14){v=e[D.c.lG(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cOA(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.o(C.bW(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
for(;;){w=o[1]
if(!(w<s&&f.d<n))break
A.cOz(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.c.lG(o[0],w)&D.c.cc(1,s)-1)>>>0){o[1]=w
r=A.cOA(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.o(C.bW(p))}}}q=8-g&7
o[0]=D.c.U(o[0],q)
o[1]=o[1]-q
while(w=o[1],w>0){v=e[D.c.c2(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cOA(v.b,h,o,f,j,x,i)}else throw C.o(C.bW(p))}if(x!==i)throw C.o(C.bW("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cOA(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cOz(f,g)
x=f[1]-8
f[1]=x
w=D.c.lG(f[0],x)&255
if(i+w>j)throw C.o(C.bW(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.A(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.A(h)
h[i]=d}else throw C.o(C.bW(s))
i=t}return i},
dnN(d,e,f,g){var x,w,v,u,t,s,r,q="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t;e<=f;++e){w=d[e]
v=w>>>6
u=w&63
if(D.c.fo(v,u)!==0)throw C.o(C.bW(q))
if(u>14){t=g[D.c.dV(v,u-14)]
if(t.a!==0)throw C.o(C.bW(q));++t.b
w=t.c;(w==null?t.c=C.a([],x):w).push(e)}else if(u!==0){w=14-u
s=D.c.c2(v,w)
for(r=D.c.c2(1,w);r>0;--r,++s){t=g[s]
if(t.a!==0||t.c!=null)throw C.o(C.bW(q))
t.a=u
t.b=e}}}},
dnR(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.a([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.o(C.bW(s))
w=A.cZH(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.o(C.bW(s))
v=A.cZH(8,p,d)+6
if(f+v>x)throw C.o(C.bW(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.o(C.bW(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.dnO(h)},
dnO(d){var x,w,v,u,t,s=C.by(59,0,!1,y.q)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cOz(d,e){d[0]=((d[0]<<8|e.b6())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cZH(d,e,f){var x
while(x=e[1],x<d){e[0]=((e[0]<<8|J.S(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.c.lG(e[0],x)&D.c.cc(1,d)-1)>>>0},
arJ:function arJ(){this.b=this.a=0
this.c=null},
dnS(d){var x
if(d.length<8)return!1
x=C.db(d,!1,null,0)
if(x.Z()!==20000630)return!1
if(x.b6()!==2)return!1
if((x.th()&4294967289)>>>0!==0)return!1
return!0},
b9s:function b9s(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
d0p(d,e,f,g){var x=new A.au1(d,C.a([],y.h),C.r(y.N,y.n),B.P6,e)
x.bzQ(d,e,f,g)
return x},
a2W:function a2W(){},
b9t:function b9t(d,e){this.a=d
this.b=e},
au1:function au1(d,e,f,g,h){var _=this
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
bh7:function bh7(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aLN:function aLN(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
bh8:function bh8(d,e,f){var _=this
_.r=d
_.w=e
_.x=null
_.b=_.a=0
_.c=f},
bh9:function bh9(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
au2:function au2(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b9o:function b9o(d){this.a=null
this.b=d},
b9r:function b9r(d,e){this.a=d
this.b=e},
b9p:function b9p(d,e){this.a=d
this.b=e},
b9q:function b9q(d,e,f){this.a=d
this.b=e
this.c=f},
d_r(d){var x=new Uint8Array(d*3)
return new A.a3D(A.doO(d),d,null,new C.yk(x,d,3))},
doN(d){return new A.a3D(d.a,d.b,d.c,C.d2l(d.d))},
doO(d){var x
for(x=1;x<=8;++x)if(D.c.cc(1,x)>=d)return x
return 0},
a3D:function a3D(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a3E:function a3E(){},
au3:function au3(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=-1
_.y=$},
RP:function RP(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
bck:function bck(d){var _=this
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
bcn:function bcn(d,e){this.a=d
this.b=e},
bcl:function bcl(d,e){this.a=d
this.b=e},
bcm:function bcm(d,e,f){this.a=d
this.b=e
this.c=f},
d_I(d){var x,w,v,u,t,s
if(d.aa()!==0)return null
x=d.aa()
if(x>=3)return null
w=B.aAh[x]
if(w===B.PN)return null
v=d.aa()
u=J.hF(v,y.W)
for(t=0;t<v;++t){J.S(d.a,d.d++)
s=J.S(d.a,d.d++)
J.S(d.a,d.d++);++d.d
d.aa()
d.aa()
u[t]=new A.atv(s,d.Z(),d.Z())}return new A.ber(w,v,u)},
S4:function S4(d,e){this.a=d
this.b=e},
ber:function ber(d,e,f){this.c=d
this.d=e
this.e=f},
atv:function atv(d,e,f){this.b=d
this.d=e
this.e=f},
bem:function bem(d,e,f,g,h,i,j,k,l){var _=this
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
ben:function ben(d){this.b=this.a=null
this.c=d},
beq:function beq(d,e){this.a=d
this.b=e},
bep:function bep(d,e,f){this.a=d
this.b=e
this.c=f},
beo:function beo(d,e){this.a=d
this.b=e},
d0G(d){var x=new Uint8Array(64),w=new Uint8Array(64),v=new Float32Array(64),u=new Float32Array(64),t=new Int32Array(64),s=new Int32Array(64)
x=new A.bhC(x,w,v,u,t,s,new Int32Array(2048))
x.e=x.aw9(B.a_F,B.wq)
x.f=x.aw9(B.UO,B.wq)
x.r=x.aw9(B.RI,B.Te)
x.w=x.aw9(B.TI,B.WB)
x.bSp()
x.bsg(d)
return x},
dq6(d,e){return d>0?d:d+D.c.c2(1,e)-1},
bhx:function bhx(d,e){this.a=d
this.b=e},
bhC:function bhC(d,e,f,g,h,i,j){var _=this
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
c7t:function c7t(d,e){this.a=d
this.b=e},
TQ:function TQ(d,e){this.a=d
this.b=e},
a6A:function a6A(d,e){this.a=d
this.b=e},
a6B:function a6B(){},
au4:function au4(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
Fv:function Fv(d,e){this.a=d
this.b=e},
btv:function btv(){},
bha:function bha(d,e,f){var _=this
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
d2w(d){var x=y.N,w=C.a([],y.d),v=C.a([],y.t),u=d==null?268435456:d
return new A.btq(new A.bha(C.r(x,x),w,v),u)},
btq:function btq(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=0
_.e=$
_.f=0},
btt:function btt(d,e){this.a=d
this.b=e},
btr:function btr(d,e){this.a=d
this.b=e},
bts:function bts(d,e,f){this.a=d
this.b=e
this.c=f},
akm:function akm(){},
Fw:function Fw(d,e){this.a=d
this.b=e},
Lm:function Lm(d){this.b=this.a=0
this.e=d},
btw:function btw(d,e){var _=this
_.b=_.a=null
_.c=d
_.d=e},
btz:function btz(d,e,f){this.a=d
this.b=e
this.c=f},
btA:function btA(d,e){this.a=d
this.b=e},
bty:function bty(d,e){this.a=d
this.b=e},
btx:function btx(){},
awV:function awV(){this.b=this.a=null},
awW:function awW(){this.b=this.a=null},
yq:function yq(){},
awY:function awY(){this.b=this.a=null},
awZ:function awZ(){this.b=this.a=null},
ax1:function ax1(){this.b=this.a=null},
ax2:function ax2(){this.b=this.a=null},
a6V:function a6V(d){this.b=d},
ax0:function ax0(){this.b=$
this.c=null},
bv3:function bv3(){var _=this
_.w=_.r=_.f=_.e=$},
U7:function U7(d){this.a=d
this.c=null},
d2N(d,e){var x=C.a([],y.l),w=e==null?268435456:e
w=new A.bv8(x,C.r(y.q,y.j),d.length,w)
w.bAn(d,e)
return w},
cQ5(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.e.H(D.e.aF((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bv9(d,e){if(e===0)return 0
return D.c.H(D.c.aF(D.e.H(255*(1-(1-d/255)/(e/255))),0,255))},
bvb(d,e){return D.c.H(D.c.aF(d+e-255,0,255))},
cQ7(d,e){return D.c.H(D.c.aF(255-(255-e)*(255-d),0,255))},
bva(d,e){if(e===255)return 255
return D.e.H(D.e.aF(d/255/(1-e/255)*255,0,255))},
cQ8(d,e){var x=d/255,w=e/255,v=1-w
return D.e.ar(255*(v*w*x+w*(1-v*(1-x))))},
cQ3(d,e){var x=e/255,w=d/255
if(w<0.5)return D.e.ar(510*x*w)
else return D.e.ar(255*(1-2*(1-x)*(1-w)))},
cQ9(d,e){if(e<128)return A.bv9(d,2*e)
else return A.bva(d,2*(e-128))},
cQ4(d,e){var x
if(e<128)return A.bvb(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cQ6(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cQ2(d,e){return D.e.ar(e+d-2*e*d/255)},
ql(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
d2O(b5,b6,b7,b8,b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=C.r(y.q,y.e)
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
switch(b5){case B.aaC:i.saE(A.ql(r.c,m,t))
i.saO(A.ql(q.c,m,t))
i.saN(A.ql(p.c,m,t))
i.saL(v?A.ql(o.c,m,t):255)
if(i.gaL()!==0){i.saE((i.gaE()+i.gaL()-255)*255/i.gaL())
i.saO((i.gaO()+i.gaL()-255)*255/i.gaL())
i.saN((i.gaN()+i.gaL()-255)*255/i.gaL())}break
case B.aaE:h=A.ql(r.c,m,t)
g=A.ql(q.c,m,t)
f=A.ql(p.c,m,t)
e=v?A.ql(o.c,m,t):255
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
a8=[D.e.ar(D.e.aF(a5*255,0,255)),D.e.ar(D.e.aF(a6*255,0,255)),D.e.ar(D.e.aF(a7*255,0,255))]
i.saE(a8[0])
i.saO(a8[1])
i.saN(a8[2])
i.saL(e)
break
case B.aaB:a9=A.ql(r.c,m,t)
e=j?A.ql(o.c,m,t):255
i.saE(a9)
i.saO(a9)
i.saN(a9)
i.saL(e)
break
case B.aaD:b0=A.ql(r.c,m,t)
b1=A.ql(q.c,m,t)
d=A.ql(p.c,m,t)
b2=A.ql(b4.h(0,k?-1:3).c,m,t)
e=l?A.ql(o.c,m,t):255
A.daw(255-b0,255-b1,255-d,255-b2,n)
i.saE(n[0])
i.saO(n[1])
i.saN(n[2])
i.saL(e)
break
default:throw C.o(C.bW("Unhandled color mode: "+C.v(b5)))}}return s},
vY:function vY(d,e){this.a=d
this.b=e},
bv8:function bv8(d,e,f,g){var _=this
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
awX:function awX(d){this.a=d},
ax_:function ax_(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
dsS(d,e){var x,w
switch(d){case"lsct":x=new A.ax0()
w=e.c-e.d
x.b=e.Z()
if(w>=12){if(e.iH(4)!=="8BIM")C.X(C.bW("Invalid key in layer additional data"))
x.c=e.iH(4)}if(w>=16)e.Z()
return x
default:return new A.a6V(e)}},
U8:function U8(){},
bv4:function bv4(d){this.a=null
this.b=d},
bv6:function bv6(d,e,f){this.a=d
this.b=e
this.c=f},
bv7:function bv7(d,e){this.a=d
this.b=e},
bv5:function bv5(d,e){this.a=d
this.b=e},
ax5:function ax5(){},
Bx:function Bx(d,e,f){this.a=d
this.b=e
this.c=f},
nm:function nm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a6X:function a6X(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
Ua:function Ua(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
ax4:function ax4(){this.y=this.b=this.a=0},
By(d,e){return(B.z5[d>>>8]<<17|B.z5[e>>>8]<<16|B.z5[d&255]<<1|B.z5[e&255])>>>0},
u0:function u0(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bvy:function bvy(d){this.b=this.a=null
this.c=d},
bvB:function bvB(d,e){this.a=d
this.b=e},
bvz:function bvz(d,e){this.a=d
this.b=e},
bvA:function bvA(d,e,f){this.a=d
this.b=e
this.c=f},
aBf:function aBf(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
pl:function pl(d,e){this.a=d
this.b=e},
bKE:function bKE(d){this.a=null
this.b=$
this.c=d},
bKG:function bKG(d,e,f){this.a=d
this.b=e
this.c=f},
bKH:function bKH(d,e){this.a=d
this.b=e},
bKF:function bKF(d,e){this.a=d
this.b=e},
bKO:function bKO(d){this.a=d
this.c=this.b=0},
aBh:function aBh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cRf(d,e,f){var x=new A.bKS(e,f,d),w=y.I
x.e=C.by(e,null,!1,w)
x.f=C.by(e,null,!1,w)
return x},
bKS:function bKS(d,e,f){var _=this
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
aBi:function aBi(d,e,f,g){var _=this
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
N2:function N2(d,e){this.a=d
this.b=e},
lh:function lh(d,e){this.a=d
this.b=e},
uj:function uj(d,e){this.a=d
this.b=e},
bKT:function bKT(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
d1l(){return new A.bmH(new Uint8Array(4096))},
bmH:function bmH(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bKP:function bKP(d){this.a=null
this.c=$
this.d=d},
bKQ:function bKQ(d,e){this.a=d
this.b=e},
bKR:function bKR(d,e,f){this.a=d
this.b=e
this.c=f},
cRr(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.by(8,null,!1,y.ak),s=C.by(4,null,!1,y.Z)
return new A.bN5(d,e,new A.bNd(),new A.bNg(),new A.bN7(x,w),new A.bNi(v,u),t,s,new Uint8Array(4))},
pn(d,e,f,g,h){var x,w,v
for(x=d.$flags|0,w=0;w<h;++w){v=f[g+w]
x&2&&C.A(d)
d[e+w]=v}},
d6a(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bN5:function bN5(d,e,f,g,h,i,j,k,l){var _=this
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
_.bC=$
_.bt=null
_.K=$
_.a7=_.a6=null
_.ah=$},
d68(d){var x=new A.abn(d)
x.b=254
x.c=0
x.d=-8
return x},
abn:function abn(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
eD(d,e,f){return D.c.nK(D.c.U(d+2*e+f+2,2),32)},
dxP(d){var x,w=C.a([A.eD(J.S(d.a,d.d+-33),J.S(d.a,d.d+-32),J.S(d.a,d.d+-31)),A.eD(J.S(d.a,d.d+-32),J.S(d.a,d.d+-31),J.S(d.a,d.d+-30)),A.eD(J.S(d.a,d.d+-31),J.S(d.a,d.d+-30),J.S(d.a,d.d+-29)),A.eD(J.S(d.a,d.d+-30),J.S(d.a,d.d+-29),J.S(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.aDH(x*32,4,w)},
dxH(d){var x=J.S(d.a,d.d+-33),w=J.S(d.a,d.d+-1),v=J.S(d.a,d.d+31),u=J.S(d.a,d.d+63),t=J.S(d.a,d.d+95),s=A.dl(d,null,0),r=s.aFH(),q=A.eD(x,w,v)
r.$flags&2&&C.A(r)
r[0]=16843009*q
s.d+=32
q=s.aFH()
r=A.eD(w,v,u)
q.$flags&2&&C.A(q)
q[0]=16843009*r
s.d+=32
r=s.aFH()
q=A.eD(v,u,t)
r.$flags&2&&C.A(r)
r[0]=16843009*q
s.d+=32
q=s.aFH()
r=A.eD(u,t,t)
q.$flags&2&&C.A(q)
q[0]=16843009*r},
dxF(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.S(d.a,d.d+(w-32))+J.S(d.a,d.d+(-1+w*32))
x=D.c.U(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.Dh(v,u,u+4,x)}},
cRs(d,e){var x,w,v,u,t,s=255-J.S(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.S(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.cMu()[v+J.S(d.a,d.d+(-32+u))]
J.dD(d.a,d.d+(x+u),t)}x+=32}},
dxN(d){A.cRs(d,4)},
dxO(d){A.cRs(d,8)},
dxM(d){A.cRs(d,16)},
dxL(d){var x,w=J.S(d.a,d.d+-1),v=J.S(d.a,d.d+31),u=J.S(d.a,d.d+63),t=J.S(d.a,d.d+95),s=J.S(d.a,d.d+-33),r=J.S(d.a,d.d+-32),q=J.S(d.a,d.d+-31),p=J.S(d.a,d.d+-30),o=J.S(d.a,d.d+-29)
d.j(0,96,A.eD(v,u,t))
x=A.eD(w,v,u)
d.j(0,97,x)
d.j(0,64,x)
x=A.eD(s,w,v)
d.j(0,98,x)
d.j(0,65,x)
d.j(0,32,x)
x=A.eD(r,s,w)
d.j(0,99,x)
d.j(0,66,x)
d.j(0,33,x)
d.j(0,0,x)
x=A.eD(q,r,s)
d.j(0,67,x)
d.j(0,34,x)
d.j(0,1,x)
x=A.eD(p,q,r)
d.j(0,35,x)
d.j(0,2,x)
d.j(0,3,A.eD(o,p,q))},
dxK(d){var x,w=J.S(d.a,d.d+-32),v=J.S(d.a,d.d+-31),u=J.S(d.a,d.d+-30),t=J.S(d.a,d.d+-29),s=J.S(d.a,d.d+-28),r=J.S(d.a,d.d+-27),q=J.S(d.a,d.d+-26),p=J.S(d.a,d.d+-25)
d.j(0,0,A.eD(w,v,u))
x=A.eD(v,u,t)
d.j(0,32,x)
d.j(0,1,x)
x=A.eD(u,t,s)
d.j(0,64,x)
d.j(0,33,x)
d.j(0,2,x)
x=A.eD(t,s,r)
d.j(0,96,x)
d.j(0,65,x)
d.j(0,34,x)
d.j(0,3,x)
x=A.eD(s,r,q)
d.j(0,97,x)
d.j(0,66,x)
d.j(0,35,x)
x=A.eD(r,q,p)
d.j(0,98,x)
d.j(0,67,x)
d.j(0,99,A.eD(q,p,p))},
dxR(d){var x=J.S(d.a,d.d+-1),w=J.S(d.a,d.d+31),v=J.S(d.a,d.d+63),u=J.S(d.a,d.d+-33),t=J.S(d.a,d.d+-32),s=J.S(d.a,d.d+-31),r=J.S(d.a,d.d+-30),q=J.S(d.a,d.d+-29),p=D.c.nK(D.c.U(u+t+1,1),32)
d.j(0,65,p)
d.j(0,0,p)
p=D.c.nK(D.c.U(t+s+1,1),32)
d.j(0,66,p)
d.j(0,1,p)
p=D.c.nK(D.c.U(s+r+1,1),32)
d.j(0,67,p)
d.j(0,2,p)
d.j(0,3,D.c.nK(D.c.U(r+q+1,1),32))
d.j(0,96,A.eD(v,w,x))
d.j(0,64,A.eD(w,x,u))
p=A.eD(x,u,t)
d.j(0,97,p)
d.j(0,32,p)
p=A.eD(u,t,s)
d.j(0,98,p)
d.j(0,33,p)
p=A.eD(t,s,r)
d.j(0,99,p)
d.j(0,34,p)
d.j(0,35,A.eD(s,r,q))},
dxQ(d){var x,w=J.S(d.a,d.d+-32),v=J.S(d.a,d.d+-31),u=J.S(d.a,d.d+-30),t=J.S(d.a,d.d+-29),s=J.S(d.a,d.d+-28),r=J.S(d.a,d.d+-27),q=J.S(d.a,d.d+-26),p=J.S(d.a,d.d+-25)
d.j(0,0,D.c.nK(D.c.U(w+v+1,1),32))
x=D.c.nK(D.c.U(v+u+1,1),32)
d.j(0,64,x)
d.j(0,1,x)
x=D.c.nK(D.c.U(u+t+1,1),32)
d.j(0,65,x)
d.j(0,2,x)
x=D.c.nK(D.c.U(t+s+1,1),32)
d.j(0,66,x)
d.j(0,3,x)
d.j(0,32,A.eD(w,v,u))
x=A.eD(v,u,t)
d.j(0,96,x)
d.j(0,33,x)
x=A.eD(u,t,s)
d.j(0,97,x)
d.j(0,34,x)
x=A.eD(t,s,r)
d.j(0,98,x)
d.j(0,35,x)
d.j(0,67,A.eD(s,r,q))
d.j(0,99,A.eD(r,q,p))},
dxI(d){var x,w=J.S(d.a,d.d+-1),v=J.S(d.a,d.d+31),u=J.S(d.a,d.d+63),t=J.S(d.a,d.d+95)
d.j(0,0,D.c.nK(D.c.U(w+v+1,1),32))
x=D.c.nK(D.c.U(v+u+1,1),32)
d.j(0,32,x)
d.j(0,2,x)
x=D.c.nK(D.c.U(u+t+1,1),32)
d.j(0,64,x)
d.j(0,34,x)
d.j(0,1,A.eD(w,v,u))
x=A.eD(v,u,t)
d.j(0,33,x)
d.j(0,3,x)
x=A.eD(u,t,t)
d.j(0,65,x)
d.j(0,35,x)
d.j(0,99,t)
d.j(0,98,t)
d.j(0,97,t)
d.j(0,96,t)
d.j(0,66,t)
d.j(0,67,t)},
dxG(d){var x=J.S(d.a,d.d+-1),w=J.S(d.a,d.d+31),v=J.S(d.a,d.d+63),u=J.S(d.a,d.d+95),t=J.S(d.a,d.d+-33),s=J.S(d.a,d.d+-32),r=J.S(d.a,d.d+-31),q=J.S(d.a,d.d+-30),p=D.c.nK(D.c.U(x+t+1,1),32)
d.j(0,34,p)
d.j(0,0,p)
p=D.c.nK(D.c.U(w+x+1,1),32)
d.j(0,66,p)
d.j(0,32,p)
p=D.c.nK(D.c.U(v+w+1,1),32)
d.j(0,98,p)
d.j(0,64,p)
d.j(0,96,D.c.nK(D.c.U(u+v+1,1),32))
d.j(0,3,A.eD(s,r,q))
d.j(0,2,A.eD(t,s,r))
p=A.eD(x,t,s)
d.j(0,35,p)
d.j(0,1,p)
p=A.eD(w,x,t)
d.j(0,67,p)
d.j(0,33,p)
p=A.eD(v,w,x)
d.j(0,99,p)
d.j(0,65,p)
d.j(0,97,A.eD(u,v,w))},
dy1(d){var x
for(x=0;x<16;++x)d.T9(x*32,16,d,-32)},
dy_(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.S(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.Dh(u,t,t+16,v)
x+=32}},
bNb(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.Dh(w,v,v+16,d)}},
dxS(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.S(d.a,d.d+(-1+w*32))+J.S(d.a,d.d+(w-32))
A.bNb(D.c.U(x,5),d)},
dxU(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.S(d.a,d.d+(-1+w*32))
A.bNb(D.c.U(x,4),d)},
dxT(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.S(d.a,d.d+(w-32))
A.bNb(D.c.U(x,4),d)},
dxV(d){A.bNb(128,d)},
dy2(d){var x
for(x=0;x<8;++x)d.T9(x*32,8,d,-32)},
dy0(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.S(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.Dh(u,t,t+8,v)
x+=32}},
bNc(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.Dh(w,v,v+8,d)}},
dxW(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.S(d.a,d.d+(w-32))+J.S(d.a,d.d+(-1+w*32))
A.bNc(D.c.U(x,4),d)},
dxX(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.S(d.a,d.d+(w-32))
A.bNc(D.c.U(x,3),d)},
dxY(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.S(d.a,d.d+(-1+w*32))
A.bNc(D.c.U(x,3),d)},
dxZ(d){A.bNc(128,d)},
bN8(d,e){return D.c.U(d*e+1073741824,16)-16384},
bN9(d,e,f,g,h){var x=e+f+g*32
d.j(0,x,A.dxE(J.S(d.a,d.d+x)+(D.c.U(h+65536,3)-8192)))},
bNa(d,e,f,g,h){A.bN9(d,0,0,e,f+g)
A.bN9(d,0,1,e,f+h)
A.bN9(d,0,2,e,f-h)
A.bN9(d,0,3,e,f-g)},
dxJ(){var x,w,v,u
if(!$.d69){for(x=-255;x<=255;++x){w=$.cVq()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.A(w)
w[v]=u
u=$.cVr()
w=D.c.U(w[v],1)
u.$flags&2&&C.A(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cVs()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.A(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cVt()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.A(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.cMu()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.A(w)
w[255+x]=v}$.d69=!0}},
dxE(d){var x
if((d&-256)>>>0===0)x=d
else x=d<0?0:255
return x},
bN6:function bN6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dxD(){var x,w=J.l4(3,y.p)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.abm(w)},
dyi(){var x,w,v,u,t=new Uint8Array(3),s=J.l4(4,y.B)
for(x=y.V,w=0;w<4;++w){v=J.l4(8,x)
for(u=0;u<8;++u)v[u]=A.dxD()
s[w]=v}D.p.ds(t,0,3,255)
return new A.bNh(t,s)},
bNd:function bNd(){this.d=$},
bNg:function bNg(){this.b=null},
bNi:function bNi(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
abm:function abm(d){this.a=d},
bNh:function bNh(d,e){this.a=d
this.b=e},
bN7:function bN7(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
GD:function GD(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
aBU:function aBU(){this.b=this.a=0},
aBW:function aBW(d,e,f){this.a=d
this.b=e
this.c=f},
aBV:function aBV(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
aBX:function aBX(d,e,f){this.a=d
this.b=e
this.c=f},
cRt(d,e){var x,w=C.a([],y.A),v=C.a([],y.F),u=new Uint32Array(2),t=new A.aBS(d,u)
u=t.e=J.d0(D.bk.ga9(u),0,null)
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
return new A.abo(t,e,w,v)},
GE(d,e){return D.c.U(d+D.c.cc(1,e)-1,e)},
abo:function abo(d,e,f,g){var _=this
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
au8:function au8(d,e,f,g){var _=this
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
aBS:function aBS(d,e){var _=this
_.a=0
_.b=!0
_.c=d
_.d=e
_.e=$},
bNe:function bNe(d,e){this.a=d
this.b=e},
Ch(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
No(d){if(d<0)return 0
if(d>255)return 255
return d},
bNf(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
dy3(d,e,f){return 4278190080},
dy4(d,e,f){return d},
dy9(d,e,f){return e[f]},
dya(d,e,f){return e[f+1]},
dyb(d,e,f){return e[f-1]},
dyc(d,e,f){var x=e[f]
return A.Ch(A.Ch(d,e[f+1]),x)},
dyd(d,e,f){return A.Ch(d,e[f-1])},
dye(d,e,f){return A.Ch(d,e[f])},
dyf(d,e,f){return A.Ch(e[f-1],e[f])},
dyg(d,e,f){return A.Ch(e[f],e[f+1])},
dy5(d,e,f){var x=e[f-1],w=e[f],v=e[f+1]
return A.Ch(A.Ch(d,x),A.Ch(w,v))},
dy6(d,e,f){var x=e[f],w=e[f-1]
return A.bNf(x>>>24,d>>>24,w>>>24)+A.bNf(x>>>16&255,d>>>16&255,w>>>16&255)+A.bNf(x>>>8&255,d>>>8&255,w>>>8&255)+A.bNf(x&255,d&255,w&255)<=0?x:d},
dy7(d,e,f){var x=e[f],w=e[f-1]
return(A.No((d>>>24)+(x>>>24)-(w>>>24))<<24|A.No((d>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.No((d>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.No((d&255)+(x&255)-(w&255)))>>>0},
dy8(d,e,f){var x,w,v,u=e[f],t=e[f-1],s=A.Ch(d,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.No(u+D.c.ac(u-(t>>>24),2))<<24|A.No(x+D.c.ac(x-(t>>>16&255),2))<<16|A.No(w+D.c.ac(w-(t>>>8&255),2))<<8|A.No(v+D.c.ac(v-(t&255),2)))>>>0},
Nn:function Nn(d,e){this.a=d
this.b=e},
aBT:function aBT(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bPd:function bPd(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
abC:function abC(){},
au9:function au9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=_.f=$
_.w=1
_.y=_.x=$},
cOU(d){var x,w=J.hF(d,y.R)
for(x=0;x<d;++x)w[x]=new A.ata()
return new A.a3X(w,0)},
doV(){var x,w,v=J.l4(5,y.O)
for(x=0;x<5;++x)v[x]=A.cOU(0)
w=J.l4(64,y.u)
for(x=0;x<64;++x)w[x]=new A.atb()
return new A.a3L(v,w)},
ata:function ata(){this.b=this.a=0},
atb:function atb(){this.b=this.a=0},
a3X:function a3X(d,e){this.a=d
this.b=e},
a3L:function a3L(d,e){var _=this
_.a=d
_.b=!1
_.c=0
_.e=_.d=!1
_.f=e},
a3Y:function a3Y(){var _=this
_.b=_.a=null
_.e=_.d=0},
atc:function atc(d){this.a=d
this.b=null},
WP:function WP(d,e){this.a=d
this.b=e},
WQ:function WQ(d,e){var _=this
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
aua:function aua(d,e){var _=this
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
bPe:function bPe(d){this.a=null
this.b=d
this.c=null},
bPh:function bPh(d,e){this.a=d
this.b=e},
bPf:function bPf(d,e){this.a=d
this.b=e},
bPg:function bPg(d,e,f){this.a=d
this.b=e
this.c=f},
das(d,e){var x
if(e===D.qt)x=A.qO(d)>0
else x=d.gcs()===D.am&&!d.gz2()
return x},
dbP(d,e){return e>=5&&e<=8?d.gaW():d.gc0()},
dbO(d,e){return e>=5&&e<=8?d.gc0():d.gaW()},
dMh(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.das(d,f))return!1
x=d.bT()
w=A.qO(d)
v=new A.ceD(x,w,A.dbP(d,o),A.dbO(d,o))
v.bAG(d,o)
u=e.bT()
t=e.a.gjS()
if(f===D.qt){if(A.qO(e)!==w)return!1
A.dFR(v,u,t,g,h,i,j,m,n)
return!0}if(e.gcs()!==D.am||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.dFQ(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.dFO(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.dFP(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
dFR(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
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
dFQ(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=D.e.H(w)
h[x]=w-v
u=d.f
u===$&&C.d()
j[x]=v*u
i[x]=D.c.aF(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=D.e.H(r)
p=D.c.aF(q+1,0,k)
o=d.e
o===$&&C.d()
n=d.r
n===$&&C.d()
A.dEM(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
dEM(d,e,f,g,h,i,j,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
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
v=D.e.H(n+p*(m-n+a3*(n+d[q+o]-l-m))+a3*(l-n))
x&2&&C.A(g)
g[h]=v}}},
dFO(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=D.e.H(x*b1)
v=x+1
u=D.e.H(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}t=new Int32Array(a1)
for(s=a5.$flags|0,r=a4.a,q=a7*a1,p=0;p<b0;p=n){o=D.e.H(p*b2)
n=p+1
m=D.e.H(n*b2)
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
A.dGu(r,g+h*f+w*e,i,e,a1,t)}d=1/(k*i)
for(j=0;j<a1;++j,l=a0){a0=l+1
i=D.e.H(t[j]*d)
s&2&&C.A(a5)
a5[l]=i}}}},
dGu(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&C.A(i)
i[v]=u+t}},
dFP(b4,b5,b6,b7,b8,b9,c0,c1,c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=b4.b,a9=b4.a,b0=b9*4,b1=new Int32Array(b0),b2=new Uint8Array(b0),b3=new Float64Array(b9)
for(b0=b4.f,x=b4.c,w=0;w<b9;++w){v=w*c1
u=D.e.H(v)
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
i=D.e.H(j)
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
m[a0]=A.d8y(a3,a9[n[a5]+a4],a9[n[a5+1]+a4],a9[n[a5+2]+a4],a9[n[a5+3]+a4])}a6=A.d8y(h,m[0],m[1],m[2],m[3])
a7=f+1
if(a6<0)e=0
else e=a6>255?255:D.e.H(a6)
b0&2&&C.A(b5)
b5[f]=e}}}},
d8y(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
ceD:function ceD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
cED(e8,e9,f0,f1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=null,e6="ifd0",e7={}
e7.a=f0
if(e8.gz2())e7.a=D.qt
x=1
if(e8.guo().h(0,e6).a.R(274)&&e8.guo().h(0,e6).ghL()!==1){w=e8.guo().h(0,e6).ghL()
w.toString
if(w>=2&&w<=8&&D.b.cV(e8.ghZ(),new A.cEE(e7)))x=w
else e8=A.cDH(e8)}v=A.dbP(e8,x)
u=A.dbO(e8,x)
if(e9<=0)e9=D.e.ar(f1*(u/v))
if(f1<=0)f1=D.e.ar(e9*(v/u))
if(f1===v&&e9===u)return x===1?C.tG(e8,!1,!1):A.cDH(e8)
t=new Int32Array(f1)
for(s=0;s<f1;++s)t[s]=D.c.dC(s*v,f1)
r=new Int32Array(e9)
for(q=0;q<e9;++q)r[q]=D.c.dC(q*u,e9)
p=e8.ghZ().length
for(w=x>=5,o=y.g,n=x<=8,m=e5,l=0;l<p;++l){k=e8.x
j=(k===$?e8.x=C.a([],o):k)[l]
i=A.a42(j,e9,!0,f1)
h=m==null
if(!h)m.qb(i)
if(h)m=i
h=w&&n
g=j.a
if(h){h=g==null?e5:g.a
if(h==null)h=0}else{h=g==null?e5:g.b
if(h==null)h=0}f=h/e9
if(w&&n){h=g==null?e5:g.b
if(h==null)h=0}else{h=g==null?e5:g.a
if(h==null)h=0}e=h/f1
if(A.dMh(j,i,e7.a,0,0,f1,e9,e,f,t,r,x))continue
h=e7.a
if(h===D.vx){d=j.iv(0,0)
for(q=0;q<e9;q=a1){a0=D.e.H(q*f)
a1=q+1
a2=D.e.H(a1*f)
if(a2===a0)++a2
for(s=0;s<f1;s=a4){a3=D.e.H(s*e)
a4=s+1
a5=D.e.H(a4*e)
if(a5===a3)++a5
for(a6=a0,a7=0,a8=0,a9=0,b0=0,b1=0;a6<a2;++a6)for(b2=a3;b2<a5;++b2,++b1){h=j.a
if(h!=null)h.d6(b2,a6,d)
a7+=d.gaE()
a8+=d.gaO()
a9+=d.gaN()
b0+=d.gaL()}b3=1/b1
h=i.a
if(h!=null)h.j0(s,q,a7*b3,a8*b3,a9*b3,b0*b3)}}}else if(h===D.qt){h=j.a
if((h==null?e5:h.ge5())!=null)for(q=0;q<e9;++q){b4=r[q]
for(s=0;s<f1;++s){h=t[s]
g=j.a
h=g==null?e5:D.e.H(g.nP(h,b4).gcX())
if(h==null)h=0
g=i.a
if(g!=null)g.mh(s,q,h)}}else{d=j.iv(0,0)
for(q=0;q<e9;++q){a6=r[q]
for(s=0;s<f1;++s){h=t[s]
g=j.a
if(g!=null)g.d6(h,a6,d)
h=d.gaE()
g=d.gaO()
b5=d.gaN()
b6=d.gaL()
b7=i.a
if(b7!=null)b7.j0(s,q,h,g,b5,b6)}}}}else if(h===D.azb){b8=j.iv(0,0)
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
c5=D.e.H(c4)
c6=c4-c5
c7=D.c.aF(c5+1,0,c3)
for(s=0;s<f1;++s){c8=s*e
c9=D.e.H(c8)
d0=c8-c9
d1=D.c.aF(c9+1,0,c2)
h=j.a
if(h!=null)h.d6(c9,c5,b8)
h=j.a
if(h!=null)h.d6(c9,c7,b9)
h=j.a
if(h!=null)h.d6(d1,c5,c0)
h=j.a
if(h!=null)h.d6(d1,c7,c1)
h=b8.gaE()
g=c0.gaE()
b5=b9.gaE()
b6=c1.gaE()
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
if(e3!=null)e3.j0(s,q,h+d0*(g-h+c6*(h+b6-b5-g))+c6*(b5-h),b7+d0*(d2-b7+c6*(b7+d4-d3-d2))+c6*(d3-b7),d5+d0*(d6-d5+c6*(d5+d8-d7-d6))+c6*(d7-d5),d9+d0*(e0-d9+c6*(d9+e2-e1-e0))+c6*(e1-d9))}}}else for(q=0;q<e9;++q){e4=q*f
for(s=0;s<f1;++s)i.Ew(s,q,j.aW6(s*e,e4,e7.a))}}if(x!==1)m.guo().h(0,e6).shL(e5)
m.toString
return m},
cEE:function cEE(d){this.a=d},
dJo(d,e){switch(e.a){case 0:A.cFU(d)
break
case 1:A.db_(d)
break
case 2:A.dJr(d)
break}return d},
db_(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.ghZ().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=C.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=D.c.ac(q,2)
if(!s){o=J.dE(t.ga9(t))
if(o==null){t=u.a
t=t==null?d:t.ga9(t)
if(t==null)t=D.p.ga9(new Uint8Array(0))
o=J.dE(t)}n=u.a.gjS()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
D.p.c1(m,0,n,o,j)
D.p.c1(o,j,j+n,o,i)
D.p.dm(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.ge5())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.d6(h,k,d)
if(g==null)g=new C.ft()
t=u.a
f=t==null?d:t.d6(h,l,d)
if(f==null)f=new C.ft()
e=g.gcX()
g.scX(f.gcX())
f.scX(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.d6(h,k,d)
if(g==null)g=new C.ft()
t=u.a
f=t==null?d:t.d6(h,l,d)
if(f==null)f=new C.ft()
e=g.gaE()
g.saE(f.gaE())
f.saE(e)
e=g.gaO()
g.saO(f.gaO())
f.saO(e)
e=g.gaN()
g.saN(f.gaN())
f.saN(e)
e=g.gaL()
g.saL(f.gaL())
f.saL(e)}}return a1},
cFU(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.ghZ().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=C.a([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=D.c.ac(r,2)
o=A.qO(u)
if(o>0){t=u.a
n=t==null?e:J.dE(t.ga9(t))
if(n==null){t=u.a
t=t==null?e:t.ga9(t)
if(t==null)t=D.p.ga9(new Uint8Array(0))
n=J.dE(t)}m=u.a.gjS()
for(l=0;l<q;++l)A.dcj(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.ge5())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.d6(i,l,e)
if(h==null)h=new C.ft()
t=u.a
g=t==null?e:t.d6(j,l,e)
if(g==null)g=new C.ft()
f=h.gcX()
h.scX(g.gcX())
g.scX(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.d6(i,l,e)
if(h==null)h=new C.ft()
t=u.a
g=t==null?e:t.d6(j,l,e)
if(g==null)g=new C.ft()
f=h.gaE()
h.saE(g.gaE())
g.saE(f)
f=h.gaO()
h.saO(g.gaO())
g.saO(f)
f=h.gaN()
h.saN(g.gaN())
g.saN(f)
f=h.gaL()
h.saL(g.gaL())
g.saL(f)}}return a0},
dJr(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.ghZ().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=C.a([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.qO(u)
if(p>0){t=u.a
t=t==null?f:J.dE(t.ga9(t))
if(t==null){t=u.a
t=t==null?f:t.ga9(t)
if(t==null)t=D.p.ga9(new Uint8Array(0))
t=J.dE(t)}A.dcj(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.ge5())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?D.c.ac(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.d6(j,m,f)
if(i==null)i=new C.ft()
t=u.a
h=t==null?f:t.d6(k,o,f)
if(h==null)h=new C.ft()
g=i.gcX()
i.scX(h.gcX())
h.scX(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?D.c.ac(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.d6(j,m,f)
if(i==null)i=new C.ft()
t=u.a
h=t==null?f:t.d6(k,o,f)
if(h==null)h=new C.ft()
g=i.gaE()
i.saE(h.gaE())
h.saE(g)
g=i.gaO()
i.saO(h.gaO())
h.saO(g)
g=i.gaN()
i.saN(h.gaN())
h.saN(g)
g=i.gaL()
i.saL(h.gaL())
h.saL(g)}}}return d},
bah:function bah(d,e){this.a=d
this.b=e},
a6a(d,e){return new A.bs4(d,new Uint8Array(e))},
bs4:function bs4(d,e){this.a=0
this.b=d
this.c=e},
cTi(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc0()
if(k==null)k=e.gaW()
if(h==null)h=d.gc0()<e.gc0()?d.gc0():e.gc0()
if(g==null)g=d.gaW()<e.gaW()?d.gaW():e.gaW()
x=f===B.tC
if(!x&&d.gz2())d=d.bfn(d.gqC())
w=k/g
v=l/h
u=y.q
t=J.l4(g,u)
for(s=0;s<g;++s)t[s]=n+D.e.H(s*w)
r=J.l4(h,u)
for(q=0;q<h;++q)r[q]=m+D.e.H(q*v)
if(x)A.dDc(e,d,i,j,h,g,r,t,null,D.N_)
else A.dCE(e,d,i,j,h,g,r,t,f,!1,null,D.N_)
return d},
dDc(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a2.gc0(),d=a2.gaW(),a0=A.qO(a1)
if(a0>0&&A.qO(a2)===a0&&a1.gcs()===a2.gcs()&&a1.gz2()===a2.gz2()&&a3>=0&&a4>=0){x=a1.bT()
w=a2.bT()
v=a1.a.gjS()
u=a2.a.gjS()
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
a2.Ew(g,h,i)}},
dCE(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.d6(t,s,x)
if(x==null)x=new C.ft()
A.dIU(e,f+u,v,x,l,!1,n,o)}},
dIU(a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
if(!a6.bj1(a7,a8))return a6
if(b0===B.tC||a6.gz2())if(a6.bj1(a7,a8)){a6.nP(a7,a8).fv(a9)
return a6}x=a9.ghr()
w=a9.ghd()
v=a9.ghi()
u=a9.gt(a9)<4?1:a9.gey()
if(u===0)return a6
t=a6.nP(a7,a8)
s=t.ghr()
r=t.ghd()
q=t.ghi()
p=t.gey()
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
m=D.e.aF(u,0.01,1)
n=u<0
i=n?0:1
h=D.e.aF(x/m*i,0,0.99)
i=D.e.aF(u,0.01,1)
m=n?0:1
g=D.e.aF(w/i*m,0,0.99)
m=D.e.aF(u,0.01,1)
n=n?0:1
f=D.e.aF(v/m*n,0,0.99)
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
t.shr((x*u+s*p*a3)*a5)
t.shd((w*u+r*p*a3)*a5)
t.shi((v*u+q*p*a3)*a5)
t.sey(a4)
return a6},
daY(d,e,f,g,h,i,j){var x,w=D.e.aF(Math.min(g,h),0,d.gc0()-1),v=D.e.aF(Math.min(i,j),0,d.gaW()-1),u=D.e.aF(Math.max(g,h),0,d.gc0()-1),t=D.e.aF(Math.max(i,j),0,d.gaW()-1),s=d.a.qS(0,w,v,u-w+1,t-v+1)
for(x=s.a;s.l();)x.fv(f)
return d},
cOw(d){var x=new C.Jk(C.r(y.N,y.P))
x.bi(d)
return x},
dnT(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.a2X(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.a2X(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.a2X(f,d,v)
a1=v[0]
u&2&&C.A(a4)
a4[j]=a1
a4[i]=v[1]
A.a2X(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.a2Y(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.a2Y(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.a2Y(f,d,v)
a1=v[0]
u&2&&C.A(a4)
a4[j]=a1
a4[i]=v[1]
A.a2Y(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.a2X(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.A(a4)
a4[h]=a1}else{A.a2Y(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.A(a4)
a4[h]=a1}u&2&&C.A(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.a2X(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.A(a4)
a4[i]=n}else{A.a2Y(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.A(a4)
a4[i]=n}u&2&&C.A(a4)
a4[j]=f}}w=x>>>1}},
a2X(d,e,f){var x,w,v,u,t=$.oM()
t.$flags&2&&C.A(t)
t[0]=d
x=$.pI()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.c.U(v,1)
f[0]=u
f[1]=u-v},
a2Y(d,e,f){var x=d-D.c.U(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
dJn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=268435456,j=C.cPe()
if(j.lw(d))return j
x=A.d2w(l)
if(x.lw(d))return x
w=new A.bck(k)
if(w.lw(d))return w
v=new A.bPe(k)
if(v.lw(d))return v
u=new A.bKP(k)
if(u.bb5(C.db(d,!1,l,0),!0)!=null)return u
t=new A.bv4(k)
if(t.lw(d))return t
if(A.dnS(d))return new A.b9o(k)
s=A.dkM(!1,l)
if(s.lw(d))return s
r=C.tL(l,y.N)
q=new A.btw(r,k)
if(q.lw(d))return q
p=new A.bKE(k)
o=C.db(d,!1,l,0)
r=p.a=new A.aBf(B.Cu)
r.bi(o)
if(r.bjq())return p
n=new A.ben(k)
if(n.lw(d))return n
m=new A.bvy(k)
if(m.lw(d))return m
return l},
daQ(d){var x=A.dJn(d)
return x==null?null:x.pl(d,null)},
amB(d,e){return(d&65535)*e+((d>>>16)*e&65535)*65536>>>0},
dyH(d,e,f,g,h,i){A.dyE(i,d,e,f,g,h,!0,i)},
dyI(d,e,f,g,h,i){A.dyF(i,d,e,f,g,h,!0,i)},
dyG(d,e,f,g,h,i){A.dyD(i,d,e,f,g,h,!0,i)},
WO(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.S(d.a,d.d+x)
v=J.S(e.a,e.d+x)
J.dD(f.a,f.d+x,w+v)}},
dyE(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=C.db(d,!1,v,u),r=C.db(k,!1,v,u),q=A.dl(r,v,0)
if(h===0){r.j(0,0,J.S(s.a,s.d))
A.WO(A.dl(s,v,1),q,A.dl(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.WO(s,A.dl(q,v,x),r,1,!0)
A.WO(A.dl(s,v,1),q,A.dl(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
dyF(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=C.db(d,!1,x,w),t=C.db(k,!1,x,w),s=A.dl(t,x,0)
if(h===0){t.j(0,0,J.S(u.a,u.d))
A.WO(A.dl(u,x,1),s,A.dl(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
while(h<v){A.WO(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
dyD(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=C.db(d,!1,s,r),o=C.db(k,!1,s,r),n=A.dl(o,s,0)
if(h===0){o.j(0,0,J.S(p.a,p.d))
A.WO(A.dl(p,s,1),n,A.dl(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.WO(p,A.dl(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.S(n.a,n.d+(w-1))+J.S(n.a,n.d+v)-J.S(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.S(p.a,p.d+w)
J.dD(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
a42(d,e,f,g){var x,w,v,u,t=null,s=d.e
s=s==null?t:C.a2S(s)
x=d.c
x=x==null?t:C.d_H(x)
w=d.w
v=d.r
u=d.f
u=u==null?t:new C.v6(new Uint8Array(C.bp(u.a)))
w=new C.mf(t,x,s,u,v,w,d.y,d.z)
w.bA6(d,e,f,g)
return w},
d_Y(d,e,f,g,h){var x=null,w=new C.mf(x,x,x,x,0,D.bP,0,0)
w.bA5(x,d,0,x,D.am,0,0,D.bP,e,x,0,f,g,x,D.am,x,x,h,!1)
return w},
qO(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.grs()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=D.c.U(w,3)
return u.gjS()===d.gc0()*v?v:0},
dN1(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&C.A(d)
d[v]=s
d[t]=u}},
dcj(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.dN1(d,w,x,g)},
cDH(d){var x,w="ifd0"
if(!d.guo().h(0,w).a.R(274)||d.guo().h(0,w).ghL()===1)return C.tG(d,!1,!1)
switch(d.guo().h(0,w).ghL()){case 2:x=A.cFU(C.tG(d,!1,!1))
break
case 3:x=A.dJo(C.tG(d,!1,!1),B.av7)
break
case 4:x=A.db_(C.tG(d,!1,!1))
break
case 5:x=A.cFU(A.cEF(d,90))
break
case 6:x=A.cEF(d,90)
break
case 7:x=A.cFU(A.cEF(d,-90))
break
case 8:x=A.cEF(d,-90)
break
default:x=C.tG(d,!1,!1)
break}x.e=C.a2S(d.guo())
x.guo().h(0,w).shL(null)
return x},
daB(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
a2=D.c.H(D.c.aF(a2,0,d.gc0()-1))
a3=D.c.H(D.c.aF(a3,0,d.gaW()-1))
if(a2+a1>d.gc0())a1=d.gc0()-a2
if(a3+a0>d.gaW())a0=d.gaW()-a3
x=d.ghZ().length
for(w=y.g,v=e,u=0;u<x;++u){t=d.x
s=(t===$?d.x=C.a([],w):t)[u]
r=v==null
q=r?e:v.a5r()
if(q==null)q=A.a42(s,a0,!0,a1)
if(r)v=q
p=A.qO(s)
r=!1
if(p>0)if(A.qO(q)===p){r=q.a
r=r==null?e:r.gcs()
if(r==null)r=D.am
o=s.a
o=o==null?e:o.gcs()
r=r===(o==null?D.am:o)}if(r){r=s.a
n=r==null?e:J.dE(r.ga9(r))
if(n==null){r=s.a
r=r==null?e:r.ga9(r)
if(r==null)r=D.p.ga9(new Uint8Array(0))
n=J.dE(r)}r=q.a
m=r==null?e:J.dE(r.ga9(r))
if(m==null){r=q.a
r=r==null?e:r.ga9(r)
if(r==null)r=D.p.ga9(new Uint8Array(0))
m=J.dE(r)}l=s.a.gjS()
k=a1*p
for(r=a2*p,j=0;j<a0;j=i){i=j+1
D.p.c1(m,j*k,i*k,n,(a3+j)*l+r)}}else for(r=q.a,r=r.gJ(r);r.l();){h=r.gq()
o=h.glC()
g=h.gmd()
f=s.a
o=f==null?e:f.d6(a2+o,a3+g,e)
h.fv(o==null?new C.ft():o)}}v.toString
return v},
cEF(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=D.c.a0(b0,360)
a9.gz2()
if(D.c.a0(a8,90)===0)switch(D.c.ac(a8,90)){case 1:return A.dG5(a9)
case 2:return A.dG3(a9)
case 3:return A.dG4(a9)
default:return C.tG(a9,!1,!1)}x=a8*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a9.gc0()
t=a9.gc0()
s=a9.gaW()
r=a9.gaW()
q=0.5*a9.gc0()
p=0.5*a9.gaW()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a9.ghZ().length
for(u=y.g,l=a9.f,k=a7,j=0;j<m;++j){i=a9.x
h=(i===$?a9.x=C.a([],u):i)[j]
t=k==null
g=t?a7:k.a5r()
if(g==null){f=D.e.H(s)
g=A.a42(a9,D.e.H(r),!0,f)}if(t)k=g
e=h.f
if(e==null)e=l
if(e!=null){t=g.a
if(t!=null)t.oe(0,e)}for(t=g.a,t=t.gJ(t);t.l();){d=t.gq()
a0=d.glC()
a1=d.gmd()
f=a0-o
a2=a1-n
a3=q+f*w+a2*v
a4=p-f*v+a2*w
f=!1
if(a3>=0)if(a4>=0){a2=h.a
a5=a2==null
a6=a5?a7:a2.a
if(a3<(a6==null?0:a6)){f=a5?a7:a2.b
f=a4<(f==null?0:f)}}if(f)g.Ew(a0,a1,h.aW6(a3,a4,D.qt))}}k.toString
return k},
dG5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.ghZ(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,C.q)(x),++u){t=x[u]
s=v==null
r=s?g:v.a5r()
if(r==null){q=t.a
p=q==null
o=p?g:q.b
if(o==null)o=0
q=p?g:q.a
r=A.a42(t,q==null?0:q,!0,o)}if(s)v=r
s=t.a
s=s==null?g:s.b
n=(s==null?0:s)-1
m=A.qO(t)
if(m>0&&A.qO(r)===m){s=t.a
q=s==null
p=q?g:s.a
l=-(p==null?0:p)*m
k=q?g:J.dE(s.ga9(s))
if(k==null){s=t.a
s=s==null?g:s.ga9(s)
if(s==null)s=D.p.ga9(new Uint8Array(0))
k=J.dE(s)}s=r.a
j=s==null?g:J.dE(s.ga9(s))
if(j==null){s=r.a
s=s==null?g:s.ga9(s)
if(s==null)s=D.p.ga9(new Uint8Array(0))
j=J.dE(s)}i=0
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
A.cSx(k,(n*p+i)*m,l,j,i*o*m,s,m);++i}continue}i=0
for(;;){s=r.a
s=s==null?g:s.b
if(!(i<(s==null?0:s)))break
h=0
for(;;){s=r.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.d6(i,n-h,g)
r.Ew(h,i,s==null?new C.ft():s);++h}++i}}v.toString
return v},
dG3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.ghZ(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,C.q)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
s=v==null
n=s?h:v.a5r()
if(n==null)n=C.tG(t,!0,!0)
if(s)v=n
m=A.qO(t)
if(m>0&&A.qO(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.dE(s.ga9(s))
if(s==null){s=t.a
s=s==null?h:s.ga9(s)
if(s==null)s=D.p.ga9(new Uint8Array(0))
s=J.dE(s)}r=n.a
r=r==null?h:J.dE(r.ga9(r))
if(r==null){r=n.a
r=r==null?h:r.ga9(r)
if(r==null)r=D.p.ga9(new Uint8Array(0))
r=J.dE(r)}A.cSx(s,(k-1)*m,-m,r,0,k,m)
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
n.Ew(i,j,r==null?new C.ft():r);++i}++j}}v.toString
return v},
dG4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.ghZ(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,C.q)(x),++u){t=x[u]
s=d.a
s=s==null?g:s.a
r=(s==null?0:s)-1
s=v==null
q=s?g:v.a5r()
if(q==null){p=t.a
o=p==null
n=o?g:p.b
if(n==null)n=0
p=o?g:p.a
q=A.a42(t,p==null?0:p,!0,n)}if(s)v=q
m=A.qO(t)
s=!1
if(m>0)if(A.qO(q)===m){s=t.a
s=s==null?g:s.a
if(s==null)s=0
p=d.a
p=p==null?g:p.a
s=s===(p==null?0:p)}if(s){s=t.a
p=s==null
o=p?g:s.a
l=(o==null?0:o)*m
k=p?g:J.dE(s.ga9(s))
if(k==null){s=t.a
s=s==null?g:s.ga9(s)
if(s==null)s=D.p.ga9(new Uint8Array(0))
k=J.dE(s)}s=q.a
j=s==null?g:J.dE(s.ga9(s))
if(j==null){s=q.a
s=s==null?g:s.ga9(s)
if(s==null)s=D.p.ga9(new Uint8Array(0))
j=J.dE(s)}i=0
for(;;){s=q.a
p=s==null
o=p?g:s.b
if(!(i<(o==null?0:o)))break
o=p?g:s.a
if(o==null)o=0
s=p?g:s.a
if(s==null)s=0
A.cSx(k,(r-i)*m,l,j,i*o*m,s,m);++i}continue}i=0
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
q.Ew(h,i,p==null?new C.ft():p);++h}++i}}v.toString
return v},
cSx(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&C.A(g)
g[h]=t}},
cEG(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
daw(d,e,f,g,h){var x=1-g/255
h[0]=D.e.ar(255*(1-d/255)*x)
h[1]=D.e.ar(255*(1-e/255)*x)
h[2]=D.e.ar(255*(1-f/255)*x)},
dl(d,e,f){var x=d.a,w=d.d,v=J.aL(x),u=e==null?d.c:d.d+f+e
return new C.mh(x,d.b,Math.min(v,u),w+f,d.e)}},B,E
J=c[1]
C=c[0]
D=c[2]
A=a.updateHolder(c[7],A)
B=c[8]
E=c[22]
A.xn.prototype={
O(){return"ChannelOrder."+this.b}}
A.a1y.prototype={
dn(){return new A.a1y(this.a)},
gcs(){return D.am},
gt(d){return 4},
ge5(){return null},
h(d,e){var x
if(e>=0&&e<4){x=e<<3>>>0
x=D.c.fo((this.a&D.c.cc(255,x))>>>0,x)}else x=0
return x},
j(d,e,f){},
gcX(){return this.h(0,0)},
gaE(){return this.h(0,0)},
gaO(){return this.h(0,1)},
gaN(){return this.h(0,2)},
gaL(){return this.h(0,3)},
gey(){return this.gaL()/255},
giC(){return C.jz(this)},
gJ(d){return new C.hZ(this)},
m(d,e){var x,w,v=this
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gt(e)===v.gt(v)){x=e.gD(e)
w=C.O(v,C.z(v).i("G.E"))
x=x===C.aZ(w)}return x},
gD(d){var x=C.O(this,C.z(this).i("G.E"))
return C.aZ(x)},
$idF:1}
A.apP.prototype={
gaL(){return 255},
gey(){return 1},
gt(d){return 3}}
A.aoz.prototype={
O(){return"BlendMode."+this.b}}
A.Bi.prototype={
j8(d,e,f){var x,w=this.c+e*f
this.c=w
x=this.a
if(x>0&&w>x)throw C.o(C.bW("Animation frames exceed the maximum of "+x+" pixels"))}}
A.mT.prototype={
O(){return"BmpCompression."+this.b}}
A.b0P.prototype={}
A.A2.prototype={
aYK(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.DH||x===B.DI}else x=!0
if(x){x=q.as=d.Z()
w=A.cEG(x)
q.CW=w
v=D.c.dV(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.Z()
u=A.cEG(w)
q.cy=u
t=D.c.dV(w,u)
q.db=x?255/t:0
w=q.ax=d.Z()
u=A.cEG(w)
q.dx=u
s=D.c.dV(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.DI){o=q.ay=d.Z()
x=A.cEG(o)
q.fr=x
r=D.c.dV(o,x)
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
if(q.f<=8)q.csh(d)},
gagf(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.d()
x=x===0}else x=!1
else x=!0
return x},
gaW(){return Math.abs(this.c)},
csh(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.c.cc(1,s.f)
s.ch=new C.yk(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.S(d.a,d.d++)
v=J.S(d.a,d.d++)
u=J.S(d.a,d.d++)
t=J.S(d.a,d.d++)
s.ch.auJ(x,u,v,w,t)}},
cfR(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.b6()
for(v=7;v>=0;--v)e.$4(D.c.lG(w,v)&1,0,0,0)
return}else if(x===2){w=d.b6()
for(v=6;v>=0;v-=2)e.$4(D.c.lG(w,v)&2,0,0,0)}else if(x===4){w=d.b6()
e.$4(D.c.U(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.b6(),0,0,0)
return}}x=o.r
if(x===B.DH&&o.f===32){u=d.Z()
x=o.as
x===$&&C.d()
t=o.CW
t===$&&C.d()
t=D.c.dV((u&x)>>>0,t)
x=o.cx
x===$&&C.d()
s=D.e.H(t*x)
x=o.at
x===$&&C.d()
t=o.cy
t===$&&C.d()
t=D.c.dV((u&x)>>>0,t)
x=o.db
x===$&&C.d()
r=D.e.H(t*x)
x=o.ax
x===$&&C.d()
t=o.dx
t===$&&C.d()
t=D.c.dV((u&x)>>>0,t)
x=o.dy
x===$&&C.d()
q=D.e.H(t*x)
if(o.gagf())p=255
else{x=o.ay
x===$&&C.d()
t=o.fr
t===$&&C.d()
t=D.c.dV((u&x)>>>0,t)
x=o.fx
x===$&&C.d()
p=D.e.H(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.LY){q=d.b6()
r=d.b6()
s=d.b6()
p=d.b6()
return e.$4(s,r,q,o.gagf()?255:p)}else if(t===24){q=d.b6()
r=d.b6()
return e.$4(d.b6(),r,q,255)}else if(t===16){u=d.aa()
x=o.as
x===$&&C.d()
t=o.CW
t===$&&C.d()
t=D.c.dV((u&x)>>>0,t)
x=o.cx
x===$&&C.d()
s=D.e.H(t*x)
x=o.at
x===$&&C.d()
t=o.cy
t===$&&C.d()
t=D.c.dV((u&x)>>>0,t)
x=o.db
x===$&&C.d()
r=D.e.H(t*x)
x=o.ax
x===$&&C.d()
t=o.dx
t===$&&C.d()
t=D.c.dV((u&x)>>>0,t)
x=o.dy
x===$&&C.d()
q=D.e.H(t*x)
if(o.gagf())p=255
else{x=o.ay
x===$&&C.d()
t=o.fr
t===$&&C.d()
t=D.c.dV((u&x)>>>0,t)
x=o.fx
x===$&&C.d()
p=D.e.H(t*x)}return e.$4(s,r,q,p)}else throw C.o(C.bW("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gc0(){return this.b}}
A.aoC.prototype={
lw(d){var x,w
if(!A.cXU(C.db(d,!1,null,0))||d.length<18)return!1
x=C.db(d,!1,null,0)
x.d+=14
w=x.Z()
return w>=12&&w<=124},
jU(d){return C.h6(new A.b0O(this,d))},
bCJ(d){var x
if(!this.lw(d))return null
x=C.db(d,!1,null,0)
this.a=x
return this.b=A.dkN(x,null)},
il(d){return C.h6(new A.b0M(this,d))},
bCI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new C.mf(f,f,f,f,0,D.bP,0,0)
x=g.a
x===$&&C.d()
w=e.a.b
w===$&&C.d()
x.d=w
w=e.b
A.oG(w,e.gaW(),g.d,!1)
v=e.f
u=D.c.ac(w*v+31,32)*4
x=e.gaW()
t=g.a
if(u*x>t.c-t.d)throw C.o(C.bW("Truncated BMP data"))
x=g.c
if(x)s=4
else if(v===1||v===4||v===8)s=1
else{t=v===32?4:3
s=t}if(x)r=D.am
else if(v===1)r=D.fX
else{if(v===2)t=D.hw
else if(v===4)t=D.hx
else t=D.am
r=t}q=x?f:e.ch
p=C.hR(f,f,r,0,D.bP,e.gaW(),f,0,s,q,D.am,w,!1)
for(o=p.gaW()-1,x=e.c,w=1/x<0,t=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:t))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.hg(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.d6(0,m,f)
if(h==null)h=new C.ft()
while(n.a<i)e.cfR(k,new A.b0L(n,g,i,e,h))}return p},
pl(d,e){return C.h6(new A.b0N(this,d,e))},
bCH(d,e){var x=this.jU(d)
if(x==null||x.b<1||x.gaW()<1)return null
return this.il(0)}}
A.b5U.prototype={}
A.a1Y.prototype={}
A.b8w.prototype={}
A.arH.prototype={}
A.au0.prototype={
akY(){return this.w},
tp(d,e,f,g,h){throw C.o(C.bW("B44 compression not yet supported."))},
VK(d,e,f){return this.tp(d,e,f,null,null)},
k(d){return C.v(this.r)+" "+this.x}}
A.Jo.prototype={
O(){return"ExrChannelType."+this.b}}
A.Jn.prototype={
O(){return"ExrChannelName."+this.b}}
A.arI.prototype={
bzO(d){var x=this,w=d.aoG()
x.a=w
if(w.length===0)return
x.c=B.aFF[d.Z()]
d.b6()
d.d+=3
x.f=d.Z()
x.r=d.Z()
w=x.a
if(w==="R"){x.w=!0
x.b=B.auB}else if(w==="G"){x.w=!0
x.b=B.auC}else if(w==="B"){x.w=!0
x.b=B.auD}else if(w==="A"){x.w=!0
x.b=B.auE}else{x.w=!1
x.b=B.auF}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break}}}
A.vj.prototype={
O(){return"ExrCompressorType."+this.b}}
A.b9n.prototype={
tp(d,e,f,g,h){throw C.o(C.bW("Unsupported compression type"))},
VK(d,e,f){return this.tp(d,e,f,null,null)}}
A.bh6.prototype={}
A.arJ.prototype={}
A.b9s.prototype={
bzP(d,e){var x,w,v,u,t,s=this,r=C.db(d,!1,null,0)
if(r.Z()!==20000630)throw C.o(C.bW("File is not an OpenEXR image file."))
x=s.d=r.b6()
if(x!==2)throw C.o(C.bW("Cannot read version "+x+" image files."))
x=s.e=r.th()
if((x&4294967289)>>>0!==0)throw C.o(C.bW("The file format version number's flag field contains unrecognized flags."))
w=new A.Bi(e)
if((x&16)===0){v=s.c
u=A.d0p(v.length,(x&2)!==0,r,e)
if(u.w>0)v.push(u)}else for(x=s.c;;){u=A.d0p(x.length,(s.e&2)!==0,r,e)
v=u.w
if(v<=0)break
w.j8(0,v,u.x)
x.push(u)}x=s.c
v=x.length
if(v===0)throw C.o(C.bW("Error reading image header"))
for(t=0;t<x.length;x.length===v||(0,C.q)(x),++t)x[t].csf(r)
s.c_X(r)},
c_X(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.q)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.c0d(u,d)
else t.c08(u,d)}},
c0d(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
b3===$&&C.d()
x=(b3&16)!==0
b3=b4.b
b3.toString
w=b4.CW
v=b4.ay
u=A.dl(b5,b2,0)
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
if(x)if(u.Z()!==s)throw C.o(C.bW("Invalid Image Data"))
k=u.Z()
j=u.Z()
u.Z()
u.Z()
i=u.hg(u.Z())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.tp(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new C.mh(h,0,f,0,!1)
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
a8=$.fH
a9=(a8!=null?a8:C.hl())[h]
break
case 2:a9=e.aa()
break
case 0:a9=e.Z()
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
if(b1!=null)b1.ke(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
c08(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.d()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.dl(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.Z()!==3.141592653589793)throw C.o(C.bW("Invalid Image Data"))
n=t.Z()
m=$.hx()
m.$flags&2&&C.A(m)
m[0]=n
n=$.kR()
m[0]=t.Z()
l=t.hg(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.VK(l,0,p)
m=n.length
k=new C.mh(n,0,Math.min(m,m),0,!1)}else k=l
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
m=$.fH
a1=(m!=null?m:C.hl())[n]
break
case 2:a1=k.aa()
break
case 0:a1=k.Z()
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
if(a3!=null)a3.ke(a0,p,a1,0,0)}}}++h;++p}}},
gc0(){return this.a},
gaW(){return this.b}}
A.a2W.prototype={
bzQ(b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=C.r(y.N,y.v)
for(x=a9.e,w=y.t,v=a9.c,u=D.im;;){t=b4.aoG()
if(t.length===0)break
s=b4.aoG()
r=b4.Z()
q=b4.hg(r)
b4.d=b4.d+(q.c-q.d)
x.j(0,t,new A.arH(s,r))
switch(t){case"channels":for(;;){p=new A.arI()
p.bzO(q)
o=p.a
o===$&&C.d()
if(o.length===0)break
n=p.w
n===$&&C.d()
if(n){++a9.d
o=p.c
o===$&&C.d()
if(o===B.P4)u=D.im
else u=o===B.P5?D.j9:D.k5}else{n=p.c
n===$&&C.d()
b1.j(0,o,n)}v.push(p)}break
case"chromaticities":o=new Float32Array(8)
a9.at=o
n=q.Z()
m=$.hx()
m.$flags&2&&C.A(m)
m[0]=n
n=$.HS()
o[0]=n[0]
o=a9.at
m[0]=q.Z()
l=n[0]
o.$flags&2&&C.A(o)
o[1]=l
l=a9.at
m[0]=q.Z()
o=n[0]
l.$flags&2&&C.A(l)
l[2]=o
o=a9.at
m[0]=q.Z()
l=n[0]
o.$flags&2&&C.A(o)
o[3]=l
l=a9.at
m[0]=q.Z()
o=n[0]
l.$flags&2&&C.A(l)
l[4]=o
o=a9.at
m[0]=q.Z()
l=n[0]
o.$flags&2&&C.A(o)
o[5]=l
l=a9.at
m[0]=q.Z()
o=n[0]
l.$flags&2&&C.A(l)
l[6]=o
o=a9.at
m[0]=q.Z()
n=n[0]
o.$flags&2&&C.A(o)
o[7]=n
break
case"compression":a9.ax=B.aIl[J.S(q.a,q.d++)]
break
case"dataWindow":o=q.Z()
n=$.hx()
n.$flags&2&&C.A(n)
n[0]=o
o=$.kR()
m=o[0]
n[0]=q.Z()
l=o[0]
n[0]=q.Z()
k=o[0]
n[0]=q.Z()
o=a9.r=C.a([m,l,k,o[0]],w)
a9.w=o[2]-o[0]+1
a9.x=o[3]-o[1]+1
break
case"displayWindow":o=q.Z()
n=$.hx()
n.$flags&2&&C.A(n)
n[0]=o
$.kR()
n[0]=q.Z()
n[0]=q.Z()
n[0]=q.Z()
break
case"lineOrder":break
case"pixelAspectRatio":o=q.Z()
n=$.hx()
n.$flags&2&&C.A(n)
n[0]=o
$.HS()
break
case"screenWindowCenter":o=q.Z()
n=$.hx()
n.$flags&2&&C.A(n)
n[0]=o
$.HS()
n[0]=q.Z()
break
case"screenWindowWidth":o=q.Z()
n=$.hx()
n.$flags&2&&C.A(n)
n[0]=o
$.HS()
break
case"tiles":a9.dx=q.Z()
a9.dy=q.Z()
j=J.S(q.a,q.d++)
a9.fr=j&15
a9.fx=D.c.U(j,4)&15
break
case"type":i=q.aoG()
if(i!=="deepscanline")if(i!=="deeptile")throw C.o(C.bW("EXR Invalid type: "+i))
break
default:break}}x=a9.w
if(x===0&&a9.x===0)return
A.oG(x,a9.x,b5,!1)
x=a9.w
a9.b=C.hR(b0,b0,u,0,D.bP,a9.x,b0,0,a9.d,b0,D.am,x,!1)
for(x=new C.aM(b1,b1.$ti.i("aM<1,2>")).gJ(0);x.l();){h=x.d
switch(h.b.a){case 1:w=a9.w
o=a9.x
w=new C.Sd(new Uint16Array(w*o),w,o,1)
break
case 2:w=a9.w
o=a9.x
w=new C.Se(new Float32Array(w*o),w,o,1)
break
case 0:w=a9.w
o=a9.x
w=new C.Sh(new Uint32Array(w*o),w,o,1)
break
default:w=b0}o=a9.b
o.toString
o.brR(h.a,w)}if(a9.db){g={}
f=a9.dx
if(f==null)f=0
e=a9.dy
if(e==null)e=0
if(f<1||e<1)throw C.o(C.bW("Invalid EXR tile size"))
A.oG(f,e,b5,!1)
x=a9.r
x===$&&C.d()
a9.id=a9.bDH(x[0],x[2],x[1],x[3])
x=a9.r
a9.k1=a9.bDI(x[0],x[2],x[1],x[3])
if(a9.fr!==2)a9.k1=1
x=a9.id
x.toString
w=a9.r
a9.fy=a9.b_m(x,w[0],w[2],a9.dx,a9.fx)
w=a9.k1
w.toString
x=a9.r
a9.go=a9.b_m(w,x[1],x[3],a9.dy,a9.fx)
x=a9.bDD()
a9.k2=x
w=a9.dx
w.toString
w=x*w
a9.k3=w
a9.CW=A.cZG(a9.ax,a9,w,a9.dy)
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
a9.ay=C.a5a(x*w,new A.b9t(g,a9),!0,y.E)}else{x=a9.x
w=a9.ch=new Uint32Array(x+1)
for(o=v.length,n=a9.r,m=a9.w,a2=0;a2<o;++a2){a3=v[a2]
l=a3.d
l===$&&C.d()
k=a3.f
k===$&&C.d()
a4=D.c.dC(l*m,k)
for(l=a3.r,a5=0;a5<x;++a5){n===$&&C.d()
k=n[1]
l===$&&C.d()
if(D.c.a0(a5+k,l)===0)w[a5]=w[a5]+a4}}for(a6=0,a5=0;a5<x;++a5)a6=Math.max(a6,w[a5])
x=A.cZG(a9.ax,a9,a6,b0)
a9.CW=x
x=a9.cx=x.akY()
w=a9.ch
v=w.length
o=new Uint32Array(v)
a9.cy=o
for(--v,a7=0,a8=0;a8<=v;++a8){if(D.c.a0(a8,x)===0)a7=0
o[a8]=a7
a7+=w[a8]}x=D.c.dC(a9.x+x,x)
a9.ay=C.a([new Uint32Array(x-1)],y.w)}},
bDH(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.awQ(w):u.avV(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.awQ(v):u.avV(v))+1
break
default:throw C.o(C.bW("Unknown LevelMode format."))}return x},
bDI(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.awQ(w):u.avV(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.awQ(v):u.avV(v))+1
break
default:throw C.o(C.bW("Unknown LevelMode format."))}return x},
awQ(d){var x
for(x=0;d>1;){++x
d=D.c.U(d,1)}return x},
avV(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.c.U(d,1)}return x+w},
bDD(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.d()
v+=t}return v},
b_m(d,e,f,g,h){var x,w,v,u,t,s,r=J.l4(d,y.q)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.c.cc(1,v)
t=D.c.dC(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.c.dC(s+g-1,g)}return r}}
A.au1.prototype={
csf(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.mS()
v.$flags&2&&C.A(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.mS()
v.$flags&2&&C.A(v)
v[x]=u}}}}
A.bh7.prototype={
bA7(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.l4(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aLN()
u.y=s
w=u.w
w.toString
v=D.c.ac(w*u.x,2)
u.z=new Uint16Array(v)},
akY(){return this.x},
tp(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
n=D.c.dC(a5,v)
m=D.c.dC(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.d()
n=D.c.dC(a6,u)
m=D.c.dC(w,u)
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
if(k<=j){h=a4.dk(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.S(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.c1N(i,d)
A.dnQ(a4,a4.Z(),a3.z,r)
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
A.dnT(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.bC6(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.a6a(!1,v*a3.x+73728)}v.a=0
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
v.kI(u[l])}}v=a3.r
return J.d0(D.p.ga9(v.c),0,v.a)},
VK(d,e,f){return this.tp(d,e,f,null,null)},
bC6(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.A(e)
e[w]=v}},
c1N(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.A(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.A(e)
e[u]=0}return w-1}}
A.aLN.prototype={}
A.bh8.prototype={
akY(){return this.w},
tp(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.bT(),d=f.r
d.toString
d=f.w*d
x=C.aWI(e,d)
e=f.x;(e==null?f.x=A.a6a(!1,d):e).a=0
w=C.a([0,0,0,0],y.t)
v=new Uint32Array(1)
u=J.d0(D.bk.ga9(v),0,null)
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
m=D.c.dC(a1,d)
l=D.c.dC(t,d)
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
return J.d0(D.p.ga9(e.c),0,e.a)},
VK(d,e,f){return this.tp(d,e,f,null,null)}}
A.bh9.prototype={
akY(){return 1},
tp(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.a6a(!1,(h-d.d)*2)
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
u=$.oN()
u.$flags&2&&C.A(u)
u[0]=v
t=$.pJ()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.b5(J.S(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.b5(J.S(d.a,d.d++))}q=J.d0(D.p.ga9(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.A(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.c.ac(p+1,2)
for(n=0,m=0;;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.A(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
VK(d,e,f){return this.tp(d,e,f,null,null)},
k(d){return C.v(this.w)}}
A.au2.prototype={
akY(){return this.x},
tp(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=d.bT(),k=m.w
if(k==null)k=0
x=C.aWI(l,k*m.x)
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
k=D.c.ac(u+1,2)
for(r=0,q=0;;k=n,r=o){if(q<u){p=q+1
o=r+1
s=x[r]
l.$flags&2&&C.A(l)
l[q]=s}else break
if(p<u){q=p+1
n=k+1
l[p]=x[k]}else break}return l},
VK(d,e,f){return this.tp(d,e,f,null,null)},
k(d){return C.v(this.w)}}
A.b9o.prototype={
jU(d){return C.h6(new A.b9r(this,d))},
il(d){return C.h6(new A.b9p(this,d))},
bJT(d){var x=this.a
if(x==null)return null
return x.c[d].b},
pl(d,e){return C.h6(new A.b9q(this,d,e))},
bJS(d,e){if(this.jU(d)==null)return null
return this.il(0)}}
A.a3D.prototype={
ciW(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(g===0&&j.c!=null){x=j.c
x.toString
return x}for(x=j.b,w=j.d,v=-1,u=-1,t=0;t<x;++t){s=w.oL(t)
r=w.oJ(t)
q=w.oG(t)
p=w.oF(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
aW4(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new C.yk(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.oL(u)
s=x.oJ(u)
r=x.oG(u)
v.auJ(u,t,s,r,u===q.c?0:255)}return v}}
A.a3E.prototype={
bzS(d){var x,w,v,u,t,s,r=this
r.a=d.aa()
r.b=d.aa()
r.c=d.aa()
r.d=d.aa()
x=d.b6()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.d_r(D.c.cc(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.S(d.a,d.d++)
t=J.S(d.a,d.d++)
s=J.S(d.a,d.d++)
v.d.qY(w,u,t,s)}}r.y=d.d-d.b}}
A.au3.prototype={}
A.RP.prototype={
gc0(){return this.a},
gaW(){return this.b}}
A.bck.prototype={
lw(d){var x,w
this.r=C.db(d,!1,null,0)
this.a=new A.RP(C.a([],y.b))
try{x=this.b3t()
return x}catch(w){return!1}},
jU(d){return C.h6(new A.bcn(this,d))},
bM4(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.r=C.db(d,!1,null,0)
n.a=new A.RP(C.a([],y.b))
if(!n.b3t())return null
u=n.a
A.oG(u.a,u.b,n.b,!0)
try{while(u=n.r,t=u.d,t<u.c){s=u.a
u.d=t+1
x=J.S(s,t)
switch(x){case 44:w=n.ba3()
if(w==null){u=n.a
return u}u=w
u.r=n.f
u.w=n.d
if(n.c!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.a3D(t,s,r,new C.yk(new Uint8Array(C.bp(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.e}n.a.r.push(w)
break
case 33:u=n.r
v=J.S(u.a,u.d++)
if(J.p(v,255)){u=n.r
if(u.iH(J.S(u.a,u.d++))==="NETSCAPE2.0"){q=J.S(u.a,u.d++)
p=J.S(u.a,u.d++)
if(q===3&&p===1)n.w=u.aa()}else n.azg()}else if(J.p(v,249)){u=n.r
u.toString
n.c_O(u)}else n.azg()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
c_O(d){var x,w,v,u=this
d.b6()
x=d.b6()
u.f=d.aa()
u.e=d.b6()
d.b6()
u.d=D.c.U(x,2)&7
u.c=x&1
w=d.av2(1,0)
if(J.S(w.a,w.d)===44){++d.d
v=u.ba3()
if(v==null)return
v.r=u.f
v.w=u.d
w=u.c!==0
v.x=w?u.e:-1
if(w){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.doN(w)}if(w!=null)w.c=u.e}u.a.r.push(v)}},
il(d){return C.h6(new A.bcl(this,d))},
bM3(d){var x,w,v,u=this,t=u.r
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.y
x===$&&C.d()
t.d=x
return u.bH1(v)},
pl(d,e){return C.h6(new A.bcm(this,d,e))},
bM2(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a2.jU(a4)==null)return a3
x=a2.a
w=x.r.length
if(w===1)return a2.il(0)
new A.Bi(a2.b).j8(0,x.a*w,x.b)
for(x=y.q,v=a3,u=v,t=0;w=a2.a.r,t<w.length;++t){a5=w[t]
s=a2.il(t)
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
if(w){u.qb(s)
v=s
continue}l=a5.f
if(!(l!=null)){w=a2.a.e
w.toString
l=w}w=o?a3:p.a
if(w==null)w=0
r=o?a3:p.b
if(r==null)r=0
k=C.hR(a3,a3,D.am,0,D.bP,r,a3,0,1,l.aW4(),D.am,w,!1)
w=a5.w
if(w===2){w=k.a
j=w==null?a3:J.dE(w.ga9(w))
if(j==null){w=k.a
w=w==null?a3:w.ga9(w)
if(w==null)w=D.p.ga9(new Uint8Array(0))
j=J.dE(w)}w=a5.x
r=j.length
if(w!==-1)D.p.ds(j,0,r,w)
else{w=a2.a.c.a
D.p.ds(j,0,r,!D.p.gY(w)?w[0]:0)}}else if(w!==3)if(a5.f!=null){w=v.a
i=w==null?a3:w.ge5()
h=C.r(x,x)
for(w=i.a,g=0;g<w;++g)h.j(0,g,l.ciW(i.oL(g),i.oJ(g),i.oG(g),i.oF(g)))
w=k.a
f=w==null?a3:J.dE(w.ga9(w))
if(f==null){w=k.a
w=w==null?a3:w.ga9(w)
if(w==null)w=D.p.ga9(new Uint8Array(0))
f=J.dE(w)}w=v.a
e=w==null?a3:J.dE(w.ga9(w))
if(e==null){w=v.a
w=w==null?a3:w.ga9(w)
if(w==null)w=D.p.ga9(new Uint8Array(0))
e=J.dE(w)}for(d=f.length,w=f.$flags|0,a0=0;a0<d;++a0){a1=h.h(0,e[a0])
if(a1!=null&&a1!==-1){w&2&&C.A(f)
f[a0]=a1}}}k.y=s.y
w=a5.a
w===$&&C.d()
r=a5.b
r===$&&C.d()
a2.bFj(s,k,w,r)
u.qb(k)
v=k}return u},
ba3(){var x,w=this.r
if(w.d>=w.c)return null
x=new A.au3()
x.bzS(w);++this.r.d
this.azg()
return x},
bH1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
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
D.bk.ds(x,0,4096,4098)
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
s=C.hR(j,j,D.am,0,D.bP,w,j,0,1,t.aW4(),D.am,x,!1)
r=new Uint8Array(x)
v=d.e
v===$&&C.d()
if(v){v=d.b
v===$&&C.d()
for(w=v+w,q=0,p=0;q<4;++q)for(o=v+B.aAd[q];o<w;o+=B.aDU[q],++p){if(!k.b2Z(r))return s
u=s.a
n=u==null
m=n?j:u.a
l=o*(m==null?0:m)
u=n?j:J.dE(u.ga9(u))
if(u==null){u=s.a
u=u==null?j:u.ga9(u)
if(u==null)u=D.p.ga9(new Uint8Array(0))
u=J.dE(u)}D.p.dm(u,l,l+x,r)}}else for(o=0;o<w;++o){if(!k.b2Z(r))return s
v=s.a
u=v==null
n=u?j:v.a
l=o*(n==null?0:n)
v=u?j:J.dE(v.ga9(v))
if(v==null){v=s.a
v=v==null?j:v.ga9(v)
if(v==null)v=D.p.ga9(new Uint8Array(0))
v=J.dE(v)}D.p.dm(v,l,l+x,r)}return s},
bFj(d,e,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.a,h=i==null?null:i.ge5(),g=h.a,f=J.hF(g,y.cB)
for(x=0;x<g;++x)f[x]=h.oF(x)!==0
w=d.bT()
v=e.bT()
u=d.gc0()
t=e.gc0()
s=e.gaW()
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
b3t(){var x,w,v,u,t,s=this,r=s.r.iH(6)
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
x.c=new C.v6(new Uint8Array(C.bp(C.a([s.r.b6()],y.t))));++s.r.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.d_r(D.c.cc(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.r
u=J.S(x.a,x.d++)
x=s.r
t=J.S(x.a,x.d++)
x=s.r
w=J.S(x.a,x.d++)
s.a.e.d.qY(v,u,t,w)}}s.a.toString
return!0},
b2Z(d){var x=this,w=x.at
w.toString
x.at=w-d.length
if(!x.bHn(d))return!1
if(x.at===0)x.azg()
return!0},
azg(){var x,w,v,u=this.r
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
bHn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ch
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
w=u}}for(k=d.$flags|0;w<x;){s=l.CW=l.bHm()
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
t=l.aKr(v,s,t)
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
v=l.aKr(t,v,n)
o.$flags&2&&C.A(o)
o[q]=v}else{o===$&&C.d()
p.toString
v=l.aKr(t,p,n)
o.$flags&2&&C.A(o)
o[q]=v}}v=l.CW
v.toString
l.cx=v}}return!0},
bHm(){var x,w,v,u,t=this
if(t.db>12)return null
while(x=t.ay,w=t.db,x<w){x=t.bCW()
x.toString
w=t.ax
v=t.ay
t.ax=(w|D.c.c2(x,v))>>>0
t.ay=v+8}v=t.ax
u=B.aEs[w]
t.ax=D.c.dV(v,w)
t.ay=x-w
x=t.dx
if(x<4097){++x
t.dx=x
x=x>t.cy&&w<12}else x=!1
if(x){t.cy=t.cy<<1>>>0
t.db=w+1}return v&u},
aKr(d,e,f){var x,w,v=0
for(;;){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
bCW(){var x,w,v=this,u=v.x,t=u[0],s=u.$flags|0
if(t===0){t=v.r.b6()
s&2&&C.A(u)
u[0]=t
u=v.x
t=u[0]
if(t===0)return null
D.p.dm(u,1,1+t,v.r.dk(t).bT())
u=v.x
x=u[1]
u.$flags&2&&C.A(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.A(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.S4.prototype={
O(){return"IcoType."+this.b}}
A.ber.prototype={
gc0(){return 0},
gaW(){return 0}}
A.atv.prototype={}
A.bem.prototype={
gaW(){return D.c.ac(A.A2.prototype.gaW.call(this),2)},
gagf(){return!(this.d===40&&this.f===32)&&A.A2.prototype.gagf.call(this)}}
A.ben.prototype={
lw(d){var x,w=this,v=C.db(d,!1,null,0)
w.a=v
try{w.b=A.d_I(v)}catch(x){w.b=null}return w.b!=null},
jU(d){return C.h6(new A.beq(this,d))},
pl(d,e){return C.h6(new A.bep(this,d,e))},
bRO(d,e){var x,w,v,u,t,s,r=this,q=null
if(r.jU(d)==null)return q
x=r.b.e.length
if(x===1)return r.il(0)
w=new A.Bi(r.c)
for(v=q,u=0;u<r.b.e.length;++u){e=r.il(u)
if(e==null)continue
x=e.a
t=x==null
s=t?q:x.a
if(s==null)s=0
x=t?q:x.b
w.j8(0,s,x==null?0:x)
if(v==null){e.w=D.bP
v=e}else v.qb(e)}return v},
il(d){return C.h6(new A.beo(this,d))},
bRP(b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.a
if(a9!=null){x=a7.b
x=x==null||b0>=x.d}else x=!0
if(x)return a8
w=a7.b.e[b0]
x=a9.a
a9=a9.b+w.e
v=w.d
u=J.Dk(x,a9,a9+v)
a9=a7.c
t=A.d2w(a9)
y.p.a(u)
if(t.lw(u))return t.pl(u,0)
s=A.a6a(!1,14)
s.kI(19778)
s.kJ(v)
s.kJ(0)
s.kJ(0)
x=C.db(u,!1,a8,0)
v=A.cXT(C.db(J.d0(D.p.ga9(s.c),0,s.a),!1,a8,0))
r=x.d
q=x.Z()
p=x.Z()
o=$.hx()
o.$flags&2&&C.A(o)
o[0]=p
p=$.kR()
n=p[0]
o[0]=x.Z()
p=p[0]
m=x.aa()
l=x.aa()
k=x.Z()
if(k>=14)C.X(C.bW("Unsupported BMP compression type: "+k))
k=B.YW[k]
x.Z()
o[0]=x.Z()
o[0]=x.Z()
o=x.Z()
x.Z()
j=new A.bem(v,n,p,q,m,l,k,o,r)
j.aYK(x,v)
if(q!==40&&m!==1)return a8
i=o===0&&l<=8?40+4*D.c.cc(1,l):40+4*o
v.b=i
s.a-=4
s.kJ(i)
h=C.db(u,!1,a8,0)
g=new A.b5U(!0,a9)
g.a=h
g.b=j
f=g.il(0)
if(l>=32)return f
e=32-D.c.a0(n,32)
d=D.c.ac(e===32?n:n+e,8)
for(a9=p<0,x=p===0,p=1/p<0,a0=0;a0<D.c.ac(A.A2.prototype.gaW.call(j),2);++a0){if(!(x?p:a9))a1=a0
else{v=f.a
v=v==null?a8:v.b
a1=(v==null?0:v)-1-a0}a2=h.hg(d)
h.d=h.d+(a2.c-a2.d)
v=f.a
a3=v==null?a8:v.d6(0,a1,a8)
if(a3==null)a3=new C.ft()
for(a4=0;a4<n;){a5=J.S(a2.a,a2.d++)
a6=7
for(;;){if(!(a6>-1&&a4<n))break
if((a5&D.c.c2(1,a6))>>>0!==0)a3.saL(0)
a3.l();++a4;--a6}}}return f}}
A.bhx.prototype={
O(){return"JpegChroma."+this.b}}
A.bhC.prototype={
bsg(d){d=D.c.H(D.c.aF(d,1,100))
if(this.Q===d)return
this.bSo(d<50?D.e.dF(5000/d):D.c.dF(200-d*2))
this.Q=d},
bgR(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this
if(b4.gc0()<1||b4.gaW()<1||b4.a==null)C.X(C.bW("Cannot encode an empty image"))
x=A.a6a(!0,8192)
b3.yc(x,216)
b3.yc(x,224)
x.kI(16)
x.b5(74)
x.b5(70)
x.b5(73)
x.b5(70)
x.b5(0)
x.b5(1)
x.b5(1)
x.b5(0)
x.kI(1)
x.kI(1)
x.b5(0)
x.b5(0)
b3.c9m(x,b4.guo())
w=b4.c
if(w!=null){b3.yc(x,226)
v=w.cfZ()
u=C.a([73,67,67,95,80,82,79,70,73,76,69,0],y.t)
x.kI(14+v.length)
x.i9(u)
x.i9(v)}b3.c9l(x)
w=b4.gc0()
t=b4.gaW()
b3.yc(x,192)
x.kI(17)
x.b5(8)
x.kI(t)
x.kI(w)
x.b5(3)
x.b5(1)
w=b5===B.Gy
x.b5(w?17:34)
x.b5(0)
x.b5(2)
x.b5(17)
x.b5(1)
x.b5(3)
x.b5(17)
x.b5(1)
b3.c9k(x)
b3.yc(x,218)
x.kI(12)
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
s=b4.gc0()
r=b4.gaW()
q=b4.f
if(q==null)q=B.aqE
if(w){p=new Float32Array(64)
o=new Float32Array(64)
n=new Float32Array(64)
for(w=b3.c,t=b3.d,m=0,l=0,k=0,j=0;j<r;j+=8)for(i=0;i<s;i+=8){b3.a_q(b4,i,j,s,r,p,o,n,q)
h=b3.e
h===$&&C.d()
g=b3.r
g===$&&C.d()
m=b3.xU(x,p,w,m,h,g)
g=b3.f
g===$&&C.d()
h=b3.w
h===$&&C.d()
l=b3.xU(x,o,t,l,g,h)
k=b3.xU(x,n,t,k,b3.f,b3.w)}}else{w=y.z
p=J.hF(4,w)
for(f=0;f<4;++f)p[f]=new Float32Array(64)
o=J.hF(4,w)
for(f=0;f<4;++f)o[f]=new Float32Array(64)
n=J.hF(4,w)
for(f=0;f<4;++f)n[f]=new Float32Array(64)
e=new Float32Array(64)
d=new Float32Array(64)
for(w=b3.c,t=b3.d,m=0,l=0,k=0,j=0;j<r;j+=16)for(h=j+8,i=0;i<s;i+=16){g=p[0]
a0=o[0]
a1=n[0]
b3.a_q(b4,i,j,s,r,g,a0,a1,q)
a2=i+8
a3=p[1]
a4=o[1]
a5=n[1]
b3.a_q(b4,a2,j,s,r,a3,a4,a5,q)
a6=p[2]
a7=o[2]
a8=n[2]
b3.a_q(b4,i,h,s,r,a6,a7,a8,q)
a9=p[3]
b0=o[3]
b1=n[3]
b3.a_q(b4,a2,h,s,r,a9,b0,b1,q)
b3.b1D(e,a0,a4,a7,b0)
b3.b1D(d,a1,a5,a8,b1)
b1=b3.e
b1===$&&C.d()
a8=b3.r
a8===$&&C.d()
m=b3.xU(x,a9,w,b3.xU(x,a6,w,b3.xU(x,a3,w,b3.xU(x,g,w,m,b1,a8),b3.e,b3.r),b3.e,b3.r),b3.e,b3.r)
a8=b3.f
a8===$&&C.d()
b1=b3.w
b1===$&&C.d()
l=b3.xU(x,e,t,l,a8,b1)
k=b3.xU(x,d,t,k,b3.f,b3.w)}}b2=8-b3.at
b3.yb(x,D.c.c2(1,b2)-1,b2)
b3.yc(x,217)
return J.d0(D.p.ga9(x.c),0,x.a)},
a_q(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
if(d.gcs()===D.am&&!d.gz2()&&d.gqC()>=3){x=d.a
this.bDK(J.dE(x.ga9(x)),d.a.gjS(),d.gqC(),e,f,g,a0,a1,a2,a3,a4)
return}for(x=this.z,w=a1.$flags|0,v=a2.$flags|0,u=a3.$flags|0,t=f+1,s=null,r=0;r<64;++r){q=r>>>3
p=f+q
o=e+(r&7)
if(p>=a0)p-=t+q-a0
if(o>=g)o-=o-g+1
n=d.a
s=n==null?null:n.d6(o,p,s)
if(s==null)s=new C.ft()
m=s.gcs()!==D.am?s.qk(D.am):s
l=D.e.H(m.gaE())
k=D.e.H(m.gaO())
j=D.e.H(m.gaN())
if(m.gt(m)>3){i=m.gey()
h=1-i
l=D.c.aF(D.e.ar(l*i+a4.gaE()*h),0,255)
k=D.c.aF(D.e.ar(k*i+a4.gaO()*h),0,255)
j=D.c.aF(D.e.ar(j*i+a4.gaN()*h),0,255)}n=D.c.U(x[l]+x[k+256]+x[j+512],16)
w&2&&C.A(a1)
a1[r]=n-128
n=D.c.U(x[l+768]+x[k+1024]+x[j+1280],16)
v&2&&C.A(a2)
a2[r]=n-128
n=D.c.U(x[l+1280]+x[k+1536]+x[j+1792],16)
u&2&&C.A(a3)
a3[r]=n-128}},
bDK(a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this.z,d=b2.gaE(),a0=b2.gaO(),a1=b2.gaN()
for(x=a9.$flags|0,w=b0.$flags|0,v=b1.$flags|0,u=a4>3,t=a7-1,s=a8-1,r=0,q=0;r<8;++r){p=a6+r
o=(p<a8?p:s)*a3
for(n=0;n<8;++n,++q){m=a5+n
l=o+(m<a7?m:t)*a4
k=a2[l]
j=a2[l+1]
i=a2[l+2]
if(u){h=a2[l+3]/255
g=1-h
k=D.c.aF(D.e.ar(k*h+d*g),0,255)
j=D.c.aF(D.e.ar(j*h+a0*g),0,255)
i=D.c.aF(D.e.ar(i*h+a1*g),0,255)}f=D.c.U(e[k]+e[j+256]+e[i+512],16)
x&2&&C.A(a9)
a9[q]=f-128
f=D.c.U(e[k+768]+e[j+1024]+e[i+1280],16)
w&2&&C.A(b0)
b0[q]=f-128
f=D.c.U(e[k+1280]+e[j+1536]+e[i+1792],16)
v&2&&C.A(b1)
b1[q]=f-128}}},
b1D(d,e,f,g,h){var x,w,v,u,t,s,r,q
for(x=d.$flags|0,w=0;w<64;++w){if(w<32)v=D.c.a0(w,8)<4?e:f
else v=D.c.a0(w,8)<4?g:h
u=(D.c.ac(D.c.a0(w,32),8)<<4>>>0)+(D.c.a0(w,4)<<1>>>0)
t=v[u]
s=v[u+1]
r=v[u+8]
q=v[u+9]
x&2&&C.A(d)
d[w]=(t+s+r+q)/4}},
yc(d,e){d.b5(255)
d.b5(e&255)},
bSo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.a,w=x.$flags|0,v=0;v<64;++v){u=D.e.dF((B.aKg[v]*d+50)/100)
if(u<1)u=1
else if(u>255)u=255
t=B.wZ[v]
w&2&&C.A(x)
x[t]=u}for(w=g.b,t=w.$flags|0,s=0;s<64;++s){r=D.e.dF((B.aDr[s]*d+50)/100)
if(r<1)r=1
else if(r>255)r=255
q=B.wZ[s]
t&2&&C.A(w)
w[q]=r}for(t=g.c,q=t.$flags|0,p=g.d,o=p.$flags|0,n=0,m=0;m<8;++m)for(l=0;l<8;++l){k=B.wZ[n]
j=x[k]
i=B.SS[m]
h=B.SS[l]
q&2&&C.A(t)
t[n]=1/(j*i*h*8)
k=w[k]
o&2&&C.A(p)
p[n]=1/(k*i*h*8);++n}},
aw9(d,e){var x,w,v,u,t,s=new Int32Array(256),r=new Uint8Array(256)
for(x=0,w=0,v=1;v<=16;++v){for(u=1;u<=d[v];++u){t=e[w]
s[t]=x
r[t]=v;++w;++x}x*=2}return new A.c7t(s,r)},
bSp(){var x,w,v
for(x=this.z,w=x.$flags|0,v=0;v<256;++v){w&2&&C.A(x)
x[v]=19595*v
x[v+256]=38470*v
x[v+512]=7471*v+32768
x[v+768]=-11059*v
x[v+1024]=-21709*v
x[v+1280]=32768*v+8421375
x[v+1536]=-27439*v
x[v+1792]=-5329*v}},
bJX(d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3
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
t=d3>0?D.e.H(d3+0.5):D.e.H(d3-0.5)
x.$flags&2&&C.A(x)
x[v]=t}return x},
c9m(d,e){var x,w
if(e.gY(0))return
x=A.a6a(!1,8192)
e.bX(x)
w=J.d0(D.p.ga9(x.c),0,x.a)
this.yc(d,225)
d.kI(w.length+8)
d.kJ(1165519206)
d.kI(0)
d.i9(w)},
c9l(d){var x,w,v
this.yc(d,219)
d.kI(132)
d.b5(0)
for(x=this.a,w=0;w<64;++w)d.b5(x[w])
d.b5(1)
for(x=this.b,v=0;v<64;++v)d.b5(x[v])},
c9k(d){var x,w,v,u,t,s,r,q
this.yc(d,196)
d.kI(418)
d.b5(0)
for(x=0;x<16;){++x
d.b5(B.a_F[x])}for(w=0;w<=11;++w)d.b5(B.wq[w])
d.b5(16)
for(v=0;v<16;){++v
d.b5(B.RI[v])}for(u=0;u<=161;++u)d.b5(B.Te[u])
d.b5(1)
for(t=0;t<16;){++t
d.b5(B.UO[t])}for(s=0;s<=11;++s)d.b5(B.wq[s])
d.b5(17)
for(r=0;r<16;){++r
d.b5(B.TI[r])}for(q=0;q<=161;++q)d.b5(B.WB[q])},
xU(d,e,f,g,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.bJX(e,f),h=j.y
for(x=h.$flags|0,w=0;w<64;++w){v=B.wZ[w]
u=i[w]
x&2&&C.A(h)
h[v]=u}x=h[0]
t=x-g
if(t===0)j.yb(d,a0.a[0],a0.b[0])
else{s=D.c.gu6(t<0?-t:t)
j.yb(d,a0.a[s],a0.b[s])
j.yb(d,A.dq6(t,s),s)}r=63
for(;;){if(!(r>0&&h[r]===0))break;--r}if(r===0){j.yb(d,a1.a[0],a1.b[0])
return x}for(v=a1.a,u=a1.b,q=1;q<=r;){p=q
for(;;){if(!(h[p]===0&&p<=r))break;++p}o=p-q
if(o>=16){n=D.c.U(o,4)
for(m=1;m<=n;++m)j.yb(d,v[240],u[240])
o&=15}l=h[p]
s=D.c.gu6(l<0?-l:l)
k=(o<<4>>>0)+s
j.yb(d,v[k],u[k])
j.yb(d,l>0?l:l+D.c.c2(1,s)-1,s)
q=p+1}if(r!==63)j.yb(d,v[0],u[0])
return x},
yb(d,e,f){var x,w,v=this
v.as=(D.c.c2(v.as,f)|e)>>>0
v.at+=f
while(x=v.at,x>=8){x-=8
v.at=x
w=D.c.dV(v.as,x)&255
d.b5(w)
if(w===255)d.b5(0)}v.as=(v.as&D.c.c2(1,x)-1)>>>0}}
A.c7t.prototype={
gt(d){return this.b}}
A.TQ.prototype={
O(){return"PngDisposeMode."+this.b}}
A.a6A.prototype={
O(){return"PngBlendMode."+this.b}}
A.a6B.prototype={}
A.au4.prototype={}
A.Fv.prototype={
O(){return"PngFilterType."+this.b}}
A.btv.prototype={
gc0(){return this.a},
gaW(){return this.b}}
A.bha.prototype={}
A.btq.prototype={
lw(d){var x
if(d.length<8)return!1
for(x=0;x<8;++x)if(d[x]!==B.Z8[x])return!1
return!0},
jU(d){return C.h6(new A.btt(this,d))},
bZs(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=null,b5=C.db(b6,!0,b4,0)
b3.e=b5
x=b5.dk(8)
for(w=0;w<8;++w)if(J.S(x.a,x.d+w)!==B.Z8[w])return b4
for(b5=b3.a,v=b5.cy,u=y.t,t=b5.db,s=y.H,r=b3.b,q=b5.ax;;){p=b3.e
o=p.d-p.b
n=p.Z()
m=b3.e.iH(4)
switch(m){case"tEXt":p=b3.e
l=p.hg(n)
p.d=p.d+(l.c-l.d)
k=l.bT()
j=k.length
for(w=0;w<j;++w)if(k[w]===0){p=w+1
q.j(0,D.eN.cB(new Uint8Array(k.subarray(0,C.oE(0,w,j)))),D.eN.cB(new Uint8Array(k.subarray(p,C.oE(p,b4,j)))))
break}b3.e.d+=4
break
case"pHYs":p=b3.e
l=p.hg(n)
p.d=p.d+(l.c-l.d)
i=A.dl(l,b4,0)
i.Z()
i.Z()
J.S(i.a,i.d++)
b3.e.d+=4
break
case"IHDR":p=b3.e
l=p.hg(n)
p.d=p.d+(l.c-l.d)
h=A.dl(l,b4,0)
g=h.bT()
b5.a=h.Z()
p=h.Z()
b5.b=p
A.oG(b5.a,p,r,!1)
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
break}if(b3.e.Z()!==C.oH(g,C.oH(new C.f5(m),0)))throw C.o(C.bW("Invalid "+m+" checksum"))
break
case"PLTE":p=b3.e
l=p.hg(n)
p.d=p.d+(l.c-l.d)
b5.w=l.bT()
if(b3.e.Z()!==C.oH(s.a(b5.w),C.oH(new C.f5(m),0)))throw C.o(C.bW("Invalid "+m+" checksum"))
break
case"tRNS":p=b3.e
l=p.hg(n)
p.d=p.d+(l.c-l.d)
b5.x=l.bT()
f=b3.e.Z()
p=b5.x
p.toString
if(f!==C.oH(p,C.oH(new C.f5(m),0)))throw C.o(C.bW("Invalid "+m+" checksum"))
break
case"IEND":b3.e.d+=4
break
case"gAMA":if(n!==4)throw C.o(C.bW("Invalid gAMA chunk"))
b3.e.Z()
b3.e.d+=4
break
case"IDAT":t.push(o)
p=b3.e
p.d=(p.d+=n)+4
break
case"acTL":b5.CW=b3.e.Z()
b3.e.Z()
b3.e.d+=4
break
case"fcTL":b3.e.Z()
e=b3.e.Z()
d=b3.e.Z()
a0=b3.e.Z()
a1=b3.e.Z()
a2=b3.e.aa()
a3=b3.e.aa()
p=b3.e
a4=J.S(p.a,p.d++)
p=b3.e
a5=J.S(p.a,p.d++)
p=B.aB_[a4]
a6=B.aHr[a5]
v.push(new A.au4(C.a([],u),e,d,a0,a1,a2,a3,p,a6))
b3.e.d+=4
break
case"fdAT":b3.e.Z()
D.b.ga8(v).y.push(o)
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
b5.z=new C.IH(a6)}else{p=new Uint8Array(3)
p[0]=a9
p[1]=b0
p[2]=b1
b5.z=new C.apz(p)}}else if(p===0||p===4){b3.e.aa()
n-=2}else if(p===2||p===6){p=b3.e
p.aa()
p.aa()
p.aa()
n-=24}if(n>0)b3.e.d+=n
b3.e.d+=4
break
case"iCCP":b5.Q=b3.e.aoG()
p=b3.e
J.S(p.a,p.d++)
p=b5.Q
a6=b3.e
l=a6.hg(n-(p.length+2))
a6.d=a6.d+(l.c-l.d)
b5.at=l.bT()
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
il(d){return C.h6(new A.btr(this,d))},
bZq(b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=b1.a,b4=b3.a,b5=b3.b,b6=b3.cy,b7=b6.length
if(b7===0||b8===0){r=C.a([],y.a)
b6=b3.db
q=b6.length
for(p=0,o=0;o<q;++o){b7=b1.e
b7===$&&C.d()
b7.d=b6[o]
n=b7.Z()
m=b1.e.iH(4)
b7=b1.e
l=b7.hg(n)
b7.d=b7.d+(l.c-l.d)
k=l.bT()
p+=k.length
r.push(k)
if(b1.e.Z()!==C.oH(k,C.oH(new C.f5(m),0)))throw C.o(C.bW("Invalid "+m+" checksum"))}j=new Uint8Array(p)
for(b6=r.length,i=0,h=0;h<r.length;r.length===b6||(0,C.q)(r),++h){k=r[h]
D.p.hR(j,i,k)
i+=k.length}}else{if(b8>=b7)throw C.o(C.bW("Invalid Frame Number: "+b8))
g=b6[b8]
b4=g.b
b5=g.c
A.oG(b4,b5,b1.b,!1)
r=C.a([],y.a)
for(b6=g.y,p=0,o=0;o<b6.length;++o){b7=b1.e
b7===$&&C.d()
b7.d=b6[o]
n=b7.Z()
b7=b1.e
b7.iH(4)
b7.d+=4
b7=b1.e
l=b7.hg(n-4)
b7.d=b7.d+(l.c-l.d)
k=l.bT()
p+=k.length
r.push(k)}j=new Uint8Array(p)
for(b6=r.length,i=0,h=0;h<r.length;r.length===b6||(0,C.q)(r),++h){k=r[h]
D.p.hR(j,i,k)
i+=k.length}}b6=b3.d
f=1
if(!(b6===3))if(!(b6===0)){if(b6===4)b6=2
else b6=b6===6?4:3
f=b6}b6=C.kE(j,D.aD,b2,b2)
x=C.d0k(new C.atV(b6,D.nR,!1,D.Lh))
b1.d=b1.c=0
e=b2
if(b3.d===3){b6=b3.w
if(b6!=null){d=b6.length/3|0
a0=b3.x
b7=a0!=null
a1=b7?a0.length:0
a2=b7?4:3
e=new C.yk(new Uint8Array(d*a2),d,a2)
for(b7=a2===4,o=0,a3=0;o<d;++o,a3+=3){a4=b7&&o<a1?a0[o]:255
e.auJ(o,b6[a3],b6[a3+1],b6[a3+2],a4)}}}if(b3.d===0&&b3.x!=null&&e==null&&b3.c<=8){a0=b3.x
a5=a0.length
b6=b3.c
d=D.c.c2(1,b6)
b7=new Uint8Array(d*4)
e=new C.yk(b7,d,4)
if(b6===1)a6=255
else if(b6===2)a6=85
else{b6=b6===4?17:1
a6=b6}for(o=0;o<d;++o){a7=o*a6
e.auJ(o,a7,a7,a7,255)}for(o=0;o<a5;o+=2){a8=(a0[o]&255)<<8|a0[o+1]&255
if(a8<d)b7[a8*4+3]=0}}b6=b3.c
if(b6===1)a9=D.fX
else if(b6===2)a9=D.hw
else{if(b6===4)b7=D.hx
else b7=b6===16?D.dv:D.am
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
try{if(b3.r!==0){b1.FL(x,w,0,0,8,8,D.e.U(t+7,3),D.e.U(s+7,3))
b1.FL(x,w,4,0,8,8,D.e.U(t+3,3),D.e.U(s+7,3))
b1.FL(x,w,0,4,4,8,D.e.U(t+3,2),D.e.U(s+3,3))
b1.FL(x,w,2,0,4,4,D.e.U(t+1,2),D.e.U(s+3,2))
b1.FL(x,w,0,2,2,4,D.e.U(t+1,1),D.e.U(s+1,2))
b1.FL(x,w,1,0,2,2,D.e.U(t,1),D.e.U(s+1,1))
b1.FL(x,w,0,1,1,2,t,D.e.U(s,1))}else b1.bZr(x,w)}catch(b0){b6=C.a0(b0)
if(b6 instanceof C.uX)return b2
else if(y.Y.b(b6))return b2
else if(b6 instanceof A.akm)return b2
else throw b0}finally{x.GL()
b3.a=v
b3.b=u}b6=b3.at
if(b6!=null)w.c=new C.AK(b3.Q,B.avZ,b6)
b3=b3.ax
if(b3.a!==0)w.caB(b3)
return w},
pl(d,e){return C.h6(new A.bts(this,d,e))},
bZp(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(f.jU(d)==null)return e
x=f.a
w=x.cy
v=w.length
if(v===0||a0!=null)return f.il(a0==null?0:a0)
u=Math.min(x.CW,v)
new A.Bi(f.b).j8(0,x.a*u,x.b)
for(v=y.g,t=e,s=t,r=0;r<u;++r){a0=w[r]
q=f.il(r)
if(q==null)continue
if(s==null||t==null){s=q.bfn(q.gqC())
p=a0.f
s.y=D.e.H((p===0||a0.r===0?0:p/a0.r)*1000)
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
n=n===(m==null?0:m)&&a0.d===0&&a0.e===0&&a0.x===B.aaj}else n=!1
if(n){p=a0.f
q.y=D.e.H((p===0||a0.r===0?0:p/a0.r)*1000)
s.qb(q)
t=q
continue}h=s.x
t=C.tG((h===$?s.x=C.a([],v):h)[p],!1,!1)
g=o.w
if(g===B.aal){p=o.d
n=o.e
m=x.z
if(m==null){m=new Uint8Array(4)
l=new C.IH(m)
m[0]=0
m[1]=0
m[2]=0
m[3]=0
m=l}A.daY(t,!1,m,p,p+o.b-1,n,n+o.c-1)}else if(g===B.aam&&r>1){h=s.x
if(h===$)h=s.x=C.a([],v)
p=o.d
n=o.e
m=o.b
l=o.c
t=A.cTi(t,h[r-2],B.DG,l,m,p,n,l,m,p,n)}p=a0.f
t.y=D.e.H((p===0||a0.r===0?0:p/a0.r)*1000)
p=a0.x===B.aak?B.DG:B.tC
t=A.cTi(t,q,p,e,e,a0.d,a0.e,e,e,e,e)
s.qb(t)}return s},
gaMe(){var x=this.a.d
if(x===4)x=2
else if(x===2)x=3
else x=x===6?4:1
return x},
FL(d,e,f,g,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this
if(a2===0||a3===0)return
x=h.gaMe()
w=h.a.c
v=x*w
u=D.c.U(v+7,3)
t=D.c.ac(v*a2+7,8)
s=w===8||w===16
r=C.a([0,0,0,0],y.t)
for(q=g,p=null,o=null,n=0;n<a3;++n,q+=a1,++h.f,o=l){m=B.Yk[d.b6()]
l=d.dk(t).bT()
x=l.length
if(x!==t)throw C.o(B.MR)
h.bbw(m,u,l,o)
if(s){h.bd7(l,e,q,f,a0,a2)
continue}h.d=h.c=0
k=new C.mh(l,0,Math.min(x,x),0,!0)
for(j=f,i=0;i<a2;++i,j+=a0){h.b7L(k,r)
x=e.a
p=x==null?null:x.d6(j,q,p)
if(p==null)p=new C.ft()
h.b9I(p,r)}}},
bZr(d,e){var x,w,v,u,t,s,r,q=this,p=q.gaMe(),o=q.a,n=o.c,m=p*n,l=o.a,k=o.b,j=D.c.ac(l*m+7,8),i=D.c.U(m+7,3),h=n===8||n===16,g=C.a([0,0,0,0],y.t)
p=e.a
x=p.gJ(p)
x.l()
for(w=null,v=0;v<k;++v,w=t){u=B.Yk[d.b6()]
t=d.dk(j).bT()
p=t.length
if(p!==j)throw C.o(B.MR)
q.bbw(u,i,t,w)
if(h){q.bd7(t,e,v,0,1,l)
continue}q.d=q.c=0
s=new C.mh(t,0,Math.min(p,p),0,!0)
for(r=0;r<l;++r){q.b7L(s,g)
q.b9I(x.gq(),g)
x.l()}}},
bd7(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this.gaMe(),i=e.a,h=i.c,g=this.a,f=g.x
if(g.c===8){x=J.dE(i.ga9(i))
w=a0*e.a.gjS()+a1*h
v=a2*h
if(h===j){if(a2===1){D.p.dm(x,w,w+a3*j,d)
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
w=(a0*e.gc0()+a1)*h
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
bbw(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=f.length,l=e<m?e:m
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
tU(d,e){var x,w,v,u,t,s=this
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
w=D.c.dV(s.c,x)
s.d=x
return w&t},
b7L(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.tU(d,w.c)
return
case 2:e[0]=x.tU(d,w.c)
e[1]=x.tU(d,w.c)
e[2]=x.tU(d,w.c)
return
case 3:e[0]=x.tU(d,w.c)
return
case 4:e[0]=x.tU(d,w.c)
e[1]=x.tU(d,w.c)
return
case 6:e[0]=x.tU(d,w.c)
e[1]=x.tU(d,w.c)
e[2]=x.tU(d,w.c)
e[3]=x.tU(d,w.c)
return}throw C.o(C.bW("Invalid color type: "+v+"."))},
b9I(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.iw(x,x,x,x!==((q&255)<<8|p&255)?d.gbS():0)
return}d.kf(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.iw(w,x,v,d.gbS())
return}}d.kf(w,x,v)
return
case 3:d.scX(e[0])
return
case 4:d.iw(e[0],0,0,e[1])
return
case 6:d.iw(e[0],e[1],e[2],e[3])
return}throw C.o(C.bW("Invalid color type: "+p+"."))}}
A.akm.prototype={$iaT:1}
A.Fw.prototype={
O(){return"PnmFormat."+this.b}}
A.Lm.prototype={
gc0(){return this.a},
gaW(){return this.b}}
A.btw.prototype={
lw(d){var x
this.b=C.db(d,!1,null,0)
x=this.ax5()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
pl(d,e){return C.h6(new A.btz(this,d,e))},
bZt(d,e){if(this.jU(d)==null)return null
return this.il(0)},
jU(d){return C.h6(new A.btA(this,d))},
bZv(d){var x,w,v,u=this
u.b=C.db(d,!1,null,0)
x=u.ax5()
if(x==="P1"){w=u.a=new A.Lm(B.rh)
w.e=B.aan}else if(x==="P2"){w=u.a=new A.Lm(B.rh)
w.e=B.aao}else if(x==="P5"){w=u.a=new A.Lm(B.rh)
w.e=B.Ik}else if(x==="P3"){w=u.a=new A.Lm(B.rh)
w.e=B.aap}else if(x==="P6"){w=u.a=new A.Lm(B.rh)
w.e=B.Il}else return u.b=null
w.a=u.a19()
w=u.a
w.toString
w.b=u.a19()
w=u.a
v=w.a
if(v<1||w.b<1)return u.a=u.b=null
A.oG(v,w.b,u.d,!1)
return u.a},
il(d){return C.h6(new A.bty(this,d))},
bZu(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
q=q.e
if(q===B.aan){s.aIK(1)
q=s.a
x=q.a
w=C.hR(r,r,D.fX,0,D.bP,q.b,r,0,1,r,D.am,x,!1)
for(q=w.a,q=q.gJ(q);q.l();){v=q.gq()
if(s.ax5()==="1")v.kf(1,1,1)
else v.kf(0,0,0)}return w}else if(q===B.aao||q===B.Ik){u=s.a19()
if(u===0)return r
s.aIK(1)
q=s.a
x=q.a
q=q.b
w=C.hR(r,r,s.bhG(u),0,D.bP,q,r,0,1,r,D.am,x,!1)
for(q=w.a,q=q.gJ(q);q.l();){v=q.gq()
t=s.ayE(s.a.e,u)
v.kf(t,t,t)}return w}else if(q===B.aap||q===B.Il){u=s.a19()
if(u===0)return r
s.aIK(3)
q=s.a
x=q.a
q=q.b
w=C.hR(r,r,s.bhG(u),0,D.bP,q,r,0,3,r,D.am,x,!1)
for(q=w.a,q=q.gJ(q);q.l();)q.gq().kf(s.ayE(s.a.e,u),s.ayE(s.a.e,u),s.ayE(s.a.e,u))
return w}return r},
aIK(d){var x,w=this.a,v=w.a
w=w.b
x=this.b
if(x.c-x.d+this.c.gt(0)<v*w*d)throw C.o(C.bW("Truncated PNM data"))},
bhG(d){if(d>255)return D.dv
if(d>15)return D.am
if(d>3)return D.hx
if(d>1)return D.hw
return D.fX},
ayE(d,e){if(d===B.Ik||d===B.Il)return this.b.b6()
return this.a19()},
a19(){var x,w,v=this.ax5()
if(J.aL(v)===0)return 0
try{x=C.c2(v,null,null)
return x}catch(w){return 0}},
ax5(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(!x.gY(0))return x.wY()
w=D.d.X(t.csj())
if(w.length===0)return""
while(D.d.aj(w,"#"))w=D.d.X(this.b.blG(70))
t=y.U
v=C.O(new C.aA(C.a(w.split(" "),y.s),new A.btx(),t),t.i("G.E"))
for(t=v.length,u=0;u<t;++u)if(D.d.aj(v[u],"#")){D.b.st(v,u)
break}x.C(0,v)
if(x.b===x.c)return""
return x.wY()}}
A.awV.prototype={}
A.awW.prototype={}
A.yq.prototype={}
A.awY.prototype={}
A.awZ.prototype={}
A.ax1.prototype={}
A.ax2.prototype={}
A.a6V.prototype={}
A.ax0.prototype={}
A.bv3.prototype={
bAm(d){var x,w,v,u,t=this
d.aa()
d.aa()
d.aa()
d.aa()
x=D.c.ac(d.c-d.d,8)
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
A.U7.prototype={
blC(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.aa()
switch(h){case 0:g.toString
this.c05(d,e,f,g)
break
case 1:if(i==null)i=this.c0_(d,f)
g.toString
this.c04(d,e,f,g,i,j)
break
default:throw C.o(C.bW("Unsupported compression: "+h))}},
csi(d,e,f,g){return this.blC(d,e,f,g,null,null,0)},
c0_(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.aa()
return w},
c05(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.p.ds(x,0,w,255)
return}this.c=d.dk(w).bT()},
c04(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.p.ds(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.hg(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.bH9(s,x,v)
v+=e}},
bH9(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.S(t,u)
t=$.oN()
t.$flags&2&&C.A(t)
t[0]=u
s=$.pJ()[0]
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
gaw(){return this.a}}
A.vY.prototype={
O(){return"PsdColorMode."+this.b}}
A.bv8.prototype={
gccu(){var x=this.e
x===$&&C.d()
return x},
bAn(d,e){var x,w,v=this
v.as=C.db(d,!0,null,0)
v.c_5()
if(v.c!==943870035)return
x=v.as.Z()
v.as.dk(x)
x=v.as.Z()
v.ax=v.as.dk(x)
x=v.as.Z()
v.ay=v.as.dk(x)
w=v.as
v.ch=w.dk(w.c-w.d)},
oi(){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.d()
x=x==null}else x=!0
if(x)return!1
A.oG(w.a,w.b,w.CW,!1)
x=w.e
x===$&&C.d()
if(x<1||x>56)throw C.o(C.bW("Invalid number of PSD channels: "+w.gccu()))
w.c_Y()
w.c_Z()
w.c01()
w.ch=w.ay=w.ax=w.as=null
return!0},
cfO(){if(!this.oi())return null
return this.cte()},
cte(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.y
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
k=D.e.H(l.gaE())
j=D.e.H(l.gaO())
i=D.e.H(l.gaN())
h=D.e.H(l.gaL())
o.toString
if(o>=0&&o<e.a&&v&&r<e.b){m=w.b
m.toString
g=e.y.a
f=g==null?d:g.d6(m+n,p,d)
if(f==null)f=new C.ft()
e.bCE(D.e.H(f.gaE()),D.e.H(f.gaO()),D.e.H(f.gaN()),D.e.H(f.gaL()),k,j,i,h,t,u,f)}++n;++o}++q;++r}}a0=e.y
a0.toString
return a0},
bCE(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bv9(d,h)
v=A.bv9(e,i)
w=A.bv9(f,j)
x=k
break
case 1818391150:u=A.bvb(d,h)
v=A.bvb(e,i)
w=A.bvb(f,j)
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
case 1935897198:u=A.cQ7(d,h)
v=A.cQ7(e,i)
w=A.cQ7(f,j)
x=k
break
case 1684633120:u=A.bva(d,h)
v=A.bva(e,i)
w=A.bva(f,j)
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
case 1870030194:u=A.cQ5(d,h,g,k)
v=A.cQ5(e,i,g,k)
w=A.cQ5(f,j,g,k)
x=k
break
case 1934387572:u=A.cQ8(d,h)
v=A.cQ8(e,i)
w=A.cQ8(f,j)
x=k
break
case 1749838196:u=A.cQ3(d,h)
v=A.cQ3(e,i)
w=A.cQ3(f,j)
x=k
break
case 1984719220:u=A.cQ9(d,h)
v=A.cQ9(e,i)
w=A.cQ9(f,j)
x=k
break
case 1816947060:u=A.cQ4(d,h)
v=A.cQ4(e,i)
w=A.cQ4(f,j)
x=k
break
case 1884055924:u=A.cQ6(d,h)
v=A.cQ6(e,i)
w=A.cQ6(f,j)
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
case 1936553316:u=A.cQ2(d,h)
v=A.cQ2(e,i)
w=A.cQ2(f,j)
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
n.saE(D.e.H(d*t+u*s))
n.saO(D.e.H(e*t+v*s))
n.saN(D.e.H(f*t+w*s))
n.saL(D.e.H(g*t+x*s))},
c_5(){var x,w,v=this,u=v.as
u===$&&C.d()
v.c=u.Z()
u=v.as.aa()
v.d=u
if(u!==1){v.c=0
return}x=v.as.dk(6)
for(w=0;w<6;++w)if(J.S(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.aa()
v.b=v.as.Z()
v.a=v.as.Z()
v.f=v.as.aa()
v.r=B.aZs[v.as.aa()]},
c_Y(){var x,w,v,u,t,s=this,r=s.ax
r.d=r.b
for(r=s.z;x=s.ax,x.d<x.c;){w=x.Z()
v=s.ax.aa()
x=s.ax
u=J.S(x.a,x.d++)
s.ax.iH(u)
if((u&1)===0)++s.ax.d
u=s.ax.Z()
x=s.ax
t=x.hg(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.ax.d
if(w===943868237)r.j(0,v,new A.awX(v))}},
c_Z(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.ay
h.d=h.b
x=h.Z()
if((x&1)!==0)++x
w=i.ay.dk(x)
h=i.w
D.b.a4(h)
if(x>0){v=w.aa()
u=$.oM()
u.$flags&2&&C.A(u)
u[0]=v
t=$.pI()[0]
if(t<0)t=-t
for(v=y.N,u=y.c,s=y.l,r=y.x,q=0;q<t;++q){p=new A.ax_(C.r(v,u),C.a([],s),C.a([],r))
p.bAo(w)
h.push(p)}}v=i.CW
o=new A.Bi(v)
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
A.oG(s,r,v,!0)
o.j8(0,p.e,p.f)
r=p.e
s=p.f
k=p.as
k===$&&C.d()
m+=r*s*k.length*n}if(m>Math.max(128*i.at,16777216))throw C.o(C.bW("PSD data is too small for its size"))
for(q=0;q<h.length;++q)h[q].csa(w,i)
x=i.ay.Z()
j=i.ay.dk(x)
if(x>0){j.aa()
j.aa()
j.aa()
j.aa()
j.aa()
j.aa()
j.b6()}},
c01(){var x,w,v,u,t,s,r=this,q=r.ch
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
s=new A.U7(s)
s.blC(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.d2O(r.r,r.f,r.a,r.b,r.x)},
gc0(){return this.a},
gaW(){return this.b}}
A.awX.prototype={
gaw(){return this.a}}
A.ax_.prototype={
bAo(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.Z(),a0=$.hx()
a0.$flags&2&&C.A(a0)
a0[0]=d
d=$.kR()
e.a=d[0]
a0[0]=a1.Z()
e.b=d[0]
a0[0]=a1.Z()
e.c=d[0]
a0[0]=a1.Z()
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
a0=$.oM()
a0.$flags&2&&C.A(a0)
a0[0]=d
v=$.pI()[0]
a1.Z()
e.as.push(new A.U7(v))}u=a1.Z()
if(u!==943868237)throw C.o(C.bW("Invalid PSD layer signature: "+D.c.hO(u,16)))
e.r=a1.Z()
e.w=a1.b6()
a1.b6()
e.y=a1.b6()
if(a1.b6()!==0)throw C.o(C.bW("Invalid PSD layer data"))
t=a1.Z()
s=a1.dk(t)
if(t>0){t=s.Z()
if(t>0){r=s.dk(t)
d=r.d
r.Z()
r.Z()
r.Z()
r.Z()
r.b6()
r.b6()
if(r.c-d===20)r.d+=2
else{r.b6()
r.b6()
r.Z()
r.Z()
r.Z()
r.Z()}}t=s.Z()
if(t>0)new A.bv3().bAm(s.dk(t))
t=s.b6()
s.iH(t)
q=4-D.c.a0(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.C;s.d<d;){u=s.Z()
if(u!==943868237)throw C.o(C.bW("PSD invalid signature for layer additional data: "+D.c.hO(u,16)))
n=s.iH(4)
t=s.Z()
m=s.hg(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.j(0,n,A.dsS(n,m))
if(n==="lrFX"){k=A.dl(o.a(a0.h(0,"lrFX")).b,null,0)
k.aa()
j=k.aa()
for(i=0;i<j;++i){k.iH(4)
h=k.iH(4)
g=k.Z()
if(h==="dsdw"){f=new A.awW()
p.push(f)
f.a=k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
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
k.aa()}else if(h==="isdw"){f=new A.awZ()
p.push(f)
f.a=k.Z()
k.Z()
k.Z()
k.Z()
k.Z()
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
k.aa()}else if(h==="oglw"){f=new A.ax1()
p.push(f)
f.a=k.Z()
k.Z()
k.Z()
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
k.aa()}}else if(h==="iglw"){f=new A.awY()
p.push(f)
f.a=k.Z()
k.Z()
k.Z()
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
k.aa()}}else if(h==="bevl"){f=new A.awV()
p.push(f)
f.a=k.Z()
k.Z()
k.Z()
k.Z()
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
k.aa()}}else if(h==="sofi"){f=new A.ax2()
p.push(f)
f.a=k.Z()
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
csa(d,e){var x,w,v,u,t,s=this,r=0
for(;;){x=s.as
x===$&&C.d()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.d()
v=s.f
v===$&&C.d()
x.csi(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.d()
t=s.f
t===$&&C.d()
s.cx=A.d2O(w,v,u,t,x)}}
A.U8.prototype={}
A.bv4.prototype={
lw(d){var x,w
try{x=A.d2N(d,null).c
return x===943870035}catch(w){return!1}},
pl(d,e){return C.h6(new A.bv6(this,d,e))},
c_4(d,e){var x,w,v,u=this
if(u.jU(d)==null)return null
x=u.a==null?null:1
if(x==null)x=0
if(x===1)return u.il(0)
for(w=null,v=0;v<x;++v){e=u.il(v)
if(e==null)continue
if(w==null){e.w=B.PE
w=e}else w.qb(e)}return w},
jU(d){return C.h6(new A.bv7(this,d))},
il(d){return C.h6(new A.bv5(this,d))}}
A.ax5.prototype={}
A.Bx.prototype={
aQ(d,e){return new A.Bx(this.a*e,this.b*e,this.c*e)},
ag(d,e){return new A.Bx(this.a+e.a,this.b+e.b,this.c+e.c)},
aH(d,e){return new A.Bx(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.nm.prototype={
aQ(d,e){var x=this
return new A.nm(x.a*e,x.b*e,x.c*e,x.d*e)},
ag(d,e){var x=this
return new A.nm(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aH(d,e){var x=this
return new A.nm(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a6X.prototype={
gc0(){return this.a},
gaW(){return this.b}}
A.Ua.prototype={
gaW(){return this.f},
gc0(){return this.r}}
A.ax4.prototype={
gc0(){return this.a},
gaW(){return this.b}}
A.u0.prototype={
sa92(d){var x=this.a,w=this.b
x.$flags&2&&C.A(x)
x[w+1]=d},
au1(){var x=this.e,w=this.d
if(x)return new A.Bx(B.iF[w>>>9],B.iF[w>>>4&31],B.h6[w&15])
else return new A.Bx(B.h6[w>>>7&15],B.h6[w>>>3&15],B.AT[w&7])},
au3(){var x=this.e,w=this.d
if(x)return new A.nm(B.iF[w>>>9],B.iF[w>>>4&31],B.h6[w&15],255)
else return new A.nm(B.h6[w>>>7&15],B.h6[w>>>3&15],B.AT[w&7],B.AT[w>>>11&7])},
au2(){var x=this.r,w=this.f
if(x)return new A.Bx(B.iF[w>>>10],B.iF[w>>>5&31],B.iF[w&31])
else return new A.Bx(B.h6[w>>>8&15],B.h6[w>>>4&15],B.h6[w&15])},
au4(){var x=this.r,w=this.f
if(x)return new A.nm(B.iF[w>>>10],B.iF[w>>>5&31],B.iF[w&31],255)
else return new A.nm(B.h6[w>>>8&15],B.h6[w>>>4&15],B.h6[w&15],B.AT[w>>>12&7])},
a0b(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
vy(){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sa92(x.a0b())
x.d=w>>>1&16383
x.sa92(x.a0b())
x.e=(w>>>15&1)===1
x.sa92(x.a0b())
x.f=w>>>16&32767
x.sa92(x.a0b())
x.r=(w>>>31&1)===1
x.sa92(x.a0b())}}
A.bvy.prototype={
lw(d){var x,w
try{x=this.jU(d)
return x!=null}catch(w){return!1}},
jU(d){return C.h6(new A.bvB(this,d))},
c5f(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.bGL(d)
if(x!=null){w.a=d
return w.b=x}}x=w.bH8(d)
if(x!=null){w.a=d
return w.b=x}x=w.bH6(d)
if(x!=null){w.a=d
return w.b=x}return null},
bH8(d){var x,w,v=C.db(d,!1,null,0)
if(v.c-v.d<52)return null
if(v.Z()!==55727696)return null
x=C.a([0,0,0,0],y.t)
w=new A.Ua(x)
v.Z()
w.b=v.Z()
x[0]=v.b6()
x[1]=v.b6()
x[2]=v.b6()
x[3]=v.b6()
v.Z()
v.Z()
w.f=v.Z()
w.r=v.Z()
v.Z()
v.Z()
v.Z()
v.Z()
w.Q=v.Z()
return w},
bH6(d){var x,w,v=C.db(d,!1,null,0)
if(v.Z()!==52)return null
x=new A.a6X()
x.b=v.Z()
x.a=v.Z()
v.Z()
x.d=v.Z()
v.Z()
x.f=v.Z()
v.Z()
v.Z()
v.Z()
x.y=v.Z()
w=v.Z()
x.z=w
x.Q=v.Z()
if(w!==559044176)return null
return x},
bGL(d){var x,w,v,u,t,s,r=null,q=d.length,p=C.db(d,!1,r,0)
if(p.Z()!==0)return r
x=new A.ax4()
x.b=p.Z()
x.a=p.Z()
p.Z()
p.Z()
p.Z()
p.Z()
p.Z()
p.Z()
p.Z()
w=p.Z()
x.y=w
if(w===559044176)return r
v=0
u=8
if(!(q===32)){t=0
for(;;){if(!(t<10)){v=1
break}s=t<<1>>>0
if((D.c.cc(64,s)&q)>>>0!==0){u=D.c.cc(16,t)
v=1
break}if((D.c.cc(128,s)&q)>>>0!==0){u=D.c.cc(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
il(d){return C.h6(new A.bvz(this,d))},
bGZ(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
A.oG(u.gc0(),v.b.gaW(),v.c,!1)
u=v.b
if(u instanceof A.ax4){u=u.a
x=v.b.gaW()
w=v.a
w.toString
return v.aJi(u,x,w)}else if(u instanceof A.a6X){u=v.a
u.toString
return v.bH5(u)}else if(u instanceof A.Ua){u=v.a
u.toString
return v.bH7(u)}return null},
pl(d,e){return C.h6(new A.bvA(this,d,e))},
c_g(d,e){if(this.jU(d)==null)return null
return this.il(0)},
bH5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.T.a(x)
w=C.db(d,!1,k,0)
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
r.saE(p&240)
r.saO((p&15)<<4)
r.saN(q&240)
r.saL((q&15)<<4)}return s
case 17:s=C.hR(k,k,D.am,0,D.bP,t,k,0,4,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
o=w.aa()
n=(o&1)!==0?255:0
r.saE(o>>>8&248)
r.saO(o>>>3&248)
r.saN((o&62)<<2)
r.saL(n)}return s
case 18:s=C.hR(k,k,D.am,0,D.bP,t,k,0,4,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
r.saE(J.S(w.a,w.d++))
r.saO(J.S(w.a,w.d++))
r.saN(J.S(w.a,w.d++))
r.saL(J.S(w.a,w.d++))}return s
case 19:s=C.hR(k,k,D.am,0,D.bP,t,k,0,3,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
o=w.aa()
r.saE(o>>>8&248)
r.saO(o>>>3&252)
r.saN((o&31)<<3)}return s
case 20:s=C.hR(k,k,D.am,0,D.bP,t,k,0,3,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
o=w.aa()
r.saE((o&31)<<3)
r.saO(o>>>2&248)
r.saN(o>>>7&248)}return s
case 21:s=C.hR(k,k,D.am,0,D.bP,t,k,0,3,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
r.saE(J.S(w.a,w.d++))
r.saO(J.S(w.a,w.d++))
r.saN(J.S(w.a,w.d++))}return s
case 22:s=C.hR(k,k,D.am,0,D.bP,t,k,0,1,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();)x.gq().saE(J.S(w.a,w.d++))
return s
case 23:s=C.hR(k,k,D.am,0,D.bP,t,k,0,4,k,D.am,u,!1)
for(x=s.a,x=x.gJ(x);x.l();){r=x.gq()
n=J.S(w.a,w.d++)
m=J.S(w.a,w.d++)
r.saE(m)
r.saO(m)
r.saN(m)
r.saL(n)}return s
case 24:return k
case 25:return x.y===0?l.b11(u,t,w.bT()):l.aJi(u,t,w.bT())}return k},
bH7(d){var x,w,v,u=this
if(!(u.b instanceof A.Ua))return null
x=C.db(d,!1,null,0)
w=x.d+=52
v=y.k.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.b11(v.r,v.f,x.bT())
case 3:return u.aJi(v.r,v.f,x.bT())}return null},
b11(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=C.hR(b5,b5,D.am,0,D.bP,c6,b5,0,3,b5,D.am,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.mQ(D.p.ga9(c7),0,null),c0=new A.u0(b9),c1=new A.u0(J.mQ(D.p.ga9(c7),0,null)),c2=new A.u0(J.mQ(D.p.ga9(c7),0,null)),c3=new A.u0(J.mQ(D.p.ga9(c7),0,null)),c4=new A.u0(J.mQ(D.p.ga9(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.By(v,x)<<1>>>0
c0.vy()
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.By(l,p)<<1>>>0
c1.vy()
c2.b=A.By(k,p)<<1>>>0
c2.vy()
c3.b=A.By(l,o)<<1>>>0
c3.vy()
c4.b=A.By(k,o)<<1>>>0
c4.vy()
j=c1.au1()
i=B.ey[r][0]
h=c2.au1()
g=B.ey[r][1]
f=c3.au1()
e=B.ey[r][2]
d=c4.au1()
a0=B.ey[r][3]
a1=c1.au2()
a2=B.ey[r][0]
a3=c2.au2()
a4=B.ey[r][1]
a5=c3.au2()
a6=B.ey[r][2]
a7=c4.au2()
a8=B.ey[r][3]
a9=B.WU[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.c.U((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.c.U((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.c.U((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.ke(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
aJi(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=C.hR(a4,a4,D.am,0,D.bP,b5,a4,0,4,a4,D.am,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.mQ(D.p.ga9(b6),0,null),a9=new A.u0(a8),b0=new A.u0(J.mQ(D.p.ga9(b6),0,null)),b1=new A.u0(J.mQ(D.p.ga9(b6),0,null)),b2=new A.u0(J.mQ(D.p.ga9(b6),0,null)),b3=new A.u0(J.mQ(D.p.ga9(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.By(v,x)<<1>>>0
a9.vy()
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.By(l,p)<<1>>>0
b0.vy()
b1.b=A.By(k,p)<<1>>>0
b1.vy()
b2.b=A.By(l,o)<<1>>>0
b2.vy()
b3.b=A.By(k,o)<<1>>>0
b3.vy()
j=b0.au3()
i=B.ey[r][0]
h=b1.au3()
g=B.ey[r][1]
g=new A.nm(j.a*i,j.b*i,j.c*i,j.d*i).ag(0,new A.nm(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.au3()
i=B.ey[r][2]
i=g.ag(0,new A.nm(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.au3()
g=B.ey[r][3]
f=i.ag(0,new A.nm(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.au4()
h=B.ey[r][0]
i=b1.au4()
j=B.ey[r][1]
j=new A.nm(g.a*h,g.b*h,g.c*h,g.d*h).ag(0,new A.nm(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.au4()
h=B.ey[r][2]
h=j.ag(0,new A.nm(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.au4()
j=B.ey[r][3]
e=h.ag(0,new A.nm(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.WU[s+t&3]
j=d[0]
i=d[1]
a0=D.c.U(f.a*j+e.a*i,7)
a1=D.c.U(f.b*j+e.b*i,7)
a2=D.c.U(f.c*j+e.c*i,7)
a3=D.c.U(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.j0(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.aBf.prototype={
bi(d){var x,w=this
if(d.c-d.d<18)return
w.a=d.b6()
w.b=d.b6()
x=d.b6()
w.c=x<12?B.aIJ[x]:B.Cu
d.aa()
w.e=d.aa()
w.f=d.b6()
d.aa()
d.aa()
w.x=d.aa()
w.y=d.aa()
w.z=d.b6()
w.Q=d.b6()},
bjq(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.l3||w===B.l4){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc0(){return this.x},
gaW(){return this.y}}
A.pl.prototype={
O(){return"TgaImageType."+this.b}}
A.bKE.prototype={
pl(d,e){return C.h6(new A.bKG(this,d,e))},
c6m(d,e){if(this.jU(d)==null)return null
return this.il(0)},
jU(d){return C.h6(new A.bKH(this,d))},
c6o(d){var x,w,v,u,t=this
t.a=new A.aBf(B.Cu)
x=C.db(d,!1,null,0)
t.b=x
w=x.dk(18)
t.a.bi(w)
x=t.a
if(!x.bjq()||x.x<1||x.y<1)return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.l3||u===B.l4)x.as=v.dk(x.e*D.c.U(x.f,3)).bT()
x=t.a
x.ax=t.b.d
return x},
il(d){return C.h6(new A.bKF(this,d))},
c6n(d){var x=this,w=x.a
if(w==null)return null
A.oG(w.x,w.y,x.c,!1)
w=x.a.c
if(w===B.adR)return x.b10()
else if(w===B.adQ||w===B.l4)return x.bHb()
else if(w===B.l3)return x.b10()
return null},
b0R(d,e){var x,w,v,u,t,s,r,q=this,p=C.db(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.d()
x=o.aa()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.v2(s,w)
e.v1(s,v)
e.v0(s,u)
e.v_(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.S(p.a,p.d++)
v=J.S(p.a,p.d++)
w=J.S(p.a,p.d++)
t=r?J.S(p.a,p.d++):255
e.v2(s,w)
e.v1(s,v)
e.v0(s,u)
e.v_(s,t)}}},
bHb(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=C.hR(i,i,D.am,0,D.bP,a0,i,0,a1,i,D.am,d,h===B.l3||h===B.l4)
h=x.a
if((h==null?i:h.ge5())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.ge5()
d.toString
j.b0R(h,d)}w=x.gc0()
v=x.gaW()-1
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
if(d!=null)d.mh(u,v,q)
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
if(d!=null)d.j0(u,v,q,m,l,k)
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
if(d!=null)d.j0(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.S(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.mh(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.aa()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.j0(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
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
if(d!=null)d.j0(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
b10(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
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
u=u==null?h:u.ge5()
u.toString
i.b0R(x,u)}if(w===8)for(q=r.gaW()-1;q>=0;--q){p=0
for(;;){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.S(g.a,g.d++)
g=r.a
if(g!=null)g.mh(p,q,o);++p}}else if(g)for(q=r.gaW()-1;q>=0;--q){p=0
for(;;){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.aa()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.j0(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gaW()-1;q>=0;--q){p=0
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
if(g!=null)g.j0(p,q,j,k,l,m);++p}}return r}}
A.bKO.prototype={
dD(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.b6()}for(x=t.a,w=0;v=t.c,d>v;){w=D.c.c2(w,v)+(t.b&E.m1[v])
d-=v
t.c=8
t.b=J.S(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.b6()}x=D.c.c2(w,d)
v=t.b
u=t.c-d
w=x+(D.c.lG(v,u)&E.m1[d])
t.c=u}return w}}
A.aBh.prototype={
k(d){var x=this,w=x.a,v=$.cMT().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
h1(){var x,w,v,u,t,s=this,r=s.e
if(r!=null)return r
r=s.f
x=s.d
r.d=x
w=s.c
v=s.b
u=v!==D.al
if(w*(u?D.kg[v.a]:0)>r.c-x)throw C.o(C.bW("Invalid TIFF tag "+s.a+" count: "+w))
t=r.dk(w*(u?D.kg[v.a]:0))
switch(v.a){case 1:return s.e=new C.AM(new Uint8Array(C.bp(t.dk(w).bT())))
case 2:return s.e=new C.K3(w===0?"":t.iH(w-1))
case 7:return s.e=new C.AM(new Uint8Array(C.bp(t.dk(w).bT())))
case 3:return s.e=C.d_V(t,w)
case 4:return s.e=C.d_Q(t,w)
case 5:return s.e=C.d_R(t,w)
case 11:return s.e=C.d_W(t,w)
case 12:return s.e=C.d_P(t,w)
case 6:return s.e=new C.Ex(new Int8Array(C.bp(J.cNd(D.p.ga9(t.bT()),0,w))))
case 8:return s.e=C.d_U(t,w)
case 9:return s.e=C.d_S(t,w)
case 10:return s.e=C.d_T(t,w)
case 13:case 0:return null}}}
A.bKS.prototype={
cfF(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.c.ac(u.a+7,8)
for(w=0,v=0;v<g;++v){u.aJg(d,w,f)
w+=x}},
aJg(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){while(w){v=p.Bo(10)
u=B.Xn[v]
t=D.c.U(u,1)&15
if(t===12){u=B.zd[(v<<2&12|p.p_(2))>>>0]
s=D.c.U(u,1)
f+=D.c.U(u,4)&4095
p.kU(4-(s&7))}else if(t===0)throw C.o(C.bW("TIFFFaxDecoder0"))
else if(t===15)throw C.o(C.bW("TIFFFaxDecoder1"))
else{f+=D.c.U(u,5)&2047
p.kU(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}while(!w){u=B.RL[p.p_(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.Tv[p.Bo(9)]
t=D.c.U(u,1)&15
r=D.c.U(u,5)&2047
if(t===12){p.kU(5)
u=B.zd[p.p_(4)]
s=D.c.U(u,1)
r=D.c.U(u,4)&4095
p.q6(d,e,f,r)
f+=r
p.kU(4-(s&7))}else if(t===15)throw C.o(C.bW("TIFFFaxDecoder2"))
else{p.q6(d,e,f,r)
f+=r
p.kU(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.RH[p.p_(2)]
r=u>>>5&2047
p.q6(d,e,f,r)
f+=r
p.kU(2-(u>>>1&15))
p.f[p.d++]=f}else{p.q6(d,e,f,r)
f+=r
p.kU(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
cfG(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.c.ac(x+7,8)
v=C.by(2,null,!1,y.I)
e.at=a3&1
e.as=a3>>>2&1
if(e.b7F()!==1)throw C.o(C.bW("TIFFFaxDecoder3"))
e.aJg(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.b7F()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
for(;;){r.toString
if(!(r<x))break
e.b32(q,p,v)
n=v[0]
m=v[1]
l=B.X3[e.p_(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.q6(d,u,r,m-r)}e.kU(7-j)
r=m
q=r}else if(k===1){e.kU(7-j)
i=o+1
h=i+1
if(p){r+=e.awj()
e.f[o]=r
g=e.awi()
e.q6(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.awi()
e.q6(d,u,r,g)
r+=g
e.f[o]=r
r+=e.awj()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.q6(d,u,r,f-r)
e.kU(7-j)}else throw C.o(C.bW("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.aJg(d,u,a1)
u+=w}},
cfY(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.c.ac(x+7,8)
v=C.by(2,null,!1,y.I)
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
a2.b32(p,o,v)
m=v[0]
l=v[1]
k=B.X3[a2.p_(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.q6(a3,t,q,l-q)}a2.kU(7-i)
q=l
p=q}else if(j===1){a2.kU(7-i)
h=n+1
g=h+1
if(o){q+=a2.awj()
r[n]=q
f=a2.awi()
a2.q6(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.awi()
a2.q6(a3,t,q,f)
q+=f
r[n]=q
q+=a2.awj()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.q6(a3,t,q,e-q)
a2.kU(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.p_(3)!==7)throw C.o(C.bW("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){while(a2.p_(1)!==1)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.p_(1)===0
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
a2.q6(a3,t,q,1);++q
n=h}}}else throw C.o(C.bW("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
awj(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.Bo(10)
u=B.Xn[v]
t=D.c.U(u,1)&15
if(t===12){u=B.zd[(v<<2&12|r.p_(2))>>>0]
s=D.c.U(u,1)
x+=D.c.U(u,4)&4095
r.kU(4-(s&7))}else if(t===0)throw C.o(C.bW("TIFFFaxDecoder0"))
else if(t===15)throw C.o(C.bW("TIFFFaxDecoder1"))
else{x+=D.c.U(u,5)&2047
r.kU(10-t)
if((u&1)===0)w=!1}}return x},
awi(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.RL[r.p_(4)]
u=v>>>5&2047
if(u===100){v=B.Tv[r.Bo(9)]
t=D.c.U(v,1)&15
s=D.c.U(v,5)
if(t===12){r.kU(5)
v=B.zd[r.p_(4)]
s=D.c.U(v,1)
x+=D.c.U(v,4)&4095
r.kU(4-(s&7))}else if(t===15)throw C.o(C.bW("TIFFFaxDecoder2"))
else{x+=s&2047
r.kU(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.RH[r.p_(2)]
x+=v>>>5&2047
r.kU(2-(v>>>1&15))}else{x+=u
r.kU(4-(v>>>1&15))}w=!0}}return x},
b7F(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.Bo(12)!==1)throw C.o(C.bW("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.Bo(x)!==0)throw C.o(C.bW(u))
if(x<4)if(v.Bo(8)!==0)throw C.o(C.bW(u))
while(w=v.Bo(8),w!==1)if(w!==0)throw C.o(C.bW(u))}if(v.at===0)return 1
else return v.p_(1)},
b32(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
q6(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.c.U(s,3),p=s&7
if(p>0){x=D.c.c2(1,7-p)
w=J.S(d.a,d.d+q)
for(;;){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.j(0,q,w)}q=D.c.U(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.dD(d.a,d.d+q,255)
s+=8}while(s<r){q=D.c.U(s,3)
v=J.S(d.a,d.d+q)
t=D.c.c2(1,7-(s&7))
J.dD(d.a,d.d+q,(v|t)>>>0);++s}},
Bo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
l=D.c.dV(t&B.Hl[n],8-n)
if(o!==0){l=D.c.c2(l,o)|D.c.dV(s&B.Hl[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
p_(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
if(p>=0){o=D.c.dV(s&E.m1[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.c.c2(s&E.m1[r],-p)|D.c.dV(t&B.Hl[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kU(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.aBi.prototype={
bAx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.dl(d,h,0),f=d.aa()
for(x=i.a,w=0;w<f;++w){v=d.aa()
u=d.aa()
t=d.Z()
if(u>13){d.d+=4
continue}s=D.Vu[u]
if(t*D.kg[u]>4)r=d.Z()
else{r=d.d
d.d=r+4}q=new A.aBh(v,s,t,r,g)
x.j(0,v,q)
if(v===256){p=q.h1()
p=p==null?h:p.H(0)
i.b=p==null?0:p}else if(v===257){p=q.h1()
p=p==null?h:p.H(0)
i.c=p==null?0:p}else if(v===262){o=q.h1()
n=o==null?h:o.H(0)
if(n==null)n=17
if(n<17)i.d=B.aH1[n]
else i.d=B.K7}else if(v===259){p=q.h1()
p=p==null?h:p.H(0)
i.e=p==null?0:p}else if(v===258){p=q.h1()
p=p==null?h:p.H(0)
i.f=p==null?0:p}else if(v===277){p=q.h1()
p=p==null?h:p.H(0)
i.r=p==null?0:p}else if(v===317){p=q.h1()
p=p==null?h:p.H(0)
i.Q=p==null?0:p}else if(v===339){p=q.h1()
o=p==null?h:p.H(0)
i.x=B.aHv[o==null?0:o]}else if(v===320){o=q.h1()
if(o!=null){p=J.djS(D.p.ga9(o.tn()))
i.id=p
i.k1=0
p=p.length/3|0
i.k2=p
i.k3=p*2}}}p=i.id
m=p!=null
if(m&&i.d===B.K8)i.r=1
if(i.b===0||i.c===0)return
if(m&&i.f===8){l=p.length
for(m=p.$flags|0,w=0;w<l;++w){k=p[w]
m&2&&C.A(p)
p[w]=k>>>8}}if(i.d===B.K6)i.z=!0
i.w=i.r
if(x.R(324)){i.ay=i.MG(322)
i.ch=i.MG(323)
i.CW=i.ayD(324)
i.cx=i.ayD(325)}else{i.ay=i.ayC(322,i.b)
if(!x.R(278))p=i.ch=i.ayC(323,i.c)
else{j=i.MG(278)
if(j===-1){p=i.c
i.ch=p}else{i.ch=j
p=j}}m=i.c
if(p>m)i.ch=m
i.CW=i.ayD(273)
i.cx=i.ayD(279)}p=i.b
m=i.ay
i.cy=D.c.dC(p+m-1,m)
m=i.c
p=i.ch
i.db=D.c.dC(m+p-1,p)
i.dy=i.ayC(266,1)
i.fr=i.MG(292)
i.fx=i.MG(293)
i.MG(338)
switch(i.d.a){case 0:case 1:x=i.f
if(x===1&&i.r===1)i.y=B.K5
else if(x===4&&i.r===1)i.y=B.bju
else if(D.c.a0(x,8)===0){x=i.r
if(x===1)i.y=B.bjv
else if(x===2)i.y=B.bjw
else i.y=B.t0}break
case 2:if(D.c.a0(i.f,8)===0){x=i.r
if(x===3)i.y=B.adT
else if(x===4)i.y=B.bjy
else i.y=B.t0}break
case 3:x=!1
if(i.r===1)if(i.id!=null){x=i.f
x=x===4||x===8||x===16}if(x)i.y=B.bjx
break
case 4:if(i.f===1&&i.r===1)i.y=B.K5
break
case 6:if(i.e===7&&i.f===8&&i.r===3)i.y=B.adT
else{if(x.R(530)){o=x.h(0,530).h1()
i.as=o.H(0)
x=i.at=o.hN(0,1)}else x=i.at=i.as=2
p=i.as
p===$&&C.d()
if(p*x===1)i.y=B.t0
else if(i.f===8&&i.r===3)i.y=B.bjz}break
case 5:if(D.c.a0(i.f,8)===0)i.y=B.t0
x=i.r
if(x===4)i.w=3
else if(x===5)i.w=4
break
default:if(D.c.a0(i.f,8)===0)i.y=B.t0
break}},
cB(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.x,d=e===B.t_,a0=e===B.bK
e=g.f
if(e===1)x=D.fX
else if(e===2)x=D.hw
else{if(e===4)e=D.hx
else if(d&&e===16)e=D.im
else if(d&&e===32)e=D.j9
else if(d&&e===64)e=D.k4
else if(a0&&e===8)e=D.lJ
else if(a0&&e===16)e=D.lK
else if(a0&&e===32)e=D.lL
else if(e===16)e=D.dv
else e=e===32?D.k5:D.am
x=e}w=g.id!=null&&g.d===B.K8
v=w?3:g.w
e=g.b
u=C.hR(f,f,x,0,D.bP,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.ge5()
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
e.qY(k,t[l],t[m],t[n])}}j=0
i=0
for(;;){e=g.db
e===$&&C.d()
if(!(j<e))break
h=0
for(;;){e=g.cy
e===$&&C.d()
if(!(h<e))break
g.bHh(a1,u,h,j);++h;++i}++j}return u},
bHh(b3,b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null
if(b1.y===B.K5){b1.bGQ(b3,b4,b5,b6)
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
else if(u===5){w=C.db(new Uint8Array(p),!1,b2,0)
v=A.d1l()
try{v.Po(A.dl(b3,x,0),w.a)}catch(o){}if(b1.Q===2)for(n=0;n<b1.ch;++n){m=b1.r
u=b1.ay
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.S(u.a,u.d+l)
j=w
i=b1.r
i=J.S(j.a,j.d+(l-i))
J.dD(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=C.db(new Uint8Array(p),!1,b2,0)
b1.b0Y(b3,p,w.a)}else if(u===32946||u===8){h=b3.aUR(0,0,x)
u=b1.f
g=u<8?1:D.c.U(u+7,3)
w=C.db(C.aWI(h,b1.ay*b1.ch*b1.r*g),!1,b2,0)}else if(u===6||u===7){h=b3.aUR(0,0,x)
f=C.cPe().cB(y.p.a(h))
if(f!=null)b1.bT9(f,b4,s,q,b1.ay,b1.ch)
return}else throw C.o(C.bW("Unsupported Compression Type: "+u))
e=C.a([0,0,0],y.t)
for(d=q,a0=0;a0<b1.ch;++a0,++d)for(a1=s,a2=0;a2<b1.ay;++a2,++a1){u=w
if(u.d>=u.c||a1>=b1.b||d>=b1.c)break
u=b1.r
if(u===1){u=b1.x
if(u===B.t_){u=b1.f
if(u===32){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a3=$.HS()[0]}else if(u===64)a3=w.aET()
else if(u===16){u=w.aa()
r=$.fH
a3=(r!=null?r:C.hl())[u]}else a3=0
if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.mh(a1,d,a3)}}else{r=b1.f
if(r===8)if(u===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a3=$.pJ()[0]}else{u=w
a3=J.S(u.a,u.d++)}else if(r===16)if(u===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a3=$.pI()[0]}else a3=w.aa()
else if(r===32)if(u===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a3=$.kR()[0]}else a3=w.Z()
else a3=0
if(b1.d===B.K6){u=b4.a
a4=u==null?b2:u.gbS()
a3=(a4==null?0:a4)-a3}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.mh(a1,d,a3)}}}else if(u===2){u=b1.f
if(u===8){if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a5=$.pJ()[0]}else{u=w
a5=J.S(u.a,u.d++)}if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.pJ()[0]}else{u=w
a6=J.S(u.a,u.d++)}}else if(u===16){if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a5=$.pI()[0]}else a5=w.aa()
if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.pI()[0]}else a6=w.aa()}else if(u===32){if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a5=$.kR()[0]}else a5=w.Z()
if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.kR()[0]}else a6=w.Z()}else{a5=0
a6=0}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.j0(a1,d,a5,0,0,a6)}}else if(u===3){u=b1.x
if(u===B.t_){u=b1.f
if(u===32){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
u=$.HS()
a7=u[0]
r[0]=w.Z()
a8=u[0]
r[0]=w.Z()
a9=u[0]}else{a8=0
a9=0
if(u===64)a7=w.aET()
else if(u===16){u=w.aa()
r=$.fH
a7=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fH
a8=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fH
a9=(r!=null?r:C.hl())[u]}else a7=0}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.ke(a1,d,a7,a8,a9)}}else{r=b1.f
if(r===8){if(u===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.pJ()[0]}else{u=w
a7=J.S(u.a,u.d++)}if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.pJ()[0]}else{u=w
a8=J.S(u.a,u.d++)}if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.pJ()[0]}else{u=w
a9=J.S(u.a,u.d++)}}else if(r===16){if(u===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.pI()[0]}else a7=w.aa()
if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.pI()[0]}else a8=w.aa()
if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.pI()[0]}else a9=w.aa()}else if(r===32){if(u===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.kR()[0]}else a7=w.Z()
if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.kR()[0]}else a8=w.Z()
if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.kR()[0]}else a9=w.Z()}else{a7=0
a8=0
a9=0}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.ke(a1,d,a7,a8,a9)}}}else if(u>=4)if(b1.x===B.t_){u=b1.f
if(u===32){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
u=$.HS()
a7=u[0]
r[0]=w.Z()
a8=u[0]
r[0]=w.Z()
a9=u[0]
r[0]=w.Z()
b0=u[0]}else{a8=0
a9=0
b0=0
if(u===64)a7=w.aET()
else if(u===16){u=w.aa()
r=$.fH
a7=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fH
a8=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fH
a9=(r!=null?r:C.hl())[u]
u=w.aa()
r=$.fH
b0=(r!=null?r:C.hl())[u]}else a7=0}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.j0(a1,d,a7,a8,a9,b0)}}else{u=b4.a
a6=u==null?b2:u.gbS()
if(a6==null)a6=0
u=b1.f
if(u===8){if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.pJ()[0]}else{u=w
a7=J.S(u.a,u.d++)}if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.pJ()[0]}else{u=w
a8=J.S(u.a,u.d++)}if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.pJ()[0]}else{u=w
a9=J.S(u.a,u.d++)}if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
b0=$.pJ()[0]}else{u=w
b0=J.S(u.a,u.d++)}if(b1.r===5)if(b1.x===B.bK){u=w
u=J.S(u.a,u.d++)
r=$.oN()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.pJ()[0]}else{u=w
a6=J.S(u.a,u.d++)}}else if(u===16){if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.pI()[0]}else a7=w.aa()
if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.pI()[0]}else a8=w.aa()
if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.pI()[0]}else a9=w.aa()
if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
b0=$.pI()[0]}else b0=w.aa()
if(b1.r===5)if(b1.x===B.bK){u=w.aa()
r=$.oM()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.pI()[0]}else a6=w.aa()}else if(u===32){if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a7=$.kR()[0]}else a7=w.Z()
if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a8=$.kR()[0]}else a8=w.Z()
if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a9=$.kR()[0]}else a9=w.Z()
if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
b0=$.kR()[0]}else b0=w.Z()
if(b1.r===5)if(b1.x===B.bK){u=w.Z()
r=$.hx()
r.$flags&2&&C.A(r)
r[0]=u
a6=$.kR()[0]}else a6=w.Z()}else{a7=0
a8=0
a9=0
b0=0}if(b1.d===B.adU){A.daw(a7,a8,a9,b0,e)
a7=e[0]
a8=e[1]
a9=e[2]
b0=a6}if(a1<b1.b&&d<b1.c){u=b4.a
if(u!=null)u.j0(a1,d,a7,a8,a9,b0)}}}}else throw C.o(C.bW("Unsupported bitsPerSample: "+u))},
bT9(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.d6(v,x,null)
if(u==null)u=new C.ft()
e.Ew(v+f,w,u)}},
bGQ(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cy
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
if(r===32773){q=D.c.a0(a2,8)===0?D.c.ac(a2,8)*u:(D.c.ac(a2,8)+1)*u
x=C.db(new Uint8Array(a2*u),!1,a1,0)
a0.b0Y(a3,q,x.a)}else if(r===5){x=C.db(new Uint8Array(a2*u),!1,a1,0)
A.d1l().Po(A.dl(a3,s,0),x.a)
if(a0.Q===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.S(a2.a,a2.d+n)
r=x
m=a0.r
m=J.S(r.a,r.d+(n-m))
J.dD(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=C.db(new Uint8Array(a2*u),!1,a1,0)
try{A.cRf(a0.dy,a0.ay,a0.ch).cfF(x,a3,0,a0.ch)}catch(l){}}else if(r===3){x=C.db(new Uint8Array(a2*u),!1,a1,0)
try{A.cRf(a0.dy,a0.ay,a0.ch).cfG(x,a3,0,a0.ch,a0.fr)}catch(l){}}else if(r===4){x=C.db(new Uint8Array(a2*u),!1,a1,0)
try{A.cRf(a0.dy,a0.ay,a0.ch).cfY(x,a3,0,a0.ch,a0.fx)}catch(l){}}else if(r===8||r===32946)x=C.db(C.aWI(a3.aUR(0,0,s),D.c.U(a0.ay+7,3)*a0.ch),!1,a1,0)
else if(r===1)x=a3
else throw C.o(C.bW("Unsupported Compression Type: "+r))
k=new A.bKO(x)
j=a4.gbS()
a2=a0.z
i=a2?j:0
h=a2?0:j
for(g=t,f=0;f<a0.ch;++f,++g){for(e=v,d=0;d<a0.ay;++d,++e){a2=a4.a
u=a2==null
r=u?a1:a2.b
if(g<(r==null?0:r)){a2=u?a1:a2.a
a2=e>=(a2==null?0:a2)}else a2=!0
if(a2)break
a2=k.dD(1)
u=a4.a
if(a2===0){if(u!=null)u.ke(e,g,i,0,0)}else if(u!=null)u.ke(e,g,h,0,0)}k.c=0}},
b0Y(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.bS(f),w=0,v=0;v<e;){u=w+1
t=J.S(d.a,d.d+w)
s=$.oN()
s.$flags&2&&C.A(s)
s[0]=t
r=$.pJ()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.j(f,v,J.S(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.S(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.j(f,v,o)}}}}},
ayC(d,e){var x=this.a
if(!x.R(d))return e
x=x.h(0,d).h1()
x=x==null?null:x.H(0)
return x==null?0:x},
MG(d){return this.ayC(d,0)},
ayD(d){var x,w=this.a
if(!w.R(d))return null
x=w.h(0,d)
w=x.h1()
w.toString
return C.a5a(x.c,w.gx5(w),!0,y.q)}}
A.N2.prototype={
O(){return"TiffFormat."+this.b}}
A.lh.prototype={
O(){return"TiffPhotometricType."+this.b}}
A.uj.prototype={
O(){return"TiffImageType."+this.b}}
A.bKT.prototype={
gc0(){return this.a},
gaW(){return this.b}}
A.bmH.prototype={
Po(d,e){var x,w,v,u,t,s,r=this
r.r=e
x=J.aL(e)
r.w=0
w=y.p.a(d.a)
r.e=w
r.f=w.length
r.b=d.d
if(w[0]===0&&w[1]===1)throw C.o(C.bW("Invalid LZW Data"))
r.b51()
r.d=r.c=0
v=r.aKq()
w=r.x
u=0
for(;;){if(!(v!==257&&r.w<x))break
if(v===256){r.b51()
v=r.aKq()
r.as=0
if(v===257)break
J.dD(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.b3k(v)
t=r.as
t===$&&C.d()
s=t-1
for(;s>=0;--s)J.dD(r.r,r.w++,w[s])
r.aZh(u,w[r.as-1])}else{r.b3k(u)
t=r.as
t===$&&C.d()
s=t-1
for(;s>=0;--s)J.dD(r.r,r.w++,w[s])
J.dD(r.r,r.w++,w[r.as-1])
r.aZh(u,w[r.as-1])}u=v}v=r.aKq()}},
aZh(d,e){var x,w=this,v=w.y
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
b3k(d){var x,w,v,u,t,s,r=this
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
aKq(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.c.dV(t.c,s)&B.aCo[w-9]},
b51(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.bk.ds(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.A(x)
x[w]=w}v.a=9
v.Q=258}}
A.bKP.prototype={
il(d){return C.h6(new A.bKQ(this,d))},
c6y(d){var x,w,v=this.a
if(v==null)return null
x=v.f[d]
v=this.d
A.oG(x.b,x.c,v,!1)
A.oG(x.ay,x.ch,v,!1)
v=this.c
v===$&&C.d()
w=x.cB(v)
return w},
pl(d,e){return C.h6(new A.bKR(this,d,e))},
c6x(d,e){var x,w,v,u,t,s,r=this,q=null,p=C.db(d,!1,q,0)
r.c=p
p=r.a=r.c6z(p)
if(p==null)return q
p=p.f
x=p.length
w=new A.Bi(r.d)
for(v=0;v<p.length;p.length===x||(0,C.q)(p),++v){u=p[v]
w.j8(0,u.b,u.c)}t=r.il(0)
if(t==null)return q
t.e=A.cOw(C.db(d,!1,q,0))
t.w=B.PE
for(s=1;s<x;++s)t.qb(r.il(s))
return t},
bb5(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=C.a([],y.M),k=new A.bKT(l),j=d.c
if(j-d.d<8)return m
v=d.aa()
if(v!==18761&&v!==19789)return m
if(v===19789)d.e=!0
else d.e=!1
u=d.aa()
k.d=u
if(u!==42)return m
t=d.Z()
s=A.dl(d,m,0)
s.d=t
x=s
u=y.q
r=C.a_(u)
q=y.r
for(;;){if(!(t!==0&&t<j&&l.length<1024&&r.v(0,t)))break
w=null
try{p=new A.aBi(C.r(u,q),B.K7,B.adS,B.bjA)
p.bAx(x)
w=p
o=w
if(!(o.b!==0&&o.c!==0))break}catch(n){break}l.push(w)
if(l.length===1){o=l[0]
k.a=o.b
k.b=o.c}if(e)break
t=x.Z()
if(t!==0)x.d=t}return l.length!==0?k:m},
c6z(d){return this.bb5(d,!1)}}
A.bN5.prototype={
a9A(){var x,w=this.a,v=w.th()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.th()!==2752925)return!1
x=this.b
x.a=w.aa()
x.b=w.aa()
return!0},
oi(){var x,w,v,u,t=this,s=null
if(!t.bLx())return s
x=t.b
w=x.a
t.d=C.hR(s,s,D.am,0,D.bP,x.b,s,0,4,s,D.am,w,!1)
t.bSj()
if(!t.bYo())return s
w=x.w
if(w.length!==0){v=C.db(new C.f5(w),!1,s,0)
w=t.d
w.toString
w.e=A.cOw(v)}u=x.r
if(u!=null)t.d.c=new C.AK("ICC_PROFILE",D.nG,u)
return t.d},
bLx(){var x,w,v,u,t=this
if(!t.a9A())return!1
t.fr=A.dyi()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.aBW(v,u,new Int32Array(2))}x=t.b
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
u=A.d68(v.hg(u))
t.c=u
v.d+=x.d
u.fh(1)
t.c.fh(1)
t.bYv(t.x,t.fr)
t.bYn()
if(!t.bYr(v))return!1
t.bYt()
t.c.fh(1)
t.bYs()
return!0},
bYv(d,e){var x,w,v,u=this,t=u.c
t===$&&C.d()
t=t.fh(1)!==0
d.a=t
if(t){d.b=u.c.fh(1)!==0
if(u.c.fh(1)!==0){d.c=u.c.fh(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fh(1)!==0){w=u.c
v=w.fh(7)
w=w.fh(1)===1?-v:v}else w=0
t.$flags&2&&C.A(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fh(1)!==0){w=u.c
v=w.fh(6)
w=w.fh(1)===1?-v:v}else w=0
t.$flags&2&&C.A(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fh(1)!==0?u.c.fh(8):255
t.$flags&2&&C.A(t)
t[x]=w}}else d.b=!1
return!0},
bYn(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.d()
t.a=s.fh(1)!==0
t.b=u.c.fh(6)
t.c=u.c.fh(3)
s=u.c.fh(1)!==0
t.d=s
if(s)if(u.c.fh(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fh(1)!==0){w=u.c
v=w.fh(6)
w=w.fh(1)===1?-v:v
s.$flags&2&&C.A(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fh(1)!==0){w=u.c
v=w.fh(6)
w=w.fh(1)===1?-v:v
s.$flags&2&&C.A(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bt=s
return!0},
bYr(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.d()
p=D.c.cc(1,p.fh(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.av2(3,v)
s=w+((J.S(t.a,t.d)|J.S(t.a,t.d+1)<<8|J.S(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.abn(d.EL(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.d68(d.EL(q-w,d.d-d.b+w))
return w<q},
bYt(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.d()
x=h.fh(7)
w=i.c.fh(1)!==0?i.c.WL(4):0
v=i.c.fh(1)!==0?i.c.WL(4):0
u=i.c.fh(1)!==0?i.c.WL(4):0
t=i.c.fh(1)!==0?i.c.WL(4):0
s=i.c.fh(1)!==0?i.c.WL(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.GS[j]
k.$flags&2&&C.A(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.GT[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.GS[k]
j.$flags&2&&C.A(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.GT[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.GS[j]
k.$flags&2&&C.A(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.GT[j]}},
bYs(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.d()
s=t.hQ(B.aSb[x][w][v][u])!==0?r.c.fh(8):B.aCj[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.A(t)
t[u]=s}t=r.c
t===$&&C.d()
t=t.fh(1)!==0
r.fx=t
if(t)r.fy=r.c.fh(8)},
bZN(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bt
k.toString
if(k>0){x=l.w
for(k=x.e,w=x.f,v=l.x,u=v.e,t=0;t<4;++t){if(v.a){s=u[t]
if(!v.c){r=x.b
r.toString
s+=r}}else s=x.b
for(q=0;q<=1;++q){r=l.K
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
bSj(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b,h=i.at
if(h!=null)k.a7=h
x=J.l4(4,y.K)
for(h=y.i,w=0;w<4;++w)x[w]=C.a([new A.GD(),new A.GD()],h)
k.K=x
h=k.at
h.toString
x=J.l4(h,y.bt)
for(v=0;v<h;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.aBX(u,t,new Uint8Array(8))}k.k2=x
k.ok=new Uint8Array(832)
h=k.at
h.toString
k.go=new Uint8Array(4*h)
u=k.p4=16*h
h=8*h
k.R8=h
t=k.bt
t.toString
s=B.GI[t]
r=s*u
q=(s/2|0)*h
k.p1=C.db(new Uint8Array(16*u+r),!1,j,r)
h=k.R8
h.toString
k.p2=C.db(new Uint8Array(8*h+q),!1,j,q)
h=k.R8
h.toString
k.p3=C.db(new Uint8Array(8*h+q),!1,j,q)
h=i.a
k.RG=C.db(new Uint8Array(h),!1,j,0)
p=i.a+1>>>1
k.rx=C.db(new Uint8Array(p),!1,j,0)
k.ry=C.db(new Uint8Array(p),!1,j,0)
i=k.bt
i.toString
o=B.GI[i]
if(i===2)k.ch=k.ay=0
else{i=D.c.ac(k.y-o,16)
k.ay=i
h=D.c.ac(k.Q-o,16)
k.ch=h
if(i<0)k.ay=0
if(h<0)k.ch=0}i=D.c.ac(k.as+15+o,16)
k.cx=i
h=D.c.ac(k.z+15+o,16)
k.CW=h
u=k.at
u.toString
if(h>u)k.CW=u
h=k.ax
h.toString
if(i>h)k.cx=h
n=u+1
x=J.l4(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.aBU()
k.k3=x
i=k.at
i.toString
x=J.l4(i,y.bl)
for(v=0;v<i;++v){h=new Int16Array(384)
x[v]=new A.aBV(h,new Uint8Array(16))}k.bC=x
i=k.at
i.toString
x=J.l4(i,y.ac)
for(v=0;v<i;++v)x[v]=new A.GD()
k.k4=x
k.bZN()
i=$.cVq()
h=$.cVr()
u=$.cVs()
t=$.cVt()
m=$.cMu()
l=new Int32Array(16)
A.dxJ()
k.e=new A.bN6(i,h,u,t,m,l)
return!0},
bYo(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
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
t=k.bC
t===$&&C.d()
p=t[u]
if(w.b){u=k.c
u===$&&C.d()
u=u.hQ(k.fr.a[0])
t=k.c
o=k.fr
k.k1=u===0?t.hQ(o.a[1]):2+t.hQ(o.a[2])}u=k.fx
u===$&&C.d()
if(u){u=k.c
u===$&&C.d()
t=k.fy
t===$&&C.d()
n=u.hQ(t)!==0}else n=!1
k.bYp()
if(!n)n=k.bYu(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.d()
if(!u)r.b=q.b=0
p.f=p.e=0}u=k.bt
u.toString
if(u>0){u=k.K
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
D.p.ds(x,0,4,0)
k.y1=0
k.c0s()
u=k.bt
u.toString
l=!1
if(u>0){u=k.y2
t=k.ch
t===$&&C.d()
if(u>=t){t=k.cx
t.toString
t=u<=t
l=t}}if(!k.bKo(l))return!1
u=++k.y2}return!0},
c0s(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.y2,b0=a7.ok
b0===$&&C.d()
x=C.db(b0,!1,a8,40)
w=C.db(b0,!1,a8,584)
v=C.db(b0,!1,a8,600)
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
m=a7.bC
m===$&&C.d()
l=m[n]
if(n>0){for(k=-1;k<16;++k){m=40+k*32
A.pn(b0,m-4,b0,m+12,4)}for(k=-1;k<8;++k){m=k*32
j=584+m
A.pn(b0,j-4,b0,j+4,4)
m=600+m
A.pn(b0,m-4,b0,m+4,4)}}else{for(k=0;k<16;++k){o&2&&C.A(b0)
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
if(p){A.pn(b0,8,i.a,0,16)
A.pn(b0,552,i.b,0,8)
A.pn(b0,568,i.c,0,8)}else if(n===0){D.p.ds(b0,7,28,127)
D.p.ds(b0,551,560,127)
D.p.ds(b0,567,576,127)}m=l.b
m===$&&C.d()
if(m){if(p){m=a7.at
m.toString
if(n>=m-1)D.p.ds(b0,24,28,i.a[15])
else A.pn(b0,24,a7.k2[n+1].a,0,4)}A.pn(b0,152,b0,24,4)
A.pn(b0,280,b0,24,4)
A.pn(b0,408,b0,24,4)
for(m=l.c,f=0;f<16;++f,g=g<<2>>>0){e=A.dl(x,a8,B.ZX[f])
B.aJu[m[f]].$1(e)
g.toString
j=f*16
a7.b1C(g,new C.mh(h,j,Math.min(384,384),j,!1),e)}}else{m=A.d6a(n,a9,l.c[0])
m.toString
B.aYs[m].$1(x)
if(g!==0)for(f=0;f<16;++f,g=g<<2>>>0){e=A.dl(x,a8,B.ZX[f])
g.toString
m=f*16
a7.b1C(g,new C.mh(h,m,Math.min(384,384),m,!1),e)}}m=l.f
m===$&&C.d()
j=A.d6a(n,a9,l.d)
j.toString
B.Um[j].$1(w)
B.Um[j].$1(v)
j=Math.min(384,384)
d=new C.mh(h,256,j,256,!1)
if((m&255)!==0){a0=a7.e
if((m&170)!==0){a0===$&&C.d()
a0.x9(d,w)
a0.x9(A.dl(d,a8,16),A.dl(w,a8,4))
a1=A.dl(d,a8,32)
a2=A.dl(w,a8,128)
a0.x9(a1,a2)
a0.x9(A.dl(a1,a8,16),A.dl(a2,a8,4))}else{a0===$&&C.d()
a0.bmW(d,w)}}a3=new C.mh(h,320,j,320,!1)
m=m>>>8
if((m&255)!==0){j=a7.e
if((m&170)!==0){j===$&&C.d()
j.x9(a3,v)
j.x9(A.dl(a3,a8,16),A.dl(v,a8,4))
m=A.dl(a3,a8,32)
a0=A.dl(v,a8,128)
j.x9(m,a0)
j.x9(A.dl(m,a8,16),A.dl(a0,a8,4))}else{j===$&&C.d()
j.bmW(a3,v)}}m=a7.ax
m.toString
if(a9<m-1){A.pn(i.a,0,b0,520,16)
A.pn(i.b,0,b0,808,8)
A.pn(i.c,0,b0,824,8)}a4=a7.p1.d+n*16
m=n*8
a5=a7.p2.d+m
a6=a7.p3.d+m
for(k=0;k<16;++k)A.pn(s,a4+k*u,b0,40+k*32,16)
for(k=0;k<8;++k){m=k*t
j=k*32
A.pn(r,a5+m,b0,584+j,8)
A.pn(q,a6+m,b0,600+j,8)}++n}},
b1C(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.d()
x.cvg(e,f,!1)
break
case 2:this.e===$&&C.d()
w=J.S(e.a,e.d)+4
v=A.bN8(J.S(e.a,e.d+4),35468)
u=A.bN8(J.S(e.a,e.d+4),85627)
t=A.bN8(J.S(e.a,e.d+1),35468)
s=A.bN8(J.S(e.a,e.d+1),85627)
A.bNa(f,0,w+u,s,t)
A.bNa(f,1,w+v,s,t)
A.bNa(f,2,w-v,s,t)
A.bNa(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.d()
x.ar1(e,f)
break
default:break}},
bIy(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.p4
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
if(j.bt===1){if(d>0){x=j.e
x===$&&C.d()
x.aXi(u,t,i,s+4)}if(w.c){x=j.e
x===$&&C.d()
x.bt8(u,t,i,s)}if(e>0){x=j.e
x===$&&C.d()
x.aXj(u,t,i,s+4)}if(w.c){x=j.e
x===$&&C.d()
x.bt9(u,t,i,s)}}else{r=w.b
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
v.M_(u,t,1,i,16,q,r,k)
v.M_(p,n,1,x,8,q,r,k)
v.M_(m,l,1,x,8,q,r,k)}if(w.c){v=j.e
v===$&&C.d()
v.cjv(u,t,i,s,r,k)
v.LZ(p,n+4,1,x,8,s,r,k)
v.LZ(m,l+4,1,x,8,s,r,k)}if(e>0){v=j.e
v===$&&C.d()
q=s+4
v.M_(u,t,i,1,16,q,r,k)
v.M_(p,n,x,1,8,q,r,k)
v.M_(m,l,x,1,8,q,r,k)}if(w.c){v=j.e
v===$&&C.d()
v.cvS(u,t,i,s,r,k)
i=4*x
v.LZ(p,n+i,x,1,8,s,r,k)
v.LZ(m,l+i,x,1,8,s,r,k)}}},
bKb(){var x,w=this,v=w.ay
v===$&&C.d()
x=v
for(;;){v=w.CW
v.toString
if(!(x<v))break
w.bIy(x,w.y2);++x}},
bKo(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.bt
d.toString
x=B.GI[d]
d=f.p4
d.toString
w=x*d
d=f.R8
d.toString
v=(x/2|0)*d
d=f.p1
d===$&&C.d()
u=-w
t=A.dl(d,e,u)
d=f.p2
d===$&&C.d()
s=-v
r=A.dl(d,e,s)
d=f.p3
d===$&&C.d()
q=A.dl(d,e,s)
p=f.y2
d=f.cx
d.toString
o=p*16
n=(p+1)*16
if(a0)f.bKb()
if(p!==0){o-=x
f.to=A.dl(t,e,0)
f.x1=A.dl(r,e,0)
f.x2=A.dl(q,e,0)}else{f.to=A.dl(f.p1,e,0)
f.x1=A.dl(f.p2,e,0)
f.x2=A.dl(f.p3,e,0)}d=p<d-1
if(d)n-=x
m=f.as
if(n>m)n=m
f.xr=null
if(f.a7!=null&&o<n){l=f.xr=f.bHl(o,n-o)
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
f.c8X(o-k,f.z-g,n-o)}if(d){d=f.p1
l=f.p4
l.toString
d.T9(u,w,t,16*l)
l=f.p2
u=f.R8
u.toString
l.T9(s,v,r,8*u)
u=f.p3
l=f.R8
l.toString
u.T9(s,v,q,8*l)}return!0},
c8X(d,e,f){if(e<=0||f<=0)return!1
this.bJl(d,e,f)
this.bJk(d,e,f)
return!0},
aIS(d){var x
if((d&-4194304)>>>0===0)x=D.c.U(d,14)
else x=d<0?0:255
return x},
BX(d,e,f,g,h){var x=19077*d,w=this.aIS(x+26149*f+-3644112)
g.$flags&2&&C.A(g)
g[h]=w
g[h+1]=this.aIS(x-6419*e-13320*f+2229552)
g[h+2]=this.aIS(x+33050*e+-4527440)
g[h+3]=255},
azL(b4,b5,b6,b7,b8,b9,c0,c1,c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=y.p,d=e.a(b4.a),a0=b4.d,a1=e.a(b6.a),a2=b6.d,a3=e.a(b7.a),a4=b7.d,a5=e.a(b8.a),a6=b8.d,a7=e.a(b9.a),a8=b9.d,a9=e.a(c0.a),b0=c0.d,b1=b5==null,b2=b1?f:e.a(b5.a),b3=b1?f:b5.d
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
g.BX(d[a0],s&255,s>>>16,a9,b0)
b1=b2!=null
if(b1){s=3*t+u+131074>>>2
r=b2[b3]
x.toString
g.BX(r,s&255,s>>>16,x,w)}for(q=1;q<=v;++q,t=o,u=p){p=(a1[a2+q]|a3[a4+q]<<16)>>>0
o=(a5[a6+q]|a7[a8+q]<<16)>>>0
n=u+p+t+o+524296
m=n+2*(p+t)>>>3
l=n+2*(u+o)>>>3
s=m+u>>>1
k=l+p>>>1
r=2*q
j=a0+r
i=(r-1)*4
g.BX(d[j-1],s&255,s>>>16,a9,b0+i)
h=r*4
g.BX(d[j],k&255,k>>>16,a9,b0+h)
if(b1){s=l+t>>>1
k=m+o>>>1
r=b3+r
j=b2[r-1]
x.toString
g.BX(j,s&255,s>>>16,x,w+i)
g.BX(b2[r],k&255,k>>>16,x,w+h)}}if((c2&1)===0){s=3*u+t+131074>>>2
e*=4
g.BX(d[a0+c2-1],s&255,s>>>16,a9,b0+e)
if(b1){s=3*t+u+131074>>>2
b1=b2[b3+c2-1]
x.toString
g.BX(b1,s&255,s>>>16,x,w+e)}}},
bJk(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.xr
if(l==null)return
x=y.p.a(l.a)
w=l.d
if(d===0){v=f-1
u=d}else{u=d-1
w-=m.b.a
v=f}l=m.Q
t=m.as
if(l+d+f===t)v=t-l-u
s=m.d.bT()
r=m.d.gc0()*4
for(l=m.b.a,t=s.$flags|0,q=0;q<v;++q){p=(q+u)*r+3
for(o=0;o<e;++o,p+=4){n=x[w+o]
t&2&&C.A(s)
s[p]=n}w+=l}},
bJl(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=C.db(J.d0(l.d.ga9(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.d()
x=A.dl(h,k,0)
h=l.x1
h===$&&C.d()
w=A.dl(h,k,0)
h=l.x2
h===$&&C.d()
v=A.dl(h,k,0)
u=d+f
t=D.c.U(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.d()
r=A.dl(j,k,0)
j=l.ry
j===$&&C.d()
q=A.dl(j,k,0)
if(d===0){l.azL(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.d()
l.azL(j,x,r,q,w,v,A.dl(i,k,-s),i,e)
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
l.azL(A.dl(x,k,-n),x,r,q,w,v,A.dl(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
if(l.Q+u<l.as){j=l.RG
j===$&&C.d()
j.aDH(0,e,x)
l.rx.aDH(0,t,w)
l.ry.aDH(0,t,v);--p}else if((u&1)===0)l.azL(x,k,w,v,w,v,A.dl(i,k,s),k,e)
return p},
bHl(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ah=new Uint8Array(n)
x=o.a7
w=new A.bPd(x,m,l)
v=x.b6()
u=w.d=v&3
w.e=D.c.U(v,2)&3
w.f=D.c.U(v,4)&3
w.r=D.c.U(v,6)&3
if(w.ge3())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.WQ(B.ti,C.a([],y.J))
t.a=m
t.b=l
n=C.a([],y.A)
u=C.a([],y.F)
s=new Uint32Array(2)
r=new A.aBS(x,s)
s=r.e=J.d0(D.bk.ga9(s),0,null)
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
u=new A.au8(r,t,n,u)
u.dy=m
u.fr=l
w.x=u
u.a_M(m,l,!0)
n=w.x
x=n.ch
if(x.length===1&&x[0].a===B.aeG&&n.bSR()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.db=0
x=D.c.a0(p,4)
x=new Uint8Array(p+(4-x))
n.cy=x
n.cx=J.mQ(D.p.ga9(x),0,null)}else{w.y=!1
w.x.aZs(m)}}else w.r=1
o.a6=w}n=o.a6
if(n!=null)if(!n.w){x=o.ah
x===$&&C.d()
if(!n.a9z(d,e,x))return null}n=o.ah
n===$&&C.d()
return C.db(n,!1,null,d*m)},
bYu(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.d()
x=a1.dy[a3]
a3=a1.bC
a3===$&&C.d()
w=a3[a1.y1]
v=C.db(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.d()
u=a3[0]
v.cnZ(0,v.c-v.d,0)
a3=w.b
a3===$&&C.d()
if(!a3){t=C.db(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.aKk(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.c74(t,v)
else{q=D.c.U(J.S(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.dD(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.aKk(a5,o,i+(m&1),x.a,n,v)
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
m=D.c.fo(a4.a,a3)
l=D.c.fo(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.aKk(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.S(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.c.cc(h,4*a0))>>>0
e=(e|D.c.cc(m<<4>>>0,a0))>>>0
f=(f|D.c.cc(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
c74(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
J.dD(e.a,e.d+p,u)
u=D.c.U(q+r,3)
J.dD(e.a,e.d+(p+16),u)
u=D.c.U(v-s,3)
J.dD(e.a,e.d+(p+32),u)
u=D.c.U(q-r,3)
J.dD(e.a,e.d+(p+48),u)
p+=64}},
bLB(d,e){var x,w,v,u,t,s
if(d.hQ(e[3])===0)x=d.hQ(e[4])===0?2:3+d.hQ(e[5])
else if(d.hQ(e[6])===0)x=d.hQ(e[7])===0?5+d.hQ(159):7+2*d.hQ(165)+d.hQ(145)
else{w=d.hQ(e[8])
v=2*w+d.hQ(e[9+w])
u=B.aDW[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hQ(u[s])
x+=3+D.c.cc(8,v)}return x},
aKk(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hQ(p[0])===0)return h
while(d.hQ(p[1])===0){++h
p=e[B.Yj[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.Yj[x]].a
if(d.hQ(p[2])===0){p=w[1]
v=1}else{v=this.bLB(d,p)
p=w[2]}u=B.aIi[h]
t=d.b
t===$&&C.d()
s=d.aZW(D.c.U(t,1))
t=d.b
r=B.Xa[t]
d.b=B.X8[t]
t=d.d
t===$&&C.d()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.dD(i.a,i.d+u,t*q)}return 16},
bYp(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bC
j===$&&C.d()
x=j[n]
n=o.c
n===$&&C.d()
n=n.hQ(145)===0
x.b=n
if(!n){if(o.c.hQ(156)!==0)w=o.c.hQ(128)!==0?1:3
else w=o.c.hQ(163)!==0?2:0
n=x.c
n.$flags&2&&C.A(n)
n[0]=w
l.toString
D.p.ds(l,m,m+4,w)
D.p.ds(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.aIA[l[j]][w]
q=B.Vq[o.c.hQ(r[0])]
while(q>0)q=B.Vq[2*q+o.c.hQ(r[q])]
w=-q
l.$flags&2&&C.A(l)
l[j]=w}p=u+4
l.toString
D.p.c1(v,u,p,l,m)
n&2&&C.A(k)
k[t]=w}}if(o.c.hQ(142)===0)n=0
else if(o.c.hQ(114)===0)n=2
else n=o.c.hQ(183)!==0?1:3
x.d=n}}
A.abn.prototype={
fh(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.c.c2(this.hQ(128),w))>>>0
return x},
WL(d){var x=this.fh(d)
return this.fh(1)===1?-x:x},
hQ(d){var x,w=this,v=w.b
v===$&&C.d()
x=w.aZW(D.c.U(v*d,8))
if(w.b<=126)w.c4p()
return x},
aZW(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.c.lG(r,t)>d){x=s.b
x===$&&C.d()
w=d+1
s.b=x-w
s.c=r-D.c.c2(w,t)
return 1}else{s.b=d
return 0}},
c4p(){var x,w=this,v=w.b
v===$&&C.d()
x=B.Xa[v]
w.b=B.X8[v]
v=w.d
v===$&&C.d()
w.d=v-x}}
A.bN6.prototype={
aXj(d,e,f,g){var x,w
for(x=0;x<16;++x){w=e+x
if(this.b64(d,w,f,g))this.aws(d,w,f)}},
aXi(d,e,f,g){var x,w
for(x=0;x<16;++x){w=e+x*f
if(this.b64(d,w,1,g))this.aws(d,w,1)}},
bt9(d,e,f,g){var x
for(x=1;x<=3;++x)this.aXj(d,e+4*x*f,f,g)},
bt8(d,e,f,g){var x
for(x=1;x<=3;++x)this.aXi(d,e+4*x,f,g)},
cvS(d,e,f,g,h,i){var x
for(x=1;x<=3;++x)this.LZ(d,e+4*x*f,f,1,16,g,h,i)},
cjv(d,e,f,g,h,i){var x
for(x=1;x<=3;++x)this.LZ(d,e+4*x,1,f,16,g,h,i)},
M_(a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this
for(x=3*a4,w=2*a4,v=a1.c,u=a1.e,t=a2.$flags|0,s=0;s<a6;++s,a3+=a5)if(a1.b65(a2,a3,a4,a7,a8))if(a1.b4y(a2,a3,a4,a9))a1.aws(a2,a3,a4)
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
LZ(d,e,f,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=2*f,w=g.d,v=g.e,u=d.$flags|0,t=0;t<a1;++t,e+=a0)if(g.b65(d,e,f,a2,a3))if(g.b4y(d,e,f,a4))g.aws(d,e,f)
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
aws(d,e,f){var x=d[e-2*f],w=e-f,v=d[w],u=d[e],t=3*(u-v)+this.c[1020+x-d[e+f]],s=this.d,r=s[D.c.U(t+4+1024,3)-128+112],q=this.e
s=q[255+v+s[D.c.U(t+3+1024,3)-128+112]]
d.$flags&2&&C.A(d)
d[w]=s
d[e]=q[255+u-r]},
b4y(d,e,f,g){var x=d[e-2*f],w=d[e-f],v=d[e],u=d[e+f],t=this.a
return t[255+x-w]>g||t[255+u-v]>g},
b64(d,e,f,g){var x=d[e-2*f],w=d[e-f],v=d[e],u=d[e+f]
return 2*this.a[255+w-v]+this.b[255+x-u]<=g},
b65(d,e,f,g,h){var x=d[e-4*f],w=3*f,v=d[e-w],u=2*f,t=d[e-u],s=d[e-f],r=d[e],q=d[e+f],p=d[e+u],o=d[e+w]
w=this.a
u=255+t
if(2*w[255+s-r]+this.b[u-q]>g)return!1
return w[255+x-v]<=h&&w[255+v-t]<=h&&w[u-s]<=h&&w[255+o-p]<=h&&w[255+p-q]<=h&&w[255+q-r]<=h},
x9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=y._.a(d.a),j=y.p.a(e.a),i=this.f,h=d.d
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
cvg(d,e,f){this.x9(d,e)
if(f)this.x9(A.dl(d,null,16),A.dl(e,null,4))},
ar1(d,e){var x,w,v,u,t,s
for(x=J.S(d.a,d.d)+4+65536,w=0;w<4;++w)for(v=w*32,u=0;u<4;++u){t=u+v
s=J.S(e.a,e.d+t)+(D.c.U(x,3)-8192)
if(!((s&-256)>>>0===0))s=s<0?0:255
J.dD(e.a,e.d+t,s)}},
bmW(d,e){var x=this,w=null
if(J.S(d.a,d.d)!==0)x.ar1(d,e)
if(J.S(d.a,d.d+16)!==0)x.ar1(A.dl(d,w,16),A.dl(e,w,4))
if(J.S(d.a,d.d+32)!==0)x.ar1(A.dl(d,w,32),A.dl(e,w,128))
if(J.S(d.a,d.d+48)!==0)x.ar1(A.dl(d,w,48),A.dl(e,w,132))}}
A.bNd.prototype={}
A.bNg.prototype={}
A.bNi.prototype={}
A.abm.prototype={}
A.bNh.prototype={}
A.bN7.prototype={}
A.GD.prototype={}
A.aBU.prototype={}
A.aBW.prototype={}
A.aBV.prototype={}
A.aBX.prototype={}
A.abo.prototype={
a9A(){var x,w,v,u,t=this,s=t.b
if(s.dD(8)!==47)return!1
x=s.dD(14)+1
w=s.dD(14)+1
v=s.dD(1)
t.dy=x
t.fr=w
u=t.c
u.f=B.CR
u.a=x
u.b=w
u.d=v!==0
if(s.dD(3)!==0)return!1
return!0},
oi(){var x,w,v,u,t,s,r=this,q=null
r.f=0
if(!r.a9A())return q
r.a_M(r.dy,r.fr,!0)
r.aZs(r.dy)
x=r.dy
r.d=C.hR(q,q,D.am,0,D.bP,r.fr,q,0,4,q,D.am,x,!1)
x=r.cx
x.toString
w=r.c
v=w.a
u=w.b
if(!r.aJf(x,v,u,u,r.gbZW()))return q
x=w.w
if(x.length!==0){t=C.db(new C.f5(x),!1,q,0)
x=r.d
x.toString
x.e=A.cOw(t)}s=w.r
if(s!=null)r.d.c=new C.AK("ICC_PROFILE",D.nG,s)
return r.d},
aZs(d){var x,w=this,v=w.c
v=v.a*v.b+d
x=new Uint32Array(v+d*16)
w.cx=x
w.cy=J.d0(D.bk.ga9(x),0,null)
w.db=v
return!0},
c0f(d){var x,w,v,u=this,t=u.b,s=t.dD(2),r=u.CW,q=D.c.cc(1,s)
if((r&q)>>>0!==0)return!1
u.CW=(r|q)>>>0
x=new A.aBT(B.aeF)
u.ch.push(x)
r=B.aVw[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.dD(3)+2
x.e=t
x.d=u.a_M(A.GE(x.b,t),A.GE(x.c,x.e),!1)
break
case 3:w=t.dD(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.GE(x.b,v)
x.e=v
x.d=u.a_M(w,1,!1)
u.bJM(w,x)
break
case 2:break}return!0},
a_M(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.dD(1)!==0;){t=C.a([u,v],w)
if(!p.c0f(t))throw C.o(C.bW("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.dD(1)!==0){s=x.dD(4)
if(!(s>=1&&s<=11))throw C.o(C.bW("Invalid Color Cache"))}else s=0
if(!p.c_U(u,v,s,f))throw C.o(C.bW("Invalid Huffman Codes"))
if(s>0){x=D.c.cc(1,s)
p.w=x
p.x=new A.bNe(new Uint32Array(x),32-s)}else p.w=0
x=p.c
x.a=u
x.b=v
r=p.z
p.Q=A.GE(u,r)
p.y=r===0?4294967295:D.c.cc(1,r)-1
if(f){p.f=0
return null}q=new Uint32Array(u*v)
if(!p.aJf(q,u,v,v,null))throw C.o(C.bW("Failed to decode image data."))
p.f=0
return q},
aJf(b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=506832829,a5=a3.f,a6=D.c.dC(a5,b1),a7=D.c.a0(a5,b1),a8=b1*b2,a9=b1*b3
if(a5>=a9){if(b4!=null)b4.$2(b3,!1)
return!0}x=a3.b2V(a7,a6)
w=a3.w
v=280+w
u=w>0?a3.x:null
t=a3.y
for(w=b0.$flags|0,s=a3.b,r=b4!=null,q=a5;q<a9;){if((a7&t)>>>0===0){p=a3.a0g(a3.as,a3.Q,a3.z,a7,a6)
x=a3.ax[p]}o=0
if(x.d){n=x.c
w&2&&C.A(b0)
b0[q]=n;++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dV(A.amB(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}a7=o}continue}if(s.a>=32)s.FZ()
if(x.e){i=x.f[s.amB()&63]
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
j=D.c.dV(A.amB(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}a7=o}continue}}else h=x.IY(0,s)
if(h<256){if(x.b){n=x.c
w&2&&C.A(b0)
b0[q]=(n|h<<8)>>>0}else{g=x.IY(1,s)
if(s.a>=32)s.FZ()
f=C.dck(x.IY(2,s),h,g,x.IY(3,s))
w&2&&C.A(b0)
b0[q]=f}++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dV(A.amB(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}a7=o}}else if(h<280){e=a3.awZ(h-256)
d=x.IY(4,s)
if(s.a>=32)s.FZ()
a0=a3.b74(b1,a3.awZ(d))
if(q<a0||a8-q<e)return!1
else{a1=q-a0
for(a2=0;a2<e;++a2){n=b0[a1+a2]
w&2&&C.A(b0)
b0[q+a2]=n}}q+=e
a7+=e
while(a7>=b1){a7-=b1;++a6
if(r&&a6<=b3)b4.$2(a6,!0)}if((a7&t)>>>0!==0){p=a3.a0g(a3.as,a3.Q,a3.z,a7,a6)
x=a3.ax[p]}if(u!=null)for(n=u.a,m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dV(A.amB(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}}else if(h<v){while(a5<q){n=b0[a5]
m=u.a
l=u.b
l=D.c.dV(A.amB(n,a4),l)
m.$flags&2&&C.A(m)
m[l]=n;++a5}n=u.a
m=n[h-280]
w&2&&C.A(b0)
b0[q]=m;++q;++a7
if(a7>=b1){++a6
if(r&&a6<=b3)b4.$2(a6,!0)
for(m=u.b,l=n.$flags|0;a5<q;){k=b0[a5]
j=D.c.dV(A.amB(k,a4),m)
l&2&&C.A(n)
n[j]=k;++a5}a7=o}}else return!1}if(r)b4.$2(a6>b3?b3:a6,!1)
a3.f=q
return!0},
bSR(){var x,w,v,u,t
if(this.w>0)return!1
for(x=this.at,w=this.ax,v=0;v<x;++v){u=w[v].a
t=u[1]
if(t.a[t.b].a>0)return!1
t=u[2]
if(t.a[t.b].a>0)return!1
t=u[3]
if(t.a[t.b].a>0)return!1}return!0},
bJV(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this
if(e&&D.c.a0(d,16)!==0)return
x=m.r
w=d-x
v=m.dy
u=v*x
while(w>0){t=w>16?16:w
s=v*t
r=v*x
q=m.db
m.aZC(x,t,u)
for(v=m.dx,p=m.cx,o=0;o<s;++o){v.toString
n=p[q+o]
v.$flags&2&&C.A(v)
v[r+o]=n>>>8&255}w-=t
v=m.dy
u+=t*v
x+=t}m.r=d},
bGK(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.f,j=D.c.dC(k,d),i=D.c.a0(k,d),h=d*e,g=d*f
if(k>=g){l.awJ(j)
return!0}x=l.b2V(i,j)
w=l.y
v=l.b
for(;;){if(!(!v.b&&k<g))break
if((i&w)>>>0===0){u=l.a0g(l.as,l.Q,l.z,i,j)
x=l.ax[u]}if(v.a>=32)v.FZ()
t=x.IY(0,v)
if(t<256){s=l.cy
s===$&&C.d()
s.$flags&2&&C.A(s)
s[k]=t;++k;++i
if(i>=d){++j
if(D.c.a0(j,16)===0)l.awJ(j)
i=0}}else if(t<280){r=l.awZ(t-256)
q=x.IY(4,v)
if(v.a>=32)v.FZ()
p=l.b74(d,l.awZ(q))
if(k>=p&&h-k>=r)for(s=l.cy,o=0;o<r;++o){s===$&&C.d()
n=k+o
m=s[n-p]
s.$flags&2&&C.A(s)
s[n]=m}else{l.f=k
return!0}k+=r
i+=r
while(i>=d){i-=d;++j
if(D.c.a0(j,16)===0)l.awJ(j)}if(k<g&&(i&w)>>>0!==0){u=l.a0g(l.as,l.Q,l.z,i,j)
x=l.ax[u]}}else return!1}l.awJ(j)
l.f=k
return!0},
awJ(d){var x,w,v,u=this,t=u.r,s=d-t,r=u.cy
r===$&&C.d()
x=C.db(r,!1,null,u.c.a*t)
if(s>0){w=u.r
t=u.dx
t.toString
v=C.db(t,!1,null,u.dy*w)
u.ch[0].cd6(w,w+s,x,v)}u.r=d},
bZX(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.c.a,m=o.r
if(e)if(D.c.a0(d,16)!==0)return
x=d-m
if(x<=0){o.r=d
return}o.aZC(m,x,n*m)
n=o.cx
n.toString
w=o.d.bT()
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
aZC(d,e,f){var x,w=this,v=w.ch,u=v.length,t=w.c.a,s=d+e,r=w.db,q=w.cx
q.toString
D.bk.c1(q,r,r+t*e,q,f)
for(;x=u-1,u>0;u=x){t=v[x]
q=w.cx
q.toString
t.clN(d,s,q,r,q,r)}},
c_U(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=1,i=null
if(g&&k.b.dD(1)!==0){x=2+k.b.dD(3)
w=A.GE(d,x)
v=A.GE(e,x)
u=w*v
t=k.a_M(w,v,!1)
if(t==null)return!1
k.z=x
for(s=t.$flags|0,r=j,q=0;q<u;++q){p=t[q]>>>8&65535
s&2&&C.A(t)
t[q]=p
if(p>=r)r=p+1}if(r>1000||r>d*e){i=new Int32Array(1)
D.dl.ds(i,0,1,255)
for(j=0,q=0;q<u;++q){o=t[q]
if(i[o]===-1){n=j+1
i[o]=j
j=n}m=i[o]
s&2&&C.A(t)
t[q]=m}}else j=r}else{t=null
r=1}if(k.b.b)return!1
l=k.c_V(f,j,r,i)
if(l==null)return!1
k.as=t
k.at=j
k.ax=l
return!0},
aMN(d,e,f,g,h,i){var x,w=d.a,v=d.b,u=g
do{u-=f
x=w[v+(e+u)]
x.a=h
x.b=i}while(u>0)},
bVP(d,e,f){var x=D.c.c2(1,e-f)
while(e<15){x-=d[e]
if(x<=0)break;++e
x=x<<1>>>0}return e-f},
b33(d,e){var x=D.c.c2(1,e-1)
while((d&x)>>>0!==0)x=x>>>1
return x!==0?((d&x-1)>>>0)+x:d},
bcS(a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=D.c.cc(1,a3),a0=new Int32Array(16),a1=new Int32Array(16)
for(x=0;x<a5;++x){w=a4[x]
if(w>15)return 0
a0[w]=a0[w]+1}if(a0[0]===a5)return 0
a1[1]=0
for(v=1;v<15;v=u){w=a0[v]
if(w>D.c.cc(1,v))return 0
u=v+1
a1[u]=a1[v]+w}for(w=a6!=null,x=0;x<a5;++x){t=a4[x]
if(t>0)if(w){s=a1[t]
if(s>=a5)return 0
a1[t]=s+1
a6.$flags&2&&C.A(a6)
a6[s]=x}else a1[t]=a1[t]+1}if(a1[15]===1){if(w){a2.toString
e.aMN(a2,0,1,d,0,a6[0])}return d}r=d-1
for(q=0,p=1,o=1,x=0,v=1,n=2;v<=a3;++v,n=n<<1>>>0){o=o<<1>>>0
p+=o
o-=a0[v]
if(o<0)return 0
if(a2==null)continue
for(m=v&255;a0[v]>0;a0[v]=a0[v]-1,x=l){l=x+1
e.aMN(a2,q,n,d,m,a6[x])
q=e.b33(q,v)}}for(v=a3+1,w=a2!=null,k=d,j=0,i=4294967295,n=2;v<=15;++v,n=n<<1>>>0){o=o<<1>>>0
p+=o
o-=a0[v]
if(o<0)return 0
for(m=v-a3&255;a0[v]>0;a0[v]=a0[v]-1){h=(q&r)>>>0
if(h!==i){if(w)j+=k
g=e.bVP(a0,v,a3)
k=D.c.c2(1,g)
d+=k
if(w){s=a2.a[a2.b+h]
s.a=g+a3&255
s.b=j-h}i=h}if(w){l=x+1
f=a6[x]
e.aMN(a2,j+D.c.fo(q,a3),n,k,m,f)
x=l}q=e.b33(q,v)}}if(p!==2*a1[15]-1)return 0
return d},
bcT(d,e,f,g){var x,w,v,u,t,s,r=this.bcS(null,e,f,g,null)
if(r===0||d==null)return r
x=d.b
w=x.d
v=x.e
if(w+r>=v){u=new A.a3Y()
if(r>v)v=r
t=A.cOU(v)
u.e=v
u.b=u.a=t
d.b=u
x=u}s=new Uint16Array(g)
this.bcS(x.b,e,f,g,s)
return r},
c_T(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.atc(new A.a3Y())
h.aYN(128)
if(this.bcT(h,7,d,19)===0)return!1
x=this.b
if(x.dD(1)!==0){w=2+x.dD(2+2*x.dD(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=8,t=0;t<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.FZ()
r=h.b.a
r.toString
q=r.a[r.b+(x.amB()&127)]
x.a=x.a+q.a
p=q.b
if(p<16){o=t+1
v&2&&C.A(f)
f[t]=p
if(p!==0)u=p
t=o}else{n=p-16
m=B.aBb[n]
l=B.aBu[n]
k=x.dD(m)+l
if(t+k>e)return!1
j=p===16?u:0
for(;i=k-1,k>0;k=i,t=o){o=t+1
v&2&&C.A(f)
f[t]=j}}}return!0},
b7I(d,e,f){var x,w,v,u,t,s,r=this.b,q=r.dD(1)
D.dl.ds(e,0,d,0)
if(q!==0){x=r.dD(1)
w=r.dD(r.dD(1)===0?1:8)
e.$flags&2&&C.A(e)
e[w]=1
if(x+1===2)e[r.dD(8)]=1
v=!0}else{u=new Int32Array(19)
t=r.dD(4)+4
for(s=0;s<t;++s)u[B.aHC[s]]=r.dD(3)
v=this.c_T(u,d,e)}return v&&!r.b?this.bcT(f,8,e,d):0},
avw(d,e,f){var x=f.a,w=d.a
f.a=x+w
f.b=(f.b|D.c.cc(d.b,e))>>>0
return w},
bDg(d){var x,w,v,u,t,s,r,q=this
for(x=d.a,w=d.f,v=0;v<64;++v){u=w[v]
t=x[0]
s=t.a[t.b+v]
t=s.b
if(t>=256){u.a=s.a+256
u.b=t}else{u.b=u.a=0
r=D.c.fo(v,q.avw(s,8,u))
t=x[1]
r=D.c.fo(r,q.avw(t.a[t.b+r],16,u))
t=x[2]
r=D.c.fo(r,q.avw(t.a[t.b+r],0,u))
t=x[3]
D.c.fo(r,q.avw(t.a[t.b+r],24,u))}}},
c_V(a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a5>0,a2=a1?D.c.cc(1,a5):0,a3=B.aEP[a5],a4=a8==null
if(a4&&a6!==a7)return a0
x=new Int32Array(280+a2)
w=J.l4(a6,y.f)
for(v=0;v<a6;++v)w[v]=A.doV()
a2=new A.atc(new A.a3Y())
a2.aYN(a6*a3)
d.ay=a2
for(a2=!a4,u=0;u<a7;++u)if(a2&&a8[u]===-1)for(t=0;t<5;++t){s=B.Tq[t]
if(d.b7I(t===0&&a1?s+D.c.cc(1,a5):s,x,a0)===0)return a0}else{r=w[a4?u:a8[u]]
q=r.a
for(p=0,o=!0,n=0,t=0;t<5;++t){s=B.Tq[t]
if(t===0&&a1)s+=D.c.cc(1,a5)
m=d.b7I(s,x,d.ay)
l=d.ay.b
k=l.b
k.toString
q[t]=k
if(m===0)return a0
if(o&&B.aJs[t]===1)o=k.a[k.b].a===0
j=k.a
k=k.b
n+=j[k].a
l.d+=m
l.b=new A.a3X(j,k+m)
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
if(l)d.bDg(r)}return w},
awZ(d){var x
if(d<4)return d+1
x=D.c.U(d-2,1)
return D.c.cc(2+(d&1),x)+this.b.dD(x)+1},
b74(d,e){var x,w
if(e>120)return e-120
else{x=B.aFh[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
bJM(d,e){var x,w,v,u,t,s,r=D.c.cc(1,D.c.fo(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.d0(D.bk.ga9(p),0,null)
w=J.d0(D.bk.ga9(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.A(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.A(w)
w[u]=0}e.d=q
return!0},
a0g(d,e,f,g,h){if(f===0||d==null)return 0
return d[e*D.c.U(h,f)+D.c.U(g,f)]},
b2V(d,e){var x=this,w=x.a0g(x.as,x.Q,x.z,d,e)
return x.ax[w]}}
A.au8.prototype={
ciA(d,e){return this.bJV(d,e)}}
A.aBS.prototype={
amB(){var x,w,v=this.a
if(v<32){x=this.d
w=D.c.dV(x[0],v)+((x[1]&B.Hm[v])>>>0)*(B.Hm[32-v]+1)}else{x=this.d
w=v===32?x[1]:D.c.dV(x[1],v-32)}return w},
dD(d){var x,w,v=this
if(!v.b&&d<25){x=v.amB()
w=B.Hm[d]
v.a+=d
v.FZ()
return(x&w)>>>0}else{v.b=!0
throw C.o(C.bW("Not enough data in input."))}},
FZ(){var x,w,v,u=this,t=u.c,s=u.d,r=s.$flags|0,q=t.c
for(;;){if(!(u.a>=8&&t.d<q))break
x=J.S(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.A(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bNe.prototype={}
A.Nn.prototype={
O(){return"VP8LImageTransformType."+this.b}}
A.aBT.prototype={
clN(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.cad(h,i,(e-d)*s)
break
case 0:t.cre(d,e,f,g,h,i)
if(e!==t.c){x=i-s
D.bk.c1(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.cd7(d,e,f,g,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.GE(s,t.e)
u=i+w*s-v
D.bk.c1(h,u,u+v,f,i)
t.bf9(d,e,f,u,h,i)}else t.bf9(d,e,f,g,h,i)
break}},
cd6(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.c.fo(8,r),p=this.b,o=this.d
if(q<8){x=D.c.cc(1,r)-1
w=D.c.cc(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.S(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.dD(g.a,g.d,r>>>8&255);++g.d
u=D.c.U(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.S(f.a,f.d);++f.d
r=o[s]
J.dD(g.a,g.d,r>>>8&255);++g.d}},
bf9(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.c.fo(8,p),n=this.b,m=this.d
if(o<8){x=D.c.cc(1,p)-1
w=D.c.cc(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.A(h)
h[i]=q
u=D.c.fo(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.A(h)
h[i]=q}},
cd7(a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.b,f=h.e,e=D.c.cc(1,f)-1,d=A.GE(g,f),a0=D.c.U(a1,h.e)*d
for(f=a5.$flags|0,x=a1;x<a2;){w=new Uint8Array(3)
for(v=a0,u=0;u<g;++u){if((u&e)>>>0===0){t=v+1
s=h.d[v]
w[0]=s&255
w[1]=s>>>8&255
w[2]=s>>>16&255
v=t}s=a3[a4+u]
r=s>>>8&255
q=w[0]
p=$.oN()
p.$flags&2&&C.A(p)
p[0]=q
q=$.pJ()
o=q[0]
p[0]=r
n=q[0]
m=$.aXv()
m.$flags&2&&C.A(m)
m[0]=o*n
l=$.cMy()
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
Lv(d,e){return(((d&4278255360)>>>0)+((e&4278255360)>>>0)&4278255360|(d&16711935)+(e&16711935)&16711935)>>>0},
cre(a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=4278190080,a5=a3.b
if(a6===0){x=a3.Lv(a8[a9],a4)
b0.$flags&2&&C.A(b0)
b0[b1]=x
w=a9+1
v=b1+1
u=a5-1
t=b0[b1]
for(s=0;s<u;++s){t=a3.Lv(a8[w+s],t)
b0[v+s]=t}a9+=a5
b1+=a5;++a6}x=a3.e
r=D.c.cc(1,x)
q=r-1
p=A.GE(a5,x)
o=D.c.U(a6,a3.e)*p
for(x=~q,n=b0.$flags|0,m=a6;m<a7;){l=b0[b1-a5]
k=a3.Lv(a8[a9],l)
n&2&&C.A(b0)
b0[b1]=k
for(j=o,i=1;i<a5;i=e,j=h){h=j+1
g=a3.d[j]>>>8&15
f=$.dyh[g]
e=((i&x)>>>0)+r
if(e>a5)e=a5
d=a9+i
k=b1+i
a0=k-a5
a1=e-i
if(g===0)for(s=0;s<a1;++s)b0[k+s]=a3.Lv(a8[d+s],a4)
else if(g===1){t=b0[k-1]
for(s=0;s<a1;++s){t=a3.Lv(a8[d+s],t)
b0[k+s]=t}}else for(s=0;s<a1;++s){a2=k+s
l=f.$3(b0[a2-1],b0,a0+s)
b0[a2]=a3.Lv(a8[d+s],l)}}a9+=a5
b1+=a5;++m
if((m&q)>>>0===0)o+=p}},
cad(d,e,f){var x,w,v,u,t
for(x=d.$flags|0,w=0;w<f;++w){v=e+w
u=d[v]
t=u>>>8&255
x&2&&C.A(d)
d[v]=(u&4278255360|(u&16711935)+(t<<16|t)&16711935)>>>0}}}
A.bPd.prototype={
ge3(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
a9z(d,e,f){var x,w,v,u,t,s,r=this
if(!r.ge3())return!1
x=B.aYC[r.e]
if(r.d===0){w=r.b
v=d*w
u=r.a
D.p.c1(f,v,v+e*w,u.a,u.d-u.b+v)}else{w=d+e
u=r.x
u===$&&C.d()
u.dx=f
t=u.c
if(r.y)w=u.bGK(t.a,t.b,w)
else{s=u.cx
s.toString
u=u.aJf(s,t.a,t.b,w,u.gciz())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,d,e,f)}if(r.f===1)if(!r.bHH(f,r.b,r.c,d,e))return!1
if(d+e>=r.c)r.w=!0
return!0},
bHH(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.abC.prototype={
bAA(d,e){var x=this,w=d.b6()
x.w=0
x.f=(w&1)!==0
x.r=(w&2)===0
x.x=d.d-d.b
x.y=e-16}}
A.au9.prototype={}
A.ata.prototype={}
A.atb.prototype={}
A.a3X.prototype={
gt(d){return this.a.length-this.b},
h(d,e){return this.a[this.b+e]},
j(d,e,f){var x=this.a,w=this.b
x[D.c.ag(w,e)].a=f.gOO()
x[D.c.ag(w,e)].b=f.gu()}}
A.a3L.prototype={
h(d,e){return this.a[e]},
IY(d,e){var x,w=e.amB()&255,v=this.a,u=v[d],t=u.a[u.b+w].a-8
if(t>0){e.a+=8
x=e.amB()
v=v[d]
w=w+v.a[v.b+w].b+((x&D.c.c2(1,t)-1)>>>0)}else v=u
u=e.a
v=v.a[v.b+w]
e.a=u+v.a
return v.b}}
A.a3Y.prototype={}
A.atc.prototype={
aYN(d){var x=this.b=this.a,w=A.cOU(d)
x.e=d
x.b=x.a=w}}
A.WP.prototype={
O(){return"WebPFormat."+this.b}}
A.WQ.prototype={
gc0(){return this.a},
gaW(){return this.b}}
A.aua.prototype={}
A.bPe.prototype={
lw(d){var x,w=C.db(d,!1,null,0)
this.c=w
try{w=this.b2S(w)
return w}catch(x){return!1}},
jU(d){return C.h6(new A.bPh(this,d))},
c98(d){var x,w,v,u,t=this,s=null,r=C.db(d,!1,s,0)
t.c=r
if(!t.b2S(r))return s
r=new A.aua(B.ti,C.a([],y.J))
t.a=r
x=t.c
x.toString
if(!t.b2W(x,r))return s
r=t.a
switch(r.f.a){case 3:x=t.b
A.oG(r.a,r.b,x,!1)
for(r=t.a.z,w=r.length,v=0;v<r.length;r.length===w||(0,C.q)(r),++v){u=r[v]
A.oG(u.c,u.d,x,!1)}r=t.a
r.as=r.z.length
return r
case 2:x=t.c
x.toString
x.d=r.ay
if(!A.cRt(x,r).a9A())return s
r=t.a
A.oG(r.a,r.b,t.b,!1)
r=t.a
r.as=r.z.length
return r
case 1:x=t.c
x.toString
x.d=r.ay
if(!A.cRr(x,r).a9A())return s
r=t.a
A.oG(r.a,r.b,t.b,!1)
r=t.a
r.as=r.z.length
return r
case 0:throw C.o(C.bW("Unknown format for WebP"))}},
il(d){return C.h6(new A.bPf(this,d))},
bH_(d){var x,w,v,u,t=this,s=t.c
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
return t.bcY(s.EL(x,w),d)}w=x.f
if(w===B.CR){u=s.EL(x.ch,x.ay)
s=t.a
s.toString
return A.cRt(u,s).oi()}else if(w===B.KO){u=s.EL(x.ch,x.ay)
s=t.a
s.toString
return A.cRr(u,s).oi()}return null},
pl(d,e){return C.h6(new A.bPg(this,d,e))},
c97(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null
if(d.jU(a1)==null)return a0
x=d.a
w=x.e
if(!w)return d.il(0)
new A.Bi(d.b).j8(0,x.a*x.as,x.b)
for(x=y.N,w=y.P,v=a0,u=v,t=u,s=0;r=d.a,s<r.as;++s){a2=r.z[s]
q=d.il(s)
if(q==null)continue
r=a2.e
q.y=r
if(t==null||u==null){p=d.a
o=p.a
p=p.b
n=q.gqC()
m=q.a
m=m==null?a0:m.gcs()
if(m==null)m=D.am
l=q.y
k=d.a
j=k.y
i=k.c
k=k.w
if(k.length===0)k=a0
else{k=new C.f5(k)
h=k.gt(0)
g=k.gt(0)
f=new C.Jk(C.r(x,w))
f.bi(new C.mh(k,0,Math.min(h,g),0,!1))
k=f}e=d.a.r
t=C.hR(i,k,m,l,D.bP,p,e==null?a0:new C.AK("ICC_PROFILE",D.nG,e),j,n,a0,D.am,o,!1)
u=t}else{u=C.tG(u,!1,!1)
if(v!=null){p=v.f
p===$&&C.d()}else p=!1
if(p){p=v.a
o=v.b
n=v.c
m=v.d
A.daY(u,!1,$.dfK(),p,p+n-1,o,o+m-1)}}u.y=r
r=a2.r
r===$&&C.d()
r=r?B.DG:B.tC
A.cTi(u,q,r,a0,a0,a2.a,a2.b,a0,a0,a0,a0)
if(u!==t)t.qb(u)
v=a2}return t},
bcY(d,e){var x,w,v,u=null,t=C.a([],y.J),s=new A.aua(B.ti,t)
if(!this.b2W(d,s))return u
if(s.f===B.ti)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.y
t===$&&C.d()
x=w.x
x===$&&C.d()
return this.bcY(d.EL(t,x),e)}else{v=d.EL(s.ch,s.ay)
t=s.f
if(t===B.CR)return A.cRt(v,s).oi()
else if(t===B.KO)return A.cRr(v,s).oi()}return u},
b2S(d){if(d.iH(4)!=="RIFF")return!1
d.Z()
if(d.iH(4)!=="WEBP")return!1
return!0},
b2W(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iH(4)
u=d.Z()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.bM_(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.KO
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.CR
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.av(s)
o=p.gt(s)
p=p.gt(s)
s=new C.mh(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.bmZ
n=d.Z()
s=new Uint8Array(4)
s[0]=n>>>16&255
s[1]=n>>>8&255
s[2]=n&255
s[3]=n>>>24&255
e.c=new C.IH(s)
e.y=d.aa()
break
case"ANMF":if(!this.bL6(d,e,u))return!1
break
case"ICCP":e.toString
m=d.hg(u)
d.d=d.d+(m.c-m.d)
e.r=m.bT()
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
return e.f!==B.ti},
bM_(d,e){var x,w,v,u,t=d.b6()
if((t&192)!==0)return!1
x=D.c.U(t,4)
w=D.c.U(t,1)
if((t&1)!==0)return!1
if(d.th()!==0)return!1
v=d.th()
u=d.th()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
bL6(d,e,f){var x=new A.au9(d.th()*2,d.th()*2,d.th()+1,d.th()+1,d.th())
x.bAA(d,f)
if(x.w!==0)return!1
e.z.push(x)
return!0}}
A.ceD.prototype={
bAG(d,e){var x=this,w=d.a.gjS(),v=x.b,u=(d.gc0()-1)*v,t=(d.gaW()-1)*w,s=x.e
switch(e){case 2:s!==$&&C.b8()
x.e=u
x.f!==$&&C.b8()
x.f=-v
x.r!==$&&C.b8()
x.r=w
break
case 3:s!==$&&C.b8()
x.e=t+u
x.f!==$&&C.b8()
x.f=-v
x.r!==$&&C.b8()
x.r=-w
break
case 4:s!==$&&C.b8()
x.e=t
x.f!==$&&C.b8()
x.f=v
x.r!==$&&C.b8()
x.r=-w
break
case 5:s!==$&&C.b8()
x.e=0
x.f!==$&&C.b8()
x.f=w
x.r!==$&&C.b8()
x.r=v
break
case 6:s!==$&&C.b8()
x.e=t
x.f!==$&&C.b8()
x.f=-w
x.r!==$&&C.b8()
x.r=v
break
case 7:s!==$&&C.b8()
x.e=t+u
x.f!==$&&C.b8()
x.f=-w
x.r!==$&&C.b8()
x.r=-v
break
case 8:s!==$&&C.b8()
x.e=u
x.f!==$&&C.b8()
x.f=w
x.r!==$&&C.b8()
x.r=-v
break
default:s!==$&&C.b8()
x.e=0
x.f!==$&&C.b8()
x.f=v
x.r!==$&&C.b8()
x.r=w
break}}}
A.bah.prototype={
O(){return"FlipDirection."+this.b}}
A.bs4.prototype={
b5(d){var x,w=this,v=w.a
if(v===w.c.length)w.b6F(v+1)
v=w.c
x=w.a++
v.$flags&2&&C.A(v)
v[x]=d&255},
i9(d){var x,w=this,v=J.aL(d),u=w.a+v
if(u>w.c.length)w.b6F(u)
u=w.c
x=w.a
D.p.dm(u,x,x+v,d)
w.a+=v},
kI(d){var x=this
if(x.b){x.b5(D.c.U(d,8)&255)
x.b5(d&255)
return}x.b5(d&255)
x.b5(D.c.U(d,8)&255)},
kJ(d){var x=this
if(x.b){x.b5(D.c.U(d,24)&255)
x.b5(D.c.U(d,16)&255)
x.b5(D.c.U(d,8)&255)
x.b5(d&255)
return}x.b5(d&255)
x.b5(D.c.U(d,8)&255)
x.b5(D.c.U(d,16)&255)
x.b5(D.c.U(d,24)&255)},
cwX(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.d0(D.hN.ga9(v),0,null)
if(w.b){w.b5(x[3])
w.b5(x[2])
w.b5(x[1])
w.b5(x[0])
return}w.b5(x[0])
w.b5(x[1])
w.b5(x[2])
w.b5(x[3])},
cwY(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.d0(D.ha.ga9(v),0,null)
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
b6F(d){var x=this.c,w=Math.max(x.length*3,d+8192),v=new Uint8Array(w)
D.p.dm(v,0,this.a,x)
this.c=v},
gt(d){return this.a}}
var z=a.updateTypes(["~(mh)","e(e,qy,e)","~(e,e,e,e,e,dI)","~(e,y)","A2?()","RP?()","WQ?()"])
A.b0O.prototype={
$0(){return this.a.bCJ(this.b)},
$S:z+4}
A.b0M.prototype={
$0(){return this.a.bCI(this.b)},
$S:1796}
A.b0L.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.iw(x.ch.oL(d),x.ch.oJ(d),x.ch.oG(d),x.ch.oF(d))}else w.iw(d,e,f,g)
w.l();++u.a}},
$S:1797}
A.b0N.prototype={
$0(){return this.a.bCH(this.b,this.c)},
$S:35}
A.b9t.prototype={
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
$S:1798}
A.b9r.prototype={
$0(){var x=this.a,w=new A.b9s(C.a([],y.m))
w.bzP(this.b,x.b)
return x.a=w},
$S:97}
A.b9p.prototype={
$0(){return this.a.bJT(this.b)},
$S:35}
A.b9q.prototype={
$0(){return this.a.bJS(this.b,this.c)},
$S:35}
A.bcn.prototype={
$0(){return this.a.bM4(this.b)},
$S:z+5}
A.bcl.prototype={
$0(){return this.a.bM3(this.b)},
$S:35}
A.bcm.prototype={
$0(){return this.a.bM2(this.b,this.c)},
$S:35}
A.beq.prototype={
$0(){var x=this.a,w=C.db(this.b,!1,null,0)
x.a=w
return x.b=A.d_I(w)},
$S:97}
A.bep.prototype={
$0(){return this.a.bRO(this.b,this.c)},
$S:35}
A.beo.prototype={
$0(){return this.a.bRP(this.b)},
$S:35}
A.btt.prototype={
$0(){return this.a.bZs(this.b)},
$S:97}
A.btr.prototype={
$0(){return this.a.bZq(this.b)},
$S:35}
A.bts.prototype={
$0(){return this.a.bZp(this.b,this.c)},
$S:35}
A.btz.prototype={
$0(){return this.a.bZt(this.b,this.c)},
$S:35}
A.btA.prototype={
$0(){return this.a.bZv(this.b)},
$S:97}
A.bty.prototype={
$0(){return this.a.bZu(this.b)},
$S:35}
A.btx.prototype={
$1(d){return d!==""},
$S:4}
A.bv6.prototype={
$0(){return this.a.c_4(this.b,this.c)},
$S:35}
A.bv7.prototype={
$0(){var x=this.a
return x.a=A.d2N(this.b,x.b)},
$S:97}
A.bv5.prototype={
$0(){var x=this.a.a
return x==null?null:x.cfO()},
$S:35}
A.bvB.prototype={
$0(){return this.a.c5f(this.b)},
$S:97}
A.bvz.prototype={
$0(){return this.a.bGZ(this.b)},
$S:35}
A.bvA.prototype={
$0(){return this.a.c_g(this.b,this.c)},
$S:35}
A.bKG.prototype={
$0(){return this.a.c6m(this.b,this.c)},
$S:35}
A.bKH.prototype={
$0(){return this.a.c6o(this.b)},
$S:97}
A.bKF.prototype={
$0(){return this.a.c6n(this.b)},
$S:35}
A.bKQ.prototype={
$0(){return this.a.c6y(this.b)},
$S:35}
A.bKR.prototype={
$0(){return this.a.c6x(this.b,this.c)},
$S:35}
A.bPh.prototype={
$0(){return this.a.c98(this.b)},
$S:z+6}
A.bPf.prototype={
$0(){return this.a.bH_(this.b)},
$S:35}
A.bPg.prototype={
$0(){return this.a.c97(this.b,this.c)},
$S:35}
A.cEE.prototype={
$1(d){return A.das(d,this.a.a)},
$S:1799};(function installTearOffs(){var x=a._static_1,w=a._instance_2u,v=a.installStaticTearOff
x(A,"dNV","dxP",0)
x(A,"dNO","dxH",0)
x(A,"dNM","dxF",0)
x(A,"dNT","dxN",0)
x(A,"dNU","dxO",0)
x(A,"dNS","dxM",0)
x(A,"dNR","dxL",0)
x(A,"dNQ","dxK",0)
x(A,"dNX","dxR",0)
x(A,"dNW","dxQ",0)
x(A,"dNP","dxI",0)
x(A,"dNN","dxG",0)
x(A,"dO7","dy1",0)
x(A,"dO5","dy_",0)
x(A,"dNY","dxS",0)
x(A,"dO_","dxU",0)
x(A,"dNZ","dxT",0)
x(A,"dO0","dxV",0)
x(A,"dO8","dy2",0)
x(A,"dO6","dy0",0)
x(A,"dO1","dxW",0)
x(A,"dO2","dxX",0)
x(A,"dO3","dxY",0)
x(A,"dO4","dxZ",0)
w(A.abo.prototype,"gbZW","bZX",3)
w(A.au8.prototype,"gciz","ciA",3)
v(A,"cUr",3,null,["$3"],["dy3"],1,0)
v(A,"dO9",3,null,["$3"],["dy4"],1,0)
v(A,"dOe",3,null,["$3"],["dy9"],1,0)
v(A,"dOf",3,null,["$3"],["dya"],1,0)
v(A,"dOg",3,null,["$3"],["dyb"],1,0)
v(A,"dOh",3,null,["$3"],["dyc"],1,0)
v(A,"dOi",3,null,["$3"],["dyd"],1,0)
v(A,"dOj",3,null,["$3"],["dye"],1,0)
v(A,"dOk",3,null,["$3"],["dyf"],1,0)
v(A,"dOl",3,null,["$3"],["dyg"],1,0)
v(A,"dOa",3,null,["$3"],["dy5"],1,0)
v(A,"dOb",3,null,["$3"],["dy6"],1,0)
v(A,"dOc",3,null,["$3"],["dy7"],1,0)
v(A,"dOd",3,null,["$3"],["dy8"],1,0)
v(A,"dOp",6,null,["$6"],["dyH"],2,0)
v(A,"dOq",6,null,["$6"],["dyI"],2,0)
v(A,"dOo",6,null,["$6"],["dyG"],2,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.CC,[A.xn,A.aoz,A.mT,A.Jo,A.Jn,A.vj,A.S4,A.bhx,A.TQ,A.a6A,A.Fv,A.Fw,A.vY,A.pl,A.N2,A.lh,A.uj,A.Nn,A.WP,A.bah])
w(A.a1y,C.G)
w(A.apP,A.a1y)
x(C.D,[A.Bi,A.b0P,A.A2,A.a1Y,A.b8w,A.arH,A.b9n,A.arI,A.arJ,A.b9s,A.a2W,A.aLN,A.a3D,A.a3E,A.RP,A.ber,A.atv,A.c7t,A.a6B,A.btv,A.akm,A.yq,A.U8,A.bv3,A.U7,A.bv8,A.awX,A.ax_,A.ax5,A.a6X,A.Ua,A.ax4,A.u0,A.aBf,A.bKO,A.aBh,A.bKS,A.aBi,A.bKT,A.bmH,A.bN5,A.abn,A.bN6,A.bNd,A.bNg,A.bNi,A.abm,A.bNh,A.bN7,A.GD,A.aBU,A.aBW,A.aBV,A.aBX,A.abo,A.aBS,A.bNe,A.aBT,A.bPd,A.abC,A.ata,A.atb,A.a3X,A.a3L,A.a3Y,A.atc,A.WQ,A.ceD,A.bs4])
x(C.aqs,[A.aoC,A.b9o,A.bck,A.ben,A.btq,A.btw,A.bv4,A.bvy,A.bKE,A.bKP,A.bPe])
x(C.xp,[A.b0O,A.b0M,A.b0N,A.b9r,A.b9p,A.b9q,A.bcn,A.bcl,A.bcm,A.beq,A.bep,A.beo,A.btt,A.btr,A.bts,A.btz,A.btA,A.bty,A.bv6,A.bv7,A.bv5,A.bvB,A.bvz,A.bvA,A.bKG,A.bKH,A.bKF,A.bKQ,A.bKR,A.bPh,A.bPf,A.bPg])
x(C.pT,[A.b0L,A.b9t,A.btx,A.cEE])
w(A.b5U,A.aoC)
w(A.bh6,A.b9n)
x(A.bh6,[A.au0,A.bh7,A.bh8,A.bh9,A.au2])
w(A.au1,A.a2W)
w(A.au3,A.a3E)
w(A.bem,A.A2)
w(A.bhC,A.b8w)
w(A.au4,A.a6B)
w(A.bha,A.btv)
w(A.Lm,A.a1Y)
x(A.yq,[A.awV,A.awW,A.awY,A.awZ,A.ax1,A.ax2])
x(A.U8,[A.a6V,A.ax0])
x(A.ax5,[A.Bx,A.nm])
w(A.au8,A.abo)
w(A.au9,A.abC)
w(A.aua,A.WQ)})()
C.zt(b.typeUniverse,JSON.parse('{"a1y":{"dF":[],"G":["bl"],"G.E":"bl"},"apP":{"dF":[],"G":["bl"],"G.E":"bl"},"au1":{"a2W":[]},"au3":{"a3E":[]},"au4":{"a6B":[]},"akm":{"aT":[]},"awV":{"yq":[]},"awW":{"yq":[]},"awY":{"yq":[]},"awZ":{"yq":[]},"ax1":{"yq":[]},"ax2":{"yq":[]},"a6V":{"U8":[]},"ax0":{"U8":[]},"au9":{"abC":[]}}'))
C.cwE(b.typeUniverse,JSON.parse('{"ax5":1}'))
var y=(function rtii(){var x=C.ae
return{G:x("dF"),n:x("arH"),v:x("Jo"),D:x("arJ"),z:x("as1"),Y:x("ed"),f:x("a3L"),R:x("ata"),u:x("atb"),O:x("a3X"),W:x("atv"),P:x("q7"),Q:x("K9"),_:x("AU"),h:x("B<arI>"),m:x("B<a2W>"),b:x("B<a3E>"),A:x("B<a3L>"),g:x("B<mf>"),L:x("B<w<w<w<e>>>>"),o:x("B<w<w<e>>>"),S:x("B<w<e>>"),d:x("B<a6B>"),X:x("B<U7>"),x:x("B<yq>"),l:x("B<ax_>"),s:x("B<h>"),M:x("B<aBi>"),a:x("B<dI>"),i:x("B<GD>"),F:x("B<aBT>"),J:x("B<abC>"),t:x("B<e>"),w:x("B<qy?>"),y:x("B<~(mh)>"),B:x("w<abm>"),K:x("w<GD>"),H:x("w<e>"),e:x("U7"),j:x("awX"),C:x("a6V"),c:x("U8"),T:x("a6X"),k:x("Ua"),N:x("h"),r:x("aBh"),E:x("qy"),p:x("dI"),V:x("abm"),ac:x("GD"),bQ:x("aBU"),bl:x("aBV"),bt:x("aBX"),U:x("aA<h>"),bc:x("aLN"),cB:x("y"),q:x("e"),ak:x("abn?"),Z:x("aBW?"),I:x("e?")}})();(function constants(){var x=a.makeConstList
B.tC=new A.aoz(0,"direct")
B.DG=new A.aoz(1,"alpha")
B.LY=new A.mT(0,"none")
B.DH=new A.mT(3,"bitfields")
B.DI=new A.mT(6,"alphaBitfields")
B.MR=new A.akm()
B.tW=new A.xn(0,"rgba")
B.MV=new A.xn(1,"bgra")
B.MW=new A.xn(2,"abgr")
B.MX=new A.xn(3,"argb")
B.MY=new A.xn(4,"rgb")
B.MZ=new A.xn(5,"bgr")
B.amo=new A.xn(6,"grayAlpha")
B.amp=new A.xn(7,"red")
B.aqE=new A.apP(4294967295)
B.auB=new A.Jn(0,"red")
B.auC=new A.Jn(1,"green")
B.auD=new A.Jn(2,"blue")
B.auE=new A.Jn(3,"alpha")
B.auF=new A.Jn(4,"other")
B.P4=new A.Jo(1,"half")
B.P5=new A.Jo(2,"float")
B.P6=new A.vj(0,"none")
B.av7=new A.bah(2,"both")
B.PE=new C.ase(1,"page")
B.avZ=new C.atu(1,"deflate")
B.PN=new A.S4(2,"cur")
B.Gy=new A.bhx(0,"yuv444")
B.GI=x([0,2,8],y.t)
B.aAd=x([0,4,2,1],y.t)
B.aw_=new A.S4(0,"invalid")
B.aw0=new A.S4(1,"ico")
B.aAh=x([B.aw_,B.aw0,B.PN],C.ae("B<S4>"))
B.b7l=new A.TQ(0,"none")
B.aal=new A.TQ(1,"background")
B.aam=new A.TQ(2,"previous")
B.aB_=x([B.b7l,B.aal,B.aam],C.ae("B<TQ>"))
B.RH=x([292,260,226,226],y.t)
B.RI=x([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],y.t)
B.aBb=x([2,3,7],y.t)
B.RL=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aBu=x([3,3,11],y.t)
B.Hj=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.SH=x([B.Hj,B.Hj,B.Hj],y.S)
B.aDQ=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.aG6=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.aGe=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.aK3=x([B.aDQ,B.aG6,B.aGe],y.S)
B.aL_=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aBT=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aBB=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.aPe=x([B.aL_,B.aBT,B.aBB],y.S)
B.aDF=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.aKc=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.aVv=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.aIZ=x([B.aDF,B.aKc,B.aVv],y.S)
B.aJc=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.aDN=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.aJt=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aCX=x([B.aJc,B.aDN,B.aJt],y.S)
B.aGV=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.aYW=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.aYF=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.aEC=x([B.aGV,B.aYW,B.aYF],y.S)
B.aCz=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.aZn=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.aIH=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.aK2=x([B.aCz,B.aZn,B.aIH],y.S)
B.To=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.aN9=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.aHY=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.b0_=x([B.To,B.aN9,B.aHY],y.S)
B.aEq=x([B.SH,B.aK3,B.aPe,B.aIZ,B.aCX,B.aEC,B.aK2,B.b0_],y.o)
B.aVI=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.aDO=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.aVG=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.aHk=x([B.aVI,B.aDO,B.aVG],y.S)
B.aPw=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.aRh=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.aHM=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.aTF=x([B.aPw,B.aRh,B.aHM],y.S)
B.aSa=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.aYo=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.aK7=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.aI3=x([B.aSa,B.aYo,B.aK7],y.S)
B.aFg=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.aS2=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aB3=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.aUv=x([B.aFg,B.aS2,B.aB3],y.S)
B.aCh=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.aAj=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.aSB=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.aJ9=x([B.aCh,B.aAj,B.aSB],y.S)
B.aRg=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.aJR=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.aFY=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.aGm=x([B.aRg,B.aJR,B.aFY],y.S)
B.b00=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.aEm=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.aS8=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aCM=x([B.b00,B.aEm,B.aS8],y.S)
B.aAk=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aBk=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.aRp=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aCC=x([B.aAk,B.aBk,B.aRp],y.S)
B.aQR=x([B.aHk,B.aTF,B.aI3,B.aUv,B.aJ9,B.aGm,B.aCM,B.aCC],y.o)
B.aEN=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.aNa=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.b_Z=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.aLx=x([B.aEN,B.aNa,B.b_Z],y.S)
B.aQ6=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.aIk=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.aVu=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.aRf=x([B.aQ6,B.aIk,B.aVu],y.S)
B.aGY=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.aOA=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.aIj=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.aPX=x([B.aGY,B.aOA,B.aIj],y.S)
B.aG9=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.aJr=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.aKl=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.aS9=x([B.aG9,B.aJr,B.aKl],y.S)
B.aHo=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.aEj=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.aDS=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aCi=x([B.aHo,B.aEj,B.aDS],y.S)
B.aKa=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.aMn=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.aVm=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aBp=x([B.aKa,B.aMn,B.aVm],y.S)
B.aUu=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.aJO=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.aZ3=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.aK9=x([B.aUu,B.aJO,B.aZ3],y.S)
B.aDx=x([B.aLx,B.aRf,B.aPX,B.aS9,B.aCi,B.aBp,B.aK9,B.SH],y.o)
B.aJT=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.aDM=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aCl=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.aQX=x([B.aJT,B.aDM,B.aCl],y.S)
B.aIG=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aCK=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.aJh=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.aQT=x([B.aIG,B.aCK,B.aJh],y.S)
B.aIQ=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.aEy=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.aFX=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.aQS=x([B.aIQ,B.aEy,B.aFX],y.S)
B.aFU=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.aZ0=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.b0h=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.aWq=x([B.aFU,B.aZ0,B.b0h],y.S)
B.b0m=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.aRV=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.aUT=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.aS_=x([B.b0m,B.aRV,B.aUT],y.S)
B.aHF=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.aJK=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.aG1=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.aEa=x([B.aHF,B.aJK,B.aG1],y.S)
B.aHw=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.aIT=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.aLn=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.aGt=x([B.aHw,B.aIT,B.aLn],y.S)
B.aZN=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.aAf=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.aMs=x([B.To,B.aZN,B.aAf],y.S)
B.aAV=x([B.aQX,B.aQT,B.aQS,B.aWq,B.aS_,B.aEa,B.aGt,B.aMs],y.o)
B.aCj=x([B.aEq,B.aQR,B.aDx,B.aAV],y.L)
B.aCo=x([511,1023,2047,4095],y.t)
B.Sg=x([85,75,65,55,45,35],y.t)
B.aDr=x([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],y.t)
B.wq=x([0,1,2,3,4,5,6,7,8,9,10,11],y.t)
B.aDU=x([8,8,4,2],y.t)
B.aAx=x([173,148,140],y.t)
B.aAy=x([176,155,140,135],y.t)
B.aAv=x([180,157,141,134,130],y.t)
B.aBj=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.aDW=x([B.aAx,B.aAy,B.aAv,B.aBj],y.S)
B.SS=x([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],C.ae("B<U>"))
B.aEs=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Te=x([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],y.t)
B.aEP=x([2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],y.t)
B.Tq=x([280,256,256,256,40],y.t)
B.wZ=x([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],y.t)
B.Tv=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.GS=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.aFh=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.GT=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.TI=x([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],y.t)
B.auG=new A.Jo(0,"uint")
B.aFF=x([B.auG,B.P4,B.P5],C.ae("B<Jo>"))
B.Um=x([A.dO1(),A.dNU(),A.dO8(),A.dO6(),A.dO3(),A.dO2(),A.dO4()],y.y)
B.K6=new A.lh(0,"whiteIsZero")
B.bjB=new A.lh(1,"blackIsZero")
B.bjI=new A.lh(2,"rgb")
B.K8=new A.lh(3,"palette")
B.bjJ=new A.lh(4,"transparencyMask")
B.adU=new A.lh(5,"cmyk")
B.bjK=new A.lh(6,"yCbCr")
B.bjL=new A.lh(7,"reserved7")
B.bjM=new A.lh(8,"cieLab")
B.bjN=new A.lh(9,"iccLab")
B.bjC=new A.lh(10,"ituLab")
B.bjD=new A.lh(11,"logL")
B.bjE=new A.lh(12,"logLuv")
B.bjF=new A.lh(13,"colorFilterArray")
B.bjG=new A.lh(14,"linearRaw")
B.bjH=new A.lh(15,"depth")
B.K7=new A.lh(16,"unknown")
B.aH1=x([B.K6,B.bjB,B.bjI,B.K8,B.bjJ,B.adU,B.bjK,B.bjL,B.bjM,B.bjN,B.bjC,B.bjD,B.bjE,B.bjF,B.bjG,B.bjH,B.K7],C.ae("B<lh>"))
B.UO=x([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],y.t)
B.aaj=new A.a6A(0,"source")
B.aak=new A.a6A(1,"over")
B.aHr=x([B.aaj,B.aak],C.ae("B<a6A>"))
B.bjt=new A.N2(0,"invalid")
B.adS=new A.N2(1,"uint")
B.bK=new A.N2(2,"int")
B.t_=new A.N2(3,"float")
B.aHv=x([B.bjt,B.adS,B.bK,B.t_],C.ae("B<N2>"))
B.aHC=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.Vq=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.aIi=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.auH=new A.vj(1,"rle")
B.auI=new A.vj(2,"zips")
B.auJ=new A.vj(3,"zip")
B.auK=new A.vj(4,"piz")
B.auL=new A.vj(5,"pxr24")
B.auM=new A.vj(6,"b44")
B.auN=new A.vj(7,"b44a")
B.aIl=x([B.P6,B.auH,B.auI,B.auJ,B.auK,B.auL,B.auM,B.auN],C.ae("B<vj>"))
B.aLe=x([231,120,48,89,115,113,120,152,112],y.t)
B.aAW=x([152,179,64,126,170,118,46,70,95],y.t)
B.aIh=x([175,69,143,80,85,82,72,155,103],y.t)
B.aC1=x([56,58,10,171,218,189,17,13,152],y.t)
B.aJe=x([114,26,17,163,44,195,21,10,173],y.t)
B.aJI=x([121,24,80,195,26,62,44,64,85],y.t)
B.aJ7=x([144,71,10,38,171,213,144,34,26],y.t)
B.aT8=x([170,46,55,19,136,160,33,206,71],y.t)
B.aFj=x([63,20,8,114,114,208,12,9,226],y.t)
B.aGW=x([81,40,11,96,182,84,29,16,36],y.t)
B.aAl=x([B.aLe,B.aAW,B.aIh,B.aC1,B.aJe,B.aJI,B.aJ7,B.aT8,B.aFj,B.aGW],y.S)
B.aEi=x([134,183,89,137,98,101,106,165,148],y.t)
B.aRF=x([72,187,100,130,157,111,32,75,80],y.t)
B.aJZ=x([66,102,167,99,74,62,40,234,128],y.t)
B.aBo=x([41,53,9,178,241,141,26,8,107],y.t)
B.aGD=x([74,43,26,146,73,166,49,23,157],y.t)
B.aFz=x([65,38,105,160,51,52,31,115,128],y.t)
B.aFM=x([104,79,12,27,217,255,87,17,7],y.t)
B.aIf=x([87,68,71,44,114,51,15,186,23],y.t)
B.aQV=x([47,41,14,110,182,183,21,17,194],y.t)
B.aN7=x([66,45,25,102,197,189,23,18,22],y.t)
B.aV_=x([B.aEi,B.aRF,B.aJZ,B.aBo,B.aGD,B.aFz,B.aFM,B.aIf,B.aQV,B.aN7],y.S)
B.aL3=x([88,88,147,150,42,46,45,196,205],y.t)
B.aJk=x([43,97,183,117,85,38,35,179,61],y.t)
B.aG_=x([39,53,200,87,26,21,43,232,171],y.t)
B.aHT=x([56,34,51,104,114,102,29,93,77],y.t)
B.aJ2=x([39,28,85,171,58,165,90,98,64],y.t)
B.aFs=x([34,22,116,206,23,34,43,166,73],y.t)
B.aAm=x([107,54,32,26,51,1,81,43,31],y.t)
B.aTm=x([68,25,106,22,64,171,36,225,114],y.t)
B.aEh=x([34,19,21,102,132,188,16,76,124],y.t)
B.aVO=x([62,18,78,95,85,57,50,48,51],y.t)
B.aEI=x([B.aL3,B.aJk,B.aG_,B.aHT,B.aJ2,B.aFs,B.aAm,B.aTm,B.aEh,B.aVO],y.S)
B.aIW=x([193,101,35,159,215,111,89,46,111],y.t)
B.aDw=x([60,148,31,172,219,228,21,18,111],y.t)
B.aCg=x([112,113,77,85,179,255,38,120,114],y.t)
B.aVK=x([40,42,1,196,245,209,10,25,109],y.t)
B.aHs=x([88,43,29,140,166,213,37,43,154],y.t)
B.aFu=x([61,63,30,155,67,45,68,1,209],y.t)
B.aGd=x([100,80,8,43,154,1,51,26,71],y.t)
B.aBs=x([142,78,78,16,255,128,34,197,171],y.t)
B.aIC=x([41,40,5,102,211,183,4,1,221],y.t)
B.aEY=x([51,50,17,168,209,192,23,25,82],y.t)
B.aEE=x([B.aIW,B.aDw,B.aCg,B.aVK,B.aHs,B.aFu,B.aGd,B.aBs,B.aIC,B.aEY],y.S)
B.aFV=x([138,31,36,171,27,166,38,44,229],y.t)
B.aEA=x([67,87,58,169,82,115,26,59,179],y.t)
B.aPd=x([63,59,90,180,59,166,93,73,154],y.t)
B.aUz=x([40,40,21,116,143,209,34,39,175],y.t)
B.aBz=x([47,15,16,183,34,223,49,45,183],y.t)
B.aDL=x([46,17,33,183,6,98,15,32,183],y.t)
B.b0p=x([57,46,22,24,128,1,54,17,37],y.t)
B.aGi=x([65,32,73,115,28,128,23,128,205],y.t)
B.aJY=x([40,3,9,115,51,192,18,6,223],y.t)
B.aGA=x([87,37,9,115,59,77,64,21,47],y.t)
B.aIB=x([B.aFV,B.aEA,B.aPd,B.aUz,B.aBz,B.aDL,B.b0p,B.aGi,B.aJY,B.aGA],y.S)
B.aZJ=x([104,55,44,218,9,54,53,130,226],y.t)
B.aCJ=x([64,90,70,205,40,41,23,26,57],y.t)
B.aPb=x([54,57,112,184,5,41,38,166,213],y.t)
B.aFt=x([30,34,26,133,152,116,10,32,134],y.t)
B.aLy=x([39,19,53,221,26,114,32,73,255],y.t)
B.aEW=x([31,9,65,234,2,15,1,118,73],y.t)
B.aIz=x([75,32,12,51,192,255,160,43,51],y.t)
B.aFx=x([88,31,35,67,102,85,55,186,85],y.t)
B.aH7=x([56,21,23,111,59,205,45,37,192],y.t)
B.aHg=x([55,38,70,124,73,102,1,34,98],y.t)
B.b_s=x([B.aZJ,B.aCJ,B.aPb,B.aFt,B.aLy,B.aEW,B.aIz,B.aFx,B.aH7,B.aHg],y.S)
B.aH5=x([125,98,42,88,104,85,117,175,82],y.t)
B.aFE=x([95,84,53,89,128,100,113,101,45],y.t)
B.aJv=x([75,79,123,47,51,128,81,171,1],y.t)
B.aCE=x([57,17,5,71,102,57,53,41,49],y.t)
B.aOp=x([38,33,13,121,57,73,26,1,85],y.t)
B.aZ_=x([41,10,67,138,77,110,90,47,114],y.t)
B.aIm=x([115,21,2,10,102,255,166,23,6],y.t)
B.aEk=x([101,29,16,10,85,128,101,196,26],y.t)
B.aG8=x([57,18,10,102,102,213,34,20,43],y.t)
B.aHq=x([117,20,15,36,163,128,68,1,26],y.t)
B.aIc=x([B.aH5,B.aFE,B.aJv,B.aCE,B.aOp,B.aZ_,B.aIm,B.aEk,B.aG8,B.aHq],y.S)
B.aGx=x([102,61,71,37,34,53,31,243,192],y.t)
B.aYw=x([69,60,71,38,73,119,28,222,37],y.t)
B.aGB=x([68,45,128,34,1,47,11,245,171],y.t)
B.aAu=x([62,17,19,70,146,85,55,62,70],y.t)
B.b0c=x([37,43,37,154,100,163,85,160,1],y.t)
B.aWt=x([63,9,92,136,28,64,32,201,85],y.t)
B.aRK=x([75,15,9,9,64,255,184,119,16],y.t)
B.aEv=x([86,6,28,5,64,255,25,248,1],y.t)
B.aMu=x([56,8,17,132,137,255,55,116,128],y.t)
B.aCq=x([58,15,20,82,135,57,26,121,40],y.t)
B.aJ6=x([B.aGx,B.aYw,B.aGB,B.aAu,B.b0c,B.aWt,B.aRK,B.aEv,B.aMu,B.aCq],y.S)
B.aJC=x([164,50,31,137,154,133,25,35,218],y.t)
B.aEu=x([51,103,44,131,131,123,31,6,158],y.t)
B.aWm=x([86,40,64,135,148,224,45,183,128],y.t)
B.aIg=x([22,26,17,131,240,154,14,1,209],y.t)
B.aDD=x([45,16,21,91,64,222,7,1,197],y.t)
B.aUA=x([56,21,39,155,60,138,23,102,213],y.t)
B.b_e=x([83,12,13,54,192,255,68,47,28],y.t)
B.aK_=x([85,26,85,85,128,128,32,146,171],y.t)
B.aHZ=x([18,11,7,63,144,171,4,4,246],y.t)
B.aEK=x([35,27,10,146,174,171,12,26,128],y.t)
B.aHH=x([B.aJC,B.aEu,B.aWm,B.aIg,B.aDD,B.aUA,B.b_e,B.aK_,B.aHZ,B.aEK],y.S)
B.aQQ=x([190,80,35,99,180,80,126,54,45],y.t)
B.aT7=x([85,126,47,87,176,51,41,20,32],y.t)
B.aOC=x([101,75,128,139,118,146,116,128,85],y.t)
B.aRA=x([56,41,15,176,236,85,37,9,62],y.t)
B.aCy=x([71,30,17,119,118,255,17,18,138],y.t)
B.aJ5=x([101,38,60,138,55,70,43,26,142],y.t)
B.aHP=x([146,36,19,30,171,255,97,27,20],y.t)
B.aL1=x([138,45,61,62,219,1,81,188,64],y.t)
B.aVL=x([32,41,20,117,151,142,20,21,163],y.t)
B.aTf=x([112,19,12,61,195,128,48,4,24],y.t)
B.aPW=x([B.aQQ,B.aT7,B.aOC,B.aRA,B.aCy,B.aJ5,B.aHP,B.aL1,B.aVL,B.aTf],y.S)
B.aIA=x([B.aAl,B.aV_,B.aEI,B.aEE,B.aIB,B.b_s,B.aIc,B.aJ6,B.aHH,B.aPW],y.o)
B.Cu=new A.pl(0,"none")
B.l3=new A.pl(1,"palette")
B.adR=new A.pl(2,"rgb")
B.bjj=new A.pl(3,"gray")
B.bjk=new A.pl(4,"reserved4")
B.bjl=new A.pl(5,"reserved5")
B.bjm=new A.pl(6,"reserved6")
B.bjn=new A.pl(7,"reserved7")
B.bjo=new A.pl(8,"reserved8")
B.l4=new A.pl(9,"paletteRle")
B.adQ=new A.pl(10,"rgbRle")
B.bji=new A.pl(11,"grayRle")
B.aIJ=x([B.Cu,B.l3,B.adR,B.bjj,B.bjk,B.bjl,B.bjm,B.bjn,B.bjo,B.l4,B.adQ,B.bji],C.ae("B<pl>"))
B.WB=x([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],y.t)
B.aJs=x([0,1,1,1,0],y.t)
B.aJu=x([A.dNM(),A.dNT(),A.dNV(),A.dNO(),A.dNR(),A.dNX(),A.dNQ(),A.dNW(),A.dNN(),A.dNP()],y.y)
B.GQ=x([8,0,8,0],y.t)
B.aCI=x([5,3,5,3],y.t)
B.aBv=x([3,5,3,5],y.t)
B.Rv=x([0,8,0,8],y.t)
B.S4=x([4,4,4,4],y.t)
B.aCe=x([4,4,0,0],y.t)
B.WU=x([B.GQ,B.aCI,B.aBv,B.Rv,B.GQ,B.S4,B.aCe,B.Rv],y.S)
B.X3=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.aKg=x([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],y.t)
B.z5=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.X8=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.Xa=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.zd=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Xn=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.Yj=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.b7m=new A.Fv(0,"none")
B.b7n=new A.Fv(1,"sub")
B.b7o=new A.Fv(2,"up")
B.b7p=new A.Fv(3,"average")
B.b7q=new A.Fv(4,"paeth")
B.Yk=x([B.b7m,B.b7n,B.b7o,B.b7p,B.b7q],C.ae("B<Fv>"))
B.h3=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.om=x([B.h3,B.h3,B.h3],y.S)
B.aHS=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.aZl=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.aE7=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.aIw=x([B.aHS,B.aZl,B.aE7],y.S)
B.aH_=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.aGq=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.Zu=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.aEr=x([B.aH_,B.aGq,B.Zu],y.S)
B.aVU=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.aMb=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.YS=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.aRH=x([B.aVU,B.aMb,B.YS],y.S)
B.Ur=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.aFb=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.aJH=x([B.Ur,B.aFb,B.h3],y.S)
B.GN=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.aJy=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.aFp=x([B.GN,B.aJy,B.YS],y.S)
B.aBZ=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.aGU=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.zy=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.aHt=x([B.aBZ,B.aGU,B.zy],y.S)
B.aG7=x([B.om,B.aIw,B.aEr,B.aRH,B.aJH,B.aFp,B.aHt,B.om],y.o)
B.aAU=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.aHL=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.aP2=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.aTh=x([B.aAU,B.aHL,B.aP2],y.S)
B.Hq=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.aEb=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.aDE=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.aLs=x([B.Hq,B.aEb,B.aDE],y.S)
B.aGz=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.aVN=x([B.Ur,B.aGz,B.h3],y.S)
B.aTu=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.aJw=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.aJa=x([B.aTu,B.aJw,B.h3],y.S)
B.aDs=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aBr=x([B.GN,B.aDs,B.h3],y.S)
B.ZF=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.aDB=x([B.ZF,B.Zu,B.h3],y.S)
B.aLm=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.UL=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aDp=x([B.aLm,B.UL,B.zy],y.S)
B.aC3=x([B.aTh,B.aLs,B.aVN,B.aJa,B.aBr,B.aDB,B.aDp,B.om],y.o)
B.aPY=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.aF0=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.aRJ=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.aFm=x([B.aPY,B.aF0,B.aRJ],y.S)
B.aFe=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.aLk=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.aHj=x([B.GN,B.aFe,B.aLk],y.S)
B.aQN=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.aF6=x([B.ZF,B.aQN,B.h3],y.S)
B.aS1=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.aFc=x([B.Hq,B.aS1,B.zy],y.S)
B.ZH=x([B.h3,B.zy,B.h3],y.S)
B.aC0=x([B.aFm,B.aHj,B.aF6,B.aFc,B.ZH,B.om,B.om,B.om],y.o)
B.aGN=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.aFD=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.aEX=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.aHl=x([B.aGN,B.aFD,B.aEX],y.S)
B.aBC=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.aUo=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.aFo=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.aUn=x([B.aBC,B.aUo,B.aFo],y.S)
B.b02=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.aER=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aDo=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.aJU=x([B.b02,B.aER,B.aDo],y.S)
B.b_b=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.aIY=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.aJ4=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.aE_=x([B.b_b,B.aIY,B.aJ4],y.S)
B.aE4=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.aH4=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.aR2=x([B.aE4,B.aH4,B.Hq],y.S)
B.aD_=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.aZu=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.aFQ=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.aAt=x([B.aD_,B.aZu,B.aFQ],y.S)
B.b0e=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.aFa=x([B.b0e,B.UL,B.h3],y.S)
B.aDn=x([B.aHl,B.aUn,B.aJU,B.aE_,B.aR2,B.aAt,B.aFa,B.ZH],y.o)
B.aSb=x([B.aG7,B.aC3,B.aC0,B.aDn],y.L)
B.aiq=new A.mT(1,"rle8")
B.aiv=new A.mT(2,"rle4")
B.aiw=new A.mT(4,"jpeg")
B.aix=new A.mT(5,"png")
B.aiy=new A.mT(7,"reserved7")
B.aiz=new A.mT(8,"reserved8")
B.aiA=new A.mT(9,"reserved9")
B.air=new A.mT(10,"reserved10")
B.ais=new A.mT(11,"cmyk")
B.ait=new A.mT(12,"cmykRle8")
B.aiu=new A.mT(13,"cmykRle4")
B.YW=x([B.LY,B.aiq,B.aiv,B.DH,B.aiw,B.aix,B.DI,B.aiy,B.aiz,B.aiA,B.air,B.ais,B.ait,B.aiu],C.ae("B<mT>"))
B.Hl=x([0,128,192,224,240,248,252,254,255],y.t)
B.Z8=x([137,80,78,71,13,10,26,10],y.t)
B.Hm=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.aeF=new A.Nn(0,"predictor")
B.blN=new A.Nn(1,"crossColor")
B.blO=new A.Nn(2,"subtractGreen")
B.aeG=new A.Nn(3,"colorIndexing")
B.aVw=x([B.aeF,B.blN,B.blO,B.aeG],C.ae("B<Nn>"))
B.h6=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.aYs=x([A.dNY(),A.dNS(),A.dO7(),A.dO5(),A.dO_(),A.dNZ(),A.dO0()],y.y)
B.ZX=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.aYC=x([null,A.dOp(),A.dOq(),A.dOo()],C.ae("B<~(e,e,e,e,e,dI)?>"))
B.AT=x([0,36,72,109,145,182,218,255],y.t)
B.iF=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.b7V=new A.vY(0,"bitmap")
B.aaB=new A.vY(1,"grayscale")
B.b7W=new A.vY(2,"indexed")
B.aaC=new A.vY(3,"rgb")
B.aaD=new A.vY(4,"cmyk")
B.b7X=new A.vY(5,"multiChannel")
B.b7Y=new A.vY(6,"duoTone")
B.aaE=new A.vY(7,"lab")
B.aZs=x([B.b7V,B.aaB,B.b7W,B.aaC,B.aaD,B.b7X,B.b7Y,B.aaE],C.ae("B<vY>"))
B.a_F=x([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],y.t)
B.aBf=x([2,6,2,6],y.t)
B.aDb=x([6,2,6,2],y.t)
B.aB8=x([2,2,6,6],y.t)
B.aAM=x([1,3,3,9],y.t)
B.aC5=x([4,0,12,0],y.t)
B.aBt=x([3,1,9,3],y.t)
B.aDT=x([8,8,0,0],y.t)
B.aC7=x([4,12,0,0],y.t)
B.aAw=x([16,0,0,0],y.t)
B.aAr=x([12,4,0,0],y.t)
B.aDm=x([6,6,2,2],y.t)
B.aBw=x([3,9,1,3],y.t)
B.aAq=x([12,0,4,0],y.t)
B.aE5=x([9,3,3,1],y.t)
B.ey=x([B.S4,B.aBf,B.GQ,B.aDb,B.aB8,B.aAM,B.aC5,B.aBt,B.aDT,B.aC7,B.aAw,B.aAr,B.aDm,B.aBw,B.aAq,B.aE5],y.S)
B.on=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.b3B=new C.du([D.fX,1,D.hw,1,D.hx,1,D.am,1,D.dv,2,D.k5,4,D.lJ,1,D.lK,2,D.lL,4,D.im,2,D.j9,4,D.k4,8],C.ae("du<n5,e>"))
B.rh=new A.Fw(0,"invalid")
B.aan=new A.Fw(1,"pbm")
B.aao=new A.Fw(2,"pgm2")
B.Ik=new A.Fw(3,"pgm5")
B.aap=new A.Fw(4,"ppm3")
B.Il=new A.Fw(5,"ppm6")
B.adi=new C.rO(null,null)
B.K5=new A.uj(0,"bilevel")
B.bju=new A.uj(1,"gray4bit")
B.bjv=new A.uj(2,"gray")
B.bjw=new A.uj(3,"grayAlpha")
B.bjx=new A.uj(4,"palette")
B.adT=new A.uj(5,"rgb")
B.bjy=new A.uj(6,"rgba")
B.bjz=new A.uj(7,"yCbCrSub")
B.t0=new A.uj(8,"generic")
B.bjA=new A.uj(9,"invalid")
B.ti=new A.WP(0,"undefined")
B.KO=new A.WP(1,"lossy")
B.CR=new A.WP(2,"lossless")
B.bmZ=new A.WP(3,"animated")})();(function staticFields(){$.d69=!1
$.dyh=C.a([A.cUr(),A.dO9(),A.dOe(),A.dOf(),A.dOg(),A.dOh(),A.dOi(),A.dOj(),A.dOk(),A.dOl(),A.dOa(),A.dOb(),A.dOc(),A.dOd(),A.cUr(),A.cUr()],C.ae("B<e(e,qy,e)>"))})();(function lazyInitializers(){var x=a.lazy,w=a.lazyFinal
x($,"dTa","cVq",()=>C.tU(511))
x($,"dTb","cVr",()=>C.tU(511))
x($,"dTd","cVs",()=>C.d1X(2041))
x($,"dTe","cVt",()=>C.d1X(225))
x($,"dTc","cMu",()=>C.tU(766))
w($,"dTm","dfK",()=>C.cYu(0,0,0,0))})()};
(a=>{a["oKfXhYx6nsTED/QDr4thJaiyaA8="]=a.current})($__dart_deferred_initializers__);