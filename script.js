
// Language selector: uses Google Translate to translate the complete page.
const languageSelect=document.getElementById("languageSelect");
function syncLanguageSelector(){
 const match=document.cookie.match(/(?:^|; )googtrans=([^;]+)/);
 if(!match){languageSelect.value="en";return;}
 const target=decodeURIComponent(match[1]).split("/").filter(Boolean).pop();
 languageSelect.value=["en","zh-CN","ms"].includes(target)?target:"en";
}
function chooseWebsiteLanguage(language){
 if(language==="en"){
   document.cookie="googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
   document.cookie="googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain="+location.hostname;
   location.reload();
   return;
 }
 const combo=document.querySelector(".goog-te-combo");
 if(combo){combo.value=language;combo.dispatchEvent(new Event("change"));return;}
 // Google Translate may take a moment to load on slower connections.
 languageSelect.value="en";
 alert("The translation service is still loading. Please try again in a moment.");
}
languageSelect.addEventListener("change",()=>chooseWebsiteLanguage(languageSelect.value));
syncLanguageSelector();

const productData={
"pdrn-jelly-pad":{title:"PDRN VitaBright Serum Jelly Pad",type:"TONER PAD · PDRN COLLECTION",intro:"The PDRN VitaBright Serum Jelly Pad is identified as one of the six items in the supplied SKINTIFIC PDRN Full Routine Kit visual.",skin:"Refer to the current product packaging and official product listing for complete skin-type guidance.",concerns:["Brightening routine","Hydration"],ingredients:["Refer to the product packaging for the complete ingredient list"],how:"Follow the usage instructions on the product packaging. Avoid use on irritated skin and discontinue if irritation occurs.",url:"https://skintific.my/collections/skincare"},
"377-dark-spot-serum":{title:"377 Dark Spot Serum",type:"SERUM · 377 SERIES",intro:"The 377 Dark Spot Serum is shown as a step in the supplied SKINTIFIC four-step routine visual. The visual positions it within a dark-spot and uneven-tone routine.",skin:"Refer to the current product packaging and official product listing for complete skin-type guidance.",concerns:["Dark-spot care","Uneven-looking tone"],ingredients:["Refer to the product packaging for the complete ingredient list"],how:"Follow the product label and official usage directions. Introduce targeted skincare gradually and use sunscreen during the day.",url:"https://skintific.my/collections/skincare"},

  mask:{title:"PDRN Collagen Bright Mask",type:"MASK · PDRN SERIES",intro:"A cooling peel-off mask designed to refresh dull-looking skin and reveal a smoother, plumper and more hydrated appearance in 15–20 minutes.",skin:"All skin types",concerns:["Dullness","Uneven skin tone","Rough texture","Dryness / dehydration"],ingredients:["5% Niacinamide","PDRN","Hydrolyzed Collagen"],how:"Apply an even layer to clean skin, avoiding the eye area, eyebrows and lips. Leave for 15–20 minutes until dry, then gently peel from the edges. Follow the official product directions.",url:"https://skintific.my/products/12-4-first-online-launch-skintific-pdrn-collagen-bright-mask"},
  daily:{title:"PDRN Radiance Glow Daily Mask",type:"DAILY MASK · PDRN SERIES",intro:"A daily sheet mask featuring PDRN, collagen and a radiance-focused ingredient complex to help hydrate and improve the look of dull, uneven skin.",skin:"All skin types",concerns:["Dullness","Uneven skin tone","Dehydration"],ingredients:["PDRN (Sodium DNA)","Niacinamide","Tranexamic Acid","Rice Extract","Collagen"],how:"Apply the sheet mask to clean skin and adjust to fit. Leave on for 10–15 minutes, remove and gently pat the remaining essence until absorbed.",url:"https://skintific.my/products/skintific-pdrn-mask"},
  ceramide:{title:"5X Ceramide Barrier Moisture Gel",type:"MOISTURISER · CERAMIDE SERIES",intro:"A lightweight barrier-care moisturiser from SKINTIFIC's 5X Ceramide range. The range is positioned around replenishing moisture and supporting a healthy-looking skin barrier.",skin:"Check the official product guide for your skin type",concerns:["Dryness","Dehydration","Skin barrier care"],ingredients:["5X Ceramide","Hyaluronic Acid","Centella Asiatica"],how:"Use as directed on the product packaging. Check the full ingredient list and official product guide before adding it to your routine.",url:"https://skintific.my/collections/5x-ceramide-barrier-repair"},
  serum:{title:"PDRN Bright Smooth Serum",type:"SERUM · PDRN SERIES",intro:"A serum in the PDRN Bright & Smooth range, presented for dullness, uneven-looking tone and skin texture concerns.",skin:"Refer to official product guide",concerns:["Dullness","Uneven-looking tone","Skin texture"],ingredients:["PDRN","Brightening actives"],how:"Follow the instructions on the product packaging and official product page. Introduce new skincare gradually, especially if your skin is sensitive.",url:"https://skintific.my/collections/pdrn-glow-brightening"}
};

productData.cleanser={title:"Damask Rose Brightening Whipped Cream Cleanser",type:"CLEANSER · DAMASK ROSE",intro:"A whipped-cream cleanser from SKINTIFIC Malaysia's Damask Rose range. The official best-seller listing presents it as a brightening cleanser.",skin:"Check the official product guide and full label for suitability.",concerns:["Daily cleansing","Dull-looking skin"],ingredients:["Damask Rose range"],how:"Use according to the directions on the product packaging. Avoid direct contact with eyes.",url:"https://skintific.my/collections/cleanser"};
productData.spray={title:"PDRN Radiance Bright Serum Spray",type:"SERUM SPRAY · PDRN SERIES",intro:"A PDRN skincare spray featured in SKINTIFIC Malaysia's Best Seller collection.",skin:"Refer to the official product guide for skin-type suitability.",concerns:["Radiance","Hydration"],ingredients:["PDRN"],how:"Follow the product label and official product page for directions.",url:"https://skintific.my/collections/pdrn-glow-brightening"};
productData.pdrngel={title:"PDRN Bright & Smooth Moisture Gel",type:"MOISTURISER · PDRN SERIES",intro:"A moisturising gel in SKINTIFIC's PDRN Bright & Smooth range, featured in the Malaysia Best Seller collection.",skin:"Refer to the official product guide for skin-type suitability.",concerns:["Moisture","Dull-looking skin"],ingredients:["PDRN"],how:"Apply according to the official product directions and packaging.",url:"https://skintific.my/collections/best-seller"};
productData.sunscreen={title:"All Day Protect 2in1 Tinted Serum Sunscreen SPF50+ PA++++",type:"SUNSCREEN · SUN PROTECTION",intro:"A tinted serum sunscreen shown in the supplied SKINTIFIC Malaysia official product visuals. The campaign highlights UV protection, pore-care positioning and a natural-looking tinted finish.",skin:"Check the official product guide, shade information and full ingredient list before use.",concerns:["Daily sun protection"],ingredients:["Bifida Ferment Filtrate — as shown on supplied product visual", "UV filters — refer to the full official ingredient list"],how:"Apply generously as the final step of your morning skincare routine. Reapply as directed on the product label, especially after sweating or wiping.",url:"https://skintific.my/collections/best-seller"};
productData["ceramide-light"]={title:"5X Ceramide Barrier Moisture Gel – Light Texture",type:"MOISTURISER · 5X CERAMIDE",intro:"A lightweight-texture moisturiser shown in the SKINTIFIC Malaysia product listing. The 5X Ceramide range is presented around skin-barrier care and moisture support.",skin:"The supplied product visual describes a light texture for normal to oily skin. Check the current official product label for full suitability.",concerns:["Barrier care","Hydration","Lightweight moisture"],ingredients:["5X Ceramide — refer to official ingredient list for full formula"],how:"Use according to the official product directions. Review the complete ingredient list before use.",url:"https://skintific.my/collections/5x-ceramide-barrier-repair"};
productData["acid-cleanser"]={title:"3X Acid Acne Gel Cleanser",type:"CLEANSER · 3X ACID",intro:"A cleanser featured in the SKINTIFIC Malaysia product visual for acne-care routines. The supplied campaign image highlights cleansing and excess-sebum care.",skin:"Explore if your skin is oily or combination, but check the official label first. Acid-based products may not suit every sensitive skin type.",concerns:["Acne-care routine","Pore and oil care","Cleansing"],ingredients:["Salicylic Acid — shown in the supplied campaign visual","Check the full official ingredient list"],how:"Follow the official product label. Avoid over-cleansing and introduce exfoliating products gradually.",url:"https://skintific.my/collections/best-seller"};
productData["acne-lotion"]={title:"Acne Drying Lotion",type:"TARGETED CARE · ACNE RANGE",intro:"A targeted acne-care product shown in the SKINTIFIC Malaysia product screenshot. The supplied visual describes a calming reset for skin that feels dry or unsettled.",skin:"Review the official product guide and ingredients before use, especially if your skin is sensitive or easily irritated.",concerns:["Targeted blemish-care information","Soothing care"],ingredients:["Refer to the full official ingredient list"],how:"Use only as directed on the official product packaging. Do not apply more frequently than instructed.",url:"https://skintific.my/collections/all"};
productData["acid-spot-gel"]={title:"3X Intensive Acne Spot Gel",type:"SPOT CARE · 3X ACID",intro:"A targeted spot-care product shown in the supplied SKINTIFIC Malaysia product listing. Its campaign visual highlights a 3-acid complex for blemish-focused routines.",skin:"Shown for acne-prone skin concerns. Check the official label before use; exfoliating acids can irritate some skin types.",concerns:["Targeted spot care","Acne-care routine"],ingredients:["Salicylic Acid","Lactic Acid","Lactobionic Acid — as shown in the supplied product visual; verify the current label"],how:"Apply only as directed on the official product packaging. Introduce gradually and use sun protection during the day.",url:"https://skintific.my/collections/all"};


