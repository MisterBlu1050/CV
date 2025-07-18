import React from 'react';
import { ResumeData } from '../types';
import { MailIcon, PhoneIcon, MapPinIcon, LinkedinIcon, InstagramIcon } from './Icons';

interface ResumeProps {
  data: ResumeData;
}

const Section: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className = '' }) => (
  <section className={`mt-6 ${className}`}>
    <h2 className="text-xl font-bold text-blue-800 border-b-2 border-blue-200 pb-1 mb-3">{title}</h2>
    {children}
  </section>
);

export const Resume = React.forwardRef<HTMLDivElement, ResumeProps>(({ data }, ref) => {
  const { contact, experience, keySkills, languages, diploma, education } = data;

  return (
    <div ref={ref} className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6 sm:p-10 font-sans text-slate-800">
      <div className="flex flex-col md:flex-row">
        {/* Left Column */}
        <div className="md:w-1/3 md:pr-8 bg-slate-50 p-6 rounded-lg md:rounded-l-lg md:rounded-r-none -m-6 md:m-0">
          <header className="flex flex-col items-center text-center mb-8">
            <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white shadow-lg">
                <video
                    src="https://videos.pexels.com/video-files/3846239/3846239-sd_640_360_25fps.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    aria-label="Profile video of Bruno Mineo"
                >
                </video>
            </div>
            <h1 className="text-4xl font-bold text-slate-900">{contact.name}</h1>
          </header>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-800 border-b border-blue-200 pb-1">Coordonnées</h3>
            <div className="space-y-2 text-sm text-slate-600">
              <p className="flex items-start"><MapPinIcon className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" /> <span>{contact.address.join(', ')}</span></p>
              <p className="flex items-center"><PhoneIcon className="w-4 h-4 mr-2 flex-shrink-0" /> {contact.phone}</p>
              <p className="flex items-center"><MailIcon className="w-4 h-4 mr-2 flex-shrink-0" /> {contact.email}</p>
              <p className="flex items-center"><LinkedinIcon className="w-4 h-4 mr-2 flex-shrink-0" /> {contact.linkedin}</p>
              <p className="flex items-center"><InstagramIcon className="w-4 h-4 mr-2 flex-shrink-0" /> {contact.instagram}</p>
            </div>
          </div>

           <div className="mt-6">
                <h3 className="text-lg font-semibold text-blue-800 border-b border-blue-200 pb-1 mb-2">Compétences clés</h3>
                <ul className="flex flex-wrap gap-2">
                    {keySkills.map((skill, index) => (
                        <li key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">{skill}</li>
                    ))}
                </ul>
            </div>

            <div className="mt-6">
                <h3 className="text-lg font-semibold text-blue-800 border-b border-blue-200 pb-1 mb-2">Traduction</h3>
                <ul className="space-y-1 text-sm text-slate-600">
                    {languages.map((lang, index) => (
                        <li key={index}><strong>{lang.name}:</strong> {lang.level}</li>
                    ))}
                </ul>
            </div>

            <div className="mt-6">
                <h3 className="text-lg font-semibold text-blue-800 border-b border-blue-200 pb-1 mb-2">Diplôme</h3>
                <p className="text-sm text-slate-600">{diploma}</p>
            </div>

        </div>

        {/* Right Column */}
        <div className="md:w-2/3 md:pl-8 mt-8 md:mt-0">
          <Section title="Expérience">
            <div className="space-y-5">
              {experience.map((exp, index) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-slate-800">{exp.role}</h3>
                  <p className="font-medium text-slate-600">{exp.company}</p>
                  <p className="text-sm text-slate-500">{exp.period} {exp.duration && `· ${exp.duration}`}</p>
                  <p className="text-sm text-slate-500 mb-2">{exp.location}</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                    {exp.description.map((desc, i) => <li key={i}>{desc}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Éducation">
            {education.map((edu, index) => (
                <div key={index}>
                    <h3 className="text-lg font-semibold text-slate-800">{edu.degree}</h3>
                    <p className="font-medium text-slate-600">{edu.school}</p>
                    <p className="text-sm text-slate-500">{edu.period}</p>
                </div>
            ))}
          </Section>
        </div>
      </div>
    </div>
  );
});