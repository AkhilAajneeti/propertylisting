# Website Speed & Accessibility — Simple Progress Sheet

Goal: Google PageSpeed score ko 58 se upar le jaana.

Score kaise padhein: 0–49 = red (kharab), 50–89 = orange (theek-thaak), 90–100 = green (achha).

---

## ✅ DONE — ab tak kya kiya (ye sab live ja sakta hai)

### 1. Bhaari photos ko halka kiya
Homepage ki 3 sabse badi photos ko naye format (WebP) mein badla. Dikhne mein bilkul same, par size 81% kam.

- Pehle: 1,416 KB → Ab: 266 KB
- **Fayda:** Page jaldi khulta hai, mobile data bhi kam lagta hai

### 2. Page ka "hilna" band kiya
Pehle page khulte waqt content upar-neeche jump karta tha, kyunki browser ko pata nahi hota tha ki photo kitni badi hai. Ab har photo ka size pehle se bata diya hai.

- **Fayda:** Button pe click karne jaate ho aur page hil jaaye — ye ab nahi hoga
- Google iska score 0.325 de raha tha (0.1 se kam hona chahiye)

### 3. Banner ko pehle load karne ko kaha
Browser ko shuru mein hi bata diya ki homepage ka bada banner sabse zaroori hai.

- **Fayda:** Pehli nazar mein jo dikhta hai wo jaldi aata hai

### 4. Font ka bojh kam kiya ← *naya*
Website 18 tarah ke font style download kar rahi thi, jabki use sirf 6 ho rahe the. Baaki 12 bekaar mein download ho rahe the.

- Ab sirf wahi download honge jo actually use hote hain
- **Design pe koi asar nahi** — jo bhi style use ho raha tha, sab rakha gaya hai

### 5. 11 MB ki bekaar files hataayi ← *naya*
Ye 4 photos project mein padi thi par website mein kahin use hi nahi ho rahi thi:

| File | Size |
|---|---|
| clientnewbanner.png | 7.3 MB |
| building-2.jpg | 1.6 MB |
| careerBanner.jpg | 1.5 MB |
| career banner.png | 0.8 MB |

- **Fayda:** Website upload/deploy karna tez ho gaya
- Zaroorat padi to Git history se wapas aa sakti hain

### 6. Blind/disabled users ke liye sudhaar ← *naya*
Jo log screen reader (bolne wala software) use karte hain, unke liye:

- Facebook, Instagram, LinkedIn wale icons ab bolte hain ki wo kahan le jaa rahe hain (pehle khali the)
- WhatsApp aur Call ke floating button pe naam add kiya
- Homepage ke search button pe naam add kiya
- Logo ke neeche "/JV-Logo.png" likha aa raha tha — ab "Jenika Ventures" aata hai
- Map ke neeche OpenStreetMap ka credit theek kiya
- Google ka Accessibility score 82 tha, ye uupar jaayega

### 7. Do purane bug bhi theek hue ← *naya*
Ye speed se related nahi, par kaam karte waqt mile:

- **LinkedIn ka link galat tha.** Footer aur Contact page pe LinkedIn ka button `/admin/dashboard/` pe jaa raha tha — ye sirf page ke admin ke liye khulta hai. Normal visitor ko error ya login page milta tha. Ab sahi company page khulega.
- **Blog/News ke Share button kaam hi nahi kar rahe the.** Facebook/LinkedIn/Twitter ke share icons the, par click karne pe kuch nahi hota tha (link hi nahi laga tha). Ab sach mein share hota hai.

### 8. Font ab page ko rok nahi raha ← *naya*
Pehle browser ko Google se font aane ka intezaar karna padta tha, tab jaake page dikhta tha (~310 ms waste).
Ab font background mein aata hai, page turant dikhta hai.

- **Fayda:** Page ~310 ms jaldi dikhta hai
- **Chhota side-effect:** Bahut slow internet pe ek pal ke liye default font dikh sakta hai, phir Poppins aa jaayega

