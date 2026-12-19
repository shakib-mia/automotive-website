# Automotive Showroom Website

A bilingual (English & বাংলা) Next.js automotive showroom website for Bangladesh. All business details, inventory, and content are editable placeholders in JSON files — no database required.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: Locale-based routing (`/en/...`, `/bn/...`)
- **Data**: Local JSON files in `src/data/`
- **Icons**: Lucide React
- **Animation**: AOS (Animate On Scroll)

## Project Structure

```
src/
├── app/[locale]/                 # Pages by locale
│   ├── page.tsx                  # Home
│   ├── about/page.tsx            # About Us
│   ├── vehicles/
│   │   ├── page.tsx              # Vehicle Inventory
│   │   └── [slug]/page.tsx       # Vehicle Detail
│   ├── parts/
│   │   ├── page.tsx              # Parts Catalog
│   │   └── [slug]/page.tsx       # Part Detail
│   ├── services/page.tsx         # Services
│   ├── faq/page.tsx              # FAQ
│   ├── contact/page.tsx          # Contact
│   ├── terms/page.tsx            # Terms & Conditions
│   ├── privacy-policy/page.tsx   # Privacy Policy
│   ├── layout.tsx                # Root layout
│   ├── loading.tsx               # Loading UI
│   ├── error.tsx                 # Error UI
│   └── not-found.tsx             # 404 page
├── components/                   # React components
│   ├── home/HomeSections.tsx     # Home page sections
│   ├── vehicles/                 # Vehicle components
│   ├── parts/                    # Parts components
│   ├── services/                 # Service components
│   ├── faq/                      # FAQ components
│   ├── contact/                  # Contact components
│   ├── layout/                   # Header, Footer, Navigation
│   └── shared/                   # Shared UI components
├── lib/                          # Utilities & data access
│   ├── data.ts                   # Centralized data access
│   ├── locale.ts                 # i18n helpers
│   ├── format.ts                 # Number/price formatting
│   ├── seo.ts                    # Metadata generation
│   ├── vehicle-filters.ts        # Vehicle filter parsing
│   ├── part-filters.ts           # Part filter parsing
│   ├── params.ts                 # Route param resolution
│   ├── contact.ts                # Contact details
│   └── utils.ts                  # General utilities
├── data/                         # JSON content (en/ & bn/)
│   ├── config.json               # Site config
│   ├── vehicles.json             # Vehicle inventory
│   ├── parts.json                # Parts catalog
│   ├── en/                       # English content
│   └── bn/                       # Bangla content
└── types/index.ts                # TypeScript types
```

## Pages & Content

---

### 1. Home Page (`/`)

**Hero Section**
- Eyebrow: "Showroom Editorial"
- Title: "Find the car that fits the way you drive."
- Description: "Browse a curated inventory, compare vehicles side by side, and talk to us directly on WhatsApp. Clear information, no pressure."
- Primary CTA: "Browse vehicles" → `/vehicles`
- Secondary CTA: "Talk to us" → `/contact`
- Badges: Bilingual, Search & filter, Direct WhatsApp inquiry

**Featured Vehicles (01 — Featured)**
- Title: "Featured vehicles"
- Description: "A selection from our sample inventory. Listings are illustrative and not confirmed stock."
- Shows 4 featured vehicles from inventory

**Why Choose Us (02 — Why choose us)**
- Title: "A calmer way to buy a car"
- Description: "We built this showroom around clarity: honest information, easy comparison and a direct line to a real person."
- Items:
  - Clear information (eye icon)
  - Easy comparison (search icon)
  - Direct conversation (message-circle icon)
  - Paperwork guidance (file-text icon)

**Services Preview (03 — Services)**
- Title: "How we can help"
- Description: "Sample service offerings. Final services will be confirmed by the business."
- Shows 3 services

**Brands (04 — Brands)**
- Title: "Brands in our sample inventory"
- Description: "Pick a brand to see matching vehicles."
- Shows brand stats from inventory

**Trust Section (05 — The experience)**
- Title: "What to expect when you reach out"
- Description: "A simple, transparent process. This is how the experience is designed to work."
- Steps: Explore → Ask → Confirm → Decide
- Disclaimer: "This describes the intended experience. Business processes will be confirmed before launch."

