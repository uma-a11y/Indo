/**
 * Seeds sample Materials, Collections and Applied Looks so the site has
 * something to render on first run. Documents are created WITHOUT images
 * (the site falls back to an abstract stone placeholder automatically) —
 * open Studio afterward and upload real product photography, which will
 * also clear the "images is required" validation warning on each item.
 *
 * Usage:
 *   1. Create a token with "Editor" permissions at
 *      https://www.sanity.io/manage → your project → API → Tokens
 *   2. Add it to .env.local as SANITY_API_WRITE_TOKEN
 *   3. npm run seed
 */
import "dotenv/config";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET in .env.local"
  );
}
if (!token) {
  throw new Error(
    "Missing SANITY_API_WRITE_TOKEN in .env.local — create an Editor token in sanity.io/manage first."
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-06-01",
  token,
  useCdn: false,
});

const collections = [
  {
    _id: "collection.calacatta-line",
    _type: "collection" as const,
    name: "IQ Quartz — Calacatta Line",
    slug: { _type: "slug" as const, current: "iq-quartz-calacatta-line" },
    brand: "IQ Quartz",
    description:
      "Bright whites with soft, flowing veining — inspired by the marble quarries of Northern Italy.",
    featured: true,
    order: 1,
  },
  {
    _id: "collection.statuario-line",
    _type: "collection" as const,
    name: "IQ Quartz — Statuario Line",
    slug: { _type: "slug" as const, current: "iq-quartz-statuario-line" },
    brand: "IQ Quartz",
    description:
      "Bold, dramatic veining on a crisp white base for statement countertops and islands.",
    featured: true,
    order: 2,
  },
];

interface MaterialSeed {
  _type: "material";
  name: string;
  slug: { _type: "slug"; current: string };
  category: string;
  collection?: { _type: "reference"; _ref: string };
  colorFamily: string;
  origin: string;
  finishes: string[];
  thickness: string[];
  availability: string;
  description: string;
  featured: boolean;
  order: number;
}

