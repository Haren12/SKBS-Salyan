import { GalleryImage, NewsPost } from "./types";

import imgCulture from "./assets/images/gallery_nepalese_culture_1782272784110-1.jpg";
import imgClassroom from "./assets/images/gallery_classroom_learning_1782272800197.jpg";
import imgSports from "./assets/images/gallery_sports_tournament_1782272821417.jpg";
import imgTrophies from "./assets/images/gallery_students_trophies_1782272837752.jpg";
import imgAssembly from "./assets/images/gallery_school_assembly_1782272750650.jpg";
import imgPrincipal from "./assets/images/gallery_principal_rokaya_1782272766454.jpg";

export const INITIAL_GALLERY: GalleryImage[] = [
  {
    id: "g1",
    url: imgCulture,
    category: "events",
    caption: "Students celebrating Nepalese cultural heritage in traditional attire during the annual function.",
    captionNe: "वार्षिक उत्सवका क्रममा परम्परागत नेपाली सांस्कृतिक भेषभूषामा सजिएका छात्राहरू।"
  },
  {
    id: "g2",
    url: imgClassroom,
    category: "classroom",
    caption: "Interactive classroom learning session guided by our experienced faculty members.",
    captionNe: "हाम्रा अनुभवी शिक्षकद्वारा कक्षाकोठामा गराइरहेको अन्तरक्रियात्मक शिक्षण सिकाई।"
  },
  {
    id: "g3",
    url: imgSports,
    category: "sports",
    caption: "Students displaying high teamwork and sportsmanship during a regional sports tournament.",
    captionNe: "क्षेत्रीय खेलकुद प्रतियोगितामा उत्कृष्ट खेल प्रदर्शन गर्दै छात्रहरू।"
  },
  {
    id: "g4",
    url: imgTrophies,
    category: "events",
    caption: "Outstanding students proudly showcasing their trophies and certificates with flags.",
    captionNe: "ट्रफी तथा प्रमाणपत्रका साथ नेपाली राष्ट्रिय झण्डा र हाउसको झण्डा समातेर खुसी मनाउँदै विद्यार्थीहरू।"
  },
  {
    id: "g5",
    url: imgAssembly,
    category: "school",
    caption: "Morning assembly and student lineup in front of the modern school building.",
    captionNe: "आधुनिक विद्यालय भवन अगाडि बिहानी प्रार्थना सभामा पंक्तिबद्ध विद्यार्थीहरू।"
  },
  {
    id: "g6",
    url: imgPrincipal,
    category: "school",
    caption: "Our respected Principal, Mr. Thulung Rai, at his desk.",
    captionNe: "आफ्नो कार्यकक्षमा कार्यरत् आदरणीय प्राचार्य श्री थुलुङ राई।"
  }
];