productData["sheet-pink"]={title:"PDRN Niacinamide Brightening Sheet Mask",type:"SHEET MASK · PDRN SERIES",intro:"The supplied SKINTIFIC product image shows the PDRN Niacinamide Brightening Sheet Mask single pack. The accompanying campaign visuals show the rose-fibre mask and its brightening presentation.",skin:"Explore the official product guide and full ingredient label before use. The campaign visual focuses on brightening and radiance care.",concerns:["Dull-looking skin","Radiance care","Hydration"],ingredients:["PDRN Niacinamide range — refer to the current official label for the full ingredient list"],how:"Apply to clean skin and follow the wear time and directions printed on the official packaging. Discontinue use if irritation occurs.",url:"https://skintific.my/collections/all"};
productData["sheet-blue"]={title:"PDRN Soothing & Repairing Sheet Mask",type:"SHEET MASK · PDRN SERIES",intro:"The supplied SKINTIFIC product image shows the Panthenol Calming and Soothing Sheet Mask single pack. The accompanying campaign visuals show the blue-algae fibre mask and its soothing presentation.",skin:"Review the current official product guide and ingredient list, particularly if your skin is sensitive.",concerns:["Soothing care","Hydration","Skin comfort"],ingredients:["Panthenol — highlighted in the supplied campaign visual","Refer to the official product label for the full ingredient list"],how:"Apply to clean skin and follow the usage directions and wear time on the packaging. Patch test if you are prone to sensitivity.",url:"https://skintific.my/collections/all"};
productData["alaska"]={title:"Alaska Volcano Pore Clay Stick",type:"CLAY STICK · PORE CARE",intro:"A clay-stick product shown in the supplied SKINTIFIC campaign image for blackhead and pore-care routines.",skin:"The campaign visual describes it for all skin types; review the current official product label and patch test before use.",concerns:["Visible pores","Blackheads","Oiliness"],ingredients:["Glycolic Acid","Probiotic Complex","Collagen — as shown in the supplied campaign visual; verify the current label"],how:"Use according to the official product packaging. Avoid over-exfoliating and discontinue if irritation occurs.",url:"https://skintific.my/collections/all"};



productData["5x-sunscreen"]={title:"5X Ceramide Serum Sunscreen SPF50+ PA++++",type:"SUNSCREEN · 5X CERAMIDE",intro:"A serum sunscreen from the 5X Ceramide range. The supplied SKINTIFIC product visuals highlight UVA/UVB protection and a formula featuring 5X Ceramide.",skin:"The supplied campaign describes it for all skin types. Review the current packaging and full ingredient list to confirm suitability.",concerns:["Daily sun protection","Skin-barrier care","Hydration"],ingredients:["5X Ceramide","Allantoin","Squalane","Bisabolol — as shown on the supplied product visual; verify the current label"],how:"Apply generously as the final step of your morning skincare routine. Reapply according to the product label, especially after sweating, swimming or wiping.",url:"https://skintific.my/collections/sunscreen"};
productData["bright-fit-sunscreen"]={title:"Bright Fit Serum Sunscreen SPF50+ PA++++",type:"SUNSCREEN · BRIGHT FIT",intro:"A pink serum sunscreen shown in the supplied SKINTIFIC product visuals. The packaging highlights Niacinamide, Alpha-Arbutin and TXA, with a glow-and-protect positioning.",skin:"The supplied campaign describes it for all skin types. Check the current product label for complete suitability information.",concerns:["Sun protection","Brightening care","Glow finish"],ingredients:["Niacinamide","Alpha-Arbutin","TXA — as shown on the supplied product visual"],how:"Apply generously as the final step of your morning skincare routine. Reapply according to the product label.",url:"https://skintific.my/collections/sunscreen"};
productData["aqua-light-sunscreen"]={title:"Aqua Light Daily Sunscreen SPF35 PA++++",type:"SUNSCREEN · AQUA LIGHT",intro:"A lightweight daily sunscreen shown in the supplied SKINTIFIC Aqua Light campaign. The visual presents it for oily and acne-prone skin and highlights a fresh, water-light feel.",skin:"The supplied campaign identifies oily and acne-prone skin. Review the current packaging and product information before use.",concerns:["Daily sun protection","Lightweight feel"],ingredients:["Allantoin","Trehalose","Tremella — as shown in supplied campaign visuals"],how:"Apply generously as the final step of your morning skincare routine. Reapply according to the product label.",url:"https://skintific.my/collections/sunscreen"};
productData["light-serum-sunscreen"]={title:"Light Serum Sunscreen SPF50+ PA++++",type:"SUNSCREEN · LIGHT SERUM",intro:"A light serum sunscreen shown in the supplied SKINTIFIC visuals. The packaging highlights UVA/UVB filters, Vitamin C and Ferulic Acid, with an oil-free positioning.",skin:"The supplied visual positions it for all skin types. Check the current product label for full suitability information.",concerns:["Sun protection","Antioxidant care","Lightweight feel"],ingredients:["UVA/UVB filters","Vitamin C","Ferulic Acid — as shown on supplied product visuals"],how:"Apply generously as the final step of your morning skincare routine. Reapply according to the product label.",url:"https://skintific.my/collections/sunscreen"};
productData["sunscreen-mist"]={title:"All Day Light Sunscreen Mist SPF50+ PA++++",type:"SUNSCREEN · MIST",intro:"A portable sunscreen mist shown in the supplied SKINTIFIC campaign visuals. The campaign highlights makeup-friendly use and convenient reapplication.",skin:"Follow the complete label directions. Avoid inhaling the mist and ensure adequate, even sun protection as directed on the packaging.",concerns:["Sun protection","Convenient reapplication","Makeup-friendly use"],ingredients:["Refer to the current product packaging for the full ingredient list"],how:"Use exactly as directed on the product label. Avoid inhaling the spray and follow all label safety instructions.",url:"https://skintific.my/collections/sunscreen"};
productData["outdoor-spray"]={title:"Outdoor Sun Spray SPF50+ PA++++",type:"SUNSCREEN · OUTDOOR SUN SPRAY",intro:"A spray-format sunscreen shown in the supplied SKINTIFIC official product visuals. The packaging highlights UVA/UVB filters, 5X Ceramide and an ice-cooling feel.",skin:"The supplied campaign presents it for all skin types. Follow the label directions and do not assume spray application alone provides an even, sufficient layer.",concerns:["Outdoor sun protection","Convenient reapplication"],ingredients:["UVA/UVB filters","5X Ceramide — as shown on the supplied packaging"],how:"Use exactly as directed on the product label. Apply enough product and ensure even coverage; avoid inhaling the spray and follow all label safety instructions.",url:"https://skintific.my/collections/sunscreen"};
productData["matte-fit-sunscreen"]={title:"Matte Fit Serum Sunscreen SPF50+ PA++++",type:"SUNSCREEN · MATTE FIT",intro:"A matte-finish serum sunscreen. The supplied SKINTIFIC campaign visual highlights oil-control positioning and a lightweight finish.",skin:"The supplied campaign identifies it for oily skin. Check the latest product label and patch test if your skin is sensitive.",concerns:["Daily sun protection","Oil-control finish","Lightweight feel"],ingredients:["Zinc PCA","Ectoin","Oat Extract — as shown on the supplied product visual; verify the current label"],how:"Apply generously as the final step of your morning routine. Reapply as directed on the packaging and use enough product to achieve the labelled protection.",url:"https://skintific.my/collections/sunscreen"};

