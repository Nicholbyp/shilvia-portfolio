
import {
  Avatar,
  Button,
  Carousel,
  Column,
  Heading,
  Icon,
  IconButton,
  Tag,
  Text,
  Meta,
  Schema,
  Row,
} from "@once-ui-system/core";
import { baseURL, about, person, social } from "@/resources";
import TableOfContents from "@/components/about/TableOfContents";
import styles from "@/components/about/about.module.scss";
import React from "react";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });

  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function About() {
  const structure = [
    {
      title: about.intro.title,
      display: about.intro.display,
      items: [],
    },
    {
      title: about.work.title,
      display: about.work.display,
      items: about.work.experiences.map((experience) => experience.company),
    },
    {
      title: about.studies.title,
      display: about.studies.display,
      items: about.studies.institutions.map((institution) => institution.name),
    },
    {
      title: "Organization & Leadership Experience",
      display: true,
      items: ["Management Student Association", "Student Council (OSIS)"],
    },
    {
      title: about.technical.title,
      display: about.technical.display,
      items: about.technical.skills.map((skill) => skill.title),
    },
  ];

  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {about.tableOfContent.display && (
        <Column
          left="0"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          position="fixed"
          paddingLeft="24"
          gap="32"
          s={{ hide: true }}
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}

      <Row fillWidth s={{ direction: "column" }} horizontal="center">
        {about.avatar.display && (
          <Column
            className={styles.avatar}
            top="64"
            fitHeight
            position="sticky"
            s={{ position: "relative", style: { top: "auto" } }}
            xs={{ style: { top: "auto" } }}
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <Avatar src={person.avatar} size="xl" aria-label={person.name} />

            <Row gap="8" vertical="center">
              <Icon onBackground="accent-weak" name="home" />
              Surakarta, Indonesia
            </Row>

            {person.languages && person.languages.length > 0 && (
              <Row wrap gap="8">
                {person.languages.map((language, index) => (
                  <Tag key={index} size="l">
                    {language}
                  </Tag>
                ))}
              </Row>
            )}
          </Column>
        )}

        <Column className={styles.blockAlign} flex={9} maxWidth={40}>
          <Column
            id={about.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {about.calendar.display && (
              <Row
                fitWidth
                border="brand-alpha-medium"
                background="brand-alpha-weak"
                radius="full"
                padding="4"
                gap="8"
                marginBottom="m"
                vertical="center"
                className={styles.blockAlign}
                style={{
                  backdropFilter: "blur(var(--static-space-1))",
                }}
              >
                <Icon paddingLeft="12" name="calendar" onBackground="brand-weak" />
                <Row paddingX="8">Let's Connect</Row>
                <IconButton
                  href={about.calendar.link}
                  data-border="rounded"
                  variant="secondary"
                  icon="chevronRight"
                  aria-label="Schedule a call"
                />
              </Row>
            )}

            <Heading className={styles.textAlign} variant="display-strong-xl">
              {person.name}
            </Heading>

            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>

            {social.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="center"
                fitWidth
                data-border="rounded"
              >
                {social
                  .filter((item) => item.essential)
                  .map(
                    (item) =>
                      item.link && (
                        <React.Fragment key={item.name}>
                          <Row s={{ hide: true }}>
                            <Button
                              href={item.link}
                              prefixIcon={item.icon}
                              label={item.name}
                              size="s"
                              weight="default"
                              variant="secondary"
                            />
                          </Row>

                          <Row hide s={{ hide: false }}>
                            <IconButton
                              size="l"
                              href={item.link}
                              icon={item.icon}
                              variant="secondary"
                              aria-label={item.name}
                            />
                          </Row>
                        </React.Fragment>
                      ),
                  )}

                <Button
                  href="/cv.pdf"
                  label="Download CV"
                  size="s"
                  weight="default"
                  variant="secondary"
                />
              </Row>
            )}
          </Column>

          {about.intro.display && (
            <Column
              textVariant="body-default-l"
              fillWidth
              gap="m"
              marginBottom="xl"
            >
              {about.intro.description}
            </Column>
          )}

          {/* WORK EXPERIENCE */}
          {about.work.display && (
            <>
              <Heading
                as="h2"
                id={about.work.title}
                variant="display-strong-s"
                marginBottom="m"
              >
                {about.work.title}
              </Heading>

              <Column fillWidth gap="l" marginBottom="40">
                {about.work.experiences.map((experience, index) => (
                  <Column
                    key={`${experience.company}-${experience.role}-${index}`}
                    fillWidth
                  >
                    <Row
                      fillWidth
                      horizontal="between"
                      vertical="end"
                      marginBottom="4"
                    >
                      <Text id={experience.company} variant="heading-strong-l">
                        {experience.company}
                      </Text>

                      <Text
                        variant="heading-default-xs"
                        onBackground="neutral-weak"
                      >
                        {experience.timeframe}
                      </Text>
                    </Row>

                    <Text
                      variant="body-default-s"
                      onBackground="brand-weak"
                      marginBottom="m"
                    >
                      {experience.role}
                    </Text>

                    <Column as="ul" gap="16">
                      {experience.achievements.map(
                        (achievement: React.ReactNode, index: number) => (
                          <Text
                            as="li"
                            variant="body-default-m"
                            key={`${experience.company}-${index}`}
                          >
                            {achievement}
                          </Text>
                        ),
                      )}
                    </Column>

                    {experience.images && experience.images.length > 0 && (
                      <Column fillWidth paddingTop="m">
                        <Carousel
                          className={styles.glassCarousel}
                          controls
                          indicator={false}
                          sizes="(max-width: 960px) 100vw, 960px"
                          aspectRatio="16 / 9"
                          items={experience.images.map((image) => ({
                            slide: image.src,
                            alt: image.alt,
                          }))}
                        />
                      </Column>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {/* EDUCATION */}
          {about.studies.display && (
            <>
              <Heading
                as="h2"
                id={about.studies.title}
                variant="display-strong-s"
                marginBottom="m"
              >
                {about.studies.title}
              </Heading>

              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => (
                  <Column
                    key={`${institution.name}-${index}`}
                    fillWidth
                    gap="4"
                  >
                    <Text id={institution.name} variant="heading-strong-l">
                      {institution.name}
                    </Text>

                    <Text
                      variant="heading-default-xs"
                      onBackground="neutral-weak"
                    >
                      {institution.description}
                    </Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

          {/* ORGANIZATION & LEADERSHIP EXPERIENCE */}
          <Column fillWidth gap="m" marginBottom="40">
            <Heading
              as="h2"
              id="Organization & Leadership Experience"
              variant="display-strong-s"
              marginBottom="m"
            >
              Organization & Leadership Experience
            </Heading>

            <Column fillWidth gap="l">
              <Column fillWidth gap="4">
                <Row fillWidth horizontal="between" vertical="end" wrap>
                  <Text variant="heading-strong-l">
                    Management Student Association
                  </Text>

                  <Text
                    variant="heading-default-xs"
                    onBackground="neutral-weak"
                  >
                    Sep 2024 – Present
                  </Text>
                </Row>

                <Text variant="body-default-s" onBackground="brand-weak">
                  Active Member · Himpunan Mahasiswa Jurusan Manajemen
                </Text>
              </Column>

              <Column fillWidth gap="4">
                <Row fillWidth horizontal="between" vertical="end" wrap>
                  <Text variant="heading-strong-l">
                    Student Council (OSIS)
                  </Text>

                  <Text
                    variant="heading-default-xs"
                    onBackground="neutral-weak"
                  >
                    Jun 2019 – Jul 2020
                  </Text>
                </Row>

                <Text variant="body-default-s" onBackground="brand-weak">
                  Secretary · OSIS SMK
                </Text>
              </Column>
            </Column>
          </Column>

          {/* TECHNICAL SKILLS */}
          {about.technical.display && (
            <>
              <Heading
                as="h2"
                id={about.technical.title}
                variant="display-strong-s"
                marginBottom="40"
              >
                {about.technical.title}
              </Heading>

              <Column fillWidth gap="l">
                {about.technical.skills.map((skill, index) => (
                  <Column
                    key={`${skill.title}-${index}`}
                    fillWidth
                    gap="4"
                  >
                    <Text id={skill.title} variant="heading-strong-l">
                      {skill.title}
                    </Text>

                    <Text
                      variant="body-default-m"
                      onBackground="neutral-weak"
                    >
                      {skill.description}
                    </Text>

                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8" paddingTop="8">
                        {skill.tags.map((tag, tagIndex) => (
                          <Tag
                            key={`${skill.title}-${tagIndex}`}
                            size="l"
                            prefixIcon={tag.icon}
                          >
                            {tag.name}
                          </Tag>
                        ))}
                      </Row>
                    )}

                    {skill.images && skill.images.length > 0 && (
                      <Column fillWidth paddingTop="m">
                        <Carousel
                          className={styles.glassCarousel}
                          controls
                          indicator={false}
                          sizes="(max-width: 960px) 100vw, 960px"
                          aspectRatio="16 / 9"
                          items={skill.images.map((image) => ({
                            slide: image.src,
                            alt: image.alt,
                          }))}
                        />
                      </Column>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {/* SOFT SKILLS */}
<Column fillWidth gap="m" marginTop="32" marginBottom="40">
  <Heading
    as="h2"
    id="Soft Skills"
    variant="display-strong-s"
    marginBottom="m"
  >
    Soft Skills
  </Heading>

  <Text variant="body-default-m" onBackground="neutral-weak">
    Komunikasi yang baik, active listening, memahami kebutuhan pelanggan,
    complaint handling dan problem-solving, ketelitian, tanggung jawab,
    adaptasi, kerja sama tim, serta kemampuan bekerja secara efektif
    di bawah tekanan.
  </Text>
</Column>

{/* HARD SKILLS */}
<Column fillWidth gap="m" marginTop="32" marginBottom="40">
  <Heading
    as="h2"
    id="Hard Skills"
    variant="display-strong-s"
    marginBottom="m"
  >
    Hard Skills
  </Heading>

  <Text variant="body-default-m" onBackground="neutral-weak">
    Customer Service, Complaint Handling, Data Entry, Data Recapitulation,
    Microsoft Word, Microsoft Excel, Google Sheets (VLOOKUP dan Pivot Table),
    Administrative Management, Cashier Operation, Sales Administration,
    Stock Opname, Product Promotion, serta Document Management.
  </Text>
</Column>
        </Column>
      </Row>
    </Column>
  );
}
