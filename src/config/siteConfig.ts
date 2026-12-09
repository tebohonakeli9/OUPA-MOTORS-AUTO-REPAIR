export interface ServiceImageAsset {
  src: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  shortLine: string;
  image: string;
  imageAlt: string;
  gallery: ServiceImageAsset[];
}

export interface OpeningHourRow {
  day: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday
  open: string;
  close: string;
  label: string;
}

export interface GalleryCategory {
  id: string;
  label: string;
  images: ServiceImageAsset[];
}

// ---------------------------------------------------------------------------
// EDITABLE SITE CONFIGURATION
// ---------------------------------------------------------------------------
export const SITE_CONFIG = {
  businessName: 'Oupa Motors',
  businessFullName: 'Oupa Motors Auto Repair',
  whatsapp: '27733938527',
  phone: '073 393 8527',
  phoneHref: 'tel:+27733938527',
  address: 'Oupa Motors, Phuthaditjhaba, 9869',
  plusCode: 'GRFW+GF Phuthaditjhaba',
  mapsEmbedUrl: 'https://www.google.com/maps?q=GRFW%2BGF+Phuthaditjhaba&output=embed',
  mapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=GRFW%2BGF+Phuthaditjhaba',
  facebook: '',
  tiktok: '',
  email: '',
  designerCredit: 'Website by T.WebDev',
} as const;

// ---------------------------------------------------------------------------
// INDIVIDUAL IMAGE VARIABLES (Uploaded Assets Only)
// ---------------------------------------------------------------------------
export const LOGO_IMAGE = '/assets/aistudio/file_00000000958482118d0c094b3ed62602_a52f8d44.png';
export const HOME_BACKGROUND_IMAGE = '/assets/aistudio/file_0000000002a8821193b630a8193c0454_75d4d731.png';
export const ABOUT_LOCATION_IMAGE = '/assets/aistudio/file_00000000e6048211b9bd9505a34c3538_49937f60.png';

// Brake Pads
export const BRAKE_PADS_IMG_1 = '/assets/aistudio/file_00000000a44c8208a816aa9e8f5b891e_66133750.png';
export const BRAKE_PADS_IMG_2 = '/assets/aistudio/file_00000000b36082089400bb1c32a8098b_53a76e7d.png';
export const BRAKE_PADS_IMG_3 = '/assets/aistudio/file_00000000d7b082088d96ede3ceba8942_6d6359fc.png';
export const BRAKE_PADS_IMG_4 = '/assets/aistudio/file_0000000088548208b6ed05bb29de117a_2f4cea10.png';

// CV Joints
export const CV_JOINTS_IMG_1 = '/assets/aistudio/file_0000000042bc8208b4eb6f6f7727caaa_cfe21289.png';
export const CV_JOINTS_IMG_2 = '/assets/aistudio/file_0000000046f882089a3e46d97683c3cc_238e7681.png';

// Ball Joints
export const BALL_JOINTS_IMG_1 = '/assets/aistudio/file_00000000f8c88208a62e52bda6adb990_18cda29c.png';
export const BALL_JOINTS_IMG_2 = '/assets/aistudio/file_0000000089508208909ed0391c7ed2a2_e39c6be2.png';

// Shocks
export const SHOCKS_IMG_1 = '/assets/aistudio/file_0000000045888208979d6263043a30f9_923f7ab0.png';
export const SHOCKS_IMG_2 = '/assets/aistudio/file_00000000a1948208af1c4bab8b74574d_40a81e14.png';
export const SHOCKS_IMG_3 = '/assets/aistudio/file_00000000f4d88208914997c0f3324b58_ca8bcf51.png';
export const SHOCKS_IMG_4 = '/assets/aistudio/file_00000000f11c821186641ec25b41df4b_0f95087e.png';
export const SHOCKS_IMG_5 = '/assets/aistudio/file_000000001b1882089102403cfbc162b4_250e1fbf.png';
export const SHOCKS_IMG_6 = '/assets/aistudio/file_000000008e648208b779dbbc79fc8b30_67085312.png';

