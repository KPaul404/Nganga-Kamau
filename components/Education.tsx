import React from 'react';
import { GraduationCap, HeartHandshake } from 'lucide-react';
import { EDUCATION_DATA, SERVICE_DATA } from '../constants';

const cardClass = "bg-white dark:bg-[#111] rounded-[2.5rem] p-8 md:p-10 border border-neutral-200 dark:border-neutral-800 shadow-sm";

const Education: React.FC = () => {
  return (
    <section id="education" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       <div className={cardClass}>
          <div className="mb-8 flex items-center gap-3">
             <div className="p-2 bg-orange-500 rounded-lg text-white">
                <GraduationCap size={24} />
             </div>
             <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Education</h2>
          </div>
          <div className="space-y-6">
            {EDUCATION_DATA.map((item) => (
              <div key={item.id}>
                 <h3 className="font-bold text-neutral-900 dark:text-white">{item.programme}</h3>
                 <p className="text-sm font-medium text-orange-600 dark:text-orange-400 mb-1">{item.school}, {item.period}</p>
                 <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
       </div>

       <div className={cardClass}>
          <div className="mb-8 flex items-center gap-3">
             <div className="p-2 bg-orange-500 rounded-lg text-white">
                <HeartHandshake size={24} />
             </div>
             <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Leadership & Service</h2>
          </div>
          <div className="space-y-6">
            {SERVICE_DATA.map((item) => (
              <div key={item.id}>
                 <h3 className="font-bold text-neutral-900 dark:text-white">{item.role}</h3>
                 <p className="text-sm font-medium text-orange-600 dark:text-orange-400 mb-1">{item.place}</p>
                 <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
       </div>
    </section>
  );
};

export default Education;
