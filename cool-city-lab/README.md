# Urban Heat Compass

Build a highly interactive, functional, premium frontend web application called:

URBANCOOLX

AI-Powered Urban Heat Intelligence & Mitigation Platform

========================================================

IMPORTANT — FRONTEND ONLY

========================================================

Build ONLY the frontend.

Use realistic mock data for now.

DO NOT build:

- backend

- database

- authentication

- real ML execution

- real Google Earth Engine connection

- server-side APIs

However, every interaction must actually work on the frontend using mock data.

The architecture must make it easy to replace mock data with:

- Google Earth Engine outputs

- GeoJSON

- GeoTIFF

- ML prediction API

- backend REST API

later.

========================================================

THE CORE EXPERIENCE

========================================================

The application should NOT behave like a static dashboard.

It should behave like an:

"INTERACTIVE AI CLIMATE COMMAND CENTER"

The user should be able to:

1. Explore Chennai on an interactive map

2. Change environmental layers

3. Click any location

4. See environmental indicators

5. Run an AI analysis

6. Understand WHY the location is hot

7. See predicted heat risk

8. Get mitigation recommendations

9. Change scenario sliders

10. See how interventions could affect heat

11. Compare actual vs predicted LST

12. Filter heat-risk zones

13. Explore environmental relationships

14. Navigate between research modules

15. Reset the entire dashboard

EVERY major button must perform an action.

Do NOT create fake buttons that do nothing.

========================================================

DESIGN

========================================================

NO DARK NAVY.

NO CYBERPUNK.

NO BLACK AI DASHBOARD.

NO GENERIC ADMIN PANEL.

Create a distinctive light "CLIMATE ATLAS" visual identity.

Think:

Google Earth

+

Climate Research Lab

+

Modern Urban Planning

+

AI

+

Editorial Data Visualization

Background:

Warm ivory #F7F5EF

Cards:

White #FFFFFF

Text:

Dark charcoal #26332F

Vegetation:

Forest green #2F6B4F

Sage:

#8FB89B

Water:

Turquoise #28A9A1

Moderate heat:

Amber #F4B942

High heat:

Orange #E98B4A

Extreme heat:

Coral/red #D94A45

AI:

Soft violet #8067B7

Use color semantically.

The dashboard should be bright, clean, colorful and extremely readable.

========================================================

TECH STACK

========================================================

React

TypeScript

Vite

Tailwind CSS

shadcn/ui

React Router

Recharts

Leaflet

React-Leaflet

Lucide React

Framer Motion

========================================================

MAIN APPLICATION STRUCTURE

========================================================

Create these routes:

/

 /heat-map

 /environment

 /prediction

 /risk

 /mitigation

 /methodology

All navigation must work.

Use smooth page transitions.

========================================================

LEFT NAVIGATION

========================================================

Create an elegant floating sidebar.

Logo:

🌿 URBANCOOLX

Subtitle:

Climate Intelligence

Navigation:

◉ Overview

◉ Heat Atlas

◉ Environmental Intelligence

◉ AI Prediction

◉ Heat Risk

◉ Mitigation

◉ Methodology

Active page:

soft sage background

Add:

"System Ready"

"Demo Dataset"

The sidebar must collapse.

On mobile:

convert it into a slide-out menu.

========================================================

TOP BAR

========================================================

Show:

URBANCOOLX

Study Area:

Chennai, Tamil Nadu

Data:

Landsat 8

Model:

Random Forest

Status:

● Ready

Add:

Search

Notifications

Theme toggle

Reset Dashboard

RESET DASHBOARD MUST ACTUALLY RESET:

- selected location

- map layer

- filters

- simulator sliders

- charts

- risk selection

========================================================

1. OVERVIEW PAGE

========================================================

Create an editorial hero.

Heading:

"Understanding Heat.

Predicting Risk.

Designing Cooler Cities."

Subtitle:

"Explore how vegetation, water and urban development shape surface temperature across Chennai."

Buttons:

[EXPLORE CHENNAI]

[RUN AI ANALYSIS]

Both buttons must work.

EXPLORE CHENNAI:

scrolls to map.

RUN AI ANALYSIS:

opens the AI analysis panel.

========================================================

INTERACTIVE KPI CARDS

========================================================

Create:

LST

34.7 °C

NDVI

0.42

NDWI

0.28

NDBI

0.51

R²

0.434

RMSE

1.727 °C

MAE

1.352 °C

Each card is clickable.

When clicked:

LST → opens Heat Map