// Starter
export const STARTER_IMG_1 = '/assets/aistudio/file_0000000096d88211bfa32711b0f31b95_a15c3a6f.png';
export const STARTER_IMG_2 = '/assets/aistudio/file_000000006fc8821183e254a55375ef79_9c72f1c4.png';
export const STARTER_IMG_3 = '/assets/aistudio/file_0000000060fc8211b7ed4f9a61fad365_5f895a5f.png';

// Car Electrical & Engine Rebuild (from "enggine electric build")
export const CAR_ELECTRICAL_IMG_1 = '/assets/aistudio/file_00000000a1648211a927bf56f89b1241_27812fd9.png';
export const CAR_ELECTRICAL_IMG_2 = '/assets/aistudio/file_0000000055088211bfc1632beaa7f3b6_8754258f.png';
export const ENGINE_REBUILD_IMG_1 = '/assets/aistudio/file_00000000e5908211a6afe23c54c07f66_d38fbff7.png';
export const ENGINE_REBUILD_IMG_2 = '/assets/aistudio/file_00000000caac8211aa2a1ef46aac902e_e9c9e48e.png';
export const ENGINE_REBUILD_IMG_3 = '/assets/aistudio/file_0000000022ac8211acb1634507c01df5_81831643.png';

// Engine Overhaul (from "engine overall")
export const ENGINE_OVERHAUL_IMG_1 = '/assets/aistudio/file_00000000b80c820886ff45dde571a243_27a0d764.png';
export const ENGINE_OVERHAUL_IMG_2 = '/assets/aistudio/file_00000000f64082089c44a0b333f5ab1e_224d159c.png';
export const ENGINE_OVERHAUL_IMG_3 = '/assets/aistudio/file_00000000bf908208b84d8af3ae98f25d_58d71a23.png';
export const ENGINE_OVERHAUL_IMG_4 = '/assets/aistudio/file_00000000fab0820897f426432267a4da_a50dc572.png';
export const ENGINE_OVERHAUL_IMG_5 = '/assets/aistudio/file_000000007aa48208addaaf2ffd0b6f9b_7eabe80c.png';
export const ENGINE_OVERHAUL_IMG_6 = '/assets/aistudio/file_0000000065e882089f8ee48f3516c0e8_b85f9211.png';

// Engine Service has no separate uploaded photo yet -> triggers the "Photo coming soon" tile
export const ENGINE_SERVICE_IMAGE = '';

// ---------------------------------------------------------------------------
// ABOUT SECTION FACTS
// ---------------------------------------------------------------------------
export const WHY_CHOOSE_US_FACTS: readonly string[] = [
  'A wide range of repair services under one roof',
  'Open 7 days a week',
  'Wheelchair-accessible entrance',
  'Pay by cash or debit card',
  'Book easily on WhatsApp',
];

