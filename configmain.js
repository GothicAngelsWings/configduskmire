<style>

/* ========================= */
/* DUSKMIRE MAIN HUB */
/* ========================= */

body{
margin:0;
padding:0;
overflow-x:hidden;
font-family:Georgia, serif;
color:#e6d7ba;

background:url('YOUR_DUSKMIRE_BACKGROUND_HERE') center center fixed;
background-size:cover;
background-color:#000;
}

/* ========================= */
/* DARK OVERLAY */
/* ========================= */

body::after{
content:"";
position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:rgba(0,0,0,0.60);
z-index:-3;
pointer-events:none;
}

/* ========================= */
/* MOVING FOG */
/* ========================= */

.fog{
position:fixed;
top:0;
left:0;
width:200%;
height:100%;
background:url('YOUR_FOG_PNG_HERE') repeat-x;
opacity:0.08;
animation:fogMove 140s linear infinite;
z-index:-2;
pointer-events:none;
}

@keyframes fogMove{

0%{
transform:translateX(0);
}

100%{
transform:translateX(-50%);
}

}

/* ========================= */
/* MAIN CONTAINER */
/* ========================= */

.main{
width:88%;
max-width:1400px;
margin:auto;
padding-top:70px;
padding-bottom:100px;
}

/* ========================= */
/* HERO SECTION */
/* ========================= */

.hero{
text-align:center;
margin-bottom:80px;
}

.hero h1{
font-size:120px;
letter-spacing:14px;
margin:0;

color:#c8a86a;
font-family:Times New Roman, serif;

text-shadow:
0 0 5px #000,
0 0 20px rgba(200,168,106,0.6),
0 0 45px rgba(200,168,106,0.35);

animation:goldPulse 7s ease-in-out infinite;
}

@keyframes goldPulse{

0%{
text-shadow:
0 0 5px #000,
0 0 20px rgba(200,168,106,0.5),
0 0 40px rgba(200,168,106,0.25);
}

50%{
text-shadow:
0 0 8px #000,
0 0 35px rgba(200,168,106,0.85),
0 0 60px rgba(200,168,106,0.45);
}

100%{
text-shadow:
0 0 5px #000,
0 0 20px rgba(200,168,106,0.5),
0 0 40px rgba(200,168,106,0.25);
}

}

/* ========================= */
/* TAGLINE */
/* ========================= */

.tagline{
margin-top:10px;
font-size:28px;
font-style:italic;
letter-spacing:4px;
color:#ddd;
}

/* ========================= */
/* QUOTE */
/* ========================= */

.quote{
margin-top:25px;
font-size:20px;
font-style:italic;
letter-spacing:2px;
color:#cdbb9a;
opacity:0.88;
}

/* ========================= */
/* DISTRICT GRID */
/* ========================= */

.districts{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(380px,1fr));
gap:35px;
}

/* ========================= */
/* DISTRICT CARDS */
/* ========================= */

.card{
background:rgba(10,10,10,0.78);
border:1px solid #8c6a35;
overflow:hidden;
position:relative;

backdrop-filter:blur(6px);

transition:0.45s;

box-shadow:
0 0 25px rgba(0,0,0,0.75),
0 0 12px rgba(200,168,106,0.15);
}

/* ========================= */
/* CARD HOVER */
/* ========================= */

.card:hover{
transform:translateY(-6px);

border-color:#c8a86a;

box-shadow:
0 0 30px rgba(200,168,106,0.22),
0 0 50px rgba(0,0,0,0.85);
}

/* ========================= */
/* LIGHT SWEEP */
/* ========================= */

.card::before{
content:"";
position:absolute;
top:0;
left:-100%;
width:100%;
height:100%;

background:linear-gradient(
120deg,
transparent,
rgba(255,255,255,0.05),
transparent
);

transition:0.9s;
}

.card:hover::before{
left:100%;
}

/* ========================= */
/* DISTRICT IMAGE */
/* ========================= */

.districtImage{
height:220px;
border-bottom:1px solid rgba(200,168,106,0.25);

filter:brightness(70%);
transition:0.5s;
}

/* ========================= */
/* IMAGE HOVER */
/* ========================= */

.card:hover .districtImage{
filter:brightness(90%);
transform:scale(1.03);
}

/* ========================= */
/* DISTRICT CONTENT */
/* ========================= */

.districtContent{
padding:30px;
}

/* ========================= */
/* DISTRICT TITLES */
/* ========================= */

