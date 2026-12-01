export type StoreProduct = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  specifications: ProductSpecification[];
  specificationSourceUrl?: string;
  priceUsd: number | null;
  priceBdt: number;
  priceIsEstimated: boolean;
  demoOfferPercent: number;
  sampleRating: number;
  summary: string;
  description: string;
  images: string[];
  features: string[];
  showFullSpecificationsLink?: boolean;
};

export type ProductSpecification = {
  label: string;
  value: string;
};

type ProductEntry = Omit<
  StoreProduct,
  | "brand"
  | "demoOfferPercent"
  | "priceBdt"
  | "priceIsEstimated"
  | "sampleRating"
  | "specificationSourceUrl"
  | "specifications"
>;

type VerifiedProductDetails = {
  description: string;
  features: string[];
  sourceUrl: string;
  specifications: ProductSpecification[];
};

const VERIFIED_PRODUCT_DETAILS: Partial<
  Record<string, VerifiedProductDetails>
> = {
  "emeet-pixy-ptz-webcam": {
    description:
      "A dual-camera PTZ webcam for streaming and content creation. Its Sony image sensor captures UHD 4K video, while AI-assisted autofocus, subject tracking, and gesture controls help keep the presenter in frame.",
    features: [
      "Dual-camera AI-assisted PTZ design",
      "UHD 4K video at up to 30 fps; 1080p at up to 60 fps",
      "1/2.55-inch Sony image sensor",
      "AI autofocus with a stated 0.2-second focus speed",
      "AI auto-tracking and gesture control",
      "Three-microphone array with three audio modes",
    ],
    sourceUrl: "https://emeet.com/products/emeet-pixy",
    specifications: [
      { label: "Camera", value: "Dual-camera AI PTZ" },
      { label: "Image sensor", value: "1/2.55-inch Sony sensor" },
      { label: "Maximum video", value: "UHD 4K at 30 fps" },
      { label: "Additional video mode", value: "1080p at 60 fps" },
      { label: "Autofocus", value: "AI-assisted; stated 0.2-second focus speed" },
      { label: "Audio", value: "Three-microphone array; three audio modes" },
      { label: "AI features", value: "Auto-tracking and gesture control" },
    ],
  },
  "emeet-smartcam-s600l": {
    description:
      "A 4K streaming webcam with an integrated ring light, 1/2-inch CMOS sensor, and PDAF autofocus. It supports 4K at 30 fps and 1080p at 60 fps, with a 73-degree field of view and two built-in microphones.",
    features: [
      "1/2-inch CMOS sensor",
      "4K at 30 fps and 1080p at 60 fps",
      "73-degree field of view and PDAF autofocus",
      "Built-in ring light with cool, warm, and mixed modes",
      "Two built-in microphones and privacy shutter",
      "USB-C connection; plug-and-play operation",
    ],
    sourceUrl: "https://emeet.com/products/emeet-smartcam-s600l",
    specifications: [
      { label: "Image sensor", value: "1/2-inch CMOS" },
      { label: "Maximum video", value: "3840 x 2160 at 30 fps" },
      { label: "Additional video mode", value: "1920 x 1080 at 60 fps" },
      { label: "Field of view", value: "73 degrees" },
      { label: "Focus", value: "PDAF autofocus" },
      { label: "Microphones", value: "Two built-in microphones" },
      {
        label: "Ring light",
        value: "Built-in; 2700K warm, 4000K mixed, and 6500K cool",
      },
      { label: "Connection", value: "USB-C cable" },
      { label: "Privacy", value: "Built-in privacy shutter" },
      {
        label: "Compatibility",
        value: "Windows 10 or later (64-bit), macOS 10.14 or later",
      },
    ],
  },
  "emeet-officecore-m0-plus": {
    description:
      "A portable USB-C and Bluetooth conference speakerphone for small meetings. It combines a four-microphone array, 360-degree voice pickup, full-duplex audio, and noise and echo reduction; compatible EMEET devices can be daisy-chained for larger rooms.",
    features: [
      "Four omnidirectional microphones with 360-degree pickup",
      "Voice pickup range up to 9.8 ft",
      "VoiceIA 4.2 noise cancellation, voice enhancement, and full duplex",
      "3 W speaker",
      "USB-C and Bluetooth connections",
      "2600 mAh battery; daisy-chain support for meetings up to 16 people",
    ],
    sourceUrl: "https://emeet.com/products/speakerphone-m0-plus",
    specifications: [
      { label: "Microphone array", value: "Four omnidirectional digital MEMS microphones" },
      { label: "Voice pickup", value: "360 degrees; up to 9.8 ft" },
      { label: "Audio features", value: "VoiceIA 4.2, noise cancellation, voice enhancement, full duplex" },
      { label: "Speaker", value: "3 W; 20 Hz-20 kHz frequency response" },
      { label: "Connections", value: "USB-C and Bluetooth" },
      { label: "Bluetooth range", value: "Up to 10 m (33 ft)" },
      { label: "Battery", value: "2600 mAh lithium-ion" },
      { label: "Meeting capacity", value: "Up to 8 people per unit; daisy-chain for up to 16" },
      { label: "Dimensions", value: "116 x 116 x 40 mm" },
      { label: "Weight", value: "250 g" },
    ],
  },
  "emeet-geniuscall-hs50": {
    description:
      "A lightweight wired on-ear headset for calls, with a noise-cancelling boom microphone, inline controls, and USB-A or USB-C connectivity. The microphone boom rotates 270 degrees and the headset weighs 126 g.",
    features: [
      "On-ear wired headset with one microphone",
      "Environmental noise-cancelling microphone",
      "270-degree rotatable microphone boom",
      "USB-A and USB-C connectivity",
      "Inline volume and mute controls",
      "126 g; compatible with Windows, macOS, iPad, and smartphones",
    ],
    sourceUrl: "https://emeet.com/products/headset-hs50",
    specifications: [
      { label: "Type", value: "Wired on-ear headset" },
      { label: "Microphone", value: "One noise-cancelling microphone" },
      { label: "Microphone boom", value: "270-degree rotation" },
      { label: "Connections", value: "USB-A and USB-C" },
      { label: "Controls", value: "Inline volume, microphone mute, and speaker mute" },
      { label: "Weight", value: "126 g" },
      { label: "Compatibility", value: "Windows, macOS, iPad, and smartphones" },
    ],
  },
};

