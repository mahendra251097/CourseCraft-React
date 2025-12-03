export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'What are cohort-based courses?',
    answer: 'Cohort-based courses are structured learning programs where a group of students start and progress through the course together. You attend live classes, collaborate with peers, get real-time feedback from mentors, and build a learning community.'
  },
  {
    id: '2',
    question: 'Are all classes conducted live?',
    answer: 'Yes! All our sessions are conducted live with expert mentors. This allows for real-time interaction, Q&A, feedback, and peer collaboration. We believe live learning creates better outcomes than pre-recorded courses.'
  },
  {
    id: '3',
    question: 'Will I get recordings of the live sessions?',
    answer: 'Absolutely! All live sessions are recorded and made available to students within 24 hours. You can revisit any concept, review feedback, or catch up if you miss a session. Recordings are accessible for lifetime.'
  },
  {
    id: '4',
    question: 'How long are the courses?',
    answer: 'Course duration varies by program. Main courses range from 10-16 weeks, while hybrid courses are 10-14 weeks. Each program has 3-5 live sessions per week, typically 1.5-2 hours each, plus self-paced assignments.'
  },
  {
    id: '5',
    question: 'Do I get a certificate upon completion?',
    answer: 'Yes! Upon successful completion of the course and all projects, you receive a verified certificate from CourseCraft Studios. This certificate is recognized by industry and can be added to your LinkedIn profile and resume.'
  },
  {
    id: '6',
    question: 'What are hybrid courses?',
    answer: 'Hybrid courses combine two complementary skill sets into one comprehensive program. For example, "UI/UX + Frontend Development" teaches both design and coding. These courses are perfect for building versatile, in-demand skill combinations.'
  },
  {
    id: '7',
    question: 'Do you provide placement assistance?',
    answer: 'Yes! Our placement support includes resume building, portfolio reviews, mock interviews, and connections with hiring partners. We also have a dedicated job board for our alumni and host regular hiring events with partner companies.'
  },
  {
    id: '8',
    question: 'What if I miss a live class?',
    answer: 'Life happens! If you miss a live session, you can watch the recording and catch up. For critical sessions, we offer 1-on-1 makeup sessions with teaching assistants. However, we encourage live attendance for maximum benefit and peer interaction.'
  },
  {
    id: '9',
    question: 'Can I switch batch timings after enrollment?',
    answer: 'Yes, you can request a batch timing change (morning/evening/weekend) based on availability. We understand that schedules change, and we try to accommodate students whenever possible. Just reach out to our student support team.'
  },
  {
    id: '10',
    question: 'Is there a refund policy?',
    answer: 'We offer a 7-day money-back guarantee from the course start date. If you\'re not satisfied with the program within the first week, you can request a full refund. After 7 days, refunds are not available, but you can defer to the next cohort.'
  }
];