.card h2{
margin-top:0;
margin-bottom:18px;

font-size:38px;
letter-spacing:3px;
line-height:1.2;

color:#c8a86a;
}

/* ========================= */
/* TAGS */
/* ========================= */

.tags{
margin-bottom:18px;
font-size:16px;
letter-spacing:2px;
font-style:italic;
color:#b89d73;
}

/* ========================= */
/* DESCRIPTION */
/* ========================= */

.card p{
font-size:18px;
line-height:1.9;
color:#ddd;
}

/* ========================= */
/* FOOTER */
/* ========================= */

.footer{
margin-top:90px;
text-align:center;

font-size:24px;
font-style:italic;
letter-spacing:2px;

color:#cdbb9a;
opacity:0.9;
}

</style>

<!-- ========================= -->
<!-- FOG -->
<!-- ========================= -->

<div class="fog"></div>

<!-- ========================= -->
<!-- MAIN -->
<!-- ========================= -->

<div class="main">

<!-- HERO -->

<div class="hero">

<h1>DUSKMIRE</h1>

<div class="tagline">
Where the jazz never dies.
</div>

<div class="quote">
“Choose where the night takes you.”
</div>

</div>

<!-- ========================= -->
<!-- DISTRICTS -->
<!-- ========================= -->

<div class="districts">

<!-- GILDED QUARTER -->

<div class="card">

<div class="districtImage" style="
background:url('YOUR_GILDED_QUARTER_IMAGE_HERE') center center;
background-size:cover;
"></div>

<div class="districtContent">

<h2>The Gilded Quarter</h2>

<div class="tags">
Luxury • Jazz • High Society
</div>

<p>
Velvet lounges, rooftop gardens, champagne towers, and the glittering elite of Duskmire hiding dangerous secrets beneath gold smiles and silk gloves.
</p>

</div>

</div>

<!-- BLACKWATER DOCKS -->

<div class="card">

<div class="districtImage" style="
background:url('YOUR_BLACKWATER_IMAGE_HERE') center center;
background-size:cover;
"></div>

<div class="districtContent">

<h2>Blackwater Docks</h2>

<div class="tags">
Fog • Smuggling • Danger
</div>

<p>
Rain-soaked piers, underground gambling dens, forgotten warehouses, and whispers of strange things moving beneath the harbor waters after midnight.
</p>

</div>

</div>

<!-- VEIL MARKET -->

<div class="card">

<div class="districtImage" style="
background:url('YOUR_VEILMARKET_IMAGE_HERE') center center;
background-size:cover;
"></div>

<div class="districtContent">

<h2>The Veil Market</h2>

<div class="tags">
Occult • Witchcraft • Secrets
</div>

<p>
Tarot parlors, candlelit apothecaries, spirit mediums, and hidden shops selling things most people pray they never truly need.
</p>

</div>

</div>

<!-- SAINT VESPER -->

<div class="card">

<div class="districtImage" style="
background:url('YOUR_SAINTVESPER_IMAGE_HERE') center center;
background-size:cover;
"></div>

<div class="districtContent">

<h2>Saint Vesper</h2>

<div class="tags">
Cathedrals • Graveyards • Ghosts
</div>

<p>
Ancient churches, mausoleums, bell towers, and sacred halls where the dead are said to whisper beneath candlelight and storm-filled skies.
</p>

</div>

</div>

<!-- EBON ALLEY -->

<div class="card">

<div class="districtImage" style="
background:url('YOUR_EBONALLEY_IMAGE_HERE') center center;
background-size:cover;
"></div>

<div class="districtContent">

<h2>Ebon Alley</h2>

<div class="tags">
Artists • Lovers • Lost Souls
</div>

<p>
Jazz cafés, poetry lounges, smoke-filled apartments, and lonely dreamers searching for beauty somewhere between heartbreak and sunrise.
</p>

</div>

</div>

<!-- THE UPPER VEIL -->

<div class="card">

<div class="districtImage" style="
background:url('YOUR_UPPERVEIL_IMAGE_HERE') center center;
background-size:cover;
"></div>

<div class="districtContent">

<h2>The Upper Veil</h2>

<div class="tags">
Old Bloodlines • Wealth • Power
</div>

<p>
Moonlit estates, hidden societies, ancient families, and the powerful figures who quietly shape the fate of Duskmire from the shadows above the city.
</p>

</div>

</div>

</div>

<!-- FOOTER -->

<div class="footer">
Every street in Duskmire hides a story.
</div>

</div>
