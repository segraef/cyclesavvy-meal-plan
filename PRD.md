# Menstrual Cycle-Aware Meal Planning Tool

A personalized meal planning application that adapts nutrition recommendations to support women's health throughout their menstrual cycle phases.

**Experience Qualities**: 
1. **Empowering** - Makes complex nutritional science accessible and actionable for women's health
2. **Intuitive** - Seamlessly guides users through cycle-aware meal planning without overwhelming complexity  
3. **Supportive** - Provides gentle, science-based guidance that respects individual preferences and constraints

**Complexity Level**: Light Application (multiple features with basic state)
The app handles user preferences, cycle calculations, meal filtering, and grocery list generation while maintaining simplicity in user interactions.

## Essential Features

### User Onboarding
- **Functionality**: Collects menstrual cycle data, dietary preferences, allergies, budget, and cooking constraints
- **Purpose**: Personalizes meal recommendations to individual cycle patterns and lifestyle needs
- **Trigger**: First app visit or profile setup
- **Progression**: Welcome → Cycle Info → Dietary Preferences → Cooking Constraints → Budget → Review → Save
- **Success criteria**: Complete profile enables accurate meal plan generation

### Cycle Phase Calculation
- **Functionality**: Determines current menstrual cycle phase (Menstrual, Follicular, Ovulatory, Luteal) based on last period date
- **Purpose**: Enables phase-specific nutritional recommendations aligned with hormonal needs
- **Trigger**: App load or profile update
- **Progression**: Date input → Cycle length calculation → Phase determination → Nutritional focus display
- **Success criteria**: Accurate phase detection with appropriate nutritional guidance

### Meal Plan Generation
- **Functionality**: Creates weekly meal plans (breakfast, lunch, dinner) filtered by cycle phase, preferences, and constraints
- **Purpose**: Provides convenient, personalized meal planning that supports cycle health
- **Trigger**: Dashboard access or plan regeneration request
- **Progression**: Phase detection → Preference filtering → Meal selection → Weekly schedule creation → Display with options to regenerate
- **Success criteria**: Relevant, varied meals that match all user criteria and current cycle needs

### Grocery List Generation
- **Functionality**: Consolidates weekly meal ingredients into organized shopping list by store section
- **Purpose**: Streamlines grocery shopping with efficient organization and quantity calculations
- **Trigger**: Meal plan finalization or grocery list request
- **Progression**: Meal plan review → Ingredient extraction → Quantity consolidation → Store section grouping → Shopping list display
- **Success criteria**: Complete, organized list that eliminates duplicate shopping and covers all meal needs

### Store Integration Preview
- **Functionality**: Maps grocery items to major supermarket products with pricing (mock data for MVP)
- **Purpose**: Provides budget awareness and shopping convenience
- **Trigger**: Grocery list generation or price comparison request
- **Progression**: Grocery list creation → Product matching → Price display → Store comparison → Farmers market toggle
- **Success criteria**: Accurate product matching with helpful pricing insights and local market options

## Edge Case Handling
- **Irregular Cycles**: Default to 28-day cycle with manual override options
- **Missing Preferences**: Provide sensible defaults while encouraging profile completion
- **No Suitable Meals**: Expand criteria gradually and suggest profile updates
- **Invalid Dates**: Validate inputs with helpful error messages and date picker constraints
- **Budget Constraints**: Filter meals by cost and suggest budget-friendly alternatives

## Design Direction
The design should feel nurturing, clean, and scientifically credible - think wellness app meets meal planning with subtle feminine touches that avoid stereotypes. A minimal interface that prioritizes content clarity while incorporating gentle, natural visual elements.

## Color Selection
**Analogous (adjacent colors on color wheel)** - Using warm coral and soft sage greens to create a nurturing, natural feeling that evokes health and femininity without being overly pink.

- **Primary Color**: Warm coral (oklch(0.7 0.15 25)) - communicates warmth, health, and feminine energy
- **Secondary Colors**: Sage green (oklch(0.65 0.08 140)) for balance and natural wellness; soft cream (oklch(0.95 0.02 45)) for gentle backgrounds
- **Accent Color**: Deep coral (oklch(0.6 0.18 25)) for calls-to-action and important highlights
- **Foreground/Background Pairings**: 
  - Background (Cream #FAF9F7): Charcoal text (oklch(0.25 0.02 25)) - Ratio 12.1:1 ✓
  - Card (White #FFFFFF): Charcoal text (oklch(0.25 0.02 25)) - Ratio 15.8:1 ✓
  - Primary (Warm Coral): White text (oklch(1 0 0)) - Ratio 4.8:1 ✓
  - Secondary (Sage): Charcoal text (oklch(0.25 0.02 25)) - Ratio 6.2:1 ✓
  - Accent (Deep Coral): White text (oklch(1 0 0)) - Ratio 6.1:1 ✓

## Font Selection
Typography should convey approachability and scientific credibility - choosing Inter for its excellent readability and modern, friendly character that works well across devices.

- **Typographic Hierarchy**: 
  - H1 (Page Titles): Inter Bold/32px/tight letter spacing
  - H2 (Section Headers): Inter Semibold/24px/normal spacing
  - H3 (Subsections): Inter Medium/20px/normal spacing
  - Body (Main Content): Inter Regular/16px/relaxed line height
  - Caption (Helper Text): Inter Regular/14px/normal spacing
  - Button Text: Inter Medium/16px/normal spacing

## Animations
Subtle, health-focused animations that feel natural and supportive rather than flashy - emphasizing gentle transitions that mirror the cyclical nature of the app's purpose.

- **Purposeful Meaning**: Smooth transitions reflect the natural flow of menstrual cycles; gentle hover states encourage interaction; loading states use organic, wave-like motion
- **Hierarchy of Movement**: Phase transitions get subtle attention; meal card interactions provide satisfying feedback; grocery list updates flow smoothly

## Component Selection
- **Components**: Card components for meal displays, Form components for onboarding, Tabs for navigation between features, Badge components for dietary tags, Accordion for detailed ingredient lists, Button variants for different action types, Dialog for meal details
- **Customizations**: Custom cycle phase indicator with visual progress, specialized grocery list with section grouping, meal preference cards with visual dietary indicators
- **States**: Buttons show loading states during meal generation, form inputs provide real-time validation, meal cards highlight when selected, disabled states for unavailable options
- **Icon Selection**: Heart for favorites, Calendar for cycle tracking, ShoppingCart for grocery lists, Utensils for meals, Leaf for vegetarian options, Timer for cooking time
- **Spacing**: Consistent 4-space grid system using Tailwind's spacing (p-4, gap-4, m-4) with larger spacing (p-6, gap-6) for section separation
- **Mobile**: Stack-first design with collapsible navigation, touch-friendly buttons (min 44px), simplified meal cards on mobile, grocery list optimized for mobile shopping