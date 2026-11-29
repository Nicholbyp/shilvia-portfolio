
import {
  Column,
  Heading,
  Media,
  Meta,
  Schema,
  Text,
  Row,
  Tag,
} from "@once-ui-system/core";

import { baseURL, person } from "@/resources";

const certificates = [
 {
  title: "Certificate of Achievement – TOEFL Prediction Test",
  issuer: "Central Course",
  date: "28 November 2026",
  description:
    "English proficiency assessment covering listening comprehension, structure and written expression, and reading comprehension.",
  image: "/images/certificates/toefl-certificate.png",
  category: "Language Certification",
},
  {
    title: "Internship Completion Certificate",
    issuer: "Perumda Air Minum Kota Surakarta",
    date: "July 2026",
    description:
      "Completed an internship in the Customer Service (Call Center & Marketing) Division. Responsibilities included handling customer complaints, providing service information, managing complaint data, coordinating follow-ups with related divisions, processing data using Microsoft Excel, preparing reports, and supporting service marketing activities. This experience strengthened skills in customer service, communication, administration, data analysis, problem solving, and teamwork.",
    image: "/images/certificates/pdamsertif.jpeg",
    category: "Internship",
  },
  {
    title: "Store Sales Assistant Competency Certificate",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    date: "June 2022 – June 2025",
    description:
      "Professional competency certification in Store Sales Assistant.",
    image: "/images/certificates/bnsp.png",
    category: "Professional Certification",
  },
];

export async function generateMetadata() {
  return Meta.generate({
    title: `Certificates – ${person.name}`,
    description: `Professional certifications and achievements by ${person.name}`,
    baseURL: baseURL,
    path: "/certificates",
  });
}

export default function Certificates() {
  return (
    <Column maxWidth="m" gap="xl">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={`Certificates – ${person.name}`}
        description={`Professional certifications and achievements by ${person.name}`}
        path="/certificates"
        image={`/api/og/generate?title=${encodeURIComponent(
          `Certificates – ${person.name}`
        )}`}
        author={{
          name: person.name,
          url: baseURL,
          image: `${baseURL}/images/avatar.jpg`,
        }}
      />

      <Column fillWidth gap="m">
        <Heading variant="display-strong-xl">
          Certificates
        </Heading>
        <Text variant="body-default-l" onBackground="neutral-weak">
          Professional certifications, language proficiency, and
          competency achievements.
        </Text>
      </Column>

      <Column fillWidth gap="xl">
        {certificates.map((certificate, index) => (
          <Column key={certificate.title} fillWidth gap="m">
            <Media
              src={certificate.image}
              alt={certificate.title}
              aspectRatio="16 / 9"
              enlarge
            />

            <Column fillWidth gap="xs">
              <Row
                fillWidth
                horizontal="between"
                vertical="center"
                wrap
                gap="8"
              >
                <Tag label={certificate.category} />
                <Text
                  variant="body-default-s"
                  onBackground="neutral-weak"
                >
                  {String(index + 1).padStart(2, "0")}
                </Text>
              </Row>

              <Heading variant="heading-strong-l">
                {certificate.title}
              </Heading>

              <Text variant="body-default-m">
                {certificate.issuer}
              </Text>

              <Text
                variant="body-default-s"
                onBackground="neutral-weak"
              >
                {certificate.date}
              </Text>

              <Text
                variant="body-default-m"
                onBackground="neutral-weak"
              >
                {certificate.description}
              </Text>
            </Column>
          </Column>
        ))}
      </Column>
    </Column>
  );
}