const materials: MaterialSeed[] = [
  // IQ Quartz — Calacatta Line
  {
    _type: "material" as const,
    name: "Calacatta Serene",
    slug: { _type: "slug" as const, current: "calacatta-serene" },
    category: "quartz",
    collection: { _type: "reference" as const, _ref: "collection.calacatta-line" },
    colorFamily: "White",
    origin: "India",
    finishes: ["Polished"],
    thickness: ["2cm", "3cm"],
    availability: "In Stock",
    description: "A soft white base with fine gold-grey veining.",
    featured: true,
    order: 1,
  },
  {
    _type: "material" as const,
    name: "Calacatta Gold",
    slug: { _type: "slug" as const, current: "calacatta-gold" },
    category: "quartz",
    collection: { _type: "reference" as const, _ref: "collection.calacatta-line" },
    colorFamily: "White",
    origin: "India",
    finishes: ["Polished", "Honed"],
    thickness: ["2cm", "3cm"],
    availability: "In Stock",
    description: "Warm gold veining across a bright white field.",
    featured: true,
    order: 2,
  },
  // IQ Quartz — Statuario Line
  {
    _type: "material" as const,
    name: "Statuario Bold",
    slug: { _type: "slug" as const, current: "statuario-bold" },
    category: "quartz",
    collection: { _type: "reference" as const, _ref: "collection.statuario-line" },
    colorFamily: "White",
    origin: "India",
    finishes: ["Polished"],
    thickness: ["2cm", "3cm"],
    availability: "In Stock",
    description: "Dramatic, wide veining for statement islands.",
    featured: true,
    order: 3,
  },
  {
    _type: "material" as const,
    name: "Statuario Grey",
    slug: { _type: "slug" as const, current: "statuario-grey" },
    category: "quartz",
    collection: { _type: "reference" as const, _ref: "collection.statuario-line" },
    colorFamily: "Grey",
    origin: "India",
    finishes: ["Polished", "Honed"],
    thickness: ["2cm", "3cm"],
    availability: "Limited Availability",
    description: "Cool grey veining on a soft white base.",
    featured: false,
    order: 4,
  },
  // Unassigned IQ Quartz colors
  {
    _type: "material" as const,
    name: "Pure Black",
    slug: { _type: "slug" as const, current: "pure-black" },
    category: "quartz",
    colorFamily: "Black",
    origin: "India",
    finishes: ["Polished", "Leathered"],
    thickness: ["2cm", "3cm"],
    availability: "In Stock",
    description: "Solid, deep black with a consistent matrix.",
    featured: false,
    order: 5,
  },
  {
    _type: "material" as const,
    name: "Concrete Grey",
    slug: { _type: "slug" as const, current: "concrete-grey" },
    category: "quartz",
    colorFamily: "Grey",
    origin: "India",
    finishes: ["Honed", "Brushed"],
    thickness: ["2cm", "3cm"],
    availability: "In Stock",
    description: "An industrial, concrete-look surface with subtle texture.",
    featured: false,
    order: 6,
  },
  // Granite
  {
    _type: "material" as const,
    name: "Black Galaxy",
    slug: { _type: "slug" as const, current: "black-galaxy" },
    category: "granite",
    colorFamily: "Black",
    origin: "India",
    finishes: ["Polished"],
    thickness: ["2cm", "3cm"],
    availability: "In Stock",
    description: "Deep black granite flecked with gold and copper minerals.",
    featured: false,
    order: 1,
  },
  {
    _type: "material" as const,
    name: "Giallo Ornamental",
    slug: { _type: "slug" as const, current: "giallo-ornamental" },
    category: "granite",
    colorFamily: "Gold",
    origin: "Brazil",
    finishes: ["Polished"],
    thickness: ["2cm", "3cm"],
    availability: "In Stock",
    description: "Warm gold and cream tones with soft grey veining.",
    featured: false,
    order: 2,
  },
  // Marble
  {
    _type: "material" as const,
    name: "Carrara Classico",
    slug: { _type: "slug" as const, current: "carrara-classico" },
    category: "marble",
    colorFamily: "White",
    origin: "Italy",
    finishes: ["Polished", "Honed"],
    thickness: ["2cm", "3cm"],
    availability: "Special Order",
    description: "Classic soft grey veining on a white-grey base.",
    featured: false,
    order: 1,
  },
  // Quartzite
  {
    _type: "material" as const,
    name: "Taj Mahal",
    slug: { _type: "slug" as const, current: "taj-mahal-quartzite" },
    category: "quartzite",
    colorFamily: "Beige",
    origin: "Brazil",
    finishes: ["Polished", "Honed"],
    thickness: ["2cm", "3cm"],
    availability: "Limited Availability",
    description: "Warm, creamy beige with soft linen-like movement.",
    featured: false,
    order: 1,
  },
];

interface AppliedLookSeed {
  _type: "appliedLook";
  title: string;
  applicationType: string;
  roomType: string;
  materialSlug: string;
  featured: boolean;
  order: number;
}

const appliedLooks: AppliedLookSeed[] = [
  {
    _type: "appliedLook" as const,
    title: "Calacatta Serene Kitchen Island",
    applicationType: "Kitchen Island",
    roomType: "Kitchen",
    materialSlug: "calacatta-serene",
    featured: true,
    order: 1,
  },
  {
    _type: "appliedLook" as const,
    title: "Calacatta Serene Countertop",
    applicationType: "Countertop",
    roomType: "Kitchen",
    materialSlug: "calacatta-serene",
    featured: false,
    order: 2,
  },
  {
    _type: "appliedLook" as const,
    title: "Statuario Bold Waterfall Island",
    applicationType: "Kitchen Island",
    roomType: "Kitchen",
    materialSlug: "statuario-bold",
    featured: true,
    order: 3,
  },
  {
    _type: "appliedLook" as const,
    title: "Pure Black Vanity",
    applicationType: "Vanity",
    roomType: "Bathroom",
    materialSlug: "pure-black",
    featured: true,
    order: 4,
  },
  {
    _type: "appliedLook" as const,
    title: "Taj Mahal Flooring",
    applicationType: "Flooring",
    roomType: "Living Space",
    materialSlug: "taj-mahal-quartzite",
    featured: true,
    order: 5,
  },
  {
    _type: "appliedLook" as const,
    title: "Concrete Grey Feature Wall",
    applicationType: "Feature Wall",
    roomType: "Living Space",
    materialSlug: "concrete-grey",
    featured: true,
    order: 6,
  },
];