const BRAND_PREFIXES = [
  "Microsoft",
  "Kaspersky",
  "Inbertec",
  "PULWTOP",
  "KSTAR",
  "Kalobee",
  "Prolink",
  "EMEET",
  "ESET",
  "IHomey",
  "UTIM",
  "Tuya",
  "DG08",
  "Dell EMC",
];

const SAMPLE_RATINGS = [
  4.5, 4.2, 4.8, 4.1, 4.6, 3.9, 4.7, 4.3, 4.9, 4.4, 4.0, 3.8,
] as const;

function getProductBrand(name: string) {
  const normalizedName = name.toLowerCase();

  return (
    BRAND_PREFIXES.find((brand) =>
      normalizedName.startsWith(brand.toLowerCase()),
    ) ??
    "Other"
  );
}

const featuredImagePath = (filename: string) =>
  `/Featured%20categories/${filename}`;

const arrivalImagePath = (filename: string) =>
  `/new%20arrivals/${encodeURIComponent(filename)}`;

const bestSellingImagePath = (filename: string) =>
  `/Best%20Selling/${encodeURIComponent(filename)}`;

const categoryProductImagePath = (category: string, filename: string) =>
  `/category-products/${category}/${filename}`;

const smartCeilingFan: ProductEntry = {
  slug: "smart-ceiling-fan-with-light",
  name: "Smart Ceiling Fan with Light",
  category: "Smart home",
  priceUsd: 85,
  summary: "App and remote control with integrated light",
  description:
    "A high-volume ceiling fan with integrated lighting and app and remote control options.",
  images: [
    arrivalImagePath(
      "1756644449-H9af79d73c30e4d7cb76360ced03f10e5S.jpg_960x960q80.jpg",
    ),
    featuredImagePath(
      "1756645645-60_72_INCH_High_air_Volume_Ceiling_Fan_With_Light_by_APP_and_Remote_Control.jpg",
    ),
    featuredImagePath(
      "1753877482-Hcb7f6b847e654c4392e4df853e7044131.jpg_960x960q80.jpg",
    ),
    featuredImagePath(
      "1753877453-Hc27fce788b0448d5b8d051dbab74603a2.jpg_960x960q80.jpg",
    ),
    featuredImagePath(
      "1753877416-H290356173066404fa15816613b01ba9fb.jpg_960x960q80.jpg",
    ),
    featuredImagePath(
      "1753877400-H709ced8465cb44fc88d164efc7ccc49a6.jpg_960x960q80.jpg",
    ),
  ],
  features: [
    "High-volume airflow",
    "Integrated light",
    "App and remote control",
  ],
};