// ---------------------------------------------------------------------------
// SERVICES ARRAY
// ---------------------------------------------------------------------------
export const SERVICES: ServiceItem[] = [
  {
    id: 'engine-service',
    name: 'Engine Service',
    shortLine: 'Routine oil, filter, spark plug, and fluid checks to keep your engine running smoothly.',
    image: ENGINE_SERVICE_IMAGE,
    imageAlt: 'Engine Service at Oupa Motors',
    gallery: [],
  },
  {
    id: 'brake-pads',
    name: 'Brake Pads',
    shortLine: 'Brake pad replacement, disc inspection, and brake fluid servicing for reliable stopping power.',
    image: BRAKE_PADS_IMG_1,
    imageAlt: 'New front brake pads prepared for fitment',
    gallery: [
      { src: BRAKE_PADS_IMG_1, alt: 'Brake pad set with shims and wear indicators' },
      { src: BRAKE_PADS_IMG_2, alt: 'Ferodo replacement brake pad kit' },
      { src: BRAKE_PADS_IMG_3, alt: 'Four-piece ceramic brake pad assembly' },
      { src: BRAKE_PADS_IMG_4, alt: 'Brake rotor, brake pads, and DOT 3 and DOT 5.1 brake fluid' },
    ],
  },
  {
    id: 'cv-joints',
    name: 'CV Joints',
    shortLine: 'Outer and inner CV joint and boot replacements to eliminate clicking turns and drivetrain play.',
    image: CV_JOINTS_IMG_1,
    imageAlt: 'Installed CV joint boot and driveshaft assembly',
    gallery: [
      { src: CV_JOINTS_IMG_1, alt: 'Driveshaft and sealed CV joint rubber boot behind wheel hub' },
      { src: CV_JOINTS_IMG_2, alt: 'Clean CV joint boot and suspension knuckle close-up' },
    ],
  },
  {
    id: 'ball-joints',
    name: 'Ball Joints',
    shortLine: 'Upper and lower ball joint replacement for tight steering response and safe suspension alignment.',
    image: BALL_JOINTS_IMG_1,
    imageAlt: 'Front suspension ball joint and steering knuckle assembly',
    gallery: [
      { src: BALL_JOINTS_IMG_1, alt: 'New ball joint seated in control arm and knuckle' },
      { src: BALL_JOINTS_IMG_2, alt: 'Suspension hub, tie rod end, and ball joint linkage' },
    ],
  },
  {
    id: 'shocks',
    name: 'Shocks',
    shortLine: 'Shock absorber, coil spring, and strut mount repairs for stable ride comfort and road grip.',
    image: SHOCKS_IMG_2,
    imageAlt: 'Coilover shock absorber and lower control arm installed',
    gallery: [
      { src: SHOCKS_IMG_2, alt: 'Rear suspension shock absorber and coil spring assembly' },
      { src: SHOCKS_IMG_1, alt: 'Front coil spring, strut, and lower suspension arm' },
      { src: SHOCKS_IMG_3, alt: 'Underbody strut tower, lower arm, and steering linkage' },
      { src: SHOCKS_IMG_4, alt: 'Coilover strut assembly with sway bar link' },
      { src: SHOCKS_IMG_5, alt: 'Rear coil spring and shock mount alignment' },
      { src: SHOCKS_IMG_6, alt: 'Upper control arm and strut assembly behind wheel hub' },
    ],
  },
  {
    id: 'starter',
    name: 'Starter',
    shortLine: 'Starter motor diagnostics, solenoid repairs, and complete starter unit replacements.',
    image: STARTER_IMG_1,
    imageAlt: 'Starter motor mounted inside transmission bellhousing',
    gallery: [
      { src: STARTER_IMG_1, alt: 'Starter motor pinion gear mounted in bellhousing' },
      { src: STARTER_IMG_2, alt: 'Starter reduction gear housing opened for inspection' },
      { src: STARTER_IMG_3, alt: 'Bellhousing starter motor alignment and wiring' },
    ],
  },
  {
    id: 'car-electrical-engine-rebuild',
    name: 'Car Electrical & Engine Rebuild',
    shortLine: 'Battery, alternator, wiring diagnostics, ignition setup, and complete mechanical engine rebuilds.',
    image: CAR_ELECTRICAL_IMG_1,
    imageAlt: 'Battery terminals, power cables, fuse box, alternator wiring, and engine rebuild',
    gallery: [
      { src: CAR_ELECTRICAL_IMG_1, alt: 'Heavy-gauge battery wiring, fuse box, and alternator leads' },
      { src: CAR_ELECTRICAL_IMG_2, alt: 'Engine bay electrical harness routing and ignition wiring' },
      { src: ENGINE_REBUILD_IMG_2, alt: 'Rebuilt engine featuring clean intake and MSD ignition wiring' },
      { src: ENGINE_REBUILD_IMG_1, alt: 'Classic inline engine bay rebuild with red ignition leads' },
      { src: ENGINE_REBUILD_IMG_3, alt: 'V8 engine rebuild with dressed valve covers and cooling hoses' },
    ],
  },
  {
    id: 'engine-overall',
    name: 'Engine Overall',
    shortLine: 'Complete engine bay servicing, top-end reconditioning, seals, and comprehensive engine overall care.',
    image: ENGINE_OVERHAUL_IMG_1,
    imageAlt: 'Engine overall bay serviced and inspected',
    gallery: [
      { src: ENGINE_OVERHAUL_IMG_1, alt: 'Ford engine bay following full engine overall service' },
      { src: ENGINE_OVERHAUL_IMG_2, alt: 'BMW V8 engine bay cleaned and serviced' },
      { src: ENGINE_OVERHAUL_IMG_3, alt: 'Toyota 16-valve VVT-i engine bay after overall service' },
      { src: ENGINE_OVERHAUL_IMG_4, alt: 'Mazda Skyactiv-G engine compartment serviced' },
      { src: ENGINE_OVERHAUL_IMG_5, alt: 'Nissan VC-Turbo engine bay post-service' },
      { src: ENGINE_OVERHAUL_IMG_6, alt: 'Mercedes-Benz engine compartment reconditioned' },
    ],
  },
];

