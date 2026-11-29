import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Shilvia",
  lastName: "Putriyani",
  name: `Shilvia Putriyani`,
  role: "Customer Service · Business Operations · Administration",
  avatar: "/images/formal.jpeg",
  email: "shilviaputriyani06@gmail.com",
  location: "Asia/Jakarta", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["Bahasa Indonesia", "English"], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const certificates = {
  path: "/certificates",
  label: "Certificates",
  title: `Certificates – ${person.name}`,
  description: `Professional certifications and achievements by ${person.name}`,
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Updates about customer service, business operations, and administration.</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/shilviapy",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/shilvia-putriyani-4a0b56379/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/shilviapy/",
    essential: false,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@shilviapy",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio of ${person.name} - Administration, Customer Service, and Business Operations`,
  headline: <>Organization, Service & Business Operations</>,
  featured: {
    display: false,
    title: <>Selected Projects</>,
    href: "/work",
  },
  subline: (
    <>
      I'm {person.firstName} {person.lastName}, a Management student
      based in Surakarta, Central Java, Indonesia.
      With experience in customer service, business operations, and administration, I enjoy organizing information,
      supporting daily activities, and creating positive service experiences.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, a Management student at STIE Surakarta with experience in customer service, business operations, and administration.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
  display: true,
  link: `mailto:${person.email}`,
},
  intro: {
  display: true,
  title: "Introduction",
  description: (
    <>
      I'm {person.firstName}, a Management student with experience
      in customer service, business operations, and administration. I enjoy managing information, preparing reports,
      organizing daily tasks, and supporting efficient workflows.
    </>
  ),
},
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
         company: "PDAM Toya Wening (PDAM Surakarta)",
    timeframe: "Feb 2026 - Jul 2026",
    role: "Call Center / Customer Service Intern",
    achievements: [
      <>
        Assisted customers by handling inquiries, complaints, and service-related
        requests through customer service channels.
      </>,
      <>
        Recorded and managed customer complaint reports to support follow-up
        and service resolution.
      </>,
      <>
        Communicated service information clearly and helped ensure customer
        concerns were handled appropriately.
      </>,
    ],
    images: [
  {
    src: "/images/experience/csfoto.jpeg",
    alt: "Shilvia during her customer service internship at PDAM",
    width: 640,
    height: 360,
  },
  {
    src: "/images/experience/kdua.png",
    alt: "Customer service activities at PDAM Surakarta",
    width: 640,
    height: 360,
  },
  {
    src: "/images/experience/diri.jpeg",
    alt: "Customer service activities at PDAM Surakarta",
    width: 640,
    height: 360,
  },
  {
    src: "/images/experience/csp2.jpeg",
    alt: "Customer service activities at PDAM Surakarta",
    width: 640,
    height: 360,
  },
],

  },
  {
    company: "Waroeng Kuota",
    timeframe: "Dec 2023 - Feb 2026",
    role: "Counter Staff / Sales Administration",
    achievements: [
      <>
        Assisted customers with product inquiries, purchases, and
        information about available services.
      </>,
      <>
        Supported sales administration, transaction recording, and
        daily counter operations.
      </>,
      <>
        Helped maintain product information and provide friendly
        customer service.
      </>,
    ],
    images: [
      {
    src: "/images/wk/wk.jpeg",
    alt: "Waoroeng Kuota counter staff assisting customers",
    width: 640,
    height: 360,
  },
  {
    src: "/images/wk/pwk.jpeg",
    alt: "Waroeng Kuota counter staff assisting customers",
    width: 640,
    height: 360,
  },
  {
    src: "/images/wk/wkj.png",
    alt: "Waroeng Kuota counter staff assisting customers",
    width: 640,
    height: 360,
  },

    ],
  },
  {
    company: "J.CO Donuts & Coffee",
    timeframe: "Aug 2022 - Sep 2023",
    role: "Cashier",
    achievements: [
      <>
        Handled customer transactions and cashier operations accurately.
      </>,
      <>
        Assisted customers with orders and provided information about
        available products.
      </>,
      <>
        Supported daily store operations and maintained a positive
        customer experience.
      </>,
    ],
    images: [],
  },
  {
    company: "Transmart Solo",
    timeframe: "Jul 2021 - Dec 2021",
    role: "Cashier Intern",
    achievements: [
      <>
        Assisted with cashier operations and customer transactions.
      </>,
      <>
        Helped customers during the checkout process and supported
        daily store activities.
      </>,
      <>
        Learned basic retail service procedures, transaction handling,
        and customer communication.
      </>,
    ],
    images: [],
  },
],

  },
 studies: {
  display: true,
  title: "Education",
  institutions: [
    {
      name: "Sekolah Tinggi Ilmu Ekonomi Surakarta",
      description: <>
        Bachelor's Degree in Management (S1 Manajemen).
        Currently pursuing studies, 2023 - Present.
      </>,
    },
    {
      name: "SMK Negeri 6 Surakarta",
      description: <>
        Vocational High School education with a focus on
        Online Business and Marketing (Bisnis Daring dan Pemasaran),
        2019 - 2022.
      </>,
    },
  ],
},
  
  technical: {
  display: true,
  title: "Skills & Expertise",
  skills: [
    {
      title: "Customer Service & Communication",
      description: <>
        Experienced in assisting customers, handling inquiries and complaints,
        providing product information, and maintaining positive customer relationships.
      </>,
      tags: [
        { name: "Customer Service", icon: "person" },
        { name: "Customer Handling", icon: "person" },
        { name: "Complaint Handling", icon: "email" },
        { name: "Communication", icon: "email" },
      ],
      images: [
          {
    src: "/images/experience/pdam02.jpeg",
    alt: " Customer service activities at PDAM Surakarta",
    width: 640,
    height: 360,
  },
            {
    src: "/images/experience/mkt.jpeg",
    alt: " Customer service activities at PDAM Surakarta",
    width: 640,
    height: 360,
  },
   {
    src: "/images/experience/pdam2.jpeg",
    alt: "Customer service activities at PDAM Surakarta",
    width: 640,
    height: 360,
  },
    
    {
    src: "/images/experience/nw.jpeg",
    alt: " Customer service activities at PDAM Surakarta",
    width: 640,
    height: 360,
  },
      {
    src: "/images/experience/pdam3.jpeg",
    alt: "Customer service activities at PDAM Surakarta",
    width: 640,
    height: 360,
  },
      ],
    },
    {
      title: "Administration, Data Management & Business Operations",
      description: <>
        Experienced in sales administration, transaction and data recording, stock management, product information, and supporting daily business operations through organized administrative processes.
      </>,
      tags: [
        { name: "Business Operations", icon: "grid" },
        { name: "Sales Administration", icon: "grid" },
        { name: "Product Information", icon: "grid" },
        { name: "Transaction Recording", icon: "grid" },
         { name: "Data Recapitulation", icon: "grid" },
        { name: "Stock Management", icon: "grid" },
      ],
      images: [
           {
    src: "/images/konter/spread.png",
    alt: "Counter operations and sales administration",
    width: 640,
    height: 360,
  },

  {
    src: "/images/konter/spread2.png",
    alt: "Counter operations and sales administration",
    width: 640,
    height: 360,
  }
      ],
    },
    {
      title: "Cashier & Retail Operations",
      description: <>
        Familiar with cashier operations, customer transactions, order handling,
        and supporting smooth retail and food service activities.
      </>,
      tags: [
        { name: "Cashier Operations", icon: "grid" },
        { name: "POS Transactions", icon: "grid" },
        { name: "Retail Service", icon: "grid" },
        { name: "Customer Service", icon: "person" },
      ],
      images: [
           {
    src: "/images/kasir/kasir1.jpeg",
    alt: "jco cashier operations and customer transactions",
    width: 640,
    height: 360,
  },
  {
    src: "/images/kasir/kasir2.jpeg",
    alt: "jco cashier operations and customer transactions",
    width: 640,
    height: 360,
  }
      ],
    },
    {
      title: "Office & Digital Tools",
      description: <>
        Familiar with using office productivity tools to support document
        preparation, data management, and administrative tasks.
      </>,
      tags: [
        { name: "Microsoft Word", icon: "grid" },
        { name: "Microsoft Excel", icon: "grid" },
        { name: "Google Sheets", icon: "grid" },
        { name: "Microsoft Office", icon: "grid" },
      ],
      images: [
        {
          src: "/images/office/rmh.png",
          alt: "microsoft office tools for administration and data management",
          width: 640,
          height: 360,
        },
        {
          src: "/images/office/skotel1.png",
          alt: "microsoft office tools for administration and data management",
          width: 640,
          height: 360,
        },
{
          src: "/images/office/skotel2.png",
          alt: "microsoft office tools for administration and data management",
          width: 640,
          height: 360,
        },
        {
          src: "/images/office/alatbahan.png",
          alt: "microsoft office tools for administration and data management",
          width: 640,
          height: 360,
        },
        {
          src: "/images/office/alatbahan2.png",
          alt: "microsoft office tools for administration and data management",
          width: 640,
          height: 360,
        },
       {
          src: "/images/office/timeline.png",
          alt: "microsoft office tools for administration and data management",
          width: 640,
          height: 360,
        },
        {
          src: "/images/office/timeline2.png",
          alt: "microsoft office tools for administration and data management",
          width: 640,
          height: 360,
        }, 
      ],
    },
  ],
}
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Insights on Customer Service & Business Operations",
  description: `Articles and insights by ${person.name} about customer service, administration, and business operations.`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Work & Activities – ${person.name}`,
  description: `Professional experience and selected activities by ${person.name}.`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery, certificates };