const popularProductEntries: ProductEntry[] = [
  {
    slug: "kalobee-gw13-pro-smartwatch",
    name: "Kalobee GW13 Pro Smart Watch",
    category: "Wearable tech",
    priceUsd: null,
    summary: "Bluetooth calling and fitness tracking",
    description:
      "A versatile smartwatch with Bluetooth calling, fitness tracking, and multiple strap styles.",
    images: [
      "1782285723-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__1_.jpg",
      "1782285671-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__5_.jpeg",
      "1782285656-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__1_.jpeg",
      "1782285711-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__2_.jpeg",
      "1782285698-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__3_.jpeg",
    ].map(featuredImagePath),
    features: [
      "Bluetooth calling",
      "Fitness and health tracking",
      "Multiple interchangeable strap styles",
    ],
  },
  {
    slug: "kalobee-sk44-smartwatch",
    name: "Kalobee SK44 Smartwatch",
    category: "Wearable tech",
    priceUsd: null,
    summary: "AMOLED display with interchangeable straps",
    description:
      "A Kalobee smartwatch with an AMOLED display, health monitoring, and interchangeable straps.",
    images: [
      "1782536552-KALOBEE_SK44_Smartwatch__1_.jpg",
      "kalobee-sk44-additional-1.png",
      "kalobee-sk44-additional-2.png",
      "kalobee-sk44-additional-3.png",
    ].map(featuredImagePath),
    features: [
      "AMOLED display",
      "Health monitoring",
      "Interchangeable straps",
    ],
  },
  {
    slug: "emeet-pixy-ptz-webcam",
    name: "EMEET PIXY PTZ Webcam",
    category: "Video & conferencing",
    priceUsd: null,
    summary: "Dual-camera webcam for streaming and calls",
    description:
      "A dual-camera PTZ webcam designed for video calls, streaming, and content creation.",
    images: [
      "1761392827-EMEET_PIXY.jpg",
      "1761392861-EMEET_PIXY__1_.webp",
      "1761392886-EMEET_PIXY__2_.webp",
      "1761392900-EMEET_PIXY__3_.webp",
      "1761392919-EMEET_PIXY__4_.webp",
      "1761392933-EMEET_PIXY__5_.webp",
    ].map(featuredImagePath),
    features: [
      "Dual-camera imaging",
      "Pan, tilt, and zoom design",
      "For streaming, meetings, and content creation",
    ],
    showFullSpecificationsLink: false,
  },
  {
    slug: "smart-pet-feeder",
    name: "Tuya Smart Pet Feeder",
    category: "Smart home",
    priceUsd: null,
    summary: "App-connected automatic pet feeding",
    description:
      "An automatic pet feeder with app controls for managing feeding schedules and checking in remotely.",
    images: [
      "1748782900-Hbcb3c481d75e44c4b0931b6c09f7448bf.png_720x720q50.jpg",
      "1751444713-tuya1.jpg",
      "1748782936-H584dc66c0864478ea5a9cd26d2be5accZ.jpg_720x720q50.jpg",
      "1748782925-Hfd55c90a0d1e4c67b0c476597624433dC.jpg_720x720q50.jpg",
      "1748782911-Hddd961fd88234b4e846b0067da6a5279q.jpg_720x720q50.jpg",
    ].map(featuredImagePath),
    features: [
      "Automatic feeding schedules",
      "App control",
      "Remote check-in with built-in camera",
    ],
  },
  smartCeilingFan,
];

