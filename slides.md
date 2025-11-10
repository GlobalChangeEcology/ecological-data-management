---
theme: ./
favicon: './assets/favicon.ico'
layout: cover
coverBackground: './assets/cover.png'
sectionBackground: './assets/section.png'
addons:
  - slidev-addon-fancy-arrow
themeConfig:
  logo: './assets/logo.png'
  secondaryLogo: './assets/GCE_Final_CMYK_color.jpg'
  author: 'Steven Hill'
  avatar: './assets/avatar.png'
  showProgressBar: true
  showSlideNumbers: true
fonts:
  sans: 'Inter'
  mono: 'Fira Code'
highlighter: shiki
highlighterTheme: vitesse-light
transition: fade-up
autoAnimate: true
class: slidev-theme-canopy-light
---

# Ecological Data Management  

_Data stewardship for ecology and environmental science_

---
layout: default
transition: fade
---

## The Usual Research Chaos 

<div class="relative h-[520px] w-full">

  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] drop-shadow-xl z-[1]">
    <img
      src="/assets/chaos.png"
      alt="Researchers overwhelmed by chaotic data"
      class="w-full h-auto"
    />
  </div>

  <v-click at="1">
    <StickyNote 
      colorScheme="yellow"
      rotation="rotate(-18deg)"
      width="160px"
      height="140px"
      style="position:absolute; top:30px; left:80px; font-size: 1em; z-index:2;"
    >
      “Wait, which one is the final version?”
    </StickyNote>
  </v-click>

  <v-click at="2">
    <StickyNote 
      colorScheme="pink"
      rotation="rotate(22deg)"
      width="150px"
      height="130px"
      style="position:absolute; top:150px; left:750px; font-size: 1em; z-index:2;"
    >
      “I think the data is on my old laptop."
    </StickyNote>
  </v-click>

  <v-click at="3">
    <StickyNote 
      colorScheme="green"
      rotation="rotate(-25deg)"
      width="170px"
      height="150px"
      style="position:absolute; top:210px; left:40px; font-size: 1em; z-index:2;"
    >
      "It worked fine last week…"
    </StickyNote>
  </v-click>

  <v-click at="4">
    <StickyNote 
      colorScheme="blue"
      rotation="rotate(16deg)"
      width="165px"
      height="145px"
      style="position:absolute; top:0px; left:410px; font-size: 1em; z-index:2;"
    >
       “The metadata is… somewhere in my emails.”
    </StickyNote>
  </v-click>

  <v-click at="5">
    <StickyNote 
      colorScheme="red"
      rotation="rotate(-8deg)"
      width="145px"
      height="125px"
      style="position:absolute; top:250px; left:550px; font-size: 1em; z-index:2;"
    >
      “It worked on my machine.”
    </StickyNote>
  </v-click>

  <v-click at="6">
    <StickyNote 
      colorScheme="blue"
      rotation="rotate(-12deg)"
      width="155px"
      height="135px"
  style="position:absolute; top:-40px; left:660px; font-size: 1em; z-index:2;"
    >
       “The student who collected it graduated three years ago.”
    </StickyNote>
  </v-click>
</div>


---
layout: default
transition: fade-up
---

## From Chaos to Clarity 
### The Road Ahead

<v-clicks>

- **Act I – The Struggle** — why research chaos happens  
- **Act II – The Vision** — making data & code FAIR  
- **Act III – The Plan** — step-by-step data lifecycle  
- **Act IV – Code Management** — reproducibility in practice  
- **Act V – Wrap-Up** — good habits for good science  

</v-clicks>

---
layout: section
transition: fade
---

# Act I — The Struggle  
## When Data and Code Live in Chaos 

---
layout: two-cols
ratio: "2:1"
transition: fade
---

## Data You Usually Get  
#### Sure, I’ll share my data and code.

::left::

<FolderTree :data="[
  { name: 'for_steve.zip', children: [
    { name: 'data', children: [
      { name: '...' },
      { name: 'birds_use_this_one.xlsx' },
      { name: 'data_backup.xlsx' },
      { name: 'data_final.xlsx' },
      { name: 'data_final_v3_REAL.xlsx' },
      { name: 'data_test_small.xlsx' }
    ]},
    { name: 'scripts', children: [
            { name: 'clean_data.R' },
            { name: 'clean_data_new.R' },
            { name: 'run_me.R' }
          ]},
    { name: 'notes.docx' },
    { name: 'plot1.jpeg' },
    { name: 'plot_fin.png' },
    { name: 'script_old.R' },
    { name: 'TODO.txt' },
    { name: 'untitled1.R' }
  ]}
]" :defaultOpenDepth="0" />

::right::

<v-click>

```r
# run_me.R (do not touch!)
library(tidyverse)
df <- read.csv('final_final_v3_REAL.csv');
df <- df[df$flag != 'delete',];
df$Temp <- as.numeric(df$temp_c); 
rdf$Temp[df$Temp == 999] <- NA
for(i in 1:nrow(df)) {
  if(df$species[i]=='' || is.na(df$species[i])) {
    df$species[i] <- df$species[i-1]
  }
  if(df$date[i] == '') { df$date[i] <- df$date[i-7] }
}
source('new_clean_script.R') # maybe?
write.csv(df, 'final_results_use_this_one.csv', row.names = F)
cat('done? maybe')
```
</v-click>

