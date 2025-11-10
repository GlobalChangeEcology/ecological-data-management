# 02_summary_plots.R
library(ggplot2)
clean <- read.csv("data/clean/bird_observations_clean.csv")

ggplot(clean, aes(x = date, y = temperature_C, color = species)) +
  geom_line() +
  theme_minimal() +
  labs(title = "Temperature Observations by Species",
       x = "Date", y = "Temperature (°C)")
ggsave("outputs/plots/species_trends.png", width = 6, height = 4)