NDVI → opens Environmental Intelligence

NDWI → opens Environmental Intelligence

NDBI → opens Environmental Intelligence

R² → opens AI Prediction

RMSE → opens AI Prediction

Animate numbers on page load.

========================================================

2. CHENNAI HEAT ATLAS

========================================================

THIS MUST BE THE MAIN WOW FEATURE.

Create a large interactive Leaflet map.

Center:

Chennai, India

Use OpenStreetMap.

Create realistic mock spatial points/polygons around Chennai.

========================================================

MAP LAYER CONTROL

========================================================

Create a custom floating layer switcher.

Buttons:

🌡 LST

🤖 Predicted LST

🌿 NDVI

💧 NDWI

🏙 NDBI

🔥 Heat Risk

When the user clicks a layer:

ACTUALLY CHANGE THE MAP VISUALIZATION.

Update:

- map colors

- legend

- title

- description

Example:

LST:

temperature visualization

NDVI:

green vegetation visualization

NDWI:

turquoise water visualization

NDBI:

orange built-up visualization

Heat Risk:

green → yellow → orange → red

========================================================

MAP INTERACTION

========================================================

When user clicks a location on the map:

Show an animated location panel.

Example:

CHENNAI CENTRAL

LST

36.2 °C

Predicted LST

35.8 °C

NDVI

0.21

NDWI

0.14

NDBI

0.71

Risk:

HIGH

Dominant Factor:

NDBI

Then show:

[RUN AI ANALYSIS]

========================================================

RUN AI ANALYSIS INTERACTION

========================================================

When clicked:

Show animated progress:

Analyzing location...

✓ Reading environmental indicators

✓ Comparing heat patterns

✓ Evaluating feature importance

✓ Calculating risk

✓ Generating recommendations

Then show result:

AI HEAT ASSESSMENT

"High built-up intensity is the dominant contributor to the predicted heat condition."

Risk:

HIGH

Confidence:

Demo model output

Then:

[VIEW RECOMMENDATIONS]

Clicking it opens mitigation recommendations.

========================================================

HOTSPOT MODE

========================================================

Add button:

"Find Hotspots"

When clicked:

1. Identify highest mock-LST locations

2. Zoom map to hotspot

3. Pulse those locations

4. Show:

"AI DETECTED 5 HIGH-RISK HOTSPOTS"

Allow:

[Next Hotspot]

to move between hotspots.

========================================================

3. COMPARE MODE

========================================================

Add map control:

COMPARE

When clicked, split map into:

ACTUAL LST

vs

PREDICTED LST

Allow the divider to move horizontally.

This should be a major WOW feature.

Add:

"Actual"

"Predicted"

labels.

========================================================

4. LOCATION EXPLORER

========================================================

Create searchable location dropdown.

Locations:

Chennai Central

Anna Nagar

Adyar

Velachery

Guindy

T. Nagar

Tambaram

Perambur

OMR

When user selects a location:

Automatically:

- move map to location

- open popup

- update KPI cards

- update charts

- update AI explanation

- update heat risk

- update recommendation

This must be a GLOBAL STATE change.

========================================================

5. ENVIRONMENTAL INTELLIGENCE

========================================================

Create:

"Why does Chennai heat up?"

Three major interactive cards:

NDVI

NDWI

NDBI

Each has:

large value

mini chart

description

relationship with LST

========================================================

NDVI INTERACTION

========================================================

When NDVI card is clicked:

Highlight NDVI layer on map.

Show:

Vegetation Density

0.42

Then:

"Vegetation generally contributes to surface cooling."

Show mini relationship chart:

NDVI ↑

LST ↓

========================================================

NDWI INTERACTION

========================================================

Clicking NDWI:

activate NDWI map layer.

Show:

Water & Moisture

0.28

Highlight water-related areas.

========================================================

NDBI INTERACTION

========================================================

Clicking NDBI:

activate NDBI map layer.

Show:

Built-up Intensity

0.51

Highlight high built-up zones.

========================================================

6. CORRELATION EXPLORER

========================================================

Create interactive correlation matrix.

Values:

NDVI:

1.00, -0.96, -0.81, -0.51

NDWI:

-0.96, 1.00, 0.70, 0.40

NDBI:

-0.81, 0.70, 1.00, 0.63

LST:

-0.51, 0.40, 0.63, 1.00

When user clicks a cell:

Open an insight card.

Example:

NDVI ↔ LST

Correlation:

-0.51

Interpretation:

"Moderate negative relationship."