const newArrivalEntries: ProductEntry[] = [
  {
    slug: "pultop-laptop-docking-station",
    name: "PULWTOP Laptop Docking Station",
    category: "Computer accessories",
    priceUsd: 89.99,
    summary: "Laptop docking station",
    description: "A docking station designed to expand laptop connectivity.",
    images: [
      arrivalImagePath("1780727873-PULWTOP_Laptop_Docking_Station.jpg"),
      arrivalImagePath("pultop-laptop-docking-station-additional-1.png"),
      arrivalImagePath("pultop-laptop-docking-station-additional-2.png"),
      arrivalImagePath("pultop-laptop-docking-station-additional-3.png"),
    ],
    features: ["Laptop docking station", "Computer accessories"],
  },
  {
    slug: "emeet-smartcam-s600l",
    name: "EMEET SmartCam S600L",
    category: "Video conferencing",
    priceUsd: 120,
    summary: "Camera for video meetings",
    description: "An EMEET SmartCam for video meetings and conferencing.",
    images: [
      arrivalImagePath("1775551343-EMEET_SmartCam_S600L__1_.webp"),
      arrivalImagePath("emeet-smartcam-s600l-additional-1.png"),
      arrivalImagePath("emeet-smartcam-s600l-additional-2.png"),
      arrivalImagePath("emeet-smartcam-s600l-additional-3.png"),
      arrivalImagePath("emeet-smartcam-s600l-additional-4.png"),
    ],
    features: ["Video conferencing camera"],
  },
  {
    slug: "emeet-officecore-m0-plus",
    name: "EMEET OfficeCore M0 Plus",
    category: "Conference speakerphone",
    priceUsd: 65,
    summary: "Speakerphone for calls and meetings",
    description: "An EMEET speakerphone for calls and conference meetings.",
    images: [
      arrivalImagePath("1761112927-EMEET_OfficeCore_M0_Plus__1_.webp"),
      arrivalImagePath("emeet-officecore-m0-plus-additional-1.png"),
      arrivalImagePath("emeet-officecore-m0-plus-additional-2.png"),
      arrivalImagePath("emeet-officecore-m0-plus-additional-3.png"),
      arrivalImagePath("emeet-officecore-m0-plus-additional-4.png"),
      arrivalImagePath("emeet-officecore-m0-plus-additional-5.png"),
      arrivalImagePath("emeet-officecore-m0-plus-additional-6.png"),
      arrivalImagePath("emeet-officecore-m0-plus-additional-7.png"),
    ],
    features: ["Conference speakerphone"],
  },
  {
    slug: "120w-5-port-fast-charger",
    name: "120W 5-Port Fast Charger",
    category: "Charging accessories",
    priceUsd: 65,
    summary: "120W charger with five ports",
    description: "A 120W fast charger with five ports.",
    images: [
      arrivalImagePath(
        "1758603389-120W_Fast_Charger_5_Ports__3PD_Type_C_and_2_USB___1_.jpg",
      ),
      arrivalImagePath("120w-5-port-fast-charger-additional-1.png"),
      arrivalImagePath("120w-5-port-fast-charger-additional-2.png"),
    ],
    features: ["120W charging", "Five charging ports"],
  },
  smartCeilingFan,
  {
    slug: "ub200t-headset",
    name: "EMEET UB200T Headset",
    category: "Office audio",
    priceUsd: null,
    summary: "Headset for office audio",
    description: "A headset for office calls and audio.",
    images: [
      arrivalImagePath("1789362811-UB200T.jpg"),
      arrivalImagePath("emeet-ub200t-headset-additional-1.png"),
      arrivalImagePath("emeet-ub200t-headset-additional-2.png"),
    ],
    features: ["Office headset"],
  },
  {
    slug: "emeet-pixy-wireless-2",
    name: "EMEET PIXY Wireless 2",
    category: "Wireless webcam",
    priceUsd: null,
    summary: "Wireless webcam",
    description: "An EMEET PIXY wireless webcam.",
    images: [
      arrivalImagePath("1785213484-EMEET_PIXY_Wireless_2.webp"),
      arrivalImagePath("emeet-pixy-wireless-2-additional-1.png"),
      arrivalImagePath("emeet-pixy-wireless-2-additional-2.png"),
      arrivalImagePath("emeet-pixy-wireless-2-additional-3.png"),
    ],
    features: ["Wireless webcam"],
  },
  {
    slug: "emeet-r2-webcam",
    name: "EMEET R2 Webcam",
    category: "Video conferencing",
    priceUsd: null,
    summary: "Webcam for video conferencing",
    description: "An EMEET R2 webcam for video conferencing.",
    images: [
      arrivalImagePath("1785131043-r2_front.webp"),
      arrivalImagePath("emeet-r2-webcam-additional-1.png"),
      arrivalImagePath("emeet-r2-webcam-additional-2.png"),
    ],
    features: ["Video conferencing webcam"],
  },
  {
    slug: "bluetooth-smart-glasses",
    name: "Bluetooth Smart Glasses",
    category: "Wearable tech",
    priceUsd: null,
    summary: "Bluetooth glasses for calls and music",
    description:
      "Bluetooth glasses for voice calls and music listening, with anti-blue-light lenses.",
    images: [
      arrivalImagePath(
        "Anti-Blue-Light-Multi-Function-Intelligent-for-Bluetooth-Glasses-Voice-Call-Music-Listening-1.jpg",
      ),
      arrivalImagePath("bluetooth-smart-glasses-additional-1.png"),
      arrivalImagePath("bluetooth-smart-glasses-additional-2.png"),
      arrivalImagePath("bluetooth-smart-glasses-additional-3.png"),
    ],
    features: [
      "Bluetooth voice calls",
      "Music listening",
      "Anti-blue-light lenses",
    ],
  },
  {
    slug: "inbertec-noise-cancelling-usb-headset",
    name: "Inbertec Noise-Cancelling Headset",
    category: "Office audio",
    priceUsd: null,
    summary: "USB and 3.5mm office headset",
    description:
      "A noise-cancelling Inbertec headset for office or home use with USB and 3.5mm connections.",
    images: [
      arrivalImagePath(
        "Inbertec-Standard-Noise-Cancelling-USB-3.5mm-Head-Phone-for-office-Home-Duo-C10DJU-3.webp",
      ),
      arrivalImagePath("inbertec-noise-cancelling-headset-additional-1.png"),
      arrivalImagePath("inbertec-noise-cancelling-headset-additional-2.png"),
    ],
    features: ["Noise-cancelling headset", "USB and 3.5mm connections"],
  },
];