---
layout: image-right
image: '/assets/scratch_comic_small.png'
backgroundSize: contain
transition: fade-up
ratio: "2:1"
---

## The Hidden Costs 

<v-clicks>

- **Reproducibility lost** — results can't be verified  
- **Data lost** — collaborators leave, drives fail  
- **Time lost** — we re-clean, re-write, re-run  
- **Credibility** lost — reviewers can't trace analyses  

</v-clicks>




---
layout: section
transition: fade
---

# Act II — The Vision  
## From Chaos to Clarity: Enter FAIR

---
transition: fade-up
---

## From Chaos to Clarity 
There *is* a Better Way
<v-clicks>

In a **FAIR** world, your data and code are:  
  - 🟦 **Findable** – clearly named and documented  
  - 🟧 **Accessible** – safely stored and shareable  
  - 🟩 **Interoperable** – in open, standard formats  
  - 🟥 **Reusable** – with clear metadata and licenses  

</v-clicks>

---
layout: default
transition: fade-up
---

## What FAIR Really Means for You 

<v-clicks>

- 🟦 **Findable** → You and others can **locate** the right file instantly.  
  *No more “final_final_v3_REAL.xlsx”.*

- 🟧 **Accessible** → Data and code live in **secure, shared spaces**,  
  not just on one laptop.

- 🟩 **Interoperable** → Files use **open formats** (CSV, GeoTIFF, TXT)  
  and clear variable names everyone understands.

- 🟥 **Reusable** → Future you (or someone else) can **re-run and extend** your work  
  because metadata, code, and licenses are in place.

</v-clicks>

---
layout: section
transition: fade
---

# Act III — The Plan  
## How We Make Data and Code FAIR

--- 

## The Ecological Data & Code Lifecycle 

<v-clicks>

1. **Plan & Design** — define goals, standards, responsibilities  
2. **Collect & Process** — capture data, write clean code  
3. **Document & Describe** — metadata and README files  
4. **Store & Backup** — keep data safe and versioned  
5. **Share & Publish** — make it accessible and citable  
6. **Reuse & Integrate** — extend and build on existing work  

</v-clicks>
<v-click at="1">
 <RoughRectangle
    :x="700"
    :y="100"
    :width="140"
    :height="50"
    stroke="#6BA368"
    :strokeWidth="2"
    :roughness="1.5"
    fill="#eef5ee"
    fillStyle="cross-hatch"
    text="Plan & Design"
    fontSize="14px"
  />
   </v-click>
  <v-click at="2">
    <FancyArrow from="(770, 150)" to="(770, 170)" color="#6BA368" arc="0" />
    <RoughRectangle
      :x="700" :y="170" :width="140" :height="50"
      stroke="#6BA368" :strokeWidth="2" :roughness="1.5"
      fill="#eef5ee" fillStyle="cross-hatch"
      text="Collect & Process" fontSize="14px"
    />
  </v-click>
  
  <v-click at="3">
    <FancyArrow from="(770, 220)" to="(770, 240)" color="#6BA368" arc="0" />
    <RoughRectangle
      :x="700" :y="240" :width="140" :height="50"
      stroke="#6BA368" :strokeWidth="2" :roughness="1.5"
      fill="#eef5ee" fillStyle="cross-hatch"
      text="Document & Describe" fontSize="14px"
    />
  </v-click>
  
  <v-click at="4">
    <FancyArrow from="(770, 290)" to="(770, 310)" color="#6BA368" arc="0" />
    <RoughRectangle
      :x="700" :y="310" :width="140" :height="50"
      stroke="#6BA368" :strokeWidth="2" :roughness="1.5"
      fill="#eef5ee" fillStyle="cross-hatch"
      text="Store & Backup" fontSize="14px"
    />
  </v-click>
  
  <v-click at="5">
    <FancyArrow from="(770, 360)" to="(770, 380)" color="#6BA368" arc="0" />
    <RoughRectangle
      :x="700" :y="380" :width="140" :height="50"
      stroke="#6BA368" :strokeWidth="2" :roughness="1.5"
      fill="#eef5ee" fillStyle="cross-hatch"
      text="Share & Publish" fontSize="14px"
    />
  </v-click>
  
  <v-click at="6">
    <FancyArrow
      from="(850, 400)"
      to="(850, 120)"
      color="#6BA368"
      arc="-0.5"
      text="Reuse & Integrate"
    />
  </v-click>


---
layout: two-cols
ratio: "3:2"
transition: fade
---

## Stage 1 — Plan & Design   <Badge color="blue" text="F" /> <Badge color="red" text="R" />

::left::

<v-clicks>

When starting a new project, define:  
  - your **research questions** and expected data types,  
  - how data and code will be **organized and named**,  
  - who is **responsible** for maintaining them,  
  - how results will be **stored, shared, and archived**.  