**Promo/Editorial (06 — Editorial)**
- Title: "Spend less time searching, more time driving."
- Description: "Use the inventory filters to narrow by budget, year, fuel type and transmission, and share a link to your exact search with family."
- CTA: "Start with filters" → `/vehicles`
- Filter highlights: Price range, Manufacturing year, Fuel type & transmission, New/used/reconditioned

**FAQ Preview (07 — FAQ)**
- Title: "Common questions"
- Description: "Quick answers to what buyers ask most."
- Shows 4 FAQ items

**Parts Catalog Preview (08 — Parts Catalog)**
- Title: "Genuine auto parts"
- Description: "Browse a curated selection of genuine parts with verified shop locations. Every part includes shop name, address, and contact details."
- Shows 4 featured parts

**Contact CTA**
- Title: "Have a vehicle in mind?"
- Description: "Tell us what you are looking for and we will get back to you with confirmed details."
- Primary: "Contact us" → `/contact`
- Secondary: "Browse vehicles" → `/vehicles`

---

### 2. About Page (`/about`)

**Hero**
- Eyebrow: "About us"
- Title: "An automotive showroom built around clarity."
- Description: "Who we are, what we believe, and how we want every buyer to feel when they walk — or scroll — into our showroom."

**Introduction**
- Title: "Introduction"
- Paragraphs (placeholder):
  - "[Placeholder] Introduce the business here: who you are, the kinds of vehicles you work with and the customers you serve."
  - "[Placeholder] Add the real story of the showroom when it is available. This text is editable in src/data/en/about.json."
- Notice: "Placeholder content — replace with confirmed business information. No company history, awards or achievements are claimed here."

**Philosophy**
- Eyebrow: "Brand philosophy"
- Title: "Cars deserve honest presentation."
- Text: "Good design makes good information easy to see. We aim for clean listings, plain language and photography that lets the vehicle speak for itself."

**Mission & Vision**
- Mission: "To make finding and enquiring about a vehicle simple, transparent and respectful of the buyer's time. [Editable placeholder]"
- Vision: "To be a trusted automotive destination where information is clear and every conversation is direct. [Editable placeholder]"

**Core Values**
1. Transparency (scale icon) — Clear details and plain language, with sample content always labeled.
2. Respect (heart-handshake icon) — No pressure — buyers decide at their own pace.
3. Accuracy (badge-check icon) — Information is confirmed before it is presented as fact.
4. Craft (sparkles icon) — Care in presentation, from photography to page detail.

**Why Choose Us**
- A consistent, easy-to-compare vehicle layout
- Search and filters that work on the whole inventory
- Full support in English and বাংলা
- A direct WhatsApp line for questions

**Editorial Section**
- Caption: "Showroom imagery is illustrative stock photography."

**CTA**
- Title: "Let us know what you are looking for"
- Description: "Browse the inventory or send us a message — we are happy to help."
- Primary: "Browse vehicles" → `/vehicles`
- Secondary: "Contact us" → `/contact`

---

### 3. Vehicle Inventory (`/vehicles`)

**Page Header**
- Eyebrow: "Inventory"
- Title: "Browse our vehicle inventory"
- Description: "Search by brand or model, then narrow the list by price, year, fuel type, transmission and condition."
- Notice: "All vehicles shown are sample listings with illustrative prices, specifications and photos. They are not confirmed stock."

**Filters Available**
- Search by brand/model
- Brand filter
- Price range (৳)
- Manufacturing year range
- Fuel type: Petrol, Octane, Diesel, Hybrid, CNG, Electric
- Transmission: Automatic, Manual
- Condition: New, Used, Reconditioned
- Sort: Newest first, Price low to high, Price high to low

**Results Display**
- Shows count: "{count} vehicle(s) found"
- Active filter count badge
- Empty state with "Clear all filters" action

**Vehicle Cards Show**
- Brand, model, title
- Featured/Sample badges
- Price (৳)
- Year, mileage, engine (cc)
- Fuel type, transmission, condition labels
- Primary image

**Sample Vehicles (15 total)**