productData["foundation-stick"]={title:"Smooth Blur Cover Foundation Stick",type:"MAKEUP · FOUNDATION STICK",intro:"A SKINTIFIC Smooth Blur Cover Foundation Stick shown in the supplied official campaign visuals. The images highlight a stick format, high coverage, easy glide and a long-wear makeup finish.",skin:"Choose a shade that matches your skin tone. Check the official shade range and full product information before purchase.",concerns:["Foundation coverage","Smooth-looking makeup finish"],ingredients:["Refer to the official product packaging for the full ingredient list"],how:"Apply a small amount to the face and blend evenly with a sponge, brush or clean fingertips. Follow the product packaging for complete directions.",url:"https://skintific.my/collections/makeup"};


productData["cleansing-oil"]={title:"Centella Deep Cleansing Oil",type:"CLEANSING OIL · CENTELLA",intro:"A deep-cleansing oil presented in the supplied SKINTIFIC campaign visuals. The images highlight makeup and sebum removal, a triple-oil system and a lightweight cleansing finish.",skin:"Review the current official product label and full ingredient list to check suitability, especially if your skin is sensitive.",concerns:["Waterproof makeup removal","Pore cleansing","Removing excess sebum"],ingredients:["Centella","5X Ceramide","Refer to the official packaging for the complete formula"],how:"Follow the instructions on the product packaging. Emulsify with water and rinse thoroughly as directed.",url:"https://skintific.my/collections/cleanser"};
productData["ectoin-cleanser"]={title:"Ectoin Cleansing Essence",type:"CLEANSER · ECTOIN",intro:"A cleansing essence shown in the supplied SKINTIFIC visuals. The product images describe a gentle cleansing formula with Ectoin, amino acids and niacinamide, with a focus on skin-barrier comfort.",skin:"The campaign describes a mild formula. Check the official label and patch test if your skin is sensitive.",concerns:["Gentle cleansing","Moisture support","Skin-barrier care"],ingredients:["Ectoin","Amino Acids","Niacinamide — as shown in the supplied visual"],how:"Use as directed on the official product packaging. Avoid direct contact with eyes.",url:"https://skintific.my/collections/cleanser"};
productData["mugwort"]={title:"Mugwort Acne Clay Stick",type:"CLAY STICK · MUGWORT",intro:"A green clay stick shown in SKINTIFIC's supplied campaign images for acne-care routines. The visuals highlight cleansing and hydration, with a focus on acne and redness concerns.",skin:"The campaign describes it for all skin types. Check the official product label and patch test before use.",concerns:["Acne-care routine","Redness care","Oil control"],ingredients:["Mugwort","Niacinamide","Salicylic Acid","Centella — as shown in the supplied campaign visual; verify the current label"],how:"Apply according to the product packaging directions, then rinse thoroughly. Avoid over-exfoliating and discontinue if irritation occurs.",url:"https://skintific.my/collections/all"};
productData["lip-serum"]={title:"Glossy & Plump Brightening Lip Serum",type:"LIP SERUM · LIP CARE",intro:"A glossy lip serum shown in the supplied SKINTIFIC campaign images. The visuals feature a cherry-red finish and a lightweight applicator.",skin:"For external lip use only. Check the current product label for ingredients and directions.",concerns:["Lip moisture","Glossy-looking finish"],ingredients:["Refer to the official product packaging for the full ingredient list"],how:"Apply to lips as directed on the product packaging. Stop use if irritation occurs.",url:"https://skintific.my/collections/makeup"};


productData["ceramide-toner"]={title:"5X Ceramide Soothing Toner",type:"TONER · 5X CERAMIDE",intro:"A blue 80 ml toner shown in the supplied SKINTIFIC product visuals. The packaging lists a Probiotic Complex and Calendula and highlights maintaining the skin barrier, calming redness and stabilising the skin microbiome.",skin:"The supplied visual highlights sensitive-skin friendliness. Check the current product label and full ingredient list for personal suitability.",concerns:["Skin-barrier support","Soothing care","Hydration"],ingredients:["Probiotic Complex","Calendula","5X Ceramide — as named on the product"],how:"Apply according to the product packaging directions. Patch test new skincare and discontinue if irritation occurs.",url:"https://skintific.my/collections/toner"};
productData["377-toner"]={title:"377 Dark Spot Essence Toner",type:"TONER · 377 SERIES",intro:"An 80 ml essence toner shown in the supplied SKINTIFIC campaign visuals. The label lists Niacinamide, Arginine and Allantoin and highlights dark-spot care, clarity and hydration.",skin:"Refer to the current product packaging and official product guide for suitability.",concerns:["Dark-spot care","Skin clarity","Hydration"],ingredients:["Niacinamide","Arginine","Allantoin"],how:"Use according to the product label. Introduce targeted skincare gradually and use sunscreen during the day.",url:"https://skintific.my/collections/toner"};
productData["centella-toner"]={title:"Pure Centella Acne Calming Toner",type:"TONER · PURE CENTELLA",intro:"A green 80 ml toner shown in the supplied SKINTIFIC visuals. The label lists Ectoin, Ceramide and Panthenol and highlights calming and soothing care for troubled skin.",skin:"The supplied visual positions it for acne-prone concerns. Check the full ingredient list and patch test before use.",concerns:["Calming care","Acne-prone routine","Soothing care"],ingredients:["Ectoin","Ceramide","Panthenol"],how:"Apply according to the product packaging directions. Avoid layering multiple strong exfoliating products if your skin becomes irritated.",url:"https://skintific.my/collections/toner"};
productData["tranexamic-serum"]={title:"3% Tranexamic Acid Advanced Bright Serum",type:"SERUM · TRANEXAMIC ACID",intro:"A bright serum shown in the supplied SKINTIFIC campaign visuals. The packaging lists Alpha Arbutin, Glabridin and EGT and describes a focus on hyperpigmentation, dark spots and radiance.",skin:"Refer to the current product label and official product guide for suitability. Introduce gradually and patch test if your skin is sensitive.",concerns:["Hyperpigmentation care","Dark-spot care","Radiance"],ingredients:["3% Tranexamic Acid","Alpha Arbutin","Glabridin","EGT"],how:"Follow the product label. Use sunscreen during the day and avoid combining several strong active products until your skin tolerates them.",url:"https://skintific.my/collections/serum"};
productData["radiance-booster"]={title:"Radiance Booster Serum Spray",type:"SERUM SPRAY · RADIANCE",intro:"A serum spray shown in the supplied SKINTIFIC visuals. The label lists Bifida Ferment, Ectoin and Centella and highlights hydration, soothing and a radiant-looking finish.",skin:"Check the current product packaging and full ingredient list for suitability.",concerns:["Hydration","Soothing care","Radiance"],ingredients:["Bifida Ferment","Ectoin","Centella"],how:"Use as directed on the product packaging. Avoid spraying directly into the eyes and discontinue if irritation occurs.",url:"https://skintific.my/collections/serum"};
productData["lactic-serum"]={title:"Lactic Acid Skin Renewal Exfoliating Serum",type:"EXFOLIATING SERUM · LACTIC ACID",intro:"A purple exfoliating serum shown in the supplied SKINTIFIC campaign visuals. The accompanying visual describes a triple-acid exfoliation system featuring Lactic Acid, Pink Grapefruit Acid and Gluconolactone.",skin:"Exfoliating acids may not suit every skin type. Follow the official label, patch test and reduce frequency if irritation occurs.",concerns:["Exfoliation","Skin renewal","Smoother-looking texture"],ingredients:["Lactic Acid","Pink Grapefruit Acid","Gluconolactone"],how:"Use only as directed on the official packaging. Avoid the eye area, do not overuse, and apply sunscreen during the day.",url:"https://skintific.my/collections/serum"};
productData["peeling-solution"]={title:"12% AHA BHA PHA LHA Peeling Solution",type:"PEELING SOLUTION · 12% ACID COMPLEX",intro:"A peeling solution shown in the supplied SKINTIFIC campaign visuals. The campaign identifies a 12% AHA, BHA, PHA and LHA complex and describes a short exfoliating treatment.",skin:"This is an active exfoliating product. Follow the official product label carefully; it may not be suitable for sensitive or compromised skin.",concerns:["Exfoliation","Blackhead care","Smoother-looking texture"],ingredients:["AHA","BHA","PHA","LHA"],how:"Use strictly according to the official packaging directions and frequency. Avoid the eye area, do not combine with other strong exfoliants in the same routine, and use sunscreen during the day.",url:"https://skintific.my/collections/serum"};