Then automatically highlight the relevant environmental cards.

========================================================

7. AI PREDICTION PAGE

========================================================

Create:

"Explainable AI"

Model:

Random Forest Regression

Metrics:

Training:

179,803

Testing:

44,951

MAE:

1.352 °C

RMSE:

1.727 °C

R²:

0.434

========================================================

ACTUAL VS PREDICTED CHART

========================================================

Create interactive Recharts scatter plot.

Hover:

Actual:

35.8°C

Predicted:

36.1°C

Error:

0.3°C

Add:

[SHOW ERROR DISTRIBUTION]

Clicking opens an error visualization.

========================================================

8. FEATURE IMPORTANCE

========================================================

Create:

"Why is this area hot?"

NDBI

59.14%

NDWI

20.64%

NDVI

20.22%

Animated bars.

WHEN USER CLICKS NDBI:

Show:

"Built-up intensity is the dominant feature."

Then automatically:

- highlight NDBI card

- highlight NDBI layer

- show NDBI explanation

WHEN USER CLICKS NDVI:

Highlight vegetation.

WHEN USER CLICKS NDWI:

Highlight water.

This creates linked visual storytelling.

========================================================

9. HEAT RISK ENGINE

========================================================

Create:

"Urban Heat Risk Intelligence"

Categories:

LOW

MODERATE

HIGH

EXTREME

Create interactive donut chart.

Example demo data:

LOW 25%

MODERATE 35%

HIGH 28%

EXTREME 12%

When user clicks:

EXTREME

the map automatically:

- activates Heat Risk layer

- filters extreme zones

- zooms toward hotspot

- updates count

- displays recommendations

========================================================

10. RISK FILTER

========================================================

Add:

SHOW:

All

Low

Moderate

High

Extreme

When filter changes:

Update map

Update donut chart

Update location list

Update statistics

========================================================

11. MITIGATION ENGINE

========================================================

Create:

"From Prediction to Action"

Recommendations must change based on selected location.

Example:

IF NDBI > 0.6:

Show:

"Reduce heat-absorbing built surfaces."

Actions:

Cool roofs

Reflective pavement

Green roofs

Urban shade

IF NDVI < 0.3:

Show:

"Increase vegetation coverage."

Actions:

Tree planting

Urban parks

Green corridors

IF NDWI < 0.2:

Show:

"Improve water and moisture availability."

Actions:

Water-body restoration

Rainwater harvesting

Blue-green infrastructure

IF LST > 36:

Show:

"CRITICAL HEAT INTERVENTION"

Actions:

Shade corridors

Tree canopy

Cool surfaces

Heat shelters

========================================================

12. COOLER CITY SIMULATOR

========================================================

THIS IS THE SECOND MAJOR WOW FEATURE.

Title:

"What If We Make Chennai Cooler?"

Controls:

Vegetation Increase

0 → 50%

Water Coverage

0 → 30%

Built-up Heat Reduction

0 → 30%

As sliders move:

Calculate a simple illustrative frontend scenario.

Example formula:

Cooling effect =

vegetation × coefficient

+

water × coefficient

+

built-up reduction × coefficient

Display:

CURRENT

36.2°C

↓

SIMULATED

33.8°C

↓

COOLING POTENTIAL

-2.4°C

Animate the temperature gauge.

Change color dynamically:

red → orange → yellow → green

when simulated temperature decreases.

IMPORTANT:

Display:

"Illustrative scenario simulation — not a measured prediction."

========================================================

13. HEAT INTERVENTION PLANNER

========================================================

Create a small interactive planning tool.

User selects:

Problem:

High built-up intensity

Low vegetation

Low water

Extreme temperature

Then selects:

Intervention:

Tree plantation

Cool roofs

Water restoration

Reflective surfaces

Green corridors

Show:

Expected impact:

LOW

MEDIUM

HIGH

Priority:

LOW

MEDIUM

HIGH

CRITICAL

This is a frontend decision-support demonstration.

========================================================

14. METHODOLOGY PAGE

========================================================

Create an interactive research pipeline:

LANDSAT 8

↓

GOOGLE EARTH ENGINE

↓

PREPROCESSING

↓

NDVI / NDWI / NDBI

↓

LST

↓

TRAINING DATA

↓

RANDOM FOREST

↓

PREDICTION

↓

HEAT RISK

↓

MITIGATION

Every node is clickable.

When clicked:

open explanation.

Example:

NDVI

"Normalized Difference Vegetation Index used to estimate vegetation density."

========================================================