### 9. 970 KB ki bekaar CSS nikaali ← *naya*
Do CSS rules the (`.bg-advisory`, `.bg-img1`) jo kahin use hi nahi ho rahe the, par unki wajah se do bhaari photos har build mein ja rahi thi.

- yyg8.jpg ki duplicate copy (845 KB) + slider-shape-2.png (125 KB)
- **Fayda:** Website ka size 970 KB kam

### 10. yyg8.jpg photo halki ki ← *naya*
Festival page ka background 5001 pixel chaudi thi (zaroorat se 2.5 guna badi).

- **825 KB → 83 KB (90% kam)**
- Dikhne mein koi farq nahi

### 11. Dropdown menus ko naam diye <- *naya*
11 dropdown (Projects ke filter, News ke filter, forms ke) aise the jinka screen reader ko naam hi nahi pata chalta tha.

- Ab har dropdown bolta hai ki wo kis cheez ka hai

### 12. Mobile pe desktop ke banner download hona band <- *naya*
Homepage ke har slider slide mein **do** photo thi - ek badi (desktop ke liye), ek chhoti (mobile ke liye). Jo nahi dikhani thi use CSS se chhupa diya gaya tha.

**Dikkat:** CSS se chhupane se download band nahi hota. Phone par badi wali bhi download hoti thi aur kabhi dikhti hi nahi thi.

- Mobile pe **~335 KB bachaya**
- Sabse buri baat: `banner-6.jpeg` (156 KB) ko "turant download karo" bola gaya tha, jabki mobile pe wo dikhti hi nahi - wo main banner ke saath bandwidth cheen rahi thi
- Ab `<picture>` use kiya hai - browser khud decide karta hai aur **sirf ek** download karta hai

### 13. Bootstrap ki bekaar JS file hataayi <- *naya*
Ek 82 KB ki JavaScript file load ho rahi thi jiska poore project mein **ek bhi istemaal nahi** tha.

- **928 KB se 846 KB**

---

## 🧪 Push karne se pehle ye test karo

Code splitting ke baad ek baar khud check kar lena. Main browser chala ke test nahi kar paaya, isliye ye zaroori hai.

```
npm run build
npm run preview
```

Phir jo link aaye use kholo aur ye sab click karke dekho:

- [ ] Homepage khulta hai, slider chalta hai
- [ ] Projects → koi ek project kholo
- [ ] Career → filter use karo → koi job kholo
- [ ] Blog → koi blog kholo → share button
- [ ] News & Media → koi news kholo
- [ ] Contact → form bharo
- [ ] Our Team, Who We Are, Awards
- [ ] Client Registration, Doorstep Property Access
- [ ] Billionaires Property Festival
- [ ] Koi galat URL daalo (jaise /abcd) → 404 page aana chahiye
- [ ] Har page pe footer apni jagah pe hai, kood nahi raha

**Naya (banner change ke baad) - ye zaroor dekho:**

- [ ] Homepage ka slider **mobile** pe sahi dikh raha hai (phone pe kholo, ya browser window chhoti karo)
- [ ] Homepage ka slider **desktop** pe sahi dikh raha hai
- [ ] Teeno slide badalte hain, koi khaali ya toota hua nahi
- [ ] Slider ke neeche extra gap nahi aa gaya
- [ ] Navbar ka mobile menu (hamburger) khulta aur band hota hai

Page badalte waqt ek pal ke liye chhota loading animation aa sakta hai — **ye normal hai**, isi se speed badhi hai.

Agar kuch bhi toota lage:
```
git reset --hard fa30a62
```
Code splitting hat jaayega, baaki sab kaam rahega.

---

## 🚨 SABSE BADI CHEEZ - server pe gzip band hai

3 December ko live website check ki. Ye mila:

```
Content-Length:    1,577,205   <- 1.58 MB, bina compress ke
Content-Encoding:  (kuch nahi) <- gzip OFF hai
Cache-Control:     (kuch nahi) <- caching bhi nahi
Server:            nginx 1.24 (Ubuntu)
```

Matlab har naya visitor **1 MB extra** download kar raha hai, bilkul bekaar mein.

Wahi file gzip ke saath **1.58 MB se 511 KB** ho jaati hai. Ye code splitting se bhi bada fayda hai, aur **risk bilkul zero** hai - code mein kuch badalna hi nahi padta.

**Ready file:** `deploy/nginx-jenikaventures.conf`

**Note:** Ye server ka kaam hai, frontend se nahi ho sakta. Humein server access nahi hai, isliye file bas ready rakhi hai. Jab bhi hosting/server wale se baat ho, ye file unhe de dena.

Ise server wale banda / hosting support ko de do. Usme step-by-step likha hai, aur safety check bhi (`nginx -t` pehle chalana hai, tabhi reload karna hai).

**Ye sabse pehle karao.** Baaki sab iske baad.

---

## ⏳ PENDING — ab aage kya karna hai

### ✅ Kaam #1 — HO GAYA: Code tukdon mein baant diya

Pehle website ka saara code **ek hi 1.58 MB file** mein tha. Homepage kholne wale ko bhi PDF banane ka code, confetti, saare forms — sab download karna padta tha.

Ab har page ka code alag file mein hai. Jo page khulega, sirf uska code aayega.

- **Homepage: 1,579 KB se 928 KB (41% kam)**
- PDF wala code (400 KB) ab sirf Payment page pe download hota hai
- Homepage jaan-boojh kar normal rakha hai — wo sabse zyada khulta hai, usme extra wait nahi hona chahiye

**⚠️ Push karne se pehle test zaroor karo** (neeche list hai)

### 🟡 Kaam #2 — Server settings
**Browser ko photos yaad rakhne do (caching)**

Abhi har baar visitor aata hai to saari photos dubara download hoti hain. Browser ko bola ja sakta hai "ye photo 1 saal tak yaad rakho".

- **Fayda:** Repeat visitors ke liye website almost instant
- **Risk:** Zero
- **⚠️ Mujhe ye batana padega: website host kahan hai?** (Hostinger / GoDaddy / cPanel / Vercel / AWS) — uske bina setting file nahi likh sakta

### 🟡 Kaam #3 — Video bahut bhaari hai
"Who We Are" page pe `video.mp4` hai jo **36.6 MB** ka hai. Apne aap chalu ho jaata hai.

- Compress karke ~3-4 MB ho sakta hai, quality pe khaas farq nahi padega
- Ya phir: pehle sirf photo dikhao, click karne pe video chale
- **Fayda:** Us page ka score bahut sudhrega
- **Risk:** Zero (video dikhne mein same rahega)

### 🟢 Kaam #4 — Google Tag Manager ko thoda late chalao
GTM (tracking code) page ke shuru mein hi chalu ho jaata hai aur page ko slow karta hai. Ise 2-3 second baad chalaya ja sakta hai.

- **Fayda:** 3–5 points
- **⚠️ Risk:** Marketing/analytics data thoda change ho sakta hai. **Marketing team se pooch lena chahiye pehle**

### 🟢 Kaam #5 — Baaki bhaari photos
Ye abhi bhi bhaari hain aur use ho rahi hain:

| File | Size |
|---|---|
| Structure-Governance.png | 4.0 MB |
| Suresh-Mansharamani.png | 2.3 MB |
| building.jpg | 2.2 MB |
| 8745tuhgrjrkf.jpg | 1.0 MB |

- WebP mein badalne se 70-80% kam ho jaayengi
- **Risk:** Zero

---

## 📊 Score ka andaza

### ⚠️ Ek zaroori baat test ke baare mein

Doosra PageSpeed test bilkul alag conditions mein chala — isliye score compare karna galat hoga:

| Metric | Pehla test | Doosra test |
|---|---|---|
| FCP | 1.0 s | 8.1 s |
| LCP | 2.7 s | 16.2 s |
| CLS | 0.325 | **0** ✅ |

LCP 2.7s se 16.2s hamare changes se nahi ho sakta. Ya to doosra test **mobile** pe tha (pehla desktop), ya us waqt server slow tha.

**Hamesha ek hi setting pe test karo** (dono baar mobile, ya dono baar desktop) — tabhi comparison sahi hoga.

### Jo pakka sudhra

| Cheez | Pehle | Ab |
|---|---|---|
| CLS (page hilna) | 0.325 ❌ | **0** ✅ |
| Accessibility | 82 | **94** ✅ |
| SEO | — | **100** ✅ |
| Best Practices | — | 92 |

| Stage | Score |
|---|---|
| Shuru mein | 58 |
| Abhi (step 1–10 ke baad) | ~65–70 |
| Code splitting ke baad (ho gaya) | ~85 |
| Caching + video + GTM ke baad | ~90–93 |

### Ek honest baat — 100/100 mushkil hai

Jab tak website Google Tag Manager aur Google Fonts bahar se load karti hai, Google ka apna test unhe hamesha points kaatega. **90+ realistic target hai, 100 nahi.**

Accessibility ka 100 zaroor mil sakta hai — wo asaan bhi hai aur safe bhi.

---

---

## ⚠️ Mobile test ke numbers galat the

Mobile report mein ye aaya:

- LCP **110.8 seconds**
- Total payload **19,593 KB**
- "Minify JavaScript - 2,883 KB bacha sakte ho"
- "Unused JavaScript - 14,298 KB"

**Ye live website ke numbers nahi hain.** Maine khud live site check ki - wo properly minified 1.58 MB bundle bhej rahi hai, 19 MB nahi.

Hua kya: ye test **`npm run dev`** (local development server) pe chala hai. Dev server jaan-boojh kar code minify nahi karta, taaki developer debug kar sake. Isliye numbers 10-20 guna kharab dikhte hain.

**Test hamesha live website (jenikaventures.com) pe karo**, localhost pe nahi. Aur hamesha ek hi mode mein - ya mobile, ya desktop.

---

---

## 📊 Live site ka asli score (3 Dec, mobile)

| Cheez | Score |
|---|---|
| Performance | 50 |
| **Accessibility** | **95** |
| **Best Practices** | **100** |
| **SEO** | **100** |
| CLS (page hilna) | 0.004 |

Teen cheezein green hain. Performance abhi bhi atki hui hai - **aur uski wajah frontend nahi hai.**

### Performance 50 pe kyun atka hai

Lighthouse ne khud bataya:

- **"Use efficient cache lifetimes - 2,498 KB"** -> server pe caching off hai
- **gzip off hai** -> JS 846 KB aur CSS 384 KB bina compress ke jaate hain

Gzip on hote hi wahi files **846 KB -> 286 KB** aur **384 KB -> 58 KB** ho jaati hain.

**Matlab har visitor ~900 KB extra download kar raha hai, bilkul bekaar.**

Ye dono **server settings** hain. Frontend se theek **nahi** ho sakte. File ready hai: `deploy/nginx-jenikaventures.conf`

### Honest baat

Jab tak gzip aur caching on nahi hoti, mobile ka Performance score **60-65 se upar nahi jaayega**, chaahe frontend mein kitna bhi kaam kar lein. Frontend wala kaam ab kaafi had tak ho chuka hai.

**Ab sabse zaroori kaam:** kisi aise bande ko dhoondho jiske paas server access ho, aur use `deploy/nginx-jenikaventures.conf` de do. Wo 10 minute ka kaam hai aur sabse bada farq laayega.

---

*Last update: 3 December 2026 (mobile banner fix ke baad)*