productData["retinol-serum"]={title:"Retinol Skin Renewal Serum",type:"SERUM · RETINOL",intro:"A SKINTIFIC retinol serum shown in the supplied product image. This page provides a basic product overview; check the current official packaging for the exact formula and claims.",skin:"Retinol may not suit every skin type. Introduce gradually, patch test first and follow the current product label. Seek professional advice if you are unsure whether retinol is suitable for you.",concerns:["Skin-renewal routine","Product discovery"],ingredients:["Retinol — as identified on the supplied product image","Refer to the current official product label for the complete ingredient list"],how:"Follow the official product packaging directions. Introduce gradually, avoid overuse and use daytime sun protection as advised by the label.",url:"https://skintific.my/collections/serum"};
productData["ginseng-b3"]={
 title:"Ginseng B3 Booster Night Cream",
 type:"NEW ARRIVAL · BOOSTER NIGHT CREAM",
 intro:"SKINTIFIC Ginseng B3 Booster Night Cream is presented in the supplied campaign as an all-in-one overnight skin-recharge cream. The product image shows a 20 g jar and highlights 5% Niacinamide, Peptide and HYA.",
 skin:"The supplied campaign visual highlights dull-looking skin, dryness, sagging and uneven tone as skin concerns. Individual skin responses vary; check the full current ingredient list and patch test before use.",
 concerns:["Dull-looking skin","Dryness","Uneven-looking tone","Overnight hydration"],
 ingredients:["Ginseng extract — described as helping refresh dull-looking skin","5% Niacinamide (Vitamin B3) — highlighted for brightening and tone care","Peptide & HYA complex — highlighted for plumping and lasting hydration"],
 how:"Use as the final moisturising step of an evening skincare routine, following the product label. Patch test first and discontinue if irritation occurs.",
 url:"https://skintific.my/collections/all"
,
"retinol-serum":{title:"Retinol Skin Renewal Serum",type:"SERUM · RETINOL COLLECTION",intro:"A 20 ml retinol skin-renewal serum. The supplied product images identify Adenosine, EGT and SymSitive on the label, and highlight skin-texture refinement, acne care and radiance.",skin:"Retinol may not suit everyone, especially sensitive or easily irritated skin. Introduce gradually, patch test first and follow the current product packaging. Seek professional advice if you are unsure whether retinol is suitable for you.",concerns:["Skin texture","Fine lines","Acne-prone skin","Dull-looking skin"],ingredients:["Retinol — named on the product label","Adenosine — listed on the product label","EGT — listed on the product label","SymSitive — listed on the product label"],how:"Follow the current official packaging directions. Introduce gradually, avoid combining multiple strong active products in the same routine unless advised, and use daytime sun protection. Discontinue if irritation occurs.",url:"https://skintific.my/collections/all"},
"retinol-mask":{title:"Retinol Skin Renewal Daily Mask",type:"DAILY MASK · RETINOL COLLECTION",intro:"A 30-piece Retinol Skin Renewal Daily Mask. The supplied packaging highlights peptides, collagen and panthenol, and describes hydration and a smoother, firmer-looking appearance.",skin:"Check the current packaging for suitability. If your skin is sensitive or already irritated, patch test first and stop if discomfort occurs.",concerns:["Hydration","Dull-looking skin","Skin-renewal routine"],ingredients:["Retinol — named in the product range","Peptides — listed on the supplied packaging","Collagen — listed on the supplied packaging","Panthenol — listed on the supplied packaging"],how:"Use according to the directions on the package. Do not reuse a single-use mask. Avoid use on irritated skin and discontinue if irritation occurs.",url:"https://skintific.my/collections/all"},
"retinol-moisturizer":{title:"Retinol Skin Renewal Moisturizer",type:"MOISTURIZER · RETINOL COLLECTION",intro:"A 30 g Retinol Skin Renewal Moisturizer. The supplied product visuals highlight skin-texture smoothing, oil and pore care, and radiance.",skin:"Retinol may cause dryness or irritation, particularly when first introduced. Patch test, introduce gradually and follow the current product label.",concerns:["Uneven skin texture","Oiliness and visible pores","Acne-prone skin","Dull-looking skin"],ingredients:["Retinol — named on the product label","Refer to the current official packaging for the complete ingredient list"],how:"Apply according to the official product directions. Introduce gradually, avoid overuse and use daytime sun protection. Discontinue if irritation occurs.",url:"https://skintific.my/collections/all"},
"3x-acid-moisturizer":{title:"3X Acid Anti-Acne Gel Moisturizer",type:"GEL MOISTURIZER · 3X ACID COLLECTION",intro:"A 30 g 3X Acid Anti-Acne Gel Moisturizer. The supplied product visuals list Salicylic Acid, Lactic Acid and Lactobionic Acid, and highlight soothing acne-prone skin and oil care.",skin:"Designed for an acne-care routine, but acid-based products may irritate sensitive or compromised skin. Patch test and follow the product label.",concerns:["Acne-prone skin","Excess oil","Breakout care"],ingredients:["Salicylic Acid — listed on the supplied product label","Lactic Acid — listed on the supplied product label","Lactobionic Acid — listed on the supplied product label","Panthenol, Ectoin, Polypeptide and Trehalose — highlighted in the supplied campaign image"],how:"Use according to the official packaging directions. Introduce gradually, avoid using alongside multiple exfoliating actives unless advised, and use daytime sun protection. Stop if irritation occurs.",url:"https://skintific.my/collections/all"}
,

"niacinamide-mask":{title:"Niacinamide Brightening Daily Mask",type:"DAILY MASK · NIACINAMIDE",intro:"A 30-piece SKINTIFIC Niacinamide Brightening Daily Mask. The supplied product visuals highlight TXA, Allantoin and Rice Extract.",skin:"Check the current product packaging for complete suitability information.",concerns:["Daily brightening care","Hydration","Uneven-looking tone"],ingredients:["TXA","Allantoin","Rice Extract — as shown on the supplied product visual"],how:"Follow the instructions on the product packaging. Check the full ingredient list before use and discontinue if irritation occurs.",url:"https://skintific.my/collections/mask"},
"txa-niacinamide-gel":{title:"TXA Niacinamide Brightening Moisture Gel",type:"MOISTURISER · TXA NIACINAMIDE",intro:"A brightening moisture gel shown in the supplied SKINTIFIC product visuals. The packaging identifies TXA Niacinamide and a niacinamide-complex formula.",skin:"Check the current product packaging and official product listing for complete skin-type guidance.",concerns:["Moisture care","Brightening routine","Dark-spot care"],ingredients:["TXA","Niacinamide complex","4D-HA","NAG — as shown on the supplied product visual"],how:"Apply according to the official product directions. Review the full ingredient list and patch test if your skin is sensitive.",url:"https://skintific.my/collections/moisturizer"},
"niacinamide-serum":{title:"10% Niacinamide Brightening Serum",type:"SERUM · NIACINAMIDE",intro:"A 20 ml SKINTIFIC brightening serum. The supplied visuals highlight 10% Niacinamide, Alpha-Arbutin, Ceramide and Centella.",skin:"Check the current product packaging and official product listing for complete suitability information.",concerns:["Dark spots and blemishes","Uneven-looking skin tone","Brightening routine"],ingredients:["10% Niacinamide","Alpha-Arbutin","Ceramide","Centella — as shown on the supplied product visual"],how:"Follow the product label and introduce the serum gradually. Use sunscreen during the day and discontinue if irritation occurs.",url:"https://skintific.my/collections/serum"},
"377-dark-spot-serum":{title:"377 Dark Spot Serum",type:"SERUM · 377 SERIES",intro:"A 20 ml SKINTIFIC 377 Dark Spot Serum shown in the supplied product visuals. The visuals identify Niacinamide and Tranexamic Acid on the product label.",skin:"Check the current product packaging and official product listing for complete suitability information.",concerns:["Dark-spot care","Uneven-looking skin tone"],ingredients:["377","Niacinamide","Tranexamic Acid — as shown on the supplied product visual"],how:"Follow the product label and official usage directions. Introduce targeted skincare gradually and use sunscreen during the day.",url:"https://skintific.my/collections/377-dark-spot"}
};