15. RESEARCH DASHBOARD MODE

========================================================

Add a toggle:

"Research Mode"

NORMAL MODE:

Beautiful visual dashboard.

RESEARCH MODE:

Show detailed:

- formulas

- correlation values

- model metrics

- sample counts

- feature importance

- methodology

- data information

This gives the project both:

WOW FACTOR

+

ACADEMIC DEPTH

========================================================

16. PRESENTATION MODE

========================================================

Add button:

"Presentation Mode"

When clicked:

Hide sidebar.

Expand dashboard.

Show:

Heat Map

KPIs

AI Explanation

Model Results

Use large readable components.

Add:

← Previous

Next →

so the user can present the project step-by-step.

Presentation flow:

1. Overview

2. Heat Map

3. Environmental Factors

4. AI Prediction

5. Why Area is Hot

6. Risk

7. Mitigation

8. Simulation

This must actually work.

========================================================

17. GLOBAL STATE

========================================================

Use React Context or Zustand for shared state.

Global state should include:

selectedLocation

activeMapLayer

riskFilter

heatMode

selectedFeature

simulationSettings

presentationMode

researchMode

Changing one should update relevant components.

Example:

Selecting Anna Nagar:

updates:

Map

KPIs

AI Explanation

Feature Importance

Risk

Recommendations

========================================================

18. RESET

========================================================

Create:

RESET DASHBOARD

Reset:

selected location

map layer

risk filter

feature selection

simulation sliders

presentation mode

research mode

Return to default Chennai overview.

========================================================

19. MOCK DATA

========================================================

Create separate data files.

mockLocations.ts

mockHeatData.ts

mockEnvironmentalData.ts

mockModelData.ts

mockRecommendations.ts

mockRiskData.ts

Never put all data directly inside components.

Create TypeScript interfaces.

========================================================

20. RESPONSIVE

========================================================

Desktop:

Premium dashboard.

Tablet:

2-column.

Mobile:

Single-column.

Map:

Fully interactive.

Sidebar:

Mobile drawer.

Charts:

Responsive.

Simulator:

Fully usable on touch screens.

========================================================

21. MICRO-INTERACTIONS

========================================================

Use Framer Motion for:

- page transitions

- card entrance

- KPI count-up

- hover

- AI analysis

- hotspot pulse

- slider transitions

- modal

- popup

- recommendation reveal

Do not overanimate.

Keep it professional.

========================================================

22. ACCESSIBILITY

========================================================

Use:

ARIA labels

Keyboard navigation

Focus states

Readable contrast

Text labels in addition to colors

Do not rely only on colors for:

Low

Moderate

High

Extreme

========================================================

FINAL EXPERIENCE

========================================================

The user should be able to perform this complete journey:

OPEN DASHBOARD

↓

See Chennai overview

↓

Click "Explore Chennai"

↓

Map opens

↓

Select "Heat Risk"

↓

Extreme hotspots appear

↓

Click a hotspot

↓

Location information appears

↓

Click "Run AI Analysis"

↓

AI analyzes the location

↓

Feature importance appears

↓

NDBI is identified as dominant

↓

Click NDBI

↓

NDBI layer becomes active

↓

Mitigation recommendations appear

↓

Open "What If We Make Chennai Cooler?"

↓

Increase vegetation slider

↓

Projected temperature changes

↓

Click "Research Mode"

↓

Detailed scientific metrics appear

↓

Click "Presentation Mode"

↓

Dashboard becomes presentation-ready

This complete journey must WORK.

========================================================

FINAL DESIGN PHILOSOPHY

========================================================

URBANCOOLX should NOT feel like:

"Here are some charts."

It should feel like:

"I am exploring a living digital model of Chennai's urban heat."

The dashboard should answer four questions:

1. WHERE IS THE HEAT?

→ Interactive Heat Atlas

2. WHY IS IT HOT?

→ NDVI / NDWI / NDBI + Explainable AI

3. WHAT WILL HAPPEN?

→ Random Forest prediction

4. WHAT CAN WE DO?

→ AI mitigation + Cooling Simulator

Make the application:

UNIQUE

INTERACTIVE

FUNCTIONAL

COLORFUL

CLEAR

SCIENTIFIC

PREMIUM

MEMORABLE

The user must be able to interact with almost every major visualization.

Do not create static decorative elements where an interactive component would be more useful.

Build a polished production-quality FRONTEND prototype.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://cool-city-lab.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/abaafe54-3a57-494e-853a-f680ed71ce0f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
