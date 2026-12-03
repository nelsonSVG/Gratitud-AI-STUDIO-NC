import SacredGeometryBg from '@/components/almas/magia/SacredGeometryBg';
import Navbar from '@/components/almas/magia/Navbar';
import HeroSection from '@/components/almas/magia/HeroSection';
import PainPointsSection from '@/components/almas/magia/PainPointsSection';
import TeacherSection from '@/components/almas/magia/TeacherSection';
import CurriculumSection from '@/components/almas/magia/CurriculumSection';
import MethodologySection from '@/components/almas/magia/MethodologySection';
import EnrollmentSection from '@/components/almas/magia/EnrollmentSection';
import ArcanoAnnouncementSection from '@/components/almas/magia/ArcanoAnnouncementSection';
import FaqSection from '@/components/almas/magia/FaqSection';
import Footer from '@/components/almas/magia/Footer';
import CourseHelp from '@/components/almas/magia/CourseHelp';
import {getCourseSettings, pricingFromSettings} from '@/lib/almas/settings';
import {COURSE_OVERVIEW, FAQ_ITEMS, INSTRUCTOR_BIO, SCHEDULE_INFO} from '@/lib/almas/magia-data';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const settings = await getCourseSettings();
  const pricing = pricingFromSettings(settings);
  const envReady = process.env.ALMAS_WOMPI_CHECKOUT_ENABLED === 'true' && !!process.env.ALMAS_DATABASE_URL && !!process.env.ALMAS_WOMPI_PUBLIC_KEY && !!process.env.ALMAS_WOMPI_INTEGRITY_SECRET && !!process.env.ALMAS_WOMPI_EVENTS_SECRET && !!process.env.ALMAS_WOMPI_PRIVATE_KEY && !!process.env.ALMAS_APP_URL;
  const wompiEnabled = envReady && settings?.wompi_enabled === true;
  const siteUrl = process.env.ALMAS_APP_URL || 'https://almasengratitud.com';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organizacion`,
        name: 'Almas en Gratitud',
        url: siteUrl,
        logo: `${siteUrl}/assets/almas/logos/SIMBOLO_3_585aa869.svg`,
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#felipetrujillo`,
        name: 'Felipe Trujillo',
        jobTitle: 'Teólogo, Magíster en Filosofía Contemporánea con Estudios Doctorales en Filosofía',
        description: INSTRUCTOR_BIO.headline,
        worksFor: {'@id': `${siteUrl}/#organizacion`},
      },
      {
        '@type': 'Course',
        '@id': `${siteUrl}/magia-i#magiai`,
        name: 'Curso de Magia I: Fundamentos de la Práctica Mágica',
        description: COURSE_OVERVIEW.description,
        provider: {'@id': `${siteUrl}/#organizacion`},
        instructor: {'@id': `${siteUrl}/#felipetrujillo`},
        inLanguage: 'es',
        educationalLevel: 'Principiante',
        offers: {
          '@type': 'Offer',
          price: String(pricing.fullPrice),
          priceCurrency: 'COP',
          availability: 'https://schema.org/InStock',
          url: `${siteUrl}/magia-i#inscripcion`,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
          startDate: '2026-11-23',
          courseWorkload: 'PT8W',
          description: `${SCHEDULE_INFO.totalModules} encuentros en vivo por Zoom, ${SCHEDULE_INFO.cadence}, ${SCHEDULE_INFO.sessionLength}.`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {'@type': 'Answer', text: item.answer},
        })),
      },
    ],
  };
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}} />
      <SacredGeometryBg />
      <Navbar />
      <main>
        <HeroSection pricing={pricing} />
        <PainPointsSection />
        <TeacherSection />
        <CurriculumSection />
        <MethodologySection />
        <EnrollmentSection wompiEnabled={wompiEnabled} pricing={pricing} />
        <ArcanoAnnouncementSection />
        <FaqSection wompiEnabled={wompiEnabled} />
      </main>
      <Footer />
      <CourseHelp wompiEnabled={wompiEnabled} />
    </div>
  );
}