const productGalleryImages={
  "retinol-serum":["assets/retinol-skin-renewal-serum-main.webp","assets/retinol-skin-renewal-serum-campaign.webp"],
  "retinol-mask":["assets/retinol-skin-renewal-daily-mask.webp","assets/retinol-skin-renewal-mask-benefits.webp","assets/retinol-skin-concerns.webp"],
  "retinol-moisturizer":["assets/retinol-skin-renewal-moisturizer-main.webp","assets/retinol-skin-renewal-moisturizer-main-2.webp","assets/retinol-skin-renewal-moisturizer-campaign.webp","assets/retinol-skin-renewal-moisturizer-results.webp"],
  "3x-acid-moisturizer":["assets/3x-acid-anti-acne-gel-moisturizer-campaign.webp","assets/3x-acid-anti-acne-gel-moisturizer-main.webp","assets/3x-acid-anti-acne-gel-moisturizer-ingredients.webp"],
  "ginseng-b3":["assets/ginseng-b3-booster-night-cream-main.webp","assets/ginseng-b3-booster-night-cream-campaign.webp","assets/ginseng-b3-skin-concerns.webp","assets/ginseng-b3-ingredients.webp"],

  "pdrn-jelly-pad":["assets/pdrn-full-routine-six-piece-set.webp","assets/pdrn-glow-protect-set.webp"],
  "377-dark-spot-serum":["assets/radiant-skin-four-step-routine.webp","assets/four-skin-concern-routine-sets.webp","assets/targeted-skin-concerns-guide.webp"],

  "cleanser":["assets/official-damask-rose-cleanser.webp","assets/official-damask-rose-cleanser-campaign.webp","video:assets/damask-rose-cleanser-video.mp4","assets/official-damask-rose-cleanser-texture.webp","assets/official-damask-rose-cleanser-ingredients.webp"],
  "spray":["assets/official-pdrn-serum-spray-main.webp","assets/official-pdrn-serum-spray-campaign.webp","video:assets/pdrn-radiance-serum-spray-video.mp4","assets/official-pdrn-serum-spray-model.webp","assets/official-pdrn-serum-spray-before-after.webp"],
  "serum":["assets/official-pdrn-bright-smooth-serum-main.webp","assets/official-pdrn-bright-smooth-serum-campaign.webp","assets/official-pdrn-bright-smooth-serum-detail.webp","assets/official-pdrn-bright-smooth-serum-texture.webp","assets/official-pdrn-bright-smooth-serum-benefits.webp"],
  "foundation-stick":["assets/official-smooth-blur-foundation-stick-product.webp","assets/official-smooth-blur-foundation-stick-campaign.webp","assets/official-smooth-blur-foundation-stick-before-after.webp"],
  "pdrngel":["assets/official-pdrn-moisture-gel-main.webp","assets/official-pdrn-moisture-gel-campaign.webp","video:assets/pdrn-moisture-gel-video.mp4","assets/pdrn-moisture-gel-campaign.webp","assets/pdrn-bright-moisture-gel-product.webp","assets/glow-repair-set.webp"],
  "sunscreen":["assets/official-tinted-serum-sunscreen.webp","assets/official-tinted-serum-sunscreen-campaign.webp"],
  "5x-sunscreen":["assets/5x-ceramide-sunscreen-campaign-new.webp","assets/5x-ceramide-sunscreen-benefits-new.webp","assets/5x-ceramide-sunscreen-before-after-new.webp"],
  "bright-fit-sunscreen":["assets/bright-fit-serum-sunscreen-main.webp","assets/bright-fit-serum-sunscreen-campaign.webp","video:assets/bright-fit-serum-sunscreen-video.mp4"],
  "aqua-light-sunscreen":["assets/aqua-light-daily-sunscreen-main.webp","assets/aqua-light-daily-sunscreen-technology.webp","assets/aqua-light-daily-sunscreen-ingredients.webp"],
  "light-serum-sunscreen":["assets/light-serum-sunscreen-main.webp","assets/light-serum-sunscreen-campaign.webp","assets/light-serum-sunscreen-benefits.webp"],
  "sunscreen-mist":["assets/all-day-light-sunscreen-mist-campaign.webp","assets/all-day-light-sunscreen-mist-update.webp","assets/all-day-light-sunscreen-mist-usage.webp"],
  "outdoor-spray":["assets/official-outdoor-sun-spray.webp","assets/official-outdoor-sun-spray-campaign.webp"],
  "matte-fit-sunscreen":["assets/official-matte-fit-sunscreen.webp","assets/official-matte-fit-sunscreen-campaign.webp"],
  "ceramide-light":["assets/official-5x-ceramide-light.jpg","assets/official-5x-ceramide-cleanser.jpg","assets/official-5x-ceramide-sunscreen.jpg","assets/5x-ceramide-seven-day-barrier-repair.webp"],
  "acid-cleanser":["assets/official-3x-acid-cleanser.jpg","assets/bestseller-3x-acid-spot-gel.jpg","assets/bestseller-acne-drying-lotion.jpg"],
  "acne-lotion":["assets/official-acne-drying-lotion.jpg","assets/bestseller-3x-acid-cleanser.jpg","assets/official-3x-acid-spot-gel.jpg"],
  "acid-spot-gel":["assets/official-3x-acid-spot-gel.jpg","assets/bestseller-3x-acid-cleanser.jpg","assets/official-acne-drying-lotion.jpg"],
  "mask":["assets/pdrn-collagen-mask.jpg","assets/pdrn-mask-product.webp","assets/pdrn-mask-hydrocool.webp"],
  "daily":["assets/new-pdrn-daily-mask.webp","assets/pdrn-routine-kit.webp","assets/new-arrival-sheet-mask-banner.jpg","assets/pdrn-radiance-glow-daily-mask.webp","assets/pdrn-mask-skin-results.webp"],
   "sheet-pink":["assets/uploaded-pdrn-rose-sheet-mask-product.webp","assets/uploaded-pdrn-rose-sheet-mask-campaign.webp","assets/uploaded-pdrn-rose-mask-single.webp","assets/uploaded-pdrn-mask-range-guide.webp"],
   "sheet-blue":["assets/uploaded-pdrn-blue-mask-single.webp","assets/uploaded-pdrn-blue-sheet-mask-campaign.webp","assets/uploaded-pdrn-blue-mask-cooling-benefits.webp","assets/uploaded-pdrn-mask-range-guide.webp"],
   "alaska":["assets/alaska-volcano-campaign-front.webp","assets/alaska-volcano-application.webp","assets/clay-stick-range-campaign.webp","assets/clay-stick-range-guide.webp"],
  "cleansing-oil":["assets/centella-cleansing-oil-main.webp","assets/centella-cleansing-oil-triple-system.webp","assets/centella-cleansing-oil-user-results.webp"],
  "ectoin-cleanser":["assets/ectoin-cleansing-essence-main.webp","assets/ectoin-cleansing-essence-benefits.webp"],
  "mugwort":["assets/mugwort-clay-stick-main.webp","assets/mugwort-clay-stick-product.webp","assets/mugwort-clay-stick-results.webp","assets/clay-stick-range-campaign.webp","assets/clay-stick-range-guide.webp"],
  "acid-cleanser":["assets/3x-acid-cleanser-campaign.webp","assets/3x-acid-cleanser-main.webp","assets/3x-acid-cleanser-benefits.webp","assets/3x-acid-cleanser-routine.webp"],
  "lip-serum":["assets/glossy-plump-lip-serum-main.webp","assets/glossy-plump-lip-serum-campaign.webp"],

  "ceramide-toner":["assets/5x-ceramide-soothing-toner-main.webp","assets/5x-ceramide-soothing-toner-campaign.webp"],
  "377-toner":["assets/377-dark-spot-essence-toner-main.webp","assets/377-dark-spot-essence-toner-campaign.webp","assets/377-dark-spot-essence-toner-model.webp"],
  "centella-toner":["assets/pure-centella-acne-calming-toner-main.webp","assets/pure-centella-acne-calming-toner-campaign.webp","assets/pure-centella-acne-toner-skin-concerns.webp"],
  "tranexamic-serum":["assets/3-percent-tranexamic-acid-serum-main.webp","assets/3-percent-tranexamic-acid-serum-campaign.webp","assets/3-percent-tranexamic-acid-serum-results.webp"],
  "radiance-booster":["assets/radiance-booster-serum-spray-main.webp","assets/radiance-booster-serum-spray-campaign.webp"],
  "lactic-serum":["assets/lactic-acid-exfoliating-serum-main.webp","assets/lactic-acid-triple-exfoliation-details.webp"],
  "peeling-solution":["assets/12-percent-peeling-solution-glass-skin-campaign.webp","assets/12-percent-peeling-solution-campaign.webp","assets/12-percent-peeling-solution-no1-campaign.webp"],
  "niacinamide-mask":["assets/niacinamide-daily-mask-product.webp","assets/niacinamide-daily-mask-campaign.webp","assets/niacinamide-daily-mask-price.webp"],
  "txa-niacinamide-gel":["assets/txa-niacinamide-moisture-gel-product.webp","assets/txa-niacinamide-campaign.webp","assets/txa-niacinamide-formula-upgrade.webp"],
  "niacinamide-serum":["assets/niacinamide-brightening-serum-product.webp","assets/niacinamide-brightening-serum-campaign.webp","assets/niacinamide-serum-benefits.webp","assets/niacinamide-serum-results.webp"],
  "bright-fit-sunscreen":["assets/bright-fit-serum-sunscreen-product.webp","assets/bright-fit-serum-sunscreen-campaign.webp","assets/bright-fit-sunscreen-benefits.webp"],
  "377-dark-spot-serum":["assets/377-dark-spot-serum-campaign.webp","assets/377-dark-spot-serum-benefits.webp","assets/377-dark-spot-serum-evaluation.webp"]
};

