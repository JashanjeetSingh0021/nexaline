export const nav = [
  ['Capabilities', '/capabilities'],
  ['Industries', '/industries'],
  ['Projects', '/projects'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

// Direct Pexels CDN image URLs. Each key uses a different image so the site does not repeat media.
const pexels = (id, w = 1800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&dpr=1`;

export const media = {
  homeHero: pexels('5480781', 2200),
  homeInstall: pexels('1054397', 1600),
  homeCamera: pexels('430208', 1600),
  capabilitiesHero: pexels('1181316', 2200),
  capRack: pexels('325229', 1600),
  capCable: pexels('257736', 1600),
  capAccess: pexels('2881224', 1600),
  industriesHero: pexels('323780', 2200),
  industryOffice: pexels('380769', 1500),
  industryWarehouse: pexels('4481259', 1500),
  industryRestaurant: pexels('262978', 1500),
  industryMulti: pexels('323705', 1500),
  industryClinic: pexels('263402', 1500),
  industryConstruction: pexels('209251', 1500),
  projectsHero: pexels('3861967', 2200),
  projectRack: pexels('3861969', 1500),
  projectCamera: pexels('442150', 1500),
  projectOffice: pexels('3182812', 1500),
  projectWarehouse: pexels('236705', 1500),
  aboutHero: pexels('3184291', 2200),
  aboutPlanning: pexels('3183150', 1500),
  aboutTeam: pexels('3183197', 1500),
  contactHero: pexels('3184465', 2200),
  contactSupport: pexels('3184292', 1500),
  calgary: pexels('466685', 1500),
  edmonton: pexels('417074', 1500),
  reddeer: pexels('1105766', 1500),
  lethbridge: pexels('259915', 1500),
  fortmcmurray: pexels('209251', 1500),
  vancouver: pexels('373912', 1500),
  victoria: pexels('1642125', 1500),
  kelowna: pexels('2161449', 1500),
  kamloops: pexels('417173', 1500),
  princegeorge: pexels('167698', 1500),
};

export const pageViews = {
  home: {
    image: media.homeHero,
    badge: 'Network rack · surveillance · access backbone',
    title: 'Commercial systems command view',
    points: ['Server rack backbone', 'Camera coverage', 'Access-ready infrastructure'],
  },
  capabilities: {
    image: media.capabilitiesHero,
    badge: 'Rack · cabling · devices · support',
    title: 'Infrastructure build view',
    points: ['Cabling + patching', 'Network equipment', 'Connected security devices'],
  },
  industries: {
    image: media.industriesHero,
    badge: 'Offices · warehouses · restaurants · multi-family',
    title: 'Property coverage view',
    points: ['Entry points', 'Coverage zones', 'Network rooms'],
  },
  projects: {
    image: media.projectsHero,
    badge: 'Before · install · handover',
    title: 'Project delivery view',
    points: ['Mounting', 'Termination', 'Testing'],
  },
  about: {
    image: media.aboutHero,
    badge: 'Planning · standards · ownership',
    title: 'Company operating view',
    points: ['Clean execution', 'Documentation', 'Long-term support'],
  },
  contact: {
    image: media.contactHero,
    badge: 'Alberta · British Columbia · commercial support',
    title: 'Service territory view',
    points: ['AB-wide coverage', 'BC-wide coverage', 'Multi-site support'],
  },
};

export const services = [
  ['Security Cameras', 'Camera planning, mounting, clean wiring, NVR setup, remote viewing, and final handover.', 'Coverage, visibility, and evidence-ready recording for entrances, service areas, lots, offices, and back-of-house zones.'],
  ['Network Infrastructure', 'Racks, switches, patching, drops, business Wi‑Fi, VLAN-ready layouts, and labelled network backbone.', 'The cabling and equipment foundation behind every camera, access reader, workstation, POS system, and wireless device.'],
  ['Structured Cabling', 'Cable pathways, pulls, terminations, patch panels, rack dressing, testing, and documentation.', 'Clean cabling makes the system easier to support, expand, troubleshoot, and hand over to property teams.'],
  ['Access Control', 'Door readers, credentials, entry control, strike/maglock coordination, and secure access workflows.', 'Control who enters staff rooms, offices, utility rooms, tenant areas, storage rooms, and high-value zones.'],
  ['Intercom + Entry', 'Visitor entry, building access, communication points, gate/door integration, and tenant-ready setups.', 'For multi-family, commercial offices, gated properties, clinics, retail, and managed buildings.'],
  ['Support + Maintenance', 'System health checks, camera adjustments, Wi‑Fi troubleshooting, device replacement, and upgrades.', 'Commercial infrastructure should not disappear after install. It should be serviceable for years.'],
];

export const industries = [
  ['Commercial Offices', media.industryOffice, 'Secure entry, reliable Wi‑Fi, clean meeting-room connectivity, camera coverage, and visitor visibility.'],
  ['Warehouses', media.industryWarehouse, 'Camera zones, dock visibility, access control, wireless coverage, and durable network drops.'],
  ['Restaurants + Hospitality', media.industryRestaurant, 'POS-ready network drops, guest/staff Wi‑Fi, cameras, alarm points, and back-office protection.'],
  ['Multi-Family Buildings', media.industryMulti, 'Entry systems, common-area cameras, intercom coordination, network room discipline, and property support.'],
  ['Healthcare + Clinics', media.industryClinic, 'Reliable connectivity, controlled access, low-disruption installation, and documented infrastructure.'],
  ['Construction + Tenant Improvements', media.industryConstruction, 'Prewire planning, rough-in pathways, device locations, rack design, and handover-ready documentation.'],
];

export const projects = [
  ['Office security + access upgrade', media.projectOffice, 'Cameras, access readers, network cleanup, and visitor entry improvements.'],
  ['Rack + structured cabling rebuild', media.projectRack, 'Patch panel cleanup, cable labelling, switch organization, and support-ready documentation.'],
  ['Camera coverage deployment', media.projectCamera, 'Interior/exterior camera planning, mounting, NVR configuration, and remote viewing.'],
  ['Warehouse monitoring backbone', media.projectWarehouse, 'Camera zones, Wi‑Fi access points, rack backbone, and scalable network drops.'],
];

export const cities = [
  { name:'Calgary', province:'Alberta', key:'calgary', note:'Commercial offices, restaurants, warehouses, multi-family buildings, clinics, and construction sites.' },
  { name:'Edmonton', province:'Alberta', key:'edmonton', note:'Cabling, cameras, access control, Wi‑Fi, and multi-site commercial support.' },
  { name:'Red Deer', province:'Alberta', key:'reddeer', note:'Central Alberta installs for business security and network infrastructure.' },
  { name:'Lethbridge', province:'Alberta', key:'lethbridge', note:'Southern Alberta commercial systems, prewire planning, and support coverage.' },
  { name:'Fort McMurray', province:'Alberta', key:'fortmcmurray', note:'Industrial, operations-heavy, remote-site, and facility infrastructure support.' },
  { name:'Vancouver', province:'British Columbia', key:'vancouver', note:'Metro Vancouver commercial security, network, access, and low-voltage planning.' },
  { name:'Victoria', province:'British Columbia', key:'victoria', note:'Island business, property, and facility technology infrastructure coverage.' },
  { name:'Kelowna', province:'British Columbia', key:'kelowna', note:'Okanagan offices, hospitality, multi-family, and retail system coverage.' },
  { name:'Kamloops', province:'British Columbia', key:'kamloops', note:'Interior BC anchor for commercial network and security installation.' },
  { name:'Prince George', province:'British Columbia', key:'princegeorge', note:'Northern BC anchor for multi-site and industrial service needs.' },
];
