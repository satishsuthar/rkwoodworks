// Centralised media assets from design guidelines
export const MEDIA = {
  hero_bg:
    "https://static.prod-images.emergentagent.com/jobs/e097d24d-db8a-4fa9-b8d8-134ed9497082/images/73dcffc2102e53b4cef24b8afef89b279afb9d7de7d30b856d10565a982b7d1b.png",
  ai_blueprint:
    "https://static.prod-images.emergentagent.com/jobs/e097d24d-db8a-4fa9-b8d8-134ed9497082/images/f4ca42777b9db3494394f54625818749f194e05e3cbcce89aca40f8f1c181ec7.png",
  kitchen1:
    "https://images.unsplash.com/photo-1639405069836-f82aa6dcb900?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBjdXN0b20lMjBraXRjaGVuJTIwY2FiaW5ldHJ5fGVufDB8fHx8MTc3OTQ5NTA0Mnww&ixlib=rb-4.1.0&q=85",
  kitchen2:
    "https://images.unsplash.com/photo-1683629357963-adf2b1fa9ad9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBjdXN0b20lMjBraXRjaGVuJTIwY2FiaW5ldHJ5fGVufDB8fHx8MTc3OTQ5NTA0Mnww&ixlib=rb-4.1.0&q=85",
  kitchen3:
    "https://images.unsplash.com/photo-1682888818620-94875adf5bb9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBjdXN0b20lMjBraXRjaGVuJTIwY2FiaW5ldHJ5fGVufDB8fHx8MTc3OTQ5NTA0Mnww&ixlib=rb-4.1.0&q=85",
  hands:
    "https://images.pexels.com/photos/30907888/pexels-photo-30907888.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  antique:
    "https://images.unsplash.com/photo-1544691560-fc2053d97726?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwxfHxhbnRpcXVlJTIwZnVybml0dXJlJTIwcmVzdG9yYXRpb258ZW58MHx8fHwxNzc5NDk1MDQyfDA&ixlib=rb-4.1.0&q=85",
  woodworking:
    "https://images.unsplash.com/photo-1659930087003-2d64e33181f7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w7NTY2OTV8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXIlMjB3b29kd29ya2luZyUyMGNyYWZ0c21hbnNoaXAlMjBoYW5kc3xlbnwwfHx8fDE3Nzk0OTUwNDJ8MA&ixlib=rb-4.1.0&q=85",
};

export const SERVICES = [
  {
    key: "kitchens",
    title: "Custom Kitchens",
    overline: "Signature",
    body: "Heirloom-grade kitchen joinery — shaker, handleless, fluted and arched. Local timbers, hand-finished detail.",
    img: MEDIA.kitchen1,
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    key: "wardrobes",
    title: "Wardrobes & Robes",
    overline: "Built-in",
    body: "Floor-to-ceiling robes engineered around your home.",
    img: MEDIA.kitchen2,
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    key: "vanities",
    title: "Vanities & Bath",
    overline: "Quiet luxury",
    body: "Solid-timber vanities with stone tops and brass detailing.",
    img: MEDIA.kitchen3,
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    key: "tables",
    title: "Dining & Hall Tables",
    overline: "Hand-built",
    body: "Dining, serving and hall tables turned to last generations.",
    img: MEDIA.woodworking,
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    key: "french-polish",
    title: "French Polishing",
    overline: "Lost art",
    body: "Traditional shellac French polish — mirror-like, breathable, repairable.",
    img: MEDIA.antique,
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    key: "restoration",
    title: "Antique Restoration",
    overline: "Conservation",
    body: "Conservation-led restoration of heirlooms — structure, veneer, finish.",
    img: MEDIA.antique,
    span: "lg:col-span-2 lg:row-span-1",
  },
];

export const PORTFOLIO = [
  { src: MEDIA.kitchen1, h: 520, label: "Brunswick Residence — Kitchen" },
  { src: MEDIA.kitchen2, h: 380, label: "Toorak Pantry & Servery" },
  { src: MEDIA.kitchen3, h: 460, label: "Hawthorn Galley" },
  { src: MEDIA.woodworking, h: 420, label: "Workshop, Keysborough" },
  { src: MEDIA.antique, h: 560, label: "Victorian Sideboard — Restored" },
  { src: MEDIA.hands, h: 360, label: "Hand-fitted joinery" },
];

export const TESTIMONIALS = [
  {
    quote:
      "The detail on our kitchen is breathtaking. RK's joinery feels like furniture, not cabinets — every shadow line lands.",
    name: "Eleanor M.",
    place: "Hawthorn, VIC",
  },
  {
    quote:
      "They restored a 110-year-old sideboard my grandmother bought new. The French polish glows. It's been re-loved.",
    name: "James W.",
    place: "Brighton, VIC",
  },
  {
    quote:
      "Quiet, precise, and never compromise. From first sketch to install, the experience matched the craft.",
    name: "Priya & Daniel",
    place: "Camberwell, VIC",
  },
];

export const FAQS = [
  {
    q: "What does a project typically cost?",
    a: "Bespoke joinery in Australia varies with timber, hardware and scope. As a guide: kitchens AUD 28,000–95,000; wardrobes AUD 6,000–22,000; dining tables AUD 3,500–12,000; French polish from AUD 800. Use our AI Design Studio for a more tailored band before your consult.",
  },
  {
    q: "How long does a custom commission take?",
    a: "Most cabinetry projects run 8–14 weeks from approval to install. Standalone pieces 4–8 weeks. We agree dates in writing and protect them with a workshop schedule.",
  },
  {
    q: "Do you work outside Victoria?",
    a: "Our workshop is in Keysborough, VIC. We service all of Greater Melbourne and consider statewide projects. Interstate enquiries are accepted case-by-case.",
  },
  {
    q: "What timbers and finishes do you offer?",
    a: "Tasmanian Oak, Victorian Ash, American Walnut, European Oak, Blackwood, and reclaimed timbers. Finishes range from traditional French polish to hard wax oil and 2-pac.",
  },
  {
    q: "Can you restore an antique I already own?",
    a: "Yes. We are conservation-led — we stabilise structure first, retain original surfaces where possible, and only intervene where necessary. Send photos with your enquiry.",
  },
];

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Consult",
    body: "In-home or workshop visit. We listen, measure, photograph and understand how you live.",
  },
  {
    n: "02",
    title: "Design",
    body: "Hand-sketches, then CAD elevations and timber/finish samples to approve.",
  },
  {
    n: "03",
    title: "Craft",
    body: "Built in our Keysborough workshop by the same hands you met — no subcontracting.",
  },
  {
    n: "04",
    title: "Install",
    body: "Protected delivery, clean install, scribed to your walls. Final hand polish on site.",
  },
];
