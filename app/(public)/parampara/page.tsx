import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Acharya Parampara | Sri Kamakoti Triveni Sangeetha Patasala",
};

export default function ParamparaPage() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center section-spacing mt-16 md:mt-24 px-4 bg-background overflow-hidden relative">
            <div className="section-watermark scale-[1.5] md:scale-110 opacity-10"></div>
            <div className="relative z-10 text-center max-w-2xl mx-auto p-8 md:p-12 border border-primary/20 bg-card/80 backdrop-blur-sm rounded-2xl shadow-soft">
                <span className="inline-block p-3 rounded-full bg-primary/10 text-primary mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="m3 7 9-5 9 5-9 5z" /><path d="m3 17 9 5 9-5" /></svg>
                </span>
                <h1 className="heading-primary text-primary mb-4">Acharya Parampara</h1>
                <div className="divider-gold" />
                <div className="body-text text-lg mb-8 text-foreground/80 leading-relaxed md:px-6">
                    <h2 className="text-xl font-semibold text-primary mb-4">Acharya Parampara Timeline</h2>
                    <div className="space-y-6 text-left">
                        <ol className="list-decimal list-inside space-y-2">
                            <li><strong> Adi Shankaracharya</strong> — <strong>(482 BCE–477 BCE)</strong><br />Founder of Advaita Vedanta and establisher of the Acharya lineage.</li>
                            <li><strong> Sureshvaracharya</strong> — <strong>(477 BCE–407 BCE)</strong><br />Principal disciple who systematized Advaita philosophy.</li>
                            <li><strong> Sarvajnatman Saraswati</strong> — <strong>(407 BCE–367 BCE)</strong><br />Prominent scholar who propagated Vedantic teachings.</li>
                            <li><strong> Satyabodhendra Saraswati</strong> — <strong>(367 BCE–268 BCE)</strong><br />Strengthened scriptural learning and monastic discipline.</li>
                            <li><strong> Jnanananda Saraswati</strong> — <strong>(268 BCE–205 BCE)</strong><br />Promoted study of Upanishads and Advaita philosophy.</li>
                            <li><strong> Shuddhanandendra Saraswati</strong> — <strong>(205 BCE–124 BCE)</strong><br />Encouraged philosophical learning among disciples.</li>
                            <li><strong> Anandaghanendra Saraswati</strong> — <strong>(124 BCE–55 BCE)</strong><br />Focused on spiritual instruction and meditation.</li>
                            <li><strong> Kaivalyananda Saraswati</strong> — <strong>(55 BCE–28 CE)</strong><br />Taught liberation through Advaita realization.</li>
                            <li><strong> Kripananda Saraswati</strong> — <strong>(28 CE–69 CE)</strong><br />Known for compassion and spiritual guidance.</li>
                            <li><strong> Sri Sureshwara Saraswati </strong> — <strong>(69 CE–127 CE)</strong><br />Strengthened the institutional traditions of the Peetham.</li>
                            <li><strong> Sri Shivananda Chidghanendra Saraswati </strong> — <strong>(127 CE–172 CE)</strong><br />Promoted scholarship in Vedic studies.</li>
                            <li><strong> Sri Chandrashekharendra Saraswati I  </strong> — <strong>(172–235)</strong><br />Encouraged temple worship and rituals.</li>
                            <li><strong> Sri Satchidghanendra Saraswati </strong> — <strong>(235–272)</strong><br />Spread Advaita philosophy to wider regions.</li>
                            <li><strong> Sri Vidyaghanendra Saraswati </strong> — <strong>(272–317)</strong><br />Respected teacher of Vedantic philosophy.</li>
                            <li><strong> Sri Gangadharendra Saraswati</strong> — <strong>(317–329)</strong><br />Integrated yogic discipline with Advaita teaching.</li>
                            <li><strong> Sri Ujjwala Shankarendra Saraswati </strong> — <strong>(329–380)</strong><br />Encouraged scriptural scholarship.</li>
                            <li><strong> Sri Sadashivendra Saraswati</strong> — <strong>(367–375)</strong><br />Associated with devotion and literary works.</li>
                            <li><strong> Sri Shankarananda Saraswati </strong> — <strong>(375–385)</strong><br />Strengthened spiritual leadership of the Peetham.</li>
                            <li><strong> Sri Martanda Vidyaghanendra Saraswati </strong>(385–398)<strong></strong><br />Continued propagation of Advaita teachings.</li>
                            <li><strong> Sri Mukhashankarendra Saraswati </strong> — <strong>(398–437)</strong><br />Maintained strict Vedic traditions.</li>
                            <li><strong> Sri Chandrashekharendra Saraswati II </strong> — <strong>(437–447)</strong><br />Promoted temple traditions and Vedic rituals.</li>
                            <li><strong> Sri Bodhendra Saraswati I </strong> — <strong>(447–481)</strong><br />Encouraged spiritual study among disciples.</li>
                            <li><strong> Sri Satchisukhendra Saraswati </strong> — <strong>(481–512)</strong><br />Known for philosophical scholarship.</li>
                            <li><strong> Sri Chitsukhendra Saraswati </strong> — <strong>(512–527)</strong><br />Preserved Advaita scriptures and traditions.</li>
                            <li><strong> Sri Satchidanandaghanendra Saraswati </strong> — <strong>(527–548)</strong><br />Strengthened monastic discipline.</li>
                            <li><strong> Sri Prajnaghanendra Saraswati </strong> — <strong>(548–565)</strong><br />Remembered for meditation and spiritual wisdom.</li>
                            <li><strong> Sri Chidvilasendra Saraswati </strong> — <strong>(565–577)</strong><br />Continued Advaita teaching tradition.</li>
                            <li><strong> Sri Mahadevendra Saraswati I </strong> — <strong>(577–601)</strong><br />Promoted Vedic education.</li>
                            <li><strong> Sri Purnabhodhendra Saraswati  </strong> — <strong>(601–618)</strong><br />Guided devotees in spiritual practices.</li>
                            <li><strong> Sri Bhodhendra Saraswati II </strong> — <strong>(618–655)</strong><br />Maintained continuity of the Acharya lineage.</li>
                            <li><strong> Sri Brahmanandaghanendra Saraswati </strong> — <strong>(655–668)</strong><br />Encouraged self-realization through Advaita.</li>
                            <li><strong> Sri Chidanandaghanendra Saraswati </strong> — <strong>(668–672)</strong><br />Known for devotion and scriptural teaching.</li>
                            <li><strong> Sri Satchidananda Saraswati </strong> — <strong>(672–692)</strong><br />Promoted bhakti alongside Advaita philosophy.</li>
                            <li><strong> Sri Chandrashekharendra Saraswati III </strong> — <strong>(692–710)</strong><br />Focused on meditation and spiritual instruction.</li>
                            <li><strong> Sri Chitsukhendra Saraswati </strong> — <strong>(710–737)</strong><br />Respected teacher of Vedantic wisdom.</li>
                            <li><strong> Sri Chitsukhanandendra Saraswati </strong> — <strong>(737–758)</strong><br />Encouraged devotion and learning.</li>
                            <li><strong> Sri Vidyaghanendra Saraswati III </strong> — <strong>(758–788)</strong><br />Maintained Vedic traditions.</li>
                            <li><strong> Sri Abhinava Shankarendra Saraswati </strong> — <strong>(788–840)</strong><br />Known for scholarly leadership.</li>
                            <li><strong> Sri Satchidvilasendra Saraswati  </strong> — <strong>(840–873)</strong><br />Strengthened religious observances.</li>
                            <li><strong> Sri Mahadevendra Saraswati II </strong> — <strong>(873–915)</strong><br />Promoted understanding of Advaita philosophy.</li>
                            <li><strong> Sri Gangadharendra Saraswati II </strong> — <strong>(915–950)</strong><br />Maintained continuity of the Peetham’s spiritual authority.</li>
                            <li><strong> Sri Brahmanandaghanendra Saraswati </strong> — <strong>(950–978)</strong><br />Preserved the continuity of instruction and tradition.</li>
                            <li><strong> Sri Anandaghanendra Saraswati </strong> — <strong>(978–1014)</strong><br />Strengthened the observance of Vedic and monastic discipline.</li>
                            <li><strong> Sri Purnabhodhendra Saraswati II </strong> — <strong>(1014–1040)</strong><br />Upheld the scholarly and spiritual heritage of the Peetham.</li>
                            <li><strong> Sri Paramashivendra Saraswati I </strong> — <strong>(1040–1061)</strong><br />Kept the lineage’s teaching tradition active through generations.</li>
                            <li><strong> Sri Chandranandabhodhendra Saraswati </strong> — <strong>(1061–1098)</strong><br />Continued the sacred responsibility of guiding seekers.</li>
                            <li><strong> Sri Chandrashekharendra Saraswati IV </strong> — <strong>(1098–1166)</strong><br />Sustained the transmission of Advaita wisdom.</li>
                            <li><strong> Sri Advaitanandabodhendra Saraswati </strong> — <strong>(1166–1200)</strong><br />Protected the tradition with dedicated service and learning.</li>
                            <li><strong> Sri Mahadevendra Saraswati III </strong> — <strong>(1200–1247)</strong><br />Maintained the spiritual authority of the Peetham.</li>
                            <li><strong> Sri Chandrachudendra Saraswati I </strong> — <strong>(1247–1297)</strong><br />Preserved the continuity of sacred teaching and discipline.</li>
                            <li><strong> Sri Vidyatirthendra Saraswati </strong> — <strong>(1297–1385)</strong><br />Continued to guide disciples in the path of realization.</li>
                            <li><strong> Sri Shankaranandendra Saraswati </strong> — <strong>(1385–1417)</strong><br />Supported the living tradition through scholarship and service.</li>
                            <li><strong> Purnananda Sadashivendra Saraswati </strong> — <strong>(1417–1498)</strong><br />Carried forward the lineage with devotion and clarity.</li>
                            <li><strong> Vyasachala Mahadevendra Saraswati </strong> — <strong>(1498–1507)</strong><br />Maintained the torch of spiritual instruction for future generations.</li>
                            <li><strong> Chandrachudendra Saraswati II </strong> — <strong>(1507–1524)</strong><br />Kept the Acharya tradition alive through service and learning.</li>
                            <li><strong> Sri Sarvajna Sadashivabodhendra Saraswati </strong> — <strong>(1524–1539)</strong><br />Continued the guardianship of the Peetham’s sacred heritage.</li>
                            <li><strong> Sri Paramashivendra Saraswati II </strong> — <strong>(1539–1586)</strong><br />Reinforced the bond between tradition and discipleship.</li>
                            <li><strong> Atmabodhendra Saraswati </strong> — <strong>(1586–1638)</strong><br />Maintained the living flow of the Acharya lineage.</li>
                            <li><strong> Bodhendra Saraswati II </strong> — <strong>(1638–1692)</strong><br />Preserved the spiritual mission of the lineage through generations.</li>
                            <li><strong> Sri Advaitatma Prakashendra Saraswati </strong> — <strong>(1692–1704)</strong><br />Continued the path of wisdom, devotion, and service.</li>
                            <li><strong> Sri Mahadevendra Saraswati IV </strong> — <strong>(1704–1746)</strong><br />Carried forward the sacred responsibility of the Peetham.</li>
                            <li><strong> Sri Chandrashekharendra Saraswati V </strong> — <strong>(1746–1783)</strong><br />Sustained the continuity of teaching and tradition.</li>
                            <li><strong> Sri Mahadevendra Saraswati V</strong> — <strong>(1783–1813)</strong><br />Upheld the lineage’s spiritual and scholarly mission.</li>
                            <li><strong> Sri Chandrasekharendra Saraswati VI </strong> — <strong>(1813–1851)</strong><br />Guided seekers through the living tradition of the Peetham.</li>
                            <li><strong> Sudarshana Mahadevendra Saraswati </strong> — <strong>(1851–1891)</strong><br />Continues the timeless role of spiritual leadership.</li>
                            <li><strong> Sri Chandrasekharendra Saraswati VII </strong> — <strong>(1891 – 7 February 1907)</strong><br />Preserves the unbroken tradition of the sacred lineage.</li>
                            <li><strong> Sri Mahadevendra Saraswati V</strong> — <strong>(7 February 1907 – 13 February 1907)</strong><br />Represents the ongoing transmission of Advaita and Vedic tradition.</li>
                            <li><strong> Chandrasekarendra Saraswati VIII</strong> — <strong>(born 20 May 1894; pontiff 1907 – 8 January 1994)</strong><br />Revered as <strong>Mahaperiyava</strong>, revived Vedic traditions and inspired millions.</li>
                            <li><strong> Jayendra Saraswathi</strong> — <strong>(born 18 July 1935; appointed as successor 1954; pontif 3 January 1994 – 28 February 2018)</strong><br />Expanded the Peetham’s social service activities and institutions.</li>
                            <li><strong> Vijayendra Saraswathi</strong> — <strong>(28 February 2018 – Present)</strong><br />Current Acharya promoting Vedic learning and guiding devotees worldwide.</li>
                            <li><strong> Sathya Chandrasekarendra Saraswathi</strong> — <strong>(born 2001; appointed as successor 2025)</strong><br />Successor in the Acharya lineage continuing the Advaita and Vedic tradition of the Peetham.</li>
                        </ol>
                    </div>
                </div>
                <Link href="/" className="btn-secondary">
                    Return to Home
                </Link>
            </div>
        </div>
    );
}
