/* ============================================
   Healthcare Pathway — Data Layer
   Mt. Hood Community College
   ============================================ */

const COURSES = {
    BI231: {
        code: 'BI 231',
        title: 'Anatomy & Physiology I',
        term: 'Fall',
        description: 'Introduction to human anatomy and physiology, focusing on cells, tissues, and organ systems.',
        programs: {
            ST:  { type: 'entry' },
            RC:  { type: 'entry' },
            PTA: { type: 'entry' }
        }
    },
    WR121Z: {
        code: 'WR 121Z',
        title: 'Composition',
        term: 'Fall',
        description: 'College-level writing skills with emphasis on composition and communication.',
        programs: {
            ST:  { type: 'entry' },
            RC:  { type: 'entry' },
            PTA: { type: 'entry' }
        }
    },
    MO111: {
        code: 'MO 111',
        title: 'Medical Office',
        term: 'Fall',
        description: 'Medical office procedures, terminology, and administrative healthcare practices. Required for PTA admission; completed during the ST and RC programs.',
        programs: {
            ST:  { type: 'completion' },
            RC:  { type: 'completion' },
            PTA: { type: 'entry' }
        }
    },
    BI232: {
        code: 'BI 232',
        title: 'Anatomy & Physiology II',
        term: 'Winter',
        description: 'Continuation of human anatomy and physiology, covering additional organ systems. Required for PTA admission; completed during the ST and RC programs.',
        programs: {
            ST:  { type: 'completion' },
            RC:  { type: 'completion' },
            PTA: { type: 'entry' }
        }
    },
    BI234: {
        code: 'BI 234',
        title: 'Microbiology',
        term: 'Winter',
        description: 'Study of microorganisms including bacteria, viruses, and fungi, with application to healthcare. Required for ST admission; completed during the RC program.',
        programs: {
            ST:  { type: 'entry' },
            RC:  { type: 'completion' },
            PTA: { type: 'none' }
        }
    },
    MTH065: {
        code: 'MTH 065',
        title: 'Math',
        term: 'Winter',
        description: 'Mathematics fundamentals including algebra and quantitative reasoning for healthcare applications.',
        programs: {
            ST:  { type: 'entry' },
            RC:  { type: 'entry' },
            PTA: { type: 'entry' }
        }
    },
    PSY201Z: {
        code: 'PSY 201Z',
        title: 'Psychology',
        term: 'Spring',
        description: 'Introduction to psychology with emphasis on human behavior and patient interactions. Required for PTA admission; completed during the RC program.',
        programs: {
            ST:  { type: 'none' },
            RC:  { type: 'completion' },
            PTA: { type: 'entry' }
        }
    },
    BI233: {
        code: 'BI 233',
        title: 'Anatomy & Physiology III',
        term: 'Spring',
        description: 'Final component of anatomy and physiology sequence, completing organ system coverage. Required for PTA admission; completed during the ST and RC programs.',
        programs: {
            ST:  { type: 'completion' },
            RC:  { type: 'completion' },
            PTA: { type: 'entry' }
        }
    },
    COMM111Z: {
        code: 'COMM 111Z',
        title: 'Communications',
        term: 'Spring',
        description: 'Effective communication skills for professional healthcare environments.',
        programs: {
            ST:  { type: 'completion' },
            RC:  { type: 'completion' },
            PTA: { type: 'none' }
        }
    }
};

const TERMS = ['Fall', 'Winter', 'Spring'];