const bestSellingProductEntries: ProductEntry[] = [
  {
    slug: "ihomey-3-in-1-bladeless-tower-fan",
    name: "IHomey 3-in-1 Bladeless Tower Fan",
    category: "Home appliances",
    priceUsd: null,
    summary: "Cold and hot bladeless tower fan with air purifier",
    description:
      "An IHomey 3-in-1 cold and hot bladeless tower fan with an air purifier.",
    images: [
      bestSellingImagePath(
        "1748858457-IHomey_3_In_1_Cold_And_Hot_Bladeless_Electric_Tower_Fan_With_Air_Purifier_AM-046__1_.jpg",
      ),
      bestSellingImagePath(
        "1748858468-IHomey_3_In_1_Cold_And_Hot_Bladeless_Electric_Tower_Fan_With_Air_Purifier_AM-046__2_.jpg",
      ),
    ],
    features: ["Cold and hot fan", "Bladeless design", "Air purifier"],
  },
  {
    slug: "laptop-ram",
    name: "Laptop RAM",
    category: "Computer components",
    priceUsd: 25,
    summary: "Memory module for laptops",
    description: "Laptop RAM for compatible computer systems.",
    images: [
      bestSellingImagePath("1750657270-laptop_ram.jpg"),
      bestSellingImagePath("laptop-ram-additional-1.png"),
      bestSellingImagePath("laptop-ram-additional-2.png"),
    ],
    features: ["Laptop memory module"],
  },
  {
    slug: "emeet-geniuscall-hs50",
    name: "EMEET GeniusCall HS50",
    category: "Office audio",
    priceUsd: 39.99,
    summary: "Headset for calls and meetings",
    description: "An EMEET GeniusCall HS50 headset for calls and meetings.",
    images: [
      bestSellingImagePath("1761472044-EMEET_GeniusCall_HS50__1_.webp"),
      bestSellingImagePath("emeet-geniuscall-hs50-additional-1.png"),
      bestSellingImagePath("emeet-geniuscall-hs50-additional-2.png"),
      bestSellingImagePath("emeet-geniuscall-hs50-additional-3.png"),
    ],
    features: ["Office headset", "Calls and meetings"],
  },
  {
    slug: "dell-emc-poweredge-t440-tower-server",
    name: "Dell EMC PowerEdge T440 Tower Server",
    category: "Servers",
    priceUsd: null,
    summary: "Dell EMC PowerEdge T440 tower server",
    description: "A Dell EMC PowerEdge T440 tower server.",
    images: [
      bestSellingImagePath("Dell-EMC-PowerEdge-T440-Tower-Server.webp"),
      bestSellingImagePath("dell-emc-poweredge-t440-additional-1.png"),
      bestSellingImagePath("dell-emc-poweredge-t440-additional-2.png"),
    ],
    features: ["Tower server"],
  },
  {
    slug: "dg08-bone-conduction-headphones",
    name: "DG08 Bone-Conduction Headphones",
    category: "Audio",
    priceUsd: null,
    summary: "Wireless bone-conduction headphones",
    description:
      "DG08 wireless bone-conduction headphones with Bluetooth 5.3, IPX6 rating, and a microphone.",
    images: [
      bestSellingImagePath(
        "DG08-Bone-Conduction-Headphones-BT5.3-Wireless-Earphones-IPX6-with-Mic.webp",
      ),
      bestSellingImagePath("dg08-bone-conduction-headphones-additional-1.png"),
      bestSellingImagePath("dg08-bone-conduction-headphones-additional-2.png"),
    ],
    features: [
      "Bone-conduction design",
      "Bluetooth 5.3",
      "IPX6 water resistance",
      "Built-in microphone",
    ],
  },
  {
    slug: "digital-display-mini-handheld-fan",
    name: "Digital Display Mini Handheld Fan",
    category: "Home appliances",
    priceUsd: null,
    summary: "Rechargeable foldable mini fan",
    description:
      "A USB-rechargeable, high-speed foldable mini handheld fan with a digital display.",
    images: [
      bestSellingImagePath(
        "Digital-Display-USB-Rechargeable-High-Speed-Mini-Hand-Held-Foldable-Cooling-Fan-3.jpg",
      ),
      bestSellingImagePath("digital-display-mini-handheld-fan-additional-1.png"),
      bestSellingImagePath("digital-display-mini-handheld-fan-additional-2.png"),
      bestSellingImagePath("digital-display-mini-handheld-fan-additional-3.png"),
    ],
    features: [
      "USB rechargeable",
      "Digital display",
      "Foldable handheld design",
    ],
  },
  {
    slug: "utim-pen-drive",
    name: "UTIM Pen Drive",
    category: "Storage",
    priceUsd: null,
    summary: "UTIM USB flash drive",
    description: "A UTIM USB pen drive for portable file storage.",
    images: [
      bestSellingImagePath("utim-pendrive-1.png"),
      bestSellingImagePath("utim-pen-drive-additional-1.png"),
      bestSellingImagePath("utim-pen-drive-additional-2.png"),
      bestSellingImagePath("utim-pen-drive-additional-3.png"),
    ],
    features: ["Portable USB storage"],
  },
  {
    slug: "utim-desktop-ram",
    name: "UTIM Desktop RAM",
    category: "Computer components",
    priceUsd: null,
    summary: "Memory module for desktop computers",
    description: "UTIM RAM for compatible desktop computer systems.",
    images: [
      bestSellingImagePath("utim-resktop-ram.webp"),
      bestSellingImagePath("utim-desktop-ram-additional-1.png"),
      bestSellingImagePath("utim-desktop-ram-additional-2.png"),
    ],
    features: ["Desktop memory module"],
  },
];

