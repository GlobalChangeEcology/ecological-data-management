# Act V — The Case Study  
## FAIR Data and Code in Action


---
layout: two-cols
transition: fade
---

# Step 1: Make It FAIR 🌍  

<v-clicks>

- **Plan & Design:** Created a simple DMP using [DMPonline](https://dmponline.dcc.ac.uk/)  
- **Collect & Process:** Organized raw vs. clean data, scripted cleaning steps  
- **Document:** Added `README.md`, metadata (EML), and a `CHANGELOG.md`  
- **Store & Backup:** Automated daily `rclone` sync to institutional cloud  
- **Publish:** Deposited cleaned data and code on [Zenodo](https://zenodo.org/) (DOI: 10.5281/zenodo.1234567)  

</v-clicks>

<v-click>
<Admonition type="success" title="FAIR Focus">
Each stage improved one FAIR dimension — now the project is traceable, open, and reusable.
</Admonition>
</v-click>


---
layout: two-cols
transition: fade
---

## Example 1 — Mini DMP
### Mini Data Management Plan (DMP)

```markdown
**Project:** Bird Observation Demo  
**PI:** Steven Hill  
**Data Types:** CSV tables (bird sightings, temperature logs)  
**File Formats:** CSV, PNG, R scripts, Markdown  
**Storage:** Institutional drive + daily rclone backup  
**Documentation:** README.md + data dictionary  
**Sharing:** Zenodo (CC-BY 4.0) after publication  
**Responsibility:** Steven Hill manages data; team ensures metadata completeness
```


<StickyNote
  color-scheme="custom-green-light-scheme"
  style="position:absolute; right:80px; bottom:70px; width:220px; height:165px; transform:rotate(2deg);"
>
“Even a one-page DMP can prevent months of confusion.”
</StickyNote>
---
layout: two-cols
transition: fade-up
---
## Example 2 — Folder Structure 📁  
### A tidy, FAIR-ready project layout
::left::
<FolderTree :data="[
  { name: 'bird_demo', children: [
    { name: 'data', children: [
      { name: 'raw', children: [
        { name: 'bird_observations_raw.csv' },
        { name: 'environment_raw.csv' }
      ]},
      { name: 'clean', children: [
        { name: 'bird_observations_clean.csv' },
        { name: 'environment_processed.csv' }
      ]}
    ]},
    { name: 'code', children: [
      { name: '01_clean_data.R' },
      { name: '02_summary_plots.R' },
      { name: '03_analysis.R' }
    ]},
    { name: 'outputs', children: [
      { name: 'plots', children: [
        { name: 'species_trends.png' },
        { name: 'migration_map.pdf' }
      ]},
      { name: 'reports', children: [
        { name: 'summary.html' },
        { name: 'presentation_slides.pptx' }
      ]}
    ]},
    { name: 'metadata', children: [
      { name: 'README.md' },
      { name: 'data_dictionary.csv' }
    ]},
    { name: 'LICENSE' }
  ]}
]" />
::right::
<v-clicks>
- `data/raw/` → **original, untouched** data  
- `data/clean/` → processed and validated datasets  
- `code/` → numbered scripts for reproducibility  
- `outputs/` → plots and reports generated from code  
- `metadata/` → documentation & variable definitions  
- `LICENSE` → defines reuse rights (CC-BY 4.0)  
</v-clicks>
<v-click>
<StickyNote
  color-scheme="custom-blue-light-scheme"
  style="position:absolute; right:80px; bottom:60px; width:220px; height:165px; transform:rotate(1deg);"
>
  “Let the folder speak for the project — structure is self-documentation.”
</StickyNote>
</v-click>

---
layout: two-cols
transition: fade-up
---

## Example 3 — README.md

### Bird Observation Demo

**Description:** Training example for FAIR and reproducible workflows.  
**Authors:** Steven Hill, University Ecology Lab  
**License:** CC-BY 4.0  
**Last updated:** 2025-10-29  

## Structure
- `data/raw/` – original sensor data  
- `data/clean/` – cleaned data ready for analysis  
- `code/` – R scripts used in analysis  
- `outputs/` – figures and summary reports  
- `metadata/` – documentation and variable definitions  

## Reproduce
1. Run `code/01_clean_data.R`  
2. Run `code/02_summary_plots.R`  

## Contact
steven.hill@uni-wuerzburg.de
<StickyNote
  color-scheme="custom-green-light-scheme"
  style="position:absolute; right:80px; bottom:70px; width:220px; height:165px; transform:rotate(2deg);"
>
“A great README is your project’s welcome sign.”
</StickyNote>
---
layout: two-cols
transition: fade-up
---
## Example 4 — Data Dictionary
```markdown
variable,description,unit,example
id,Unique observation ID,integer,1
species,Bird species observed,text,Parus major
date,Date of observation,YYYY-MM-DD,2025-03-15
observer,Person collecting data,text,Ana
site,Sampling site,text,SiteA
temperature_C,Air temperature at site,°C,10.2
```
<StickyNote
  color-scheme="custom-yellow-light-scheme"
  style="position:absolute; right:80px; bottom:70px; width:220px; height:165px; transform:rotate(1deg);"
>
  <p>"Good metadata explains your columns — no guesswork required."</p>
</StickyNote>

---
layout: two-cols
---

<StickyNote
  color-scheme="custom-yellow-light-scheme"
  style="position:absolute; right:80px; bottom:70px; width:220px; height:165px; transform:rotate(1deg);"
>
“Good metadata explains your columns — no guesswork required.”
</StickyNote>

---
layout: two-cols
transition: fade-up
---

## Example 5 — Cleaning Script
```r
# 01_clean_data.R
library(dplyr)
library(readr)
raw <- read_csv("data/raw/bird_observations_raw.csv")
clean <- raw |>
  filter(!is.na(species)) |>               # remove missing species
  filter(!grepl("sensor drift", notes)) |> # drop bad readings
  mutate(date = as.Date(date),
         temperature_C = round(temperature_C, 1)) |>
  arrange(site, date)
write_csv(clean, "data/clean/bird_observations_clean.csv")
```
<StickyNote
  color-scheme="custom-pink-light-scheme"
  style="position:absolute; right:80px; bottom:70px; width:220px; height:165px; transform:rotate(1deg);"
>
“Keep your cleaning steps scripted — no mystery clicks in Excel.”
</StickyNote>

---
layout: two-cols
transition: fade-up
---

# Example 6 — Repository Record

```markdown
**Title:** Bird Observation Demo  
**Authors:** Steven Hill  
**DOI:** 10.5281/zenodo.1234567  
**License:** CC-BY 4.0  
**Description:** Example dataset and code for FAIR data management training.  
**Files:**  
- data/clean/bird_observations_clean.csv  
- code/01_clean_data.R  
- metadata/README.md  
**Link:** https://zenodo.org/record/1234567
```
---
layout: two-cols
transition: fade-up
---

## Example 8 — Version Control with GitHub  
### Track every change, link code + data + docs
::left::
<v-clicks>
- Initialize a Git repository inside your project  
```bash
  git init
  git add .
  git commit -m "Initial FAIR structure"
```
Create a remote repo on GitHub / GitLab / Bitbucket
bash
```bash
git remote add origin https://github.com/yourname/bird_demo.git
git push -u origin main
```
Use clear commit messages
✅ Add cleaned data and plots
✅ Update README with new variable definitions
</v-clicks>
::right::
<StickyNote
  color-scheme="custom-blue-light-scheme"
  style="position:absolute; right:80px; bottom:60px; width:270px; transform:rotate(1deg);"
>
“Git turns your folder into a time machine — every edit, forever traceable.”
</StickyNote>

---
layout: two-cols
transition: fade
---

## Example 9 — Automated Storage & Backup 
### Keep your work safe and recoverable

::left::

<v-clicks>
- **3-2-1 Backup Rule**
  - 3 copies of your data  
  - 2 different media (e.g. local + cloud)  
  - 1 off-site or institutional copy  
- **Automation Tools**
  - 🧰 [`rclone`](https://rclone.org/) — sync folders to cloud services  
  - ⚙️ `cron` / Windows Task Scheduler — schedule daily backups  
  - ☁️ Institutional drives (Nextcloud, OwnCloud, S3 bucket)
- **Example command**

</v-clicks>

```bash
  rclone sync ~/Projects/bird_demo \
    remote:/backups/bird_demo \
    --checksum --progress
```
---
layout: default
transition: fade
---

## Optional Stretch  
### Combine Data, Code, and Text in a Reproducible Report

<v-clicks>
- Use **[Quarto](https://quarto.org)** or **RMarkdown** to connect:  
  🧮 *data*, 💻 *code*, and 📝 *narrative*.  
- Produces a report that updates automatically when data change.  
- Encourages transparency, sharing, and long-term reuse.  
- Example command:

```bash
  quarto render reports/summary.qmd
or
rmarkdown::render("reports/summary.Rmd")
```
</v-clicks>
<v-click> 
<StickyNote color-scheme="custom-green-light-scheme" style="position:absolute; right:80px; bottom:70px; width:220px; height:165px; transform:rotate(2deg);" >
“Reproducible reports turn your analysis into a living document.”
 </StickyNote> 
 </v-click> 

---
title: "Bird Observation Summary"
author: "Steven Hill"
date: "2025-10-29"
format: html
execute:
  echo: true
  warning: false
---

```r
library(tidyverse)
clean <- read_csv("../data/clean/bird_observations_clean.csv")
summary(clean)
```

```r
ggplot(clean, aes(x = date, y = temperature_C, color = species)) +
geom_line(size = 1.2) +
theme_minimal() +
labs(title = "Temperature Observations by Species",
x = "Date", y = "Temperature (°C)")
```

💡 Save this in `bird_demo/reports/summary.qmd`, and run:

```bash
quarto render reports/summary.qmd
```

---
title: "Bird Observation Summary"
output: html_document
---

```r
library(tidyverse)
clean <- read_csv("../data/clean/bird_observations_clean.csv")
summary(clean)
ggplot(clean, aes(x = date, y = temperature_C, color = species)) +
geom_line(size = 1.2) +
theme_minimal()
```

---
layout: section
transition: fade
---

## From Chaos to Clarity 🌈  

| Before | After |
|--------|-------|
| Disorganized folders | Structured FAIR directory |
| No backups | Automated 3–2–1 strategy |
| Missing metadata | README + EML + DOI |
| Code edits lost | Git version control |
| Anxiety 😬 | Confidence 😎 |

<v-click>
<Admonition type="success" title="Lesson Learned">
FAIR + Reproducibility = Sustainable Science.  
Good management isn’t extra work — it’s good research.
</Admonition>
</v-click>

---
layout: section
transition: fade
---