export const INITIAL_NEWS: NewsPost[] = [
  {
    id: "n1",
    title: "Admissions Officially Open for Academic Session 2083!",
    titleNe: "शैक्षिक सत्र २०८३ को लागि नयाँ भर्ना आवेदन खुल्यो!",
    date: "2026-06-20",
    category: "notice",
    summary: "Registration is now open for ECD, Nursery to Grade 10. Fill out the online application or visit the administration office today.",
    summaryNe: "प्रारम्भिक बाल विकास (ECD), नर्सरी देखि कक्षा १० सम्म नयाँ भर्ना आवेदन खुला भएको छ। अनलाइन फारम भर्नुहोस् वा विद्यालय भ्रमण गर्नुहोस्।",
    content: "Shree Krishna Boarding School announces the commencement of student registrations for the upcoming academic session 2083 B.S. We invite parents and guardians to secure enrollments early to avoid missing available slots. Entrance evaluation dates will be published on our website and notified directly via SMS to registered numbers. Limited hostel seats are available for students from remote parts of Salyan.",
    contentNe: "श्री कृष्ण बोर्डिङ स्कूलले आगामी शैक्षिक सत्र २०८३ को लागि विद्यार्थी भर्ना आवेदन दर्ता सुरु भएको घोषणा गर्दछ। सिट सीमित भएकाले अभिभावकहरूलाई समयमै आफ्नो बालबालिकाको सिट सुरक्षित गर्न अनुरोध गरिन्छ। प्रवेश परीक्षाको मिति वेबसाइट र एसएमएस मार्फत जानकारी गराइनेछ। सल्यानका दुर्गम क्षेत्रका विद्यार्थीहरूका लागि सीमित छात्रवास सिटहरू पनि उपलब्ध छन्।"
  },
  {
    // Real photos of sports
    id: "n2",
    title: "SKBS Triumphs at Bangad Kupinde Municipality Sports Meet",
    titleNe: "बनगाड कुपिण्डे नगरपालिका खेलकुद प्रतियोगितामा SKBS को ऐतिहासिक विजय",
    date: "2026-06-15",
    category: "news",
    summary: "Our boys' athletics and kabaddi teams clinched first place trophies at the municipal-level sports championship.",
    summaryNe: "नगरपालिका स्तरीय खेलकुद प्रतियोगितामा हाम्रो छात्र एथलेटिक्स र कबड्डी टोलीले प्रथम स्थान सहित ट्रफी हात पार्न सफल।",
    content: "In a spectacular display of teamwork, athletics, and strategy, the students of Shree Krishna Boarding School emerged victorious at the Bangad Kupinde Municipality Inter-School Sports Tournament. The boys' kabaddi team clinched the championship gold, while our athletic contingent set new local records. Principal Thulung Rai extended congratulations to the coaches and players during a morning assembly celebration.",
    contentNe: "बनगाड कुपिण्डे नगरपालिका अन्तर-विद्यालय खेलकुद प्रतियोगितामा श्री कृष्ण बोर्डिङ स्कूलका विद्यार्थीहरूले उत्कृष्ट प्रदर्शन गर्दै प्रथम स्थान हासिल गरेका छन्। हाम्रो कबड्डी टोलीले स्वर्ण पदक र ट्रफी हात पारेको छ भने एथलेटिक्स विधामा पनि नयाँ रेकर्ड कायम गरिएको छ। प्राचार्य थुलुङ राईले बिहानी सभामा खेलाडी र प्रशिक्षकहरूलाई बधाई ज्ञापन गर्नुभयो।"
  },
  {
    id: "n3",
    title: "Notice: Quarterly Parents-Teachers Meeting (PTM)",
    titleNe: "सूचना: त्रैमासिक अभिभावक-शिक्षक अन्तरक्रिया भेला",
    date: "2026-06-10",
    category: "notice",
    summary: "Dear parents, please attend the mandatory PTM scheduled for Friday to collect report cards and discuss academic progress.",
    summaryNe: "आदरणीय अभिभावकहरू, नतिजा संकलन र शैक्षिक प्रगतिको छलफलका लागि यस शुक्रबार हुने अभिभावक-शिक्षक भेलामा उपस्थित भइदिनुहोला।",
    content: "This is to notify all parents and guardians that our first quarterly Parent-Teacher Meeting (PTM) for the session is scheduled for Friday, June 26, from 10:00 AM to 3:00 PM in respective classrooms. Results of the unit assessments will be distributed, and teachers will provide personalized feedback on student progress. Your active participation is critical to supporting your child's educational roadmap.",
    contentNe: "सबै अभिभावक तथा संरक्षकहरूका लागि यो सूचना प्रकाशित गरिएको छ कि पहिलो त्रैमासिक अभिभावक-शिक्षक भेला (PTM) यस शुक्रबार (तदनुसार असार १२ गते) बिहान १०:०० बजेदेखि दिउँसो ३:०० बजेसम्म सम्बन्धित कक्षा कोठामा आयोजना हुनेछ। परीक्षाको नतिजा वितरण गरिनुका साथै विद्यार्थीको शैक्षिक प्रगति बारे छलफल हुनेछ।"
  },
  {
    id: "n4",
    title: "SKBS Welcomes New Smart Boards and Digital Audio Visual Aids",
    titleNe: "SKBS मा आधुनिक स्मार्ट बोर्ड र डिजिटल अडियो-भिजुअल प्रणाली जडान",
    date: "2026-06-01",
    category: "news",
    summary: "Transforming the learning experience with cutting edge interactive technology inside our classrooms in Salyan.",
    summaryNe: "हाम्रा कक्षा कोठाहरूमा अत्याधुनिक स्मार्ट बोर्ड र अडियो-भिजुअल प्रणाली मार्फत सिकाई प्रक्रियालाई प्रविधिमैत्री बनाइँदै।",
    content: "As part of our commitment to modern learning, Shree Krishna Boarding School has successfully equipped several primary and secondary classrooms with high-definition interactive smart boards. These tools will enable teachers to present 3D simulations, science animations, and engaging interactive lectures, significantly enriching conceptual clarity for our students in Salyan.",
    contentNe: "आधुनिक सिकाइ प्रतिको हाम्रो प्रतिबद्धता अनुरूप श्री कृष्ण बोर्डिङ स्कूलले प्राथमिक र माध्यमिक तहका कक्षा कोठाहरूमा अन्तरक्रियात्मक स्मार्ट बोर्डहरू सफलतापूर्वक जडान गरेको छ। यस प्रणालीले विज्ञानका चित्रहरू, गणितीय समस्या र भिडियोहरू मार्फत जटिल अवधारणाहरू सजिलै बुझाउन मद्दत गर्नेछ र सल्यानमै उत्कृष्ट प्रविधिमैत्री शिक्षा सुनिश्चित गर्नेछ।"
  }
];