const additionalCategoryProducts: ProductEntry[] = [
  {
    slug: "eset-internet-security-single-user",
    name: "ESET Internet Security Single User for 1 Year",
    category: "Software",
    priceUsd: null,
    summary: "ESET Internet Security license for one user, valid for one year",
    description:
      "A one-year ESET Internet Security license for a single user.",
    images: [
      categoryProductImagePath(
        "software",
        "eset-internet-security-single-user-1-year.png",
      ),
      categoryProductImagePath(
        "software",
        "eset-internet-security-single-user-additional-1.png",
      ),
      categoryProductImagePath(
        "software",
        "eset-internet-security-single-user-additional-2.png",
      ),
    ],
    features: ["Internet security software", "Single-user license", "1-year term"],
  },
  {
    slug: "microsoft-office-professional-plus-2021",
    name: "Microsoft Office Professional Plus 2021",
    category: "Software",
    priceUsd: null,
    summary: "Microsoft Office Professional Plus 2021",
    description: "Microsoft Office Professional Plus 2021 software license.",
    images: [
      categoryProductImagePath(
        "software",
        "microsoft-office-professional-plus-2021-additional-1.png",
      ),
      categoryProductImagePath(
        "software",
        "microsoft-office-professional-plus-2021.png",
      ),
      categoryProductImagePath(
        "software",
        "microsoft-office-professional-plus-2021-additional-2.png",
      ),
    ],
    features: ["Office productivity software", "2021 edition"],
  },
  {
    slug: "microsoft-windows-11-professional",
    name: "Microsoft Windows 11 Professional",
    category: "Software",
    priceUsd: null,
    summary: "Microsoft Windows 11 Professional",
    description: "Microsoft Windows 11 Professional software license.",
    images: [
      categoryProductImagePath("software", "windows-11-pro.png"),
      categoryProductImagePath("software", "windows-11-pro-additional-1.png"),
      categoryProductImagePath("software", "windows-11-pro-additional-2.png"),
    ],
    features: ["Windows operating system", "Professional edition"],
  },
  {
    slug: "microsoft-windows-10-professional",
    name: "Microsoft Windows 10 Professional",
    category: "Software",
    priceUsd: null,
    summary: "Microsoft Windows 10 Professional",
    description: "Microsoft Windows 10 Professional software license.",
    images: [
      categoryProductImagePath("software", "windows-10-pro.png"),
      categoryProductImagePath("software", "windows-10-pro-additional-1.png"),
      categoryProductImagePath("software", "windows-10-pro-additional-2.png"),
    ],
    features: ["Windows operating system", "Professional edition"],
  },
  {
    slug: "kaspersky-internet-security",
    name: "Kaspersky Internet Security 1 User 1 Year",
    category: "Software",
    priceUsd: null,
    summary: "Kaspersky Internet Security for one user, valid for one year",
    description:
      "A one-year Kaspersky Internet Security license for a single user.",
    images: [
      categoryProductImagePath("software", "kaspersky-internet-security.png"),
    ],
    features: ["Internet security software", "Single-user license", "1-year term"],
  },
  {
    slug: "eset-internet-security-3-users",
    name: "ESET Internet Security 3 Users 1 Year",
    category: "Software",
    priceUsd: null,
    summary: "ESET Internet Security license for three users, valid for one year",
    description:
      "A one-year ESET Internet Security license for up to three users.",
    images: [
      categoryProductImagePath(
        "software",
        "eset-internet-security-3-users.png",
      ),
    ],
    features: ["Internet security software", "Three-user license", "1-year term"],
  },
  {
    slug: "kstar-hp930c-3000va",
    name: "KSTAR HP930C 3000VA Online UPS",
    category: "UPS & Power Solution",
    priceUsd: null,
    summary: "KSTAR HP930C 3000VA online UPS",
    description: "A KSTAR HP930C 3000VA online UPS for backup power.",
    images: [
      categoryProductImagePath("ups", "kstar-hp930c-3000va.png"),
      categoryProductImagePath("ups", "kstar-hp930c-3000va-additional-1.png"),
      categoryProductImagePath("ups", "kstar-hp930c-3000va-additional-2.png"),
    ],
    features: ["3000VA capacity", "Online UPS"],
  },
  {
    slug: "prolink-650va-offline-ups",
    name: "Prolink 650VA Offline UPS",
    category: "UPS & Power Solution",
    priceUsd: null,
    summary: "Prolink 650VA offline UPS",
    description: "A Prolink 650VA offline UPS for backup power.",
    images: [
      categoryProductImagePath("ups", "prolink-650va-offline.png"),
      categoryProductImagePath("ups", "prolink-650va-offline-additional-1.png"),
      categoryProductImagePath("ups", "prolink-650va-offline-additional-2.png"),
      categoryProductImagePath("ups", "prolink-650va-offline-additional-3.png"),
    ],
    features: ["650VA capacity", "Offline UPS"],
  },
  {
    slug: "kstar-memo-iii-6kva",
    name: "KSTAR MEMO III 6K S 6KVA UPS",
    category: "UPS & Power Solution",
    priceUsd: null,
    summary: "KSTAR MEMO III 6K S 6KVA UPS",
    description: "A KSTAR MEMO III 6K S 6KVA backup power UPS.",
    images: [
      categoryProductImagePath("ups", "kstar-memo-iii-6kva.png"),
      categoryProductImagePath("ups", "kstar-memo-iii-6kva-additional-1.png"),
      categoryProductImagePath("ups", "kstar-memo-iii-6kva-additional-2.png"),
    ],
    features: ["6KVA capacity", "KSTAR MEMO III series"],
  },
  {
    slug: "kstar-650va-offline-ups",
    name: "KSTAR 650VA Offline UPS",
    category: "UPS & Power Solution",
    priceUsd: null,
    summary: "KSTAR 650VA offline UPS",
    description: "A KSTAR 650VA offline UPS for backup power.",
    images: [
      categoryProductImagePath("ups", "kstar-650va-offline.png"),
      categoryProductImagePath("ups", "kstar-650va-offline-additional-1.png"),
      categoryProductImagePath("ups", "kstar-650va-offline-additional-2.png"),
    ],
    features: ["650VA capacity", "Offline UPS"],
  },
  {
    slug: "prolink-1200va-offline-ups",
    name: "Prolink 1200VA Offline UPS",
    category: "UPS & Power Solution",
    priceUsd: null,
    summary: "Prolink 1200VA offline UPS",
    description: "A Prolink 1200VA offline UPS for backup power.",
    images: [
      categoryProductImagePath("ups", "prolink-1200va-offline.png"),
      categoryProductImagePath("ups", "prolink-1200va-offline-additional-1.png"),
      categoryProductImagePath("ups", "prolink-1200va-offline-additional-2.png"),
    ],
    features: ["1200VA capacity", "Offline UPS"],
  },
];