const jobOpenings = [
  {
    _id: "jobOpening.warehouse-associate",
    _type: "jobOpening" as const,
    title: "Warehouse Associate",
    slug: { _type: "slug" as const, current: "warehouse-associate" },
    department: "Warehouse & Operations",
    location: "Kearny, NJ",
    employmentType: "Full-time",
    summary:
      "Handle and stage slabs in our 88,000 sq. ft. warehouse, supporting daily fabricator orders and deliveries.",
    details:
      "Responsibilities:\n- Safely move, stage and organize stone slabs\n- Pick and prepare orders for pickup and delivery\n- Maintain accurate inventory records\n- Operate warehouse equipment (forklift experience a plus)\n\nRequirements:\n- Ability to lift and move heavy materials safely\n- Reliable, detail-oriented, team player\n- Forklift certification preferred but not required",
    active: true,
    order: 1,
  },
  {
    _id: "jobOpening.trade-account-manager",
    _type: "jobOpening" as const,
    title: "Trade Account Manager",
    slug: { _type: "slug" as const, current: "trade-account-manager" },
    department: "Sales & Trade Accounts",
    location: "Kearny, NJ",
    employmentType: "Full-time",
    summary:
      "Build and manage relationships with fabricators, builders and designers across the Northeast.",
    details:
      "Responsibilities:\n- Manage a portfolio of trade accounts\n- Advise customers on IQ Quartz and natural stone selection\n- Coordinate availability and delivery with our warehouse team\n- Represent Indo American Stone at industry events\n\nRequirements:\n- Experience in stone, building materials or a related trade\n- Strong communication and relationship-building skills\n- Comfortable working directly with fabricators and contractors",
    active: true,
    order: 2,
  },
];

const posts = [
  {
    _id: "post.choosing-quartz-vs-granite",
    _type: "post" as const,
    title: "Choosing Between Quartz and Granite for Your Next Project",
    slug: { _type: "slug" as const, current: "choosing-quartz-vs-granite" },
    excerpt:
      "Both are premium surfaces, but they behave differently on a job site. Here's how we help fabricators choose.",
    author: "Indo American Stone",
    publishedAt: new Date().toISOString(),
    featured: true,
    body: [
      {
        _type: "block" as const,
        _key: "b1",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span" as const,
            _key: "s1",
            text: "Quartz and granite are both excellent choices for countertops, but they have real differences in maintenance, consistency and application. Here's what we tell fabricators and their clients.",
            marks: [],
          },
        ],
      },
      {
        _type: "block" as const,
        _key: "b2",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span" as const,
            _key: "s2",
            text: "Consistency vs. Character",
            marks: [],
          },
        ],
      },
      {
        _type: "block" as const,
        _key: "b3",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span" as const,
            _key: "s3",
            text: "Engineered quartz, like our IQ Quartz line, offers predictable veining and color from slab to slab — ideal for large runs and multi-unit projects. Granite, being a natural stone, offers one-of-a-kind character but more variation between slabs.",
            marks: [],
          },
        ],
      },
    ],
  },
];

async function run() {
  console.log(`Seeding dataset "${dataset}" in project "${projectId}"...`);

  const tx = client.transaction();
  for (const doc of collections) {
    tx.createIfNotExists(doc);
  }
  await tx.commit();
  console.log(`Created ${collections.length} collections.`);

  const materialIds: Record<string, string> = {};
  for (const doc of materials) {
    const created = await client.create(doc);
    materialIds[doc.slug.current] = created._id;
    console.log(`Created material: ${doc.name}`);
  }

  for (const { materialSlug, ...doc } of appliedLooks) {
    await client.create({
      ...doc,
      material: { _type: "reference", _ref: materialIds[materialSlug] },
    });
    console.log(`Created applied look: ${doc.title}`);
  }

  const jobsTx = client.transaction();
  for (const doc of jobOpenings) {
    jobsTx.createIfNotExists(doc);
  }
  await jobsTx.commit();
  console.log(`Created ${jobOpenings.length} job openings.`);

  const postsTx = client.transaction();
  for (const doc of posts) {
    postsTx.createIfNotExists(doc);
  }
  await postsTx.commit();
  console.log(`Created ${posts.length} blog posts.`);

  console.log("\nDone. Open /studio to upload real photography for each item.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