const modal=document.getElementById("productModal");
const productContent=document.getElementById("productModalContent");
let activeProductGalleryIndex=0;
function renderProductGallery(key){
 const items=productGalleryImages[key]||[];
 if(!items.length)return "";
 activeProductGalleryIndex=0;
 const first=items[0];
 return `<div class="product-detail-gallery">
   <div class="detail-gallery-main" id="detailGalleryStage">
    <button class="detail-gallery-arrow prev" type="button" aria-label="Previous product media" data-gallery-prev>‹</button>
    <img id="detailGalleryImage" src="${first}" alt="Product image 1">
    <button class="detail-gallery-arrow next" type="button" aria-label="Next product media" data-gallery-next>›</button>
   </div>
   <div class="detail-gallery-caption" id="detailGalleryCaption">01 / ${String(items.length).padStart(2,"0")} · PRODUCT VIEW</div>
   <div class="detail-gallery-dots" role="group" aria-label="Choose product image or video">
    ${items.map((src,i)=>`<button type="button" class="gallery-dot ${i===0?'active':''} ${src.startsWith('video:')?'video-dot':''}" data-gallery-index="${i}" aria-label="${src.startsWith('video:')?'Play product video':'Show product image '+(i+1)}">${src.startsWith('video:')?'▶':''}</button>`).join("")}
   </div>
  </div>`;
}
function openProduct(key){
 const p=productData[key]; if(!p)return;
 const images=productGalleryImages[key]||[];
 productContent.innerHTML=`${renderProductGallery(key)}<p class="modal-kicker">${p.type}</p><h2 id="modalProductTitle">${p.title}</h2><p>${p.intro}</p><h4>Skin type guide</h4><p>${p.skin}</p><h4>Suitable concerns</h4><div class="modal-tags">${p.concerns.map(x=>`<span>${x}</span>`).join("")}</div><h4>Key ingredients / range highlights</h4><ul>${p.ingredients.map(x=>`<li>${x}</li>`).join("")}</ul><h4>How to use</h4><p>${p.how}</p><a class="btn btn-dark" href="${p.url}" target="_blank" rel="noopener">Read official product information ↗</a><p class="small-note">Product details are summaries for educational purposes. Always refer to the latest official product label and page.</p>`;
 const stage=document.getElementById("detailGalleryStage");
 function showGallery(index){
   if(!images.length)return;
   activeProductGalleryIndex=(index+images.length)%images.length;
   const source=images[activeProductGalleryIndex];
   const isVideo=source.startsWith("video:");
   const caption=document.getElementById("detailGalleryCaption");
   if(isVideo){
     stage.innerHTML=`<button class="detail-gallery-arrow prev" type="button" aria-label="Previous product media" data-gallery-prev>‹</button><video id="detailGalleryVideo" class="detail-gallery-video" controls playsinline preload="metadata"><source src="${source.slice(6)}" type="video/mp4">Your browser does not support HTML video.</video><button class="detail-gallery-arrow next" type="button" aria-label="Next product media" data-gallery-next>›</button>`;
     caption.textContent=`${String(activeProductGalleryIndex+1).padStart(2,"0")} / ${String(images.length).padStart(2,"0")} · PRODUCT VIDEO`;
   }else{
     stage.innerHTML=`<button class="detail-gallery-arrow prev" type="button" aria-label="Previous product media" data-gallery-prev>‹</button><img id="detailGalleryImage" src="${source}" alt="${p.title} — product view ${activeProductGalleryIndex+1}"><button class="detail-gallery-arrow next" type="button" aria-label="Next product media" data-gallery-next>›</button>`;
     caption.textContent=`${String(activeProductGalleryIndex+1).padStart(2,"0")} / ${String(images.length).padStart(2,"0")} · PRODUCT VIEW`;
   }
   productContent.querySelectorAll(".gallery-dot").forEach((dot,i)=>dot.classList.toggle("active",i===activeProductGalleryIndex));
 }
 productContent.addEventListener("click",e=>{
   if(e.target.closest("[data-gallery-prev]"))showGallery(activeProductGalleryIndex-1);
   if(e.target.closest("[data-gallery-next]"))showGallery(activeProductGalleryIndex+1);
   const dot=e.target.closest("[data-gallery-index]");
   if(dot)showGallery(Number(dot.dataset.galleryIndex));
 });
 modal.hidden=false;document.body.style.overflow="hidden";
}
function closeModal(el){el.hidden=true;document.body.style.overflow="";}
document.querySelectorAll(".product-open").forEach(b=>b.addEventListener("click",()=>openProduct(b.dataset.product)));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.closest(".modal"))));
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal").forEach(m=>{if(!m.hidden)closeModal(m)})});
const welcome=document.getElementById("welcomeModal");
if(!sessionStorage.getItem("skintificWelcomeSeen")){welcome.hidden=false;document.body.style.overflow="hidden";}
document.getElementById("welcomeContinue").addEventListener("click",()=>{sessionStorage.setItem("skintificWelcomeSeen","yes");closeModal(welcome)});
const menu=document.getElementById("mainNav"),toggle=document.getElementById("menuToggle");
toggle.addEventListener("click",()=>{const isOpen=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(isOpen));toggle.textContent=isOpen?"×":"☰"});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));
const search=document.getElementById("siteSearch"),cards=[...document.querySelectorAll(".product-card")],chips=[...document.querySelectorAll(".chip")];
let currentFilter="all";

// Global live product search: suggestions work on every page and open the product detail modal.
const searchWrap=search?.closest(".search-wrap");
let searchContainer=null,searchResults=null,activeSearchIndex=-1;
if(search&&searchWrap){
 searchContainer=document.createElement("div");
 searchContainer.className="site-search-container";
 searchWrap.parentNode.insertBefore(searchContainer,searchWrap);
 searchContainer.appendChild(searchWrap);
 searchResults=document.createElement("div");
 searchResults.className="site-search-results";
 searchResults.id="siteSearchResults";
 searchResults.hidden=true;
 searchResults.setAttribute("role","listbox");
 searchContainer.appendChild(searchResults);
 search.setAttribute("aria-controls","siteSearchResults");
 search.setAttribute("aria-autocomplete","list");
 function closeSearchResults(){searchResults.hidden=true;activeSearchIndex=-1;search.removeAttribute("aria-activedescendant");}
 function showSearchResults(){
   const query=search.value.trim().toLowerCase();
   searchResults.innerHTML="";
   if(!query){closeSearchResults();return;}
   const matches=Object.entries(productData).filter(([key,p])=>
     [p.title,p.type,p.intro,key.replace(/-/g," ")].join(" ").toLowerCase().includes(query)
   ).slice(0,8);
   if(!matches.length){
     const empty=document.createElement("div");empty.className="site-search-empty";empty.textContent="No matching products found. Try another product name.";searchResults.appendChild(empty);
   }else{
     matches.forEach(([key,p],index)=>{
       const button=document.createElement("button");
       button.type="button";button.className="site-search-result";button.role="option";
       button.id="site-search-option-"+index;
       button.innerHTML="<span><strong></strong><small></small></span><b>↗</b>";
       button.querySelector("strong").textContent=p.title;
       button.querySelector("small").textContent=p.type||"SKINTIFIC PRODUCT";
       button.addEventListener("click",()=>{
         search.value=p.title;closeSearchResults();
         if(typeof openProduct==="function")openProduct(key);
         else location.href="products.html?search="+encodeURIComponent(p.title);
       });
       searchResults.appendChild(button);
     });
   }
   searchResults.hidden=false;activeSearchIndex=-1;
 }
 search.addEventListener("input",showSearchResults);
 search.addEventListener("keydown",event=>{
   if(searchResults.hidden)return;
   const options=[...searchResults.querySelectorAll(".site-search-result")];
   if(event.key==="Escape"){closeSearchResults();return;}
   if(event.key==="ArrowDown"&&options.length){event.preventDefault();activeSearchIndex=Math.min(activeSearchIndex+1,options.length-1);}
   else if(event.key==="ArrowUp"&&options.length){event.preventDefault();activeSearchIndex=Math.max(activeSearchIndex-1,0);}
   else if(event.key==="Enter"&&options.length){event.preventDefault();options[Math.max(activeSearchIndex,0)].click();return;}
   else return;
   options.forEach((option,index)=>option.classList.toggle("active",index===activeSearchIndex));
   search.setAttribute("aria-activedescendant",options[activeSearchIndex].id);
 });
 document.addEventListener("click",event=>{if(!searchContainer.contains(event.target))closeSearchResults();});
}