const productEntriesBySlug = new Map<string, ProductEntry>();

for (const product of [
  ...popularProductEntries,
  ...newArrivalEntries,
  ...bestSellingProductEntries,
  ...additionalCategoryProducts,
]) {
  productEntriesBySlug.set(product.slug, product);
}

const USD_TO_BDT_ESTIMATE = 125.03;
const estimatedPricesBdt = new Map<string, number>([
  ["kalobee-gw13-pro-smartwatch", 4500],
  ["kalobee-sk44-smartwatch", 6500],
  ["emeet-pixy-ptz-webcam", 22000],
  ["smart-pet-feeder", 12000],
  ["ub200t-headset", 4500],
  ["emeet-pixy-wireless-2", 14500],
  ["emeet-r2-webcam", 8500],
  ["bluetooth-smart-glasses", 5500],
  ["inbertec-noise-cancelling-usb-headset", 8500],
  ["ihomey-3-in-1-bladeless-tower-fan", 32000],
  ["dell-emc-poweredge-t440-tower-server", 450000],
  ["dg08-bone-conduction-headphones", 3500],
  ["digital-display-mini-handheld-fan", 2200],
  ["utim-pen-drive", 800],
  ["utim-desktop-ram", 3500],
  ["eset-internet-security-single-user", 1500],
  ["microsoft-office-professional-plus-2021", 5000],
  ["microsoft-windows-11-professional", 5000],
  ["microsoft-windows-10-professional", 4000],
  ["kaspersky-internet-security", 1800],
  ["eset-internet-security-3-users", 2500],
  ["kstar-hp930c-3000va", 57000],
  ["prolink-650va-offline-ups", 6500],
  ["kstar-memo-iii-6kva", 145000],
  ["kstar-650va-offline-ups", 6500],
  ["prolink-1200va-offline-ups", 13500],
]);