// ---------------------------------------------------------------------------
// GALLERY CATEGORIES (Must start with Engine Overall)
// ---------------------------------------------------------------------------
export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    id: 'engine-overall',
    label: 'Engine Overall',
    images: SERVICES.find((s) => s.id === 'engine-overall')!.gallery,
  },
  {
    id: 'brake-pads',
    label: 'Brake Pads',
    images: SERVICES.find((s) => s.id === 'brake-pads')!.gallery,
  },
  {
    id: 'shocks',
    label: 'Shocks',
    images: SERVICES.find((s) => s.id === 'shocks')!.gallery,
  },
  {
    id: 'car-electrical-engine-rebuild',
    label: 'Car Electrical & Engine Rebuild',
    images: SERVICES.find((s) => s.id === 'car-electrical-engine-rebuild')!.gallery,
  },
  {
    id: 'starter',
    label: 'Starter',
    images: SERVICES.find((s) => s.id === 'starter')!.gallery,
  },
  {
    id: 'cv-joints',
    label: 'CV Joints',
    images: SERVICES.find((s) => s.id === 'cv-joints')!.gallery,
  },
  {
    id: 'ball-joints',
    label: 'Ball Joints',
    images: SERVICES.find((s) => s.id === 'ball-joints')!.gallery,
  },
];

// ---------------------------------------------------------------------------
// OPENING HOURS ARRAY (Monday to Saturday 8:00-17:00, Sunday 9:00-16:30)
// ---------------------------------------------------------------------------
export const OPENING_HOURS: OpeningHourRow[] = [
  { day: 'Monday', dayIndex: 1, open: '08:00', close: '17:00', label: '08:00 – 17:00' },
  { day: 'Tuesday', dayIndex: 2, open: '08:00', close: '17:00', label: '08:00 – 17:00' },
  { day: 'Wednesday', dayIndex: 3, open: '08:00', close: '17:00', label: '08:00 – 17:00' },
  { day: 'Thursday', dayIndex: 4, open: '08:00', close: '17:00', label: '08:00 – 17:00' },
  { day: 'Friday', dayIndex: 5, open: '08:00', close: '17:00', label: '08:00 – 17:00' },
  { day: 'Saturday', dayIndex: 6, open: '08:00', close: '17:00', label: '08:00 – 17:00' },
  { day: 'Sunday', dayIndex: 0, open: '09:00', close: '16:30', label: '09:00 – 16:30' },
];
