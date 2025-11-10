# 03_analysis.R
clean <- read.csv("data/clean/bird_observations_clean.csv")
summary(clean$temperature_C)
tapply(clean$temperature_C, clean$species, mean)