function getEstimatedPriceBdt(product: ProductEntry) {
  if (product.priceUsd !== null) {
    return Math.round((product.priceUsd * USD_TO_BDT_ESTIMATE) / 50) * 50;
  }

  const estimate = estimatedPricesBdt.get(product.slug);

  if (estimate === undefined) {
    throw new Error(
      `Product "${product.slug}" is missing its estimated BDT price.`,
    );
  }

  return estimate;
}

export const products: StoreProduct[] = [...productEntriesBySlug.values()].map(
  (product, index) => {
    const verifiedDetails = VERIFIED_PRODUCT_DETAILS[product.slug];

    return {
      ...product,
      brand: getProductBrand(product.name),
      description: verifiedDetails?.description ?? product.description,
      features: verifiedDetails?.features ?? product.features,
      priceBdt: getEstimatedPriceBdt(product),
      priceIsEstimated: true,
      demoOfferPercent: 8 + index,
      sampleRating: SAMPLE_RATINGS[index % SAMPLE_RATINGS.length],
      specifications: verifiedDetails?.specifications ?? [],
      specificationSourceUrl: verifiedDetails?.sourceUrl,
    };
  },
);

const productsBySlug = new Map(products.map((product) => [product.slug, product]));

function withDemoOffers(entries: ProductEntry[]): StoreProduct[] {
  return entries.map((entry) => {
    const product = productsBySlug.get(entry.slug);

    if (!product) {
      throw new Error(
        `Product "${entry.slug}" is missing its demo offer assignment.`,
      );
    }

    return product;
  });
}

export const popularProducts = withDemoOffers(popularProductEntries);
export const newArrivals = withDemoOffers(newArrivalEntries);
export const bestSellingCatalogProducts = withDemoOffers(
  bestSellingProductEntries,
);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategorySlug(category: string) {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