| ID | Brand | Model | Year | Price (৳) | Fuel | Transmission | Condition | Featured |
|----|-------|-------|------|-----------|------|--------------|-----------|----------|
| vehicle-001 | Toyota | Corolla Axio | 2021 | 2,750,000 | Petrol | Automatic | Used | ✓ |
| vehicle-002 | Honda | Civic | 2019 | 3,950,000 | Octane | Automatic | Used | |
| vehicle-003 | Honda | Vezel Hybrid | 2020 | 4,350,000 | Hybrid | Automatic | Reconditioned | ✓ |
| vehicle-004 | Toyota | Land Cruiser Prado | 2018 | 12,500,000 | Octane | Automatic | Used | ✓ |
| vehicle-005 | Mitsubishi | Outlander | 2022 | 6,900,000 | Petrol | Automatic | Used | |
| vehicle-006 | Nissan | X-Trail | 2019 | 4,800,000 | Petrol | Automatic | Used | |
| vehicle-007 | Toyota | Aqua | 2019 | 1,950,000 | Hybrid | Automatic | Reconditioned | |
| vehicle-008 | Suzuki | Swift | 2024 | 2,450,000 | Petrol | Automatic | New | ✓ |
| vehicle-009 | Kia | Picanto | 2022 | 1,850,000 | Petrol | Manual | Used | |
| vehicle-010 | Hyundai | Tucson | 2021 | 5,600,000 | Diesel | Automatic | Used | |
| vehicle-011 | Toyota | Hilux | 2022 | 7,200,000 | Diesel | Manual | Used | |
| vehicle-012 | Mercedes-Benz | E-Class | 2017 | 8,900,000 | Petrol | Automatic | Reconditioned | ✓ |
| vehicle-013 | Honda | Grace Hybrid | 2019 | 2,650,000 | Hybrid | Automatic | Reconditioned | |
| vehicle-014 | Mitsubishi | Pajero Sport | 2020 | 8,400,000 | Diesel | Automatic | Used | |
| vehicle-015 | Toyota | Corolla Cross | 2023 | 5,950,000 | Hybrid | Automatic | Used | ✓ |

---

### 4. Vehicle Detail (`/vehicles/[slug]`)

**Layout**
- Breadcrumbs: Home → Vehicles → Vehicle Title
- Header: Brand · Model, Featured badge, Title + Year
- Gallery: Multi-image carousel with thumbnails
- Specifications table (facts + technical specs + features)
- Inquiry panel (sticky on right)
- Related vehicles section

**Specifications Include**
- Manufacturing year, Model year
- Mileage, Engine capacity
- Fuel type, Transmission, Condition
- Exterior color, Body type
- Technical specs: Power, Drivetrain, Seats, Fuel economy
- Features list (ABS, Airbags, Reverse camera, etc.)

**Inquiry Panel**
- Price display
- "Interested in this vehicle?" form
- WhatsApp inquiry button
- Phone contact
- Sample notice (if applicable)

**WhatsApp Message Template**
> "Hello, I would like to ask about the {vehicle} ({year}), listed at {price}. Link: {url}"

---

### 5. Parts Catalog (`/parts`)

**Page Header**
- Eyebrow: "Parts Catalog"
- Title: "Browse genuine auto parts"
- Description: "Search by category, brand, or compatible vehicle. Every part includes shop details with location and address for easy purchase."
- Notice: "All parts shown are sample listings with illustrative prices and availability. They are not confirmed stock."

**Filters Available**
- Search by part name, brand, or vehicle
- Category: Engine, Transmission, Suspension, Brakes, Electrical, Body, Interior, Cooling, Exhaust, Steering
- Brand filter
- Price range (৳)
- Condition: New, Used, Reconditioned
- Sort: Newest first, Price low to high, Price high to low

**Parts Cards Show**
- Category, Brand, Title
- Featured/Sample badges
- Price (৳)
- Condition, Warranty, Stock labels
- Shop name & location

**Sample Parts (10 total)**

