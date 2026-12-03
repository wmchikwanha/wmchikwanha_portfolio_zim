import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "Master of Mental Health",
    school: "Southern Cross University, Australia",
    year: "2022",
    link: "https://www.myequals.net/sharelink/c7b7e141-18d0-4755-9e4b-d8403228f95d/534c312e-8cfe-494c-92fa-29c3b5470e97"
  },
  {
    degree: "Master of Education (eLearning)",
    school: "University of New England, Australia",
    year: "2018",
    link: "https://www.myequals.net/sharelink/80c873d0-9a8a-4fe0-b34e-0122319354d7/d6b5fb2b-af7e-4016-9a7b-cd71e484927d"
  },
  {
    degree: "Graduate Certificate of Tertiary Teaching",
    school: "Curtin University, Australia",
    year: "2015"
  },
  {
    degree: "Graduate Certificate of Counselling",
    school: "Monash University, Australia",
    year: "2023",
    link: "https://www.myequals.net/sharelink/baab5500-aaaf-48a0-abee-05a1f84a890c/34dcfe82-4e6e-4af5-aba6-bf4d44ebe3ed"
  },
  {
    degree: "BSc Economics",
    school: "University of Zimbabwe",
    year: "1995"
  }
];

const certs = [
  { title: "Managing AI Projects", issuer: "Johns Hopkins University", link: "https://www.coursera.org/account/accomplishments/verify/RSHVTBJB1765" },
  { title: "AI for Education (Intermediate)", issuer: "Kennesaw State University", link: "https://www.coursera.org/account/accomplishments/verify/1U2MLU1HWX84" },
  { title: "Trustworthy AI for Healthcare", issuer: "Politecnico di Milano", link: "https://www.coursera.org/account/accomplishments/verify/6VMP5IKUA6CI" },
  { title: "Ethics of AI", issuer: "University of Helsinki", link: "https://certificates.mooc.fi/validate/04ams26t69z5" },
  { title: "AI: Ethics & Societal Challenges", issuer: "Lund University", link: "https://www.coursera.org/account/accomplishments/verify/MWU1NWVFSXWP" },
  { title: "Build & Execute AI Strategy", issuer: "Coursera Network", link: "https://www.coursera.org/account/accomplishments/verify/ZUO1CAV1L2LK" },
  { title: "Elements of AI", issuer: "MinnaLearn", link: "https://certificates.mooc.fi/validate/pz5ban78qcf" }
];

export default function Education() {
  return (
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
      <div>
        <h3 className="text-3xl font-bold mb-10 flex items-center gap-4">
          <GraduationCap className="text-gold" />
          Academic Excellence
        </h3>
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 bg-navy-light rounded-2xl border border-gold/10 flex justify-between items-center group hover:border-gold/40 transition-all"
            >
              <div>
                {edu.link ? (
                  <a
                    href={edu.link}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                    aria-label={`View verification for ${edu.degree}`}
                  >
                    <h4 className="text-lg font-bold group-hover:text-gold transition-colors">{edu.degree}</h4>
                    <p className="text-gold-light text-sm italic opacity-90">{edu.school}</p>
                  </a>
                ) : (
                  <>
                    <h4 className="text-lg font-bold group-hover:text-gold transition-colors">{edu.degree}</h4>
                    <p className="text-gold-light text-sm italic opacity-90">{edu.school}</p>
                  </>
                )}
              </div>
              <span className="text-gold font-bold font-serif text-lg ml-4">{edu.year}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-bold mb-10 flex items-center gap-4">
          <Award className="text-gold" />
          Professional Certifications
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-4 border border-gold/20 rounded-xl hover:bg-gold/10 transition-colors bg-navy-light/20"
            >
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                aria-label={`View verification for ${cert.title}`}
              >
                <h4 className="text-sm font-bold mb-1">{cert.title}</h4>
                <p className="text-[10px] uppercase tracking-widest text-gold-light font-bold">{cert.issuer}</p>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
