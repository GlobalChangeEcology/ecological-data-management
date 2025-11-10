# 01_clean_data.R
library(dplyr)
library(readr)

raw <- read_csv("data/raw/bird_observations_raw.csv")

clean <- raw |>
  filter(!is.na(species)) |>
  filter(!grepl("sensor drift", notes)) |>
  mutate(date = as.Date(date),
         temperature_C = round(temperature_C, 1)) |>
  arrange(site, date)

write_csv(clean, "data/clean/bird_observations_clean.csv")