| ID | Title | Category | Brand | Price (৳) | Condition | Warranty | Stock | Featured |
|----|-------|----------|-------|-----------|-----------|----------|-------|----------|
| part-001 | Front Brake Pads - Toyota Corolla | Brakes | Toyota Genuine | 4,500 | New | 12 mo | 25 | ✓ |
| part-002 | Engine Air Filter - Honda Civic | Engine | Honda Genuine | 1,200 | New | 6 mo | 40 | ✓ |
| part-003 | Suspension Kit - Toyota Hilux | Suspension | KYB | 18,500 | New | 24 mo | 12 | |
| part-004 | Clutch Kit - Mitsubishi Pajero Sport | Transmission | Exedy | 12,800 | New | 18 mo | 8 | ✓ |
| part-005 | Radiator - Nissan X-Trail | Cooling | Denso | 8,900 | New | 12 mo | 15 | |
| part-006 | Headlight Assembly - Hyundai Tucson | Electrical | Hyundai Mobis | 15,600 | New | 12 mo | 10 | ✓ |
| part-007 | Rear Shock Absorber - Toyota Corolla | Suspension | KYB | 3,200 | New | 12 mo | 30 | |
| part-008 | Car Battery - Suzuki Swift | Electrical | Amaron | 5,500 | New | 36 mo | 20 | |
| part-009 | Front Brake Disc - Mercedes-Benz E-Class | Brakes | Brembo | 8,500 | New | 24 mo | 6 | ✓ |
| part-010 | Cabin Air Filter - Kia Picanto | Engine | Mann-Filter | 850 | New | 6 mo | 50 | |

---

### 6. Part Detail (`/parts/[slug]`)

**Layout**
- Breadcrumbs: Home → Parts → Part Title
- Header: Category · Brand, Featured badge, Title + Brand/Model, Price
- Gallery: Multi-image carousel
- Specifications table
- Inquiry panel with shop details
- Related parts section

**Specifications Include**
- Category, Brand, Model/Part number
- Compatible vehicles list
- Condition, Warranty, Stock
- Shop: Name, Location, Address, Phone, Email, WhatsApp, Hours, Rating
- Technical specs (varies by part)

**Inquiry Panel**
- Price display
- "Interested in this part?" form
- WhatsApp & Phone buttons to contact shop directly
- Shop information card

**WhatsApp Message Template**
> "Hello, I would like to ask about the {part} (Part #: {partNumber}), listed at {price}. Link: {url}"

---

### 7. Services Page (`/services`)

**Hero**
- Eyebrow: "Services"
- Title: "Support at every step of the journey."
- Description: "From choosing a vehicle to life after purchase, here is how we could help."
- Notice: "These are illustrative sample services and are not confirmed business offerings."

**Service Cards (6 services)**

1. **Vehicle Buying Assistance** (key-round icon)
   - Budget and needs discussion
   - Shortlist of suitable vehicles
   - Comparison of options

2. **Vehicle Selling Assistance** (handshake icon)
   - Listing guidance
   - Presentation tips
   - Enquiry handling

3. **Vehicle Inspection** (clipboard-check icon)
   - Exterior and interior check
   - Mechanical overview
   - Written summary

4. **Documentation Assistance** (file-text icon)
   - Document checklist
   - Process guidance
   - Questions answered

5. **Vehicle Consultation** (headset icon)
   - One-to-one conversation
   - Fuel type and body style advice
   - Ownership considerations

6. **After-Sales Support** (wrench icon)
   - Follow-up questions
   - Service guidance
   - Contact for assistance

**Process (How it works)**
1. Tell us what you need — Send a message or inquiry describing your situation.
2. We respond — A team member replies with next steps.
3. Move forward together — Proceed at your own pace with clear information.

**CTA**
- Title: "Not sure which service you need?"
- Description: "Tell us about your situation and we will point you in the right direction."
- Primary: "Contact us" → `/contact`
- Secondary: "Browse vehicles" → `/vehicles`

---

### 8. FAQ Page (`/faq`)

**Hero**
- Eyebrow: "FAQ"
- Title: "Frequently asked questions"
- Description: "Answers about browsing the inventory, getting in touch and using this website."

**Categories**

**Inventory**
- Q: Are the vehicles on this website real stock?
  A: No. The vehicles, prices, specifications and photos currently shown are sample content used to demonstrate the website. Real inventory will replace them once confirmed.
- Q: How do I find a specific vehicle?
  A: Open the Vehicles page and search by brand or model, then narrow results with price, year, fuel type, transmission and condition filters. You can also sort by newest or price.
- Q: Can I share my search with someone?
  A: Yes. Your filters are saved in the page address, so you can copy the link and send it to anyone.

**Inquiries & Buying**
- Q: How do I ask about a vehicle?
  A: Open the vehicle's page and use the inquiry or WhatsApp button. You can also use the Contact page to send a message.