const selectedValues=name=>[...document.querySelectorAll(`input[name="${name}"]:checked`)].map(x=>x.value);
function filterProducts(){
 const q=search.value.trim().toLowerCase(),benefits=selectedValues("benefit"),skins=selectedValues("skin");let count=0;
 cards.forEach(c=>{
  const categoryMatch=currentFilter==="all"||c.dataset.category===currentFilter;
  const textMatch=!q||c.dataset.search.includes(q)||c.innerText.toLowerCase().includes(q);
  const cardBenefits=(c.dataset.benefits||"").split(/\s+/).filter(Boolean),cardSkins=(c.dataset.skins||"").split(/\s+/).filter(Boolean);
  const benefitMatch=!benefits.length||benefits.some(v=>cardBenefits.includes(v));
  const skinMatch=!skins.length||skins.some(v=>cardSkins.includes(v));
  const show=categoryMatch&&textMatch&&benefitMatch&&skinMatch;c.hidden=!show;if(show)count++;
 });
 document.getElementById("resultCount").textContent=`${count} product${count===1?"":"s"}`;
 document.getElementById("noResults").hidden=count!==0;
}
search.addEventListener("input",filterProducts);
document.querySelectorAll('input[name="benefit"],input[name="skin"]').forEach(input=>input.addEventListener("change",filterProducts));
chips.forEach(ch=>ch.addEventListener("click",()=>{chips.forEach(x=>x.classList.remove("active"));ch.classList.add("active");currentFilter=ch.dataset.filter;filterProducts()}));
document.getElementById("clearFilters").addEventListener("click",()=>{document.querySelectorAll('input[name="benefit"],input[name="skin"]').forEach(x=>x.checked=false);search.value="";currentFilter="all";chips.forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));filterProducts()});
// Reusable carousel movement: each arrow advances exactly one visible card.
function moveCarousel(track,direction){
 if(!track) return;
 const firstCard=track.querySelector(".product-card:not([hidden]), .set-card, .mask-gallery-card");
 const gap=parseFloat(getComputedStyle(track).columnGap||getComputedStyle(track).gap)||18;
 const step=firstCard ? firstCard.getBoundingClientRect().width+gap : track.clientWidth*.8;
 track.scrollBy({left:direction*step,behavior:"smooth"});
}
const productTrack=document.getElementById("productGrid");
document.getElementById("productPrev")?.addEventListener("click",()=>moveCarousel(productTrack,-1));
document.getElementById("productNext")?.addEventListener("click",()=>moveCarousel(productTrack,1));
const maskGallery=document.getElementById("maskGallery");
document.getElementById("maskPrev")?.addEventListener("click",()=>moveCarousel(maskGallery,-1));
document.getElementById("maskNext")?.addEventListener("click",()=>moveCarousel(maskGallery,1));
const setsTrack=document.getElementById("setsTrack");
document.querySelector(".set-prev")?.addEventListener("click",()=>moveCarousel(setsTrack,-1));
document.querySelector(".set-next")?.addEventListener("click",()=>moveCarousel(setsTrack,1));
document.getElementById("textSizeBtn").addEventListener("click",()=>document.body.classList.toggle("large-text"));
const topBtn=document.getElementById("backToTop");
window.addEventListener("scroll",()=>topBtn.classList.toggle("visible",window.scrollY>500));
topBtn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
const now=new Date();document.getElementById("year").textContent=now.getFullYear();document.getElementById("lastUpdated").textContent=now.toLocaleDateString("en-MY",{day:"numeric",month:"long",year:"numeric"});
const guestForm=document.getElementById("guestbookForm"),guestBox=document.getElementById("guestbookMessages");
const collectionDateInput=document.getElementById("collectionDate");
if(collectionDateInput)collectionDateInput.value=new Date().toISOString().slice(0,10);
guestForm.addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("guestName").value.trim(),message=document.getElementById("guestMessage").value.trim(),collectionDate=document.getElementById("collectionDate").value;if(!name||!message||!collectionDate){alert("Please complete all guestbook fields, including the data collection date.");return;}let entries=JSON.parse(localStorage.getItem("skintificGuestbook")||"[]");entries.unshift({name,message,date:collectionDate});entries=entries.slice(0,3);localStorage.setItem("skintificGuestbook",JSON.stringify(entries));renderGuestbook();guestForm.reset();alert("Thank you! Your guestbook message has been saved in this browser.");});
function renderGuestbook(){const entries=JSON.parse(localStorage.getItem("skintificGuestbook")||"[]");guestBox.innerHTML=entries.map(x=>`<p><strong>${escapeHTML(x.name)}</strong> · ${x.date}<br>${escapeHTML(x.message)}</p>`).join("")}
function escapeHTML(str){return str.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
renderGuestbook();


// Skin-needs product explorer: educational suggestions, not a diagnosis.
const skinGuides={
 oily:{title:"For oily skin",text:"Explore cleansing, hydration and daily sun-protection options. Oily skin still needs moisture; choose textures and routines that feel comfortable for you.",products:["cleanser","spray","pdrngel","sunscreen","alaska"]},
 dry:{title:"For dry skin",text:"Explore moisture-focused products and hydrating mask options. Look for routines that help maintain comfortable, hydrated-looking skin.",products:["pdrngel","mask","daily","ceramide","sheet-blue"]},
 combination:{title:"For combination skin",text:"Combination skin can feel oily in some areas and dry in others. Explore balanced cleansing, lightweight hydration and daily sun protection.",products:["cleanser","spray","pdrngel","sunscreen"]},
 acne:{title:"For acne-prone skin",text:"Keep routines simple and check the full ingredient list carefully. These are product ranges to explore, not acne treatments or medical recommendations.",products:["acid-cleanser","acne-lotion","acid-spot-gel","ceramide-light","alaska","sunscreen"]},
 sensitive:{title:"For sensitive skin",text:"Introduce new products one at a time, patch test first and avoid ingredients you already know irritate your skin. Check each official product label before use.",products:["ceramide","cleanser","pdrngel","sheet-blue"]},
 dull:{title:"For pores & dullness",text:"Explore brightening and texture-focused product information. Visible pores and dullness can have many causes, and results vary between individuals.",products:["serum","mask","spray","cleanser","sheet-pink"]}
};
const skinNames={cleanser:"Damask Rose Cleanser",spray:"PDRN Serum Spray",serum:"PDRN Bright Smooth Serum",pdrngel:"PDRN Moisture Gel",sunscreen:"Tinted Serum Sunscreen",mask:"PDRN Collagen Peel-Off Mask",daily:"PDRN Daily Mask",ceramide:"5X Ceramide Barrier Range","ceramide-light":"5X Ceramide Light Moisture Gel","acid-cleanser":"3X Acid Acne Gel Cleanser","acne-lotion":"Acne Drying Lotion","acid-spot-gel":"3X Intensive Acne Spot Gel","sheet-pink":"PDRN Brightening Sheet Mask","sheet-blue":"PDRN Repairing Sheet Mask","alaska":"Alaska Volcano Pore Clay Stick"};
function showSkinGuide(key){
 const g=skinGuides[key]; if(!g)return;
 document.querySelectorAll(".skin-option").forEach(b=>{const active=b.dataset.skin===key;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active));});
 document.getElementById("skinResultTitle").textContent=g.title;
 document.getElementById("skinResultText").textContent=g.text;
 const wrap=document.getElementById("skinResultProducts");
 const visual=document.getElementById("skinResultImage");
 const fallbackImages={
   oily:"assets/official-5x-ceramide-light.jpg",
   dry:"assets/official-pdrn-moisture-gel.jpg",
   combination:"assets/official-5x-ceramide-light.jpg",
   acne:"assets/official-3x-acid-cleanser.jpg",
   sensitive:"assets/official-5x-ceramide-cleanser.jpg",
   dull:"assets/official-377-essence.jpg"
 };
 const firstKey=g.products.find(k=>productData[k]) || "ceramide-light";
 const firstImages=productGalleryImages[firstKey]||productGalleryImages["ceramide-light"]||[];
 if(visual){
   visual.src=(firstImages[0]||fallbackImages[key]||"assets/official-5x-ceramide-light.jpg");
   visual.alt=(productData[firstKey]?.title||"SKINTIFIC product")+" — recommended product for "+g.title;
 }
 wrap.innerHTML="";
 const heading=document.createElement("div");
 heading.className="skin-products-heading";
 heading.innerHTML=`<span class="product-type">SELECTED PRODUCTS</span><strong>${g.products.length} product options to explore</strong><p>Choose a product card to read its product information, key ingredients, skin guide and usage notes.</p>`;
 wrap.appendChild(heading);
 const grid=document.createElement("div");
 grid.className="skin-product-grid";
 g.products.forEach(k=>{
   const p=productData[k];
   if(!p)return;
   const imgs=productGalleryImages[k]||productGalleryImages[k==="ceramide"?"ceramide-light":k]||[];
   const imageSrc=imgs[0]||fallbackImages[key]||"assets/official-5x-ceramide-light.jpg";
   const card=document.createElement("button");
   card.type="button";
   card.className="skin-product-card";
   card.setAttribute("aria-label","View information for "+p.title);
   const img=document.createElement("img");
   img.src=imageSrc; img.alt=p.title; img.loading="lazy";
   const copy=document.createElement("span"); copy.className="skin-product-card-copy";
   const type=document.createElement("small"); type.textContent=p.type;
   const title=document.createElement("strong"); title.textContent=p.title;
   const desc=document.createElement("span"); desc.textContent=p.intro;
   const action=document.createElement("em"); action.textContent="VIEW PRODUCT INFORMATION ↗";
   copy.append(type,title,desc,action);
   card.append(img,copy);
   card.setAttribute("aria-pressed",String(k===firstKey));
   card.addEventListener("click",()=>{
     wrap.querySelectorAll(".skin-product-card").forEach(c=>c.setAttribute("aria-pressed","false"));
     card.setAttribute("aria-pressed","true");
     showSkinProductDetails(k,g.title);
   });
   grid.appendChild(card);
 });
 wrap.appendChild(grid);
 showSkinProductDetails(firstKey,g.title);
}
function showSkinProductDetails(key,skinTitle){
 const p=productData[key],panel=document.getElementById("skinSelectedProduct");
 if(!p||!panel)return;
 const images=productGalleryImages[key]||productGalleryImages[key==="ceramide"?"ceramide-light":key]||[];
 panel.innerHTML="";
 const card=document.createElement("div");card.className="skin-selected-product-inner";
 const img=document.createElement("img");img.src=images[0]||"assets/official-5x-ceramide-light.jpg";img.alt=p.title+" product image";
 const copy=document.createElement("div");copy.className="skin-selected-copy";
 const type=document.createElement("span");type.className="selected-type";type.textContent=p.type||"SKINTIFIC PRODUCT";
 const title=document.createElement("h4");title.textContent=p.title;
 const intro=document.createElement("p");intro.textContent=p.intro;
 const meta=document.createElement("p");meta.className="skin-selected-meta";meta.textContent="Skin guide: "+(p.skin||skinTitle);
 const concerns=document.createElement("p");concerns.className="skin-selected-meta";concerns.textContent=(p.concerns||[]).length?"Focus: "+p.concerns.join(" · "):"";
 const ingredients=document.createElement("p");ingredients.className="skin-selected-meta";ingredients.textContent=(p.ingredients||[]).length?"Key ingredients: "+p.ingredients.slice(0,4).join(" · "):"";
 const action=document.createElement("button");action.type="button";action.className="skin-selected-action";action.textContent="VIEW FULL PRODUCT DETAILS";
 action.addEventListener("click",()=>openProduct(key));
 copy.append(type,title,intro,meta);
 if(concerns.textContent)copy.appendChild(concerns);
 if(ingredients.textContent)copy.appendChild(ingredients);
 copy.appendChild(action);card.append(img,copy);panel.appendChild(card);
}
// Skin-needs selector: every option updates the matching guide and its product cards.
const skinPageRoutes={
 oily:"oily-skin.html", dry:"dry-skin.html", combination:"combination-skin.html",
 acne:"acne-prone-skin.html", sensitive:"sensitive-skin.html", dull:"pores-dullness.html"
};
document.querySelectorAll(".skin-option").forEach(button=>{
 button.addEventListener("click",()=>{
   const destination=skinPageRoutes[button.dataset.skin];
   if(destination) window.location.href=destination;
 });
});
document.querySelectorAll("[data-skin-link]").forEach(link=>{
 link.addEventListener("click",event=>{
   const key=link.dataset.skinLink;
   const destination=skinPageRoutes[key];
   if(destination){ event.preventDefault(); window.location.href=destination; }
 });
});
const skinClass = [...document.body.classList].find(name=>name.startsWith("skin-detail-"));
const skinFromPage = skinClass ? skinClass.replace("skin-detail-","") : "";
const initialSkin = new URLSearchParams(window.location.search).get("skin") || skinFromPage || "oily";
showSkinGuide(initialSkin);
// Accessible mobile dropdown controls.
document.querySelectorAll(".nav-drop-trigger").forEach(b=>b.addEventListener("click",()=>{const parent=b.closest(".nav-dropdown");const open=parent.classList.toggle("open");b.setAttribute("aria-expanded",String(open));}));
// HTML image-map hotspots open the relevant product information modal.
const pdrnMap=document.getElementById("pdrnProductMap"),mapImage=document.getElementById("pdrnImageMap");
function scaleProductMap(){if(!mapImage||!pdrnMap)return;const sx=mapImage.clientWidth/mapImage.naturalWidth,sy=mapImage.clientHeight/mapImage.naturalHeight;pdrnMap.querySelectorAll("area").forEach(a=>{if(!a.dataset.baseCoords)a.dataset.baseCoords=a.coords;a.coords=a.dataset.baseCoords.split(",").map((v,i)=>Math.round(Number(v)*(i%2?sy:sx))).join(",")})}
if(mapImage){mapImage.addEventListener("load",scaleProductMap);window.addEventListener("resize",scaleProductMap);if(mapImage.complete)scaleProductMap();}
if(pdrnMap)pdrnMap.querySelectorAll("area[data-product]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();openProduct(a.dataset.product)}));


// Homepage campaign slider and New Arrivals carousel.
const heroSlides=[...document.querySelectorAll(".home-slide")];
const heroDots=[...document.querySelectorAll(".hero-dot")];
let activeHeroSlide=0;
function sizeHeroSlider(){
 const slider=document.querySelector(".home-slider");
 const activeImage=heroSlides[activeHeroSlide]?.querySelector("img");
 if(!slider||!activeImage)return;
 const apply=()=>{
   if(!activeImage.naturalWidth||!activeImage.naturalHeight)return;
   slider.style.height=(slider.clientWidth*activeImage.naturalHeight/activeImage.naturalWidth)+"px";
 };
 if(activeImage.complete)apply();else activeImage.addEventListener("load",apply,{once:true});
}
function setHeroSlide(index){
 if(!heroSlides.length)return;
 activeHeroSlide=(index+heroSlides.length)%heroSlides.length;
 heroSlides.forEach((slide,i)=>slide.classList.toggle("active",i===activeHeroSlide));
 heroDots.forEach((dot,i)=>dot.classList.toggle("active",i===activeHeroSlide));
 sizeHeroSlider();
}
document.getElementById("heroPrev")?.addEventListener("click",()=>setHeroSlide(activeHeroSlide-1));
document.getElementById("heroNext")?.addEventListener("click",()=>setHeroSlide(activeHeroSlide+1));
window.addEventListener("resize",sizeHeroSlider);
sizeHeroSlider();
heroDots.forEach(dot=>dot.addEventListener("click",()=>setHeroSlide(Number(dot.dataset.slide))));
document.querySelectorAll(".arrival-open").forEach(button=>button.addEventListener("click",()=>openProduct(button.dataset.product)));
const arrivalsTrack=document.getElementById("newArrivalsTrack");
function moveArrivalCarousel(direction){
 if(!arrivalsTrack)return;
 const card=arrivalsTrack.querySelector(".arrival-card");
 const gap=parseFloat(getComputedStyle(arrivalsTrack).gap)||18;
 const step=card ? card.getBoundingClientRect().width+gap : arrivalsTrack.clientWidth*.8;
 arrivalsTrack.scrollBy({left:direction*step,behavior:"smooth"});
}
document.getElementById("newArrivalPrev")?.addEventListener("click",()=>moveArrivalCarousel(-1));
document.getElementById("newArrivalNext")?.addEventListener("click",()=>moveArrivalCarousel(1));
document.querySelectorAll("[data-category-link]").forEach(link=>link.addEventListener("click",()=>{
 const cat=link.dataset.categoryLink;
 chips.forEach(ch=>ch.classList.toggle("active",ch.dataset.filter===cat));
 currentFilter=cat;filterProducts();
}));


// Footer subscription field is a visual demonstration only; this project does not transmit email data.
const subscribeForm=document.getElementById("subscribeForm");
if(subscribeForm){subscribeForm.addEventListener("submit",e=>{e.preventDefault();const email=document.getElementById("subscribeEmail");const feedback=document.getElementById("subscribeFeedback");if(email.checkValidity()){feedback.textContent="Thank you for your interest! This student demo does not send or store email addresses.";alert("Thank you! This is a demonstration only; no email has been sent.");email.value="";}});}


// Keyboard navigation for skin-needs tabs.
document.querySelectorAll('[role="tablist"] .skin-option').forEach((tab,index,all)=>{
 tab.addEventListener("keydown",event=>{
  if(!["ArrowRight","ArrowLeft","Home","End"].includes(event.key))return;
  event.preventDefault();
  let next=index;
  if(event.key==="ArrowRight")next=(index+1)%all.length;
  if(event.key==="ArrowLeft")next=(index-1+all.length)%all.length;
  if(event.key==="Home")next=0;
  if(event.key==="End")next=all.length-1;
  all[next].focus();all[next].click();
 });
});
if(subscribeForm){
 subscribeForm.addEventListener("submit",e=>{
  e.preventDefault();
  const email=document.getElementById("subscribeEmail");
  const feedback=document.getElementById("subscribeFeedback");
  if(email.checkValidity()){
   feedback.textContent="Thank you for your interest! This demo does not send or store email addresses.";
   alert("Thank you for subscribing! This is a demonstration only; no email has been sent.");
   email.value="";
  }
 });
}
