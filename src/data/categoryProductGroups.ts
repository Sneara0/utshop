export type CategoryProductGroup = {
  name: string;
  slug: string;
  banner: string;
  imageContainsTitle?: boolean;
  productSlugs: string[];
};

export const categoryProductGroups: CategoryProductGroup[] = [
  {
    name: "Gadget & Entertainment",
    slug: "gadget-and-entertainment",
    banner: "/category-banners/gadget-and-entertainment.png",
    imageContainsTitle: true,
    productSlugs: [
      "kalobee-gw13-pro-smartwatch",
      "emeet-pixy-ptz-webcam",
      "dg08-bone-conduction-headphones",
      "ihomey-3-in-1-bladeless-tower-fan",
      "smart-pet-feeder",
      "bluetooth-smart-glasses",
      "kalobee-sk44-smartwatch",
      "emeet-pixy-wireless-2",
      "120w-5-port-fast-charger",
    ],
  },
  {
    name: "Personal Computer",
    slug: "personal-computer",
    banner: "/imges/1748767405-category_personal_computer_icon.jpg",
    productSlugs: ["pultop-laptop-docking-station", "utim-pen-drive"],
  },
  {
    name: "PC Component",
    slug: "pc-component",
    banner: "/imges/1758706492-PC-Component.jpg",
    productSlugs: ["laptop-ram", "utim-desktop-ram"],
  },
  {
    name: "Smart Home & Office Solution",
    slug: "smart-home-and-office-solution",
    banner: "/imges/1758706539-Smart-Home-_-Office-Solution.jpg",
    productSlugs: [
      "smart-ceiling-fan-with-light",
      "emeet-smartcam-s600l",
      "emeet-officecore-m0-plus",
      "ub200t-headset",
      "inbertec-noise-cancelling-usb-headset",
      "emeet-geniuscall-hs50",
      "emeet-r2-webcam",
      "digital-display-mini-handheld-fan",
    ],
  },
  {
    name: "Server & Network",
    slug: "server-and-network",
    banner: "/imges/1760504020-server.jpg",
    productSlugs: ["dell-emc-poweredge-t440-tower-server"],
  },
  {
    name: "Software",
    slug: "software",
    banner: "/category-banners/software.png",
    imageContainsTitle: true,
    productSlugs: [
      "eset-internet-security-single-user",
      "microsoft-office-professional-plus-2021",
      "microsoft-windows-11-professional",
      "microsoft-windows-10-professional",
      "kaspersky-internet-security",
      "eset-internet-security-3-users",
    ],
  },
  {
    name: "UPS & Power Solution",
    slug: "ups-and-power-solution",
    banner: "/category-banners/ups-and-power-solution.png",
    imageContainsTitle: true,
    productSlugs: [
      "kstar-hp930c-3000va",
      "prolink-650va-offline-ups",
      "kstar-memo-iii-6kva",
      "kstar-650va-offline-ups",
      "prolink-1200va-offline-ups",
    ],
  },
];