- Q: How does the contact form work?
  A: The form prepares a message and opens WhatsApp so you can review and send it. Nothing is stored on this website.
- Q: Are prices final?
  A: Prices shown are sample values. Final prices, availability and terms will be confirmed directly by the business.

**This Website**
- Q: Can I use the site in Bangla?
  A: Yes. Use the language switcher in the header at any time. You will stay on the equivalent page and your choice is remembered.
- Q: Is my personal information stored?
  A: This website has no database, so it does not store the details you type into forms. Please read the Privacy Policy draft for more information.

**CTA**
- Title: "Still have a question?"
- Description: "Send us a message and we will get back to you."
- Primary: "Contact us" → `/contact`
- Secondary: "Browse vehicles" → `/vehicles`

---

### 9. Contact Page (`/contact`)

**Hero**
- Eyebrow: "Contact"
- Title: "Let's talk about your next car."
- Description: "Send a message and we will prepare it for WhatsApp. Business contact details below are placeholders until confirmed."

**Contact Form**
- Title: "Send an inquiry"
- Description: "Fill in the form and we will open WhatsApp with your message ready to send. Nothing is stored on this website."
- Fields: Full name, Phone number, Email address (optional), Subject, Message
- Submit: "Continue on WhatsApp" → Opens WhatsApp with pre-filled message
- Vehicle-specific subject when accessed from vehicle page: "Inquiry about {vehicle}"

**Contact Info (Placeholder)**
- Phone: [Phone number — to be added]
- Email: [Email address — to be added]
- Address: [Showroom address — to be added]
- Business hours: [Business hours — to be added]

**WhatsApp Direct**
- Title: "Prefer WhatsApp?"
- Description: "Message us directly for a quick conversation."
- Button: "Chat on WhatsApp"
- Default message: "Hello, I would like to know more about your vehicles."

**Map Section**
- Title: "Find us"
- Unavailable notice: "A map will appear here once the showroom's real address is confirmed and configured."
- Uses embed URL from config when available

---

### 10. Terms & Conditions (`/terms`)

**Draft Notice**: "Draft — pending business and legal review"

**Sections**
1. **Use of this website** — [Draft] Describe acceptable use of the website and any conditions of access.
2. **Sample content** — Vehicles, prices, specifications, services and photos currently shown are illustrative samples. They are not offers, confirmed stock or guarantees of availability.
3. **Pricing and availability** — [Draft] Explain how final prices, availability and payment terms are confirmed once real inventory is published.
4. **Inquiries** — Sending an inquiry does not create a purchase agreement. [Draft] Add the business's confirmed process for responding to inquiries.
5. **Intellectual property** — [Draft] State ownership of site content and any image credits once confirmed.
6. **Limitation of liability** — [Draft] To be written by the business with legal guidance.
7. **Changes to these terms** — [Draft] Explain how updates to these terms will be communicated.

**Last updated**: [date to be added on approval]

---

### 11. Privacy Policy (`/privacy-policy`)

**Draft Notice**: "Draft — pending business and legal review"

**Sections**
1. **Overview** — [Draft] Explain who operates this website and the purpose of this policy. Replace with the business's confirmed details.
2. **Information you provide** — The contact form on this website prepares a message that opens in WhatsApp. This website does not have a database and does not store form entries. [Draft] Describe how the business handles messages it receives through WhatsApp, phone or email once confirmed.
3. **Language preference** — This website saves your chosen language in a browser cookie so it can show the site in that language on your next visit.
4. **Third-party services** — [Draft] List any third-party services the business uses (for example, WhatsApp) and link to their policies once confirmed.
5. **Your choices** — [Draft] Explain how people can request information, corrections or deletion of data held by the business.
6. **Contact** — [Draft] Add the business's confirmed contact details for privacy questions.

**Last updated**: [date to be added on approval]

---

### 12. 404 Page (`/not-found`)

- Code: "404"
- Title: "This page could not be found"
- Description: "The page you are looking for may have moved, or the vehicle may no longer be listed. Head back home or browse the inventory."
- Actions: "Return home", "Browse vehicles"

---

### 13. Error Page

- Title: "Something went wrong"
- Description: "We could not load this page. Please try again, or return to the homepage."
- Action: "Try again"

---

### 14. Loading Page

- Title: "Loading…"

---

## Navigation