</v-clicks>

<v-click>
<div class="mt-8 text-lg font-semibold">
➡️ A tool that can help is a Data Management Plan (DMP)
</div>
</v-click>

::right::

<v-click>

```markdown
## Mini-DMP Example
Project: Lake Nutrients 2025
Team: Global Change Ecology
Data: Field samples + sensor logs
Code: R scripts in GitHub repo
Storage: Institutional drive + nightly backup
Standards: CSV, EML
Sharing: Zenodo (CC-BY)
```

</v-click>

---
layout: default
transition: fade-up
---

## Helpful Tools 
Plan, document, and align with FAIR principles

<v-clicks>

- **[DMPonline](https://dmponline.dcc.ac.uk)** — UK-based, supports funder templates (NERC, UKRI, etc.)  
- **[DMPTool](https://dmptool.org)** — US version, connects with institutional logins  
- **[GFBio DMP Tool](https://dmp.gfbiobanken.de/)** — supports biodiversity & environmental sciences; German-language, domain-specific templates  
- **[DataWiz](https://datawiz.leibniz-psychology.org/)** — research data planning and workflow tool from ZPID for psychology and behavioral sciences  
- **[ARGOS](https://argos.openaire.eu)** — open-source EU tool integrating FAIR and OpenAIRE compliance checks  
- **Institutional Portals** — many universities offer internal DMP systems integrated with their repositories  
- **[RDA DMP Common Standard](https://rd-alliance.org/dmp-common-standard-working-group)** — promotes interoperability between DMP tools and funders  

</v-clicks>

---
layout: two-cols
ratio: "3:2"
transition: fade
---

## Stage 2 — Collect & Process <Badge color="blue" text="F" /> <Badge color="green" text="I" />

::left::

<v-clicks>

- Context is data 
- Raw data = evidence  
- Scripts create trust   
- Separate raw, processed, and derived work
- Let your folder tell the story.

</v-clicks>

::right::

<v-click>

<FolderTree 
  :defaultOpenDepth="2"
  :data="[
    { name: 'bird_project', children: [
      { name: 'data', children: [
        { name: 'raw', children: [
          { name: 'birds_2025_raw.csv' },
          { name: 'environment_raw.csv' }
        ]},
        { name: 'clean', children: [
          { name: 'birds_cleaned.csv' },
          { name: 'environment_processed.csv' }
        ]}
      ]},
      { name: 'code', children: [
        { name: '01_clean_data.R' },
        { name: '02_process_environment.R' },
        { name: '03_analysis.R' }
      ]},
      { name: 'outputs', children: [
        { name: 'plots', children: [
          { name: 'species_trends.png' },
          { name: 'migration_map.pdf' }
        ]},
        { name: 'reports', children: [
          { name: 'analysis_summary.html' },
          { name: 'presentation_slides.pptx' }
        ]}
      ]},
      { name: 'README.md' },
      { name: 'LICENSE' }
    ]}
  ]" 
/>

</v-click>


---
layout: default
transition: fade
---

## Stage 3 — Document & Describe <Badge color="blue" text="F" /> <Badge color="red" text="R" />

<v-clicks>

- Data without context is **meaningless** — even to your future self.  
- Documentation makes research **transparent**, **reusable**, and **credible**.  
- Good metadata helps others (and you) find, trust, and reuse your data.  
- **Metadata** = *data about data* — the story behind your dataset.  

</v-clicks>

<br>

<v-click>

<Admonition type="warning" title="Remember">

If you can't understand your data next year, no one else will either.

</Admonition>

</v-click>
---
layout: default
transition: fade
---

## Metadata Has Layers 
It’s the story behind your data

<v-clicks>

- **Descriptive** — what the data is *(title, author, abstract)*  
- **Structural** — how files & variables connect *(folders, joins, formats)*  
- **Administrative** — rights & ownership *(license, version)*  
- **Provenance** — how, when, and where data was created  

</v-clicks>

<v-click>
<StickyNote
  color-scheme="custom-blue-light-scheme"
  style="position:absolute; right:80px; bottom:270px; width:220px; height:165px; transform:rotate(13deg);"
>
  “Good metadata answers: who, what, when, where, and how.”
</StickyNote>
</v-click>

---
layout: two-cols
transition: fade-up
---

## Start Simple: README.md 
Your first and most universal metadata file

::left::

<v-clicks>

- Explains your **project, data, and structure**  
- Lists **key files**, **authors**, and **license**  
- Helps others **understand and reuse** the project  
- Easy to update   

</v-clicks>

::right::

```markdown
# Project Overview
- Author: Steven Hill  
- Data folders: data/raw/, data/clean/  
- Scripts: code/01_clean_data.R, code/02_plots.R  
- License: CC-BY 4.0
```

---
class: text-[0.85rem]
transition: fade-up
---

## Example: Bird Migration Project 2025
# 

<div class="space-y-5 text-[0.85rem] leading-relaxed [&_h3]:text-lg [&_h4]:text-base [&_li]:text-[0.85rem] [&_li]:leading-relaxed [&_table]:text-[0.8rem]">

**Authors:** Steven Hill, University Ecology Lab  
**Contact:** steven.hill@uni-wuerzburg.de  
**License:** CC-BY 4.0  
**Last updated:** 2025-10-28

#### Project Overview
Long-term study of migratory bird populations across Northern Europe (2023–2025), combining GPS tracking data and local weather observations.

**Objectives**
- Assess changes in migration timing.
- Correlate movement with temperature and precipitation trends.

#### How to Reproduce
Requirements: R ≥4.3, packages *tidyverse*, *sf*, *ggplot2*

1. Clone repository
2. Run *code/01_clean_data.R*
3. Execute *code/02_analysis.R*
4. Review outputs in */outputs*


### Data Description
| Variable | Description | Unit |
|-----------|-------------|------|
| bird_id   | Unique bird identifier | integer |
| date      | Observation date | YYYY-MM-DD |
| temp_c    | Ambient temperature | °C |
| lat, lon  | Coordinates | decimal degrees |

### Citation
Hill, S. (2025). *Bird Migration Project 2025*. Zenodo. https://doi.org/10.5281/zenodo.1234567

</div>

---
transition: fade
---

## Your Documentation Toolkit  
Practical tools to make your data understandable

- **README.md** :Overview of your project — start here.
- **Data Dictionary**: Defines your variables, units, and codes.
- **License**: States reuse rights (e.g., CC-BY 4.0).
- **Metadata Schema**: Machine-readable documentation for interoperability.
  - [Darwin Core (DwC)](https://dwc.tdwg.org/): biodiversity & species data  
  - [Ecological Metadata Language (EML)](https://eml.ecoinformatics.org/): ecological & project-level metadata  
  - [ISO 19115](https://www.iso.org/standard/53798.html): geospatial & environmental datasets  

<v-click>
<StickyNote
  color-scheme="custom-blue-light-scheme"
  style="position:absolute; right:80px; bottom:270px; width:220px; height:165px; transform:rotate(13deg);"
>
  “For small projects, a clear README + data dictionary often covers most FAIR needs.”
</StickyNote>
</v-click>

---
layout: two-cols
transition: fade
---

## Stage 4 — Store & Backup <Badge color="orange" text="A" />

<v-clicks>

- Use **structured folders** and predictable paths.  
- Automate where possible — manual copies are forgotten.  
- Store sensitive data in **secure, access-controlled** environments.  
- Document where backups live in your README or DMP.  
- Keep **at least 3 copies** of your data

</v-clicks>

---
layout: center
transition: fade-up
---

##  The Golden Rule: 3–2–1 Backup  

<div class="grid grid-cols-3 gap-6 text-center text-lg mt-8">

<div class="bg-[#f8faf8] p-5 rounded-2xl shadow-md border border-[#e0e4e0]">
  <div class="text-5xl mb-2">3️⃣</div>
  <strong>Copies</strong><br>
  Original + 2 backups
</div>

<div class="bg-[#f8faf8] p-5 rounded-2xl shadow-md border border-[#e0e4e0]">
  <div class="text-5xl mb-2">2️⃣</div>
  <strong>Media Types</strong><br>
  Local + Cloud / External Drive
</div>

<div class="bg-[#f8faf8] p-5 rounded-2xl shadow-md border border-[#e0e4e0]">
  <div class="text-5xl mb-2">1️⃣</div>
  <strong>Off-site Copy</strong><br>
  Secure, geographically separate
</div>

</div>


---
layout: default
transition: fade-up
---

## Useful Tools for Backup & Storage 

<br>

<CustomTable
  :headers="['Category', 'Tools']"
  :rows="[
      ['<strong>Institutional Solution</strong>', 'Department Drive (L:), Personal Drive (J)'],
    ['<strong>Cloud & Sync</strong>', '<a href=&quot;https://www.microsoft.com/en-us/microsoft-365/onedrive&quot; target=&quot;_blank&quot;>OneDrive</a>, <a href=&quot;https://www.google.com/drive/&quot; target=&quot;_blank&quot;>Google Drive</a>, <a href=&quot;https://www.dropbox.com/&quot; target=&quot;_blank&quot;>Dropbox</a>, <a href=&quot;https://nextcloud.com/&quot; target=&quot;_blank&quot;>Nextcloud</a>, <a href=&quot;https://owncloud.com/&quot; target=&quot;_blank&quot;>OwnCloud</a>'],
    ['<strong>CLI & Automation</strong>', '<a href=&quot;https://rclone.org/&quot; target=&quot;_blank&quot;>rclone</a>, <a href=&quot;https://linux.die.net/man/1/rsync&quot; target=&quot;_blank&quot;>rsync</a>, <a href=&quot;https://duplicity.gitlab.io/duplicity-web/&quot; target=&quot;_blank&quot;>duplicity</a>, <a href=&quot;https://www.borgbackup.org/&quot; target=&quot;_blank&quot;>BorgBackup</a>'],
    ['<strong>Code & Small Data</strong>', '<a href=&quot;https://github.com/&quot; target=&quot;_blank&quot;>GitHub</a>, <a href=&quot;https://gitlab.com/&quot; target=&quot;_blank&quot;>GitLab</a>, <a href=&quot;https://bitbucket.org/&quot; target=&quot;_blank&quot;>Bitbucket</a>']
  ]"
  :striped="true"
  :bordered="true"
  headerBgColor="#6BA368"
  headerTextColor="#ffffff"
  :rowColors="{ odd: '#f8faf8', even: '#ffffff' }"
  rowHoverColor="#e8f4e8"
  fontSize="0.9rem"
  borderColor="#d0e0d0"
  :columnWidths="['25%', '75%']"
/>


---
layout: two-cols
transition: fade
---

## Stage 5 — Share & Publish <Badge color="blue" text="F" /> <Badge color="orange" text="A" /> <Badge color="red" text="R" />


<v-clicks>

- **Sharing = visibility** — others can build on your work.  
- **Publishing = preservation** — your dataset lives beyond your hard drive.  
- **Metadata & license = clarity** — define what others can do.  
- **Repository + DOI = credit** — make your data citable and discoverable.  

</v-clicks>
 
<v-click>
<StickyNote
  color-scheme="custom-green-light-scheme"
  style="position:absolute; bottom:70px; right:80px; width:280px; transform:rotate(1deg);"
>
  “A shared dataset is part of the scientific record — not just a backup.”
</StickyNote>
</v-click>

---
transition: fade-up
---

## Choosing a Repository   
Different homes for different kinds of data

<div class="grid grid-cols-3 gap-6 text-center text-base mt-10">

<div class="p-5 bg-[#f8faf8] rounded-2xl shadow-md border border-[#e2e8e2] hover:shadow-lg transition">
  <div class="text-lg font-semibold text-[#1f2937] mb-2">Domain Repositories</div>
  <p class="mt-2">
    e.g.
    <a href="https://www.gbif.org/" target="_blank" class="text-[#6BA368] hover:underline">GBIF</a>,
    <a href="https://www.pangaea.de/" target="_blank" class="text-[#6BA368] hover:underline">PANGAEA</a>
  </p>
  <p class="text-gray-600 mt-1 text-sm">Curated ecological data<br>Require metadata standards</p>
</div>

<div class="p-5 bg-[#f8faf8] rounded-2xl shadow-md border border-[#e2e8e2] hover:shadow-lg transition">
  <div class="text-lg font-semibold text-[#1f2937] mb-2">General Repositories</div>
  <p class="mt-2">
    e.g.
    <a href="https://zenodo.org/" target="_blank" class="text-[#6BA368] hover:underline">Zenodo</a>,
    <a href="https://figshare.com/" target="_blank" class="text-[#6BA368] hover:underline">Figshare</a>
  </p>
  <p class="text-gray-600 mt-1 text-sm">Flexible, assign DOIs, integrate with GitHub</p>
</div>

<div class="p-5 bg-[#f8faf8] rounded-2xl shadow-md border border-[#e2e8e2] hover:shadow-lg transition">
  <div class="text-lg font-semibold text-[#1f2937] mb-2">Institutional Repositories</div>
  <p class="mt-2">
    e.g.
    <a href="https://wuedata.uni-wuerzburg.de/" target="_blank" class="text-[#6BA368] hover:underline">WueData</a>
  </p>
  <p class="mt-1">University or funder portals</p>
  <p class="text-gray-600 mt-1 text-sm">Meet policy and data-retention requirements</p>
</div>

</div>

<v-click>
<div class="text-center mt-6">
  <a
    href="https://zenodo.org/record/10502574"
    target="_blank"
    class="inline-block text-[#2f855a] font-semibold hover:underline"
  >
    Open Example Dataset on Zenodo
  </a>
  <p class="mt-2 text-sm text-gray-600 italic">
    (Example: “Penguins dataset” — a teaching dataset by Allison Horst)
  </p>
</div>
</v-click>


---
layout: two-cols
transition: fade-up
---

## Stage 6 — Reuse & Integrate <Badge color="green" text="I" /> <Badge color="red" text="R" />


<v-clicks>

- Combine results from **different studies or years**  
- Re-analyze open data to **ask new questions**  
- Build **meta-analyses** or **machine-learning models**  
- Reuse **code modules and functions** across projects  
- Always **credit original authors** and follow licenses  

</v-clicks>

<v-click>
<Admonition type="success" title="Reuse Closes the Loop">
Reuse turns one project’s output into the next project’s input.
</Admonition>
</v-click>


---
layout: default
transition: fade
---

## How to Make Your Work Reusable 

<v-clicks>

- Use **open licenses**  
  - 🗂 Data → [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/)  
  - 💻 Code → [MIT](https://opensource.org/licenses/MIT) / [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.en.html)  
- Add a **CITATION.cff** or **CITATION.md** for credit  
- Tag **versions** and maintain a changelog  
- Prefer **open formats** (CSV, JSON, NetCDF)  
- Document **dependencies** (renv.lock, requirements.txt)  

</v-clicks>



---
layout: default
transition: fade-up
---

## Why Open Formats Matter  <Badge color="green" text="I" /> <Badge color="red" text="R" />

<v-clicks>

- **Open formats = accessible data** — anyone can open and use them, now or in ten years.  
- Proprietary formats (like .xlsx, .sav, .docx) may require specific software or licenses.  
- **Open standards** ensure interoperability and reuse across tools and time.  
- They support **automation**, **machine reading**, and **long-term archiving**.  
- Bonus: open formats make it easier to share, visualize, and publish reproducibly.  

</v-clicks>


---
layout: default
transition: fade-up
---

<v-click>
<CustomTable
  :headers="['Format', 'Why It’s Useful']"
  :rows="[
    ['<a href=&quot;https://tools.ietf.org/html/rfc4180&quot; target=&quot;_blank&quot;>CSV / TSV</a>', 'Simple tabular data that any tool can open'],
    ['<a href=&quot;https://www.json.org/json-en.html&quot; target=&quot;_blank&quot;>JSON</a>', 'Structured text for APIs and lightweight data exchange'],
    ['<a href=&quot;https://www.w3.org/XML/&quot; target=&quot;_blank&quot;>XML</a>', 'Hierarchical markup standard with rich metadata support'],
    ['<a href=&quot;https://www.unidata.ucar.edu/software/netcdf/&quot; target=&quot;_blank&quot;>NetCDF</a>', 'Array-oriented scientific data for gridded observations'],
    ['<a href=&quot;https://geojson.org/&quot; target=&quot;_blank&quot;>GeoJSON</a>', 'Geospatial geometries that play nicely with web maps']
  ]"
  :striped="true"
  :bordered="true"
  headerBgColor="#6BA368"
  headerTextColor="#ffffff"
  :rowColors="{ odd: '#f8faf8', even: '#ffffff' }"
  rowHoverColor="#e8f4e8"
  fontSize="0.9rem"
  borderColor="#d0e0d0"
  :columnWidths="['30%', '70%']"
/>
</v-click>

<v-click>
<StickyNote
  color-scheme="custom-red-light-scheme"
  style="position:absolute; right:80px; top:90px; width:200px; height:100px;transform:rotate(10deg);"
>
  “If you need special software to open it, it’s not really open.”
</StickyNote>
</v-click>

---
layout: default
transition: fade-up
---

## The Payoff of Being FAIR  

<v-clicks>

- **More citations** — datasets and code become citable outputs  
- **Easier collaboration** — anyone can understand your structure  
- **Interdisciplinary reuse** — ecological data + climate + genetics  
- **Time saved** — no more reinventing preprocessing steps  
- **Transparency and trust** — reviewers and peers can verify results  

</v-clicks>

<v-click>
<Admonition type="success" title="Key Message">
FAIR isn’t bureaucracy — it’s future-proofing your science.
</Admonition>
</v-click>


---
layout: section
transition: fade
---

# Act IV — Code & Workflow Management  
## Making Your Code FAIR and Reproducible

---
layout: default
transition: fade-up
---

## Why Manage Code Like Data 
<v-clicks>

- Your analysis *is* data — it tells the story of how results were created  
- Without code history, analyses can’t be verified or reproduced  
- Code changes are part of your project’s provenance  
- Good code management = transparency, collaboration, and credit  

</v-clicks>


---
layout: two-cols
ratio: "2:1"
transition: fade-up
---

::left::

## What is Git?

A Distributed Version Control System

Git is a **free and open-source tool** designed to help developers:

- **Track changes** in their files over time.
- **Collaborate** with others on the same project.
- **Experiment** with new ideas without fear of losing progress.

::right::

```mermaid {theme: 'base', scale: 0.7}
gitGraph TB:
    commit id: "version 0.0"
    commit id: "version 0.1"
    checkout main
    branch Steven
    commit id: "new feature"
    commit id: "documentation"
     branch Jane
    checkout Steven
    commit id: "fix code"
    checkout main
    merge Steven
    commit id: "version 0.2"
    checkout Jane
    commit id: "fix documentation"
    checkout main
    merge Jane id: "version 0.4.2"
```
---
transition: fade-up
---

## What is Git?

A Distributed Version Control System

Key Features of Git

1. **Version History**: Keep a detailed history of every change made to your files.
2. **Branching**: Create separate branches to work on new features or fixes.
3. **Merging**: Combine changes from different branches seamlessly.
4. **Distributed**: Work offline—Git stores the entire repository locally.
5. **Speed**: Perform operations like commits and branching quickly.

---
transition: fade-up
---

## GitHub

A Platform for Collaboration and Hosting

GitHub is a **web-based platform** built on top of Git. It provides tools for:

- **Hosting repositories**: Store your code and project files in the cloud.
- **Collaboration**: Work with others through pull requests, issues, and discussions.
- **Version control**: Track changes and manage your project history.
- **Automation**: Use GitHub Actions for CI/CD workflows.
- **Publishing**: Host websites and documentation with GitHub Pages.


---
transition: fade-up
---

## Git vs GitHub

Version control tool vs platform for collaboration


<CustomTable
  :headers="['', 'Git', 'GitHub']"
  :rows="[
    ['What is it?', 'A version control system', 'A platform for hosting Git repositories'],
    ['Runs where?', 'On your local machine', 'In the cloud (online)'],
    ['Purpose', 'Track changes in your files', 'Share and collaborate on Git projects'],
    ['Who uses it?', 'Solo users with Git installed', 'Teams and the broader community'],
    ['Analogy', 'Like saving a file with history', 'Like Google Drive for Git projects']
  ]"
  :striped="true"
  :bordered="true"
  fontSize="0.8rem"
  headerBgColor="#f5f5f5"
  headerTextColor="#000"
  :rowColors="{ odd: '#fff', even: '#f9f9f9' }"
  rowHoverColor="#e0e0e0"
/>





---
transition: fade-up
---

## Application in Ecology  

Practical ways GitHub powers open ecological research

<CustomTable :headers="['Research Challenge', 'How GitHub Helps']" :rows="[ ['Reproducibility', 'GitHub stores code, data, and history. Zenodo adds DOIs for citation.'], ['Project continuity', 'Version control tracks progress. GitHub Projects coordinate teams.'], ['Collaboration', 'Pull requests enable contributions. CI ensures reproducibility.'], ['Peer review', 'Issues and Discussions allow transparent feedback and debate.'], ['Publishing', 'Write in Markdown/LaTeX. GitHub Pages hosts websites or docs.'] ]" :striped="true" :bordered="true" fontSize="0.8rem" headerBgColor="#f5f5f5" headerTextColor="#000" :rowColors="{ odd: '#fff', even: '#f9f9f9' }" rowHoverColor="#e0e0e0" />

---
transition: fade-up
---

## Basic Concept

<div class="relative w-full h-[450px]">
  <!-- Working Directory (bottom) -->
  <RoughRectangle
    :x="350"
    :y="320"
    :width="180"
    :height="70"
    stroke="#2196F3"
    :strokeWidth="2"
    :roughness="1.5"
    fill="#E3F2FD"
    fillStyle="solid"
    text="📂 Working Directory"
    fontSize="13px"
    textColor="#1565C0"
  />

  <!-- Staging Area -->
  <RoughRectangle
    :x="350"
    :y="210"
    :width="180"
    :height="70"
    stroke="#FBC02D"
    :strokeWidth="2"
    :roughness="1.5"
    fill="#FFF9C4"
    fillStyle="solid"
    text="🗃️ Staging Area"
    fontSize="13px"
    textColor="#F57F17"
  />

  <!-- Local Repository -->
  <RoughRectangle
    :x="350"
    :y="100"
    :width="180"
    :height="70"
    stroke="#388E3C"
    :strokeWidth="2"
    :roughness="1.5"
    fill="#C8E6C9"
    fillStyle="solid"
    text="📦 Local Repository"
    fontSize="13px"
    textColor="#1B5E20"
  />

  <!-- Remote Repository (top) -->
  <RoughRectangle
    :x="350"
    :y="-10"
    :width="180"
    :height="70"
    stroke="#D32F2F"
    :strokeWidth="2"
    :roughness="1.5"
    fill="#FFCDD2"
    fillStyle="solid"
    text="🌐 Remote Repository"
    fontSize="13px"
    textColor="#B71C1C"
  />

  <!-- Arrow: WD -> Staging (up) -->
  <FancyArrow 
    from="(440, 320)" 
    to="(440, 280)" 
    color="#2196F3" 
    arc="0.3"
  />
  <div style="position:absolute; left:450px; top:290px; font-size:12px; color:#1565C0;">git add</div>

  <!-- Arrow: Staging -> Local (up) -->
  <FancyArrow 
    from="(440, 210)" 
    to="(440, 170)" 
    color="#FBC02D" 
    arc="0.3"
  />
  <div style="position:absolute; left:450px; top:180px; font-size:12px; color:#F57F17;">git commit</div>

  <!-- Arrow: Local -> Remote (up) -->
  <FancyArrow 
    from="(440, 100)" 
    to="(440, 60)" 
    color="#388E3C" 
    arc="0.3"
  />
  <div style="position:absolute; left:450px; top:70px; font-size:12px; color:#1B5E20;">git push</div>

  <!-- Arrow: Remote -> Local (down) -->
  <FancyArrow 
    from="(530, 20)" 
    to="(530, 120)" 
    color="#D32F2F" 
    arc="0.3"
  />
  <div style="position:absolute; left:550px; top:60px; font-size:12px; color:#B71C1C;">git fetch/pull</div>

  <!-- Arrow: Local -> WD (checkout - curved) -->
  <FancyArrow 
    from="(350, 155)" 
    to="(350, 335)" 
    color="#388E3C" 
    arc="-0.6"
  />
  <div style="position:absolute; left:220px; top:235px; font-size:12px; color:#1B5E20;">git checkout</div>
</div>

---
transition: fade-up
---

## Git Installation
#

Install git

- **Windows**: Download from [gitforwindows.org](https://gitforwindows.org)
- **macOS**: `brew install git`
- **Linux**: `sudo apt install git`

<div style="position: absolute; bottom: 80px; right: 90px; width: 280px;">
  <img src="/assets/Git-logo.svg.png" alt="Git Logo" style="width: 100%; height: auto; opacity: 0.9;" />
</div>

---
transition: fade-up
---

## Git Initialization
#

Set up your Git environment

```bash
# Step 1: Set your user info (only once)
git config --global user.name "Your Name"
git config --global user.email "you@example.com"

# Step 2: Initialize a new repository
git init my_first_project
cd my_first_project
```

---
transition: fade-up
---

## Git Add & Commit

Track and save your work

```bash
# Step 3: Create a file
echo "Hello Git" > README.md

# Step 4: Track the file
git add README.md

# Step 5: Save a snapshot
git commit -m "Initial commit"
```

---
transition: fade-up
---

## Sign-up GitHub
Connect your local repo to the cloud

Create a GitHub Account:

- If you don’t already have a GitHub account, [sign up here](https://github.com/signup).

- Once signed in, create your repository.

<div style="position: absolute; bottom: 80px; right: 90px; width: 280px;">
  <img src="/assets/github_PNG25.png" alt="Git Logo" style="width: 100%; height: auto; opacity: 0.9;" />
</div>

---
transition: fade-up
---

## Push to Github 

Connect your local repo to the cloud

```bash
# Add the remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/your-repo.git 

# Set the default branch
git branch -M main             

# Push your commits
git push -u origin main        
```

---
layout: default
transition: fade-up
---

## GitHub Desktop & GUI Tools

Prefer clicking to typing? No worries!

- [**GitHub Desktop**](https://desktop.github.com/) – beginner-friendly official GUI
- [**GitKraken**](https://www.gitkraken.com/) – sleek UI, lots of power
- [**VS Code**](https://code.visualstudio.com/) – Git integration built-in 
- [**RStudio**](https://posit.co/download/rstudio-desktop/) – Seamless Git integration for R projects
- [**Sourcetree**](https://www.sourcetreeapp.com/) – Visual Git client by Atlassian
- [**Tower**](https://www.git-tower.com/) – Intuitive Git client for macOS and Windows
- [**JupyterLab Git**](https://github.com/jupyterlab/jupyterlab-git) – Git extension for JupyterLab

---
layout: default
transition: fade-up
---

## Keep Code Reproducible <Badge color="green" text="I" /> <Badge color="red" text="R" />

<v-clicks>

- Record dependencies and versions  
- Use environment management tools:
  - **R:** [`renv`](https://rstudio.github.io/renv/)  
  - **Python:** [`requirements.txt`](https://pip.pypa.io/en/stable/user_guide/#requirements-files) or [`conda env export`](https://conda.io/projects/conda/en/latest/user-guide/tasks/manage-environments.html)  
  - **Containers:** [Docker](https://www.docker.com/), [Podman](https://podman.io/) for fully reproducible setups  
- Document your environment setup in the README  

</v-clicks>

<v-click>
<Admonition type="info" title="FAIR Focus">
Reproducible environments make code **Reusable** and **Interoperable** —  
they guarantee that analyses can be rebuilt exactly.
</Admonition>
</v-click>


---
layout: default
transition: fade-up
---

## Automate and Track Your Workflow <Badge color="green" text="I" /> <Badge color="red" text="R" />  

<v-clicks>

- Use **scripts and pipelines**, not manual clicks  
- Automate tasks to ensure reproducibility:
  - R: [`targets`](https://docs.ropensci.org/targets/)  
  - Python: [`Snakemake`](https://snakemake.readthedocs.io/), [`Make`](https://www.gnu.org/software/make/)  
- Store workflows in version control (GitHub repo)  
- Combine with RMarkdown / Quarto / Jupyter for literate reports  

</v-clicks>

<v-click>
<Admonition type="success" title="FAIR + Reproducibility">
Automation turns your research from a *one-time effort*  
into a *repeatable process* others can trust and build on.
</Admonition>
</v-click>

---
layout: section
transition: fade
---


# Act V — Wrap-Up and Outlook  
## From Good Intentions to Good Practice

---
layout: default
transition: fade-up
---

## Key Takeaways 
#

<v-clicks>

- Reproducibility starts with **good data and code habits**  

- **FAIR** principles guide every decision — from planning to publication  

- **Version control** connects data and code across time  

- **Automation and metadata** make science transparent  

- **Good management ≠ extra work** — it’s sustainable science  

</v-clicks>

<v-click>
<Admonition type="success" title="Golden Rule">
If someone else (or future you) can understand and rebuild your work,  
you’ve succeeded in data stewardship.
</Admonition>
</v-click>

---
layout: default
transition: fade
---
## Reflection 💭  
#

<v-clicks>

- What part of your own workflow could be more FAIR?  

- Which single habit will you start 
this month?  

- Who could you teach or mentor in better data practices?  

</v-clicks>

---
layout: center
transition: fade
---

## Thank you for your attention
#

Slides: [FAIR Workshop Repository](https://github.com/ecolab/fair-workshop)  

Contact: **steven.hill@uni-wuerzburg.de**