const PROGRAMS = {
    ST: {
        id: 'st',
        name: 'Surgical Technology',
        abbr: 'ST',
        color: '#2E86AB',
        description: 'Assist in surgical procedures. Work in hospitals and surgical centers. Support the surgical team and help ensure patient safety in the operating room.',
        settings: 'Hospitals, surgical centers, outpatient surgery facilities',
        entry: ['BI231', 'WR121Z', 'BI234', 'MTH065'],
        completion: ['MO111', 'BI232', 'BI233', 'COMM111Z'],
        flexibility: [
            'MTH 58 accepted in place of MTH 65',
            'WR 115 accepted for admission (WR 121Z still needed for completion)',
            'WR 122 or COMM 115 accepted in place of COMM 111Z for completion'
        ],
        steps: [
            { term: 'Fall Year 1',   courses: 'BI 231, WR 121Z, MO 111' },
            { term: 'Winter Year 1', courses: 'BI 232, BI 234, MTH 065' },
            { term: 'Spring Year 1', courses: 'BI 233, COMM 111Z' },
            { term: 'After Year 1',  courses: 'Apply to Surgical Technology program' }
        ]
    },
    RC: {
        id: 'rc',
        name: 'Respiratory Care',
        abbr: 'RC',
        color: '#28A745',
        description: 'Help patients with breathing disorders. Work in hospitals, clinics, and home care settings. Make a direct impact on patient respiratory health.',
        settings: 'Hospitals, clinics, home care, sleep labs, emergency departments',
        entry: ['BI231', 'WR121Z', 'MTH065'],
        completion: ['MO111', 'BI232', 'BI234', 'PSY201Z', 'BI233', 'COMM111Z'],
        flexibility: [
            'Any college Biology accepted for admission (not just BI 231)',
            'BI 121/122/123 sequence accepted in place of BI 231/232/233 for completion',
            'WR 115 or placement into WR 121 in last 5 years accepted for admission',
            'COMM 115 or WR 122 accepted in place of COMM 111Z',
            'PSY 101 or PSY 202 accepted in place of PSY 201Z'
        ],
        steps: [
            { term: 'Fall Year 1',   courses: 'BI 231, WR 121Z, MO 111' },
            { term: 'Winter Year 1', courses: 'BI 232, BI 234, MTH 065' },
            { term: 'Spring Year 1', courses: 'BI 233, PSY 201Z, COMM 111Z' },
            { term: 'After Year 1',  courses: 'Apply to Respiratory Care program' }
        ]
    },
    PTA: {
        id: 'pta',
        name: 'Physical Therapist Assistant',
        abbr: 'PTA',
        color: '#E8850C',
        description: 'Help patients recover mobility and manage pain. Work in clinics, hospitals, and rehabilitation centers. Support patients in their journey to better health.',
        settings: 'Outpatient clinics, hospitals, rehabilitation centers, home health, schools',
        entry: ['BI231', 'WR121Z', 'MO111', 'BI232', 'MTH065', 'PSY201Z', 'BI233'],
        completion: [],
        flexibility: [
            'MTH 58 accepted in place of MTH 65'
        ],
        steps: [
            { term: 'Fall Year 1',   courses: 'BI 231, WR 121Z, MO 111' },
            { term: 'Winter Year 1', courses: 'BI 232, MTH 065' },
            { term: 'Spring Year 1', courses: 'BI 233, PSY 201Z' },
            { term: 'After Year 1',  courses: 'Apply to Physical Therapist Assistant program' }
        ]
    }
};

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'What kind of satisfaction drives you most?',
        options: [
            {
                value: 'precision-mastery',
                label: 'Mastering a craft through precision and repetition',
                detail: 'You find deep satisfaction in executing a complex task flawlessly, anticipating what is needed before anyone asks.',
                points: { ST: 3, RC: 1, PTA: 0 }
            },
            {
                value: 'clinical-puzzles',
                label: 'Solving clinical puzzles under pressure',
                detail: 'You thrive on analyzing data, making rapid assessments, and adjusting your approach in real time.',
                points: { ST: 0, RC: 3, PTA: 1 }
            },
            {
                value: 'visible-progress',
                label: 'Watching someone progress toward a goal over time',
                detail: 'You are energized by seeing incremental improvement and knowing your encouragement made the difference.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q2',
        question: 'How do you prefer to interact with the people you serve?',
        options: [
            {
                value: 'behind-scenes',
                label: 'Working behind the scenes as an essential support',
                detail: 'Patients may not know your name, but the team could not function without you. You are comfortable in a support role.',
                points: { ST: 3, RC: 0, PTA: 0 }
            },
            {
                value: 'acute-spectrum',
                label: 'Brief, high-impact encounters across a range of acuity',
                detail: 'You might stabilize a critical patient for an hour, then educate a chronic patient down the hall \u2014 every interaction is different.',
                points: { ST: 0, RC: 3, PTA: 0 }
            },
            {
                value: 'ongoing-relationship',
                label: 'Building ongoing relationships over weeks or months',
                detail: 'You want to know your patients by name, understand their goals, and celebrate milestones with them.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q3',
        question: 'Which work environment sounds most appealing?',
        options: [
            {
                value: 'or-sterile',
                label: 'A controlled, sterile environment with a tight-knit team',
                detail: 'The operating room: quiet focus, coordinated action, minimal conversation, and high stakes.',
                points: { ST: 3, RC: 0, PTA: 0 }
            },
            {
                value: 'moving-units',
                label: 'Moving between units and responding wherever you are needed',
                detail: 'ICU one moment, emergency department the next, neonatal unit after that \u2014 no two hours are the same.',
                points: { ST: 0, RC: 3, PTA: 0 }
            },
            {
                value: 'rehab-clinic',
                label: 'An active clinic or rehab setting focused on recovery',
                detail: 'A bright, encouraging space where patients work toward getting back to the activities they love.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q4',
        question: 'How do you handle high-pressure situations?',
        options: [
            {
                value: 'execute-protocol',
                label: 'I stay calm and execute the protocol flawlessly',
                detail: 'When things get intense, you lock in on the procedure and trust your preparation. You follow the lead of the authority in charge.',
                points: { ST: 3, RC: 1, PTA: 0 }
            },
            {
                value: 'assess-decide',
                label: 'I assess the situation quickly and make independent decisions',
                detail: 'You think on your feet, weigh the data, and act \u2014 often before anyone tells you what to do.',
                points: { ST: 0, RC: 3, PTA: 0 }
            },
            {
                value: 'steady-encourage',
                label: 'I prefer steady work where I can encourage and motivate',
                detail: 'You handle pressure by staying positive and patient. You would rather face a motivational challenge than a life-or-death emergency.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q5',
        question: 'What kind of schedule and lifestyle fits you best?',
        options: [
            {
                value: 'early-oncall',
                label: 'Early mornings with occasional on-call shifts',
                detail: 'You do not mind starting before dawn. Periodic on-call nights or weekends are manageable in exchange for an exciting daily role.',
                points: { ST: 3, RC: 1, PTA: 0 }
            },
            {
                value: 'rotating-variety',
                label: 'Rotating shifts with nights and weekends for higher pay',
                detail: 'You are open to a nontraditional schedule. The variety keeps things interesting, and the compensation reflects the flexibility.',
                points: { ST: 0, RC: 3, PTA: 0 }
            },
            {
                value: 'standard-predictable',
                label: 'Standard business hours with predictable days off',
                detail: 'You value a consistent schedule that leaves evenings, weekends, and holidays free for your personal life.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q6',
        question: 'Which of these strengths best describes you?',
        options: [
            {
                value: 'dexterity-focus',
                label: 'Manual dexterity and sustained focus',
                detail: 'You are good with your hands, detail-oriented, and can maintain concentration for hours without losing sharpness.',
                points: { ST: 3, RC: 0, PTA: 1 }
            },
            {
                value: 'analytical-adaptable',
                label: 'Analytical thinking and adaptability',
                detail: 'You are strong at interpreting data, adjusting on the fly, and communicating clinical findings to a team.',
                points: { ST: 0, RC: 3, PTA: 0 }
            },
            {
                value: 'motivator-coach',
                label: 'Motivating and coaching others',
                detail: 'You are a natural encourager. You can break down complex instructions, demonstrate with patience, and keep people engaged.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q7',
        question: 'How do you feel about the physical realities of healthcare?',
        options: [
            {
                value: 'comfortable-graphic',
                label: 'Comfortable with open surgery and graphic procedures',
                detail: 'Blood, incisions, and internal anatomy do not bother you. You find the human body fascinating from the inside.',
                points: { ST: 3, RC: 1, PTA: 0 }
            },
            {
                value: 'handle-emergencies',
                label: 'Prepared for emergencies, including end-of-life situations',
                detail: 'You can handle the emotional weight of critical illness, respiratory failure, and being present when outcomes are uncertain.',
                points: { ST: 1, RC: 3, PTA: 0 }
            },
            {
                value: 'prefer-stable',
                label: 'Prefer working with stable patients focused on recovery',
                detail: 'You would rather help someone regain strength after an injury than manage an acute medical crisis.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q8',
        question: 'What sounds most rewarding at the end of a workday?',
        options: [
            {
                value: 'flawless-cases',
                label: 'Knowing every case ran smoothly because of your preparation',
                detail: 'Instruments were ready, counts were perfect, the sterile field was never compromised. Your precision made the surgeries possible.',
                points: { ST: 3, RC: 0, PTA: 0 }
            },
            {
                value: 'stabilized-lives',
                label: 'Knowing you stabilized patients others could not reach',
                detail: 'A ventilator was weaned successfully, a code was managed, a struggling newborn is breathing on their own. Your judgment saved lives.',
                points: { ST: 0, RC: 3, PTA: 0 }
            },
            {
                value: 'patient-milestones',
                label: 'Knowing a patient hit a milestone because you believed in them',
                detail: 'Someone walked without a cane for the first time, or returned to a hobby they thought was lost. Your coaching made it happen.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q9',
        question: 'Which of these would you find hardest to tolerate?',
        options: [
            {
                value: 'no-patient-contact',
                label: 'Working with patients you rarely speak to',
                detail: 'If not seeing conscious patients or building relationships would leave you feeling disconnected, that is worth noting.',
                points: { ST: 0, RC: 1, PTA: 3 }
            },
            {
                value: 'routine-predictable',
                label: 'A highly routine, predictable schedule',
                detail: 'If doing similar work at similar times every day would feel monotonous, you may want more variety and acuity.',
                points: { ST: 2, RC: 3, PTA: 0 }
            },
            {
                value: 'high-acuity-death',
                label: 'Regularly witnessing critical illness or patient death',
                detail: 'If the emotional weight of life-or-death situations would take too great a toll, a lower-acuity role may be a better fit.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    },
    {
        id: 'q10',
        question: 'Where do you see yourself thriving long-term?',
        options: [
            {
                value: 'specialist-or',
                label: 'Becoming a specialist in the operating room',
                detail: 'Advancing into cardiac, neuro, or robotic surgery. Eventually leading a surgical team or training the next generation.',
                points: { ST: 3, RC: 0, PTA: 0 }
            },
            {
                value: 'critical-care-leader',
                label: 'Leading in critical care or expanding into advanced practice',
                detail: 'Growing into ICU specialization, neonatal care, or an advanced-practice respiratory role with greater clinical autonomy.',
                points: { ST: 0, RC: 3, PTA: 0 }
            },
            {
                value: 'rehab-specialist',
                label: 'Specializing in a rehabilitation area you are passionate about',
                detail: 'Focusing on sports rehab, pediatrics, geriatrics, or neurological recovery \u2014 building deep expertise with the patients who inspire you most.',
                points: { ST: 0, RC: 0, PTA: 3 }
            }
        ]
    }
];

const ABOUT_CONTENT = {
    intro: 'This interactive guide presents the Unified First-Year Healthcare Pathway \u2014 a shared course sequence that keeps students on track for three restricted-entry healthcare programs simultaneously. Use this resource to understand the pathway structure, review program-specific requirements, and see how the design eliminates common barriers to student completion.',

    problem: 'Previously, each of our three healthcare programs maintained distinct pre-program requirements. Students who had not yet committed to a single program had no course sequence that kept them on track for all three. This created barriers to completion \u2014 particularly for first-generation students and students from underrepresented communities \u2014 and led to duplicated prerequisites and lost credits when students changed direction.',

    solution: 'The First-Year Healthcare Pathway is a single, shared course sequence serving students entering Surgical Technology (ST), Respiratory Care (RC), or Physical Therapist Assistant (PTA). By aligning requirements across programs, students complete one set of 9 first-year courses that satisfies entry and completion requirements for all three programs.',

    benefits: [
        'All three programs are restricted entry \u2014 more applicants than available seats each year',
        'Students can apply to multiple programs simultaneously, increasing their chances of admission',
        'Eliminates duplicate prerequisites and prevents credit loss when students change programs',
        'Students who are not admitted on their first attempt remain on track for reapplication',
        'Reduces barriers for first-generation students and students from underrepresented communities',
        'Enables advisors to recommend a single clear sequence rather than navigating three separate requirement lists'
    ],

    collaboration: 'This pathway was developed through cross-departmental faculty collaboration, examining program requirements with fresh eyes and prioritizing student-centered course organization over traditional program silos.'
};