**Main Navigation (Header)**
- Home → `/`
- Vehicles → `/vehicles`
- Parts → `/parts`
- Services → `/services`
- About → `/about`
- FAQ → `/faq`
- Contact → `/contact`

**Footer Navigation**
- Vehicles, Parts, Services, About us, FAQ, Contact

**Legal Links (Footer)**
- Privacy Policy → `/privacy-policy`
- Terms & Conditions → `/terms`

**CTA Button**
- "Send inquiry" → `/contact`

---

## Configuration (`src/data/config.json`)

```json
{
  "defaultLocale": "en",
  "locales": ["en", "bn"],
  "siteUrl": "https://www.example.com",
  "logo": { "mark": "YB" },
  "contact": {
    "phone": "",
    "whatsappNumber": "",
    "email": "",
    "addressVerified": false,
    "mapEmbedUrl": ""
  },
  "social": [
    { "platform": "facebook", "label": "Facebook", "url": "" },
    { "platform": "instagram", "label": "Instagram", "url": "" },
    { "platform": "youtube", "label": "YouTube", "url": "" }
  ],
  "currency": { "code": "BDT", "symbol": "৳" },
  "ogImage": "https://images.pexels.com/photos/14696345/pexels-photo-14696345.jpeg?auto=compress&cs=tinysrgb&w=1600"
}
```

---

## Site Info (`src/data/en/site.json`)

- **Name**: "Your Brand Motors"
- **Tagline**: "Premium automotive showroom"
- **Description**: "A bilingual automotive showroom website for Bangladesh. Business name, contact details and inventory shown here are editable placeholders."
- **Address**: ["[Showroom address — to be added]", "[City, Bangladesh]"]
- **Hours**: [{"days": "[Days — to be added]", "time": "[Opening hours — to be added]"}]

**Footer**
- Blurb: "A premium automotive showroom experience. All business details on this site are placeholders until confirmed."
- Sample Notice: "Vehicles, prices and photos are sample content for demonstration and are not confirmed stock."
- Rights: "All rights reserved."

---

## Internationalization

**Supported Locales**: English (`en`), Bangla (`bn`)

**Language Switcher**
- Label: "Language"
- Options: "English", "বাংলা"
- Persists choice in cookie
- Stays on equivalent page when switching

**Bangla Content**
All JSON files in `src/data/bn/` mirror the English structure with translated content. Key translations include:
- Navigation labels
- Page content (home, about, vehicles, parts, services, FAQ, contact)
- UI strings (buttons, labels, messages)
- Legal documents (privacy, terms)
- Vehicle/part data (titles, descriptions, specifications)

---

## Development

### Commands
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Adding Content
1. **Vehicles**: Edit `src/data/vehicles.json` — add new vehicle record with unique slug
2. **Parts**: Edit `src/data/parts.json` — add new part record with unique slug
3. **Page Content**: Edit files in `src/data/en/` and `src/data/bn/`
4. **Site Config**: Edit `src/data/config.json` for contact, social, currency

### Key Files to Customize
- `src/data/config.json` — Contact info, WhatsApp, social links, site URL
- `src/data/en/site.json` & `src/data/bn/site.json` — Business name, address, hours, SEO
- `src/data/vehicles.json` — Vehicle inventory
- `src/data/parts.json` — Parts catalog
- `src/data/en/home.json` & `src/data/bn/home.json` — Home page sections
- `src/data/en/about.json` & `src/data/bn/about.json` — About page
- `src/data/en/services.json` & `src/data/bn/services.json` — Services
- `src/data/en/faq.json` & `src/data/bn/faq.json` — FAQ
- `src/data/en/contact.json` & `src/data/bn/contact.json` — Contact form & info
- `src/data/en/legal.json` & `src/data/bn/legal.json` — Privacy & Terms (draft)

---

## Deployment Notes

- All content is static JSON — no database needed
- Images use Pexels CDN (replace with your own for production)
- WhatsApp integration requires `config.json` contact.whatsappNumber
- Map embed requires `config.json` contact.mapEmbedUrl
- Legal pages are **drafts** — must be reviewed by business & legal before launch
- All prices in BDT (৳) — configurable in `config.json`
- Sample data flags (`sample: true`) appear on all listings — remove when adding real inventory

---

## License

Private project — all rights reserved.