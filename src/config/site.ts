/**
 * MUSCLE DYNAMIC GYM — Central Site Configuration
 * -------------------------------------------------------------------------
 * Edit this single file to update all brand details, WhatsApp numbers,
 * location information, pricing, coaches, gallery metadata, and schedule.
 *
 * NOTE: Sample placeholder values (WhatsApp number, address, rates, coach
 * profiles, and schedule hours) are clearly flagged for client replacement
 * prior to full commercial launch.
 */

export interface TrainingProgram {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  focusAreas: string[];
  sessionLength: string;
  intensity: 'Foundational' | 'High Output' | 'Peak Intensity' | 'Tailored 1-on-1';
  layoutVariant: 'hero-wide' | 'sculptural-tall' | 'coaching-split' | 'kinetic-banner' | 'turf-dual' | 'blueprint-wide';
  imageKey: 'strength' | 'bodybuilding' | 'personal' | 'functional' | 'hiit' | 'transformation';
  imageAlt: string;
  whatsappPrompt: string;
}

export interface PhilosophyPillar {
  id: string;
  statement: string;
  detail: string;
}

export interface CoachProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  focusTags: string[];
  availability: string;
  imageKey: 'coach1' | 'coach2' | 'coach3';
  imageAlt: string;
  isSampleProfile: boolean;
}

export interface MembershipPlan {
  id: string;
  tier: string;
  tagline: string;
  samplePriceDisplay: string;
  billingCycle: string;
  featured: boolean;
  accessWindow: string;
  features: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  zone: string;
  caption: string;
  imageKey: 'hero' | 'galleryInterior' | 'strength' | 'bodybuilding' | 'functional' | 'hiit';
  imageAlt: string;
  span: 'feature' | 'tall' | 'wide' | 'standard';
}

export interface ScheduleSession {
  id: string;
  time: string;
  program: string;
  category: 'Strength' | 'Bodybuilding' | 'Functional' | 'HIIT' | 'Coaching';
  zone: string;
  intensity: string;
}

export interface DaySchedule {
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  fullDay: string;
  sessions: ScheduleSession[];
}

export const SITE_CONFIG = {
  brand: {
    name: 'MUSCLE DYNAMIC GYM',
    shortName: 'MUSCLE DYNAMIC',
    monogram: 'MD',
    tagline: 'Strength. Discipline. Transformation. Performance.',
    eyebrow: 'Flagship Strength & Performance Club',
    description:
      'An industrial strength, bodybuilding, and athletic performance club built for serious lifters, structured transformations, and disciplined daily progression.',
    copyrightYear: 2026
  },

  contact: {
    /**
     * CLIENT EDIT REQUIRED:
     * Replace with the official MUSCLE DYNAMIC GYM WhatsApp number in
     * international format without '+' or spaces (e.g. '923001234567').
     */
    whatsappNumber: '92XXXXXXXXXX',
    whatsappDisplay: '+92 XXX XXXXXXX (Editable Demo Line)',
    isPlaceholderPhone: true,

    /** CLIENT EDIT REQUIRED: Replace with real business email */
    email: 'info@muscledynamicgym.example',
    isPlaceholderEmail: true,

    /** CLIENT EDIT REQUIRED: Replace with verified street address */
    addressLine1: '[Your Street Address / Plaza Name]',
    addressLine2: '[City, Sector / District — Ready for Client Address]',
    isPlaceholderAddress: true,

    /**
     * CLIENT EDIT REQUIRED:
     * Replace with verified Google Maps place URL once street address is supplied.
     */
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Muscle+Dynamic+Gym',
    hasVerifiedMapEmbed: false,

    hours: [
      { label: 'Monday – Friday', time: '06:00 AM – 11:00 PM' },
      { label: 'Saturday', time: '07:00 AM – 10:00 PM' },
      { label: 'Sunday', time: '09:00 AM – 06:00 PM (Open Iron Floor)' }
    ],
    hoursNote: 'Sample club hours — fully editable in src/config/site.ts'
  },

  socials: [
    {
      label: 'Instagram',
      handle: '@muscledynamicgym',
      href: 'https://instagram.com',
      isPlaceholder: true
    },
    {
      label: 'Facebook',
      handle: 'Muscle Dynamic Gym',
      href: 'https://facebook.com',
      isPlaceholder: true
    },
    {
      label: 'YouTube',
      handle: 'Muscle Dynamic Training',
      href: 'https://youtube.com',
      isPlaceholder: true
    }
  ],

  whatsappPresets: {
    joinClub:
      'Hi MUSCLE DYNAMIC GYM, I would like to join the club and learn about available membership options and a facility walkthrough.',
    generalEnquiry:
      'Hi MUSCLE DYNAMIC GYM, I have a question about training programs, timings, and membership.',
    personalTraining:
      'Hi MUSCLE DYNAMIC GYM, I am interested in 1-on-1 Personal Training. Could you share available coaching slots and details?',
    membershipEnquiry:
      'Hi MUSCLE DYNAMIC GYM, please share the latest membership packages and joining process.',
    facilityTour:
      'Hi MUSCLE DYNAMIC GYM, I would like to schedule a visit to tour the gym floor and equipment.'
  },

  navigation: [
    { label: 'Programs', href: '#programs' },
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Coaches', href: '#coaches' },
    { label: 'Membership', href: '#membership' },
    { label: 'Facility', href: '#gallery' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Contact', href: '#contact' }
  ],

  hero: {
    headlineLines: ['FORGED IN IRON.', 'BUILT FOR POWER.'],
    subheadline:
      'Calibrated free weights, heavy-duty bodybuilding stations, structured athletic conditioning, and accountable coaching under one roof at MUSCLE DYNAMIC GYM.',
    primaryCta: 'JOIN THE CLUB',
    secondaryCta: 'EXPLORE TRAINING',
    pillars: [
      'Strength & Conditioning',
      'Bodybuilding & Hypertrophy',
      '1-on-1 Personal Coaching',
      'Metabolic Performance'
    ]
  },

  programs: [
    {
      id: 'strength-conditioning',
      code: 'STR-01',
      title: 'Strength & Conditioning',
      subtitle: 'Barbell foundations, progressive overload, and athletic force production.',
      summary:
        'Built around heavy compound lifts, calibrated plates, and structured load progression. Designed to develop raw mechanical strength, joint durability, and real work capacity without guesswork.',
      focusAreas: ['Barbell Compound Blocks', 'Progressive Overload Cycles', 'Core & Posterior Chain'],
      sessionLength: '60 – 75 min',
      intensity: 'High Output',
      layoutVariant: 'hero-wide',
      imageKey: 'strength',
      imageAlt: 'Athlete hands dusted with magnesium chalk gripping a knurled steel barbell loaded with matte black iron plates',
      whatsappPrompt:
        'Hi MUSCLE DYNAMIC GYM, I want to enquire about the Strength & Conditioning program and schedule.'
    },
    {
      id: 'bodybuilding',
      code: 'HYP-02',
      title: 'Bodybuilding',
      subtitle: 'Targeted hypertrophy, symmetry, and high-tension iron training.',
      summary:
        'Dedicated free-weight lanes, plate-loaded isolation machines, and heavy dumbbell racks engineered for lifters pursuing lean muscle mass, muscular proportion, and disciplined split execution.',
      focusAreas: ['Hypertrophy Splits', 'Plate-Loaded Mechanics', 'Volume & Recovery Tracking'],
      sessionLength: '60 – 90 min',
      intensity: 'High Output',
      layoutVariant: 'sculptural-tall',
      imageKey: 'bodybuilding',
      imageAlt: 'Athlete performing heavy dumbbell bodybuilding training under directional architectural gym lighting',
      whatsappPrompt:
        'Hi MUSCLE DYNAMIC GYM, I am interested in Bodybuilding training and iron-floor membership access.'
    },
    {
      id: 'personal-training',
      code: 'CPT-03',
      title: 'Personal Training',
      subtitle: 'Individualized programming, biomechanical cues, and direct accountability.',
      summary:
        'One-on-one coaching tailored around your starting point, training history, and schedule. Every session removes hesitation with live form correction, tracked benchmarks, and clear weekly milestones.',
      focusAreas: ['Custom Training Plan', 'Live Form & Tempo Coaching', 'Weekly Progress Check-ins'],
      sessionLength: '60 min 1-on-1',
      intensity: 'Tailored 1-on-1',
      layoutVariant: 'coaching-split',
      imageKey: 'personal',
      imageAlt: 'Strength coach guiding an athlete through barbell squat technique in a dark industrial performance gym',
      whatsappPrompt:
        'Hi MUSCLE DYNAMIC GYM, I would like to book a Personal Training consultation and ask about 1-on-1 packages.'
    },
    {
      id: 'functional-fitness',
      code: 'FNC-04',
      title: 'Functional Fitness',
      subtitle: 'Multi-planar power, sled drives, carries, and resilient movement.',
      summary:
        'Turf lanes, heavy kettlebells, prowler sleds, and loaded carries built to translate gym strength into speed, mobility, and everyday physical capability.',
      focusAreas: ['Sled & Turf Conditioning', 'Kettlebell Ballistics', 'Mobility & Stability'],
      sessionLength: '50 – 60 min',
      intensity: 'Foundational',
      layoutVariant: 'turf-dual',
      imageKey: 'functional',
      imageAlt: 'Dark architectural gym turf zone equipped with heavy prowler sled, kettlebells, and battle ropes',
      whatsappPrompt:
        'Hi MUSCLE DYNAMIC GYM, please share details on your Functional Fitness sessions and turf zone access.'
    },
    {
      id: 'hiit-performance',
      code: 'MET-05',
      title: 'HIIT & Performance',
      subtitle: 'Structured anaerobic intervals engineered for peak conditioning.',
      summary:
        'Timed high-output intervals combining ergometers, sled sprints, and bodyweight power drills to push cardiovascular threshold while protecting lean muscle tissue.',
      focusAreas: ['Anaerobic Threshold Blocks', 'Air Bike & Erg Intervals', 'Work-to-Rest Pacing'],
      sessionLength: '45 min',
      intensity: 'Peak Intensity',
      layoutVariant: 'kinetic-banner',
      imageKey: 'hiit',
      imageAlt: 'High-intensity athletic conditioning bay with matte black air runner and dramatic warm orange rim lighting',
      whatsappPrompt:
        'Hi MUSCLE DYNAMIC GYM, I would like to know the timings and details for HIIT & Performance classes.'
    },
    {
      id: 'weight-loss-transformation',
      code: 'TRF-06',
      title: 'Weight Loss & Transformation',
      subtitle: 'Sustainable fat loss anchored in resistance training and habit discipline.',
      summary:
        'No crash routines or gimmicks. Structured strength blocks paired with manageable conditioning and clear habit guidance designed for measurable body recomposition that lasts.',
      focusAreas: ['Body Recomposition Plan', 'Structured Strength + Cardio', 'Sustainable Habit Coaching'],
      sessionLength: '60 min',
      intensity: 'Foundational',
      layoutVariant: 'blueprint-wide',
      imageKey: 'transformation',
      imageAlt: 'Focused athlete preparing for a transformation deadlift and kettlebell session in dark chiaroscuro gym light',
      whatsappPrompt:
        'Hi MUSCLE DYNAMIC GYM, I want to start a Weight Loss & Transformation plan and discuss how to begin.'
    }
  ] satisfies TrainingProgram[],

  philosophy: {
    eyebrow: 'The Muscle Dynamic Standard',
    headline: 'NO SHORTCUTS. JUST MEASURED WORK.',
    lead:
      'MUSCLE DYNAMIC GYM was conceived as an antidote to crowded, distracting fitness chains. Every rack, light angle, and coaching block exists to keep your attention on execution, load, and steady personal evolution.',
    pillars: [
      {
        id: 'purpose',
        statement: 'TRAIN WITH PURPOSE.',
        detail:
          'Every set enters the log with intent. Clear floor zoning separates heavy compound lanes, hypertrophy iron, and conditioning turf so focus never fractures.'
      },
      {
        id: 'discipline',
        statement: 'DISCIPLINE OVER MOTIVATION.',
        detail:
          'Mood fluctuates; standards hold. Structured blocks, consistent schedules, and direct coaching keep sessions moving long after initial hype fades.'
      },
      {
        id: 'stronger',
        statement: 'STRONGER EVERY SESSION.',
        detail:
          'Small technical gains compound over months. Better leverage, cleaner range of motion, and controlled progression outlast reckless ego lifting.'
      },
      {
        id: 'consistency',
        statement: 'BUILT THROUGH CONSISTENCY.',
        detail:
          'Real transformation is quiet daily repetition in an environment engineered to make showing up feel non-negotiable.'
      }
    ] satisfies PhilosophyPillar[]
  },

  coaches: {
    sectionTitle: 'COACHING ROSTER',
    sectionSubtitle:
      'Dedicated floor leadership for strength technique, bodybuilding progression, and structured transformation.',
    sampleNotice:
      'Sample coach profiles shown for client demo — names, credentials, and portraits are centralized in src/config/site.ts for instant replacement with MUSCLE DYNAMIC GYM staff.',
    profiles: [
      {
        id: 'coach-strength',
        name: 'Coach Profile 01 — Head Strength Lead',
        role: 'Strength & Barbell Mechanics',
        specialty: 'Compound Lifting & Athletic Force',
        bio: 'Specializes in squat, bench, deadlift mechanics, structured linear progression, and safe heavy load development for both beginners and advanced lifters.',
        focusTags: ['Barbell Technique', 'Power Development', 'Program Design'],
        availability: 'Mon – Sat · Morning & Evening Blocks',
        imageKey: 'coach1',
        imageAlt: 'Editorial dark studio portrait of Head Strength Coach in minimalist athletic apparel',
        isSampleProfile: true
      },
      {
        id: 'coach-hypertrophy',
        name: 'Coach Profile 02 — Bodybuilding Specialist',
        role: 'Hypertrophy & Physique Development',
        specialty: 'Muscle Symmetry & Split Architecture',
        bio: 'Guides lifters through disciplined hypertrophy programming, execution tempo, weak-point specialization, and sustainable body recomposition routines.',
        focusTags: ['Hypertrophy Splits', 'Physique Sculpting', 'Load Execution'],
        availability: 'Mon – Sat · Afternoon & Evening Blocks',
        imageKey: 'coach2',
        imageAlt: 'Editorial dark studio portrait of Bodybuilding Specialist Coach in charcoal athletic gear',
        isSampleProfile: true
      },
      {
        id: 'coach-conditioning',
        name: 'Coach Profile 03 — Conditioning & Transformation',
        role: 'Fat Loss & Metabolic Performance',
        specialty: 'Functional Conditioning & Recomposition',
        bio: 'Combines progressive resistance training with structured turf conditioning and realistic routine building for clients focused on fat loss and endurance.',
        focusTags: ['Transformation Plans', 'HIIT & Turf', 'Mobility & Core'],
        availability: 'Mon – Sat · Flexible 1-on-1 Slots',
        imageKey: 'coach3',
        imageAlt: 'Editorial dark studio portrait of Conditioning and Transformation Coach under crisp rim lighting',
        isSampleProfile: true
      }
    ] satisfies CoachProfile[]
  },

  membership: {
    sectionTitle: 'MEMBERSHIP TIERS',
    sectionSubtitle:
      'Clear, straightforward access structures tailored around how seriously you train.',
    samplePricingNotice:
      'Demo placeholder rates shown below — update currency, monthly pricing, and benefits in src/config/site.ts to match official MUSCLE DYNAMIC GYM plans.',
    plans: [
      {
        id: 'essential',
        tier: 'Essential',
        tagline: 'Full access to the iron floor and structured self-guided training.',
        samplePriceDisplay: 'PKR [Editable Rate]',
        billingCycle: 'per month · sample placeholder',
        featured: false,
        accessWindow: 'Standard Club Hours',
        features: [
          'Full free-weight, rack, and bodybuilding machine access',
          'Functional turf and conditioning floor entry',
          'Locker room and equipment orientation walkthrough',
          'Direct WhatsApp member support desk'
        ],
        ctaLabel: 'Enquire About Essential',
        whatsappMessage:
          'Hi MUSCLE DYNAMIC GYM, I would like to enquire about the Essential membership plan and current monthly rates.'
      },
      {
        id: 'performance',
        tier: 'Performance',
        tagline: 'Complete gym access plus structured group conditioning and form check-ins.',
        samplePriceDisplay: 'PKR [Editable Rate]',
        billingCycle: 'per month · sample placeholder',
        featured: true,
        accessWindow: 'All-Access Club Hours',
        features: [
          'Everything included in Essential floor access',
          'Scheduled Strength, Functional & HIIT group blocks',
          'Bi-weekly floor form check and progression review',
          'Baseline movement & goal assessment on joining',
          'Priority WhatsApp session booking'
        ],
        ctaLabel: 'Join Performance Plan',
        whatsappMessage:
          'Hi MUSCLE DYNAMIC GYM, I want to join the Performance membership plan. Please share current pricing and enrollment steps.'
      },
      {
        id: 'elite',
        tier: 'Elite',
        tagline: 'Dedicated 1-on-1 coaching paired with full-club performance access.',
        samplePriceDisplay: 'PKR [Editable Rate]',
        billingCycle: 'per month · sample placeholder',
        featured: false,
        accessWindow: 'Priority All-Access + 1-on-1',
        features: [
          'Unlimited all-hours iron floor & conditioning access',
          'Dedicated 1-on-1 Personal Training sessions weekly',
          'Custom periodized strength or transformation roadmap',
          'Ongoing body-composition & lift milestone tracking',
          'Direct coach communication line via WhatsApp'
        ],
        ctaLabel: 'Apply for Elite Coaching',
        whatsappMessage:
          'Hi MUSCLE DYNAMIC GYM, I am interested in the Elite membership with 1-on-1 Personal Training. Please share availability and rates.'
      }
    ] satisfies MembershipPlan[]
  },

  gallery: {
    sectionTitle: 'INSIDE THE FLOOR',
    sectionSubtitle:
      'Industrial steel, calibrated iron, focused sightlines, and deliberate lighting designed to keep distractions outside.',
    items: [
      {
        id: 'main-arena',
        title: 'Main Iron & Rack Arena',
        zone: 'Zone 01 · Free Weights',
        caption: 'Heavy-duty power racks, deadlift platforms, and calibrated barbell lanes built for uninterrupted compound work.',
        imageKey: 'hero',
        imageAlt: 'Wide architectural view of the MUSCLE DYNAMIC GYM dark steel power racks and barbell floor',
        span: 'feature'
      },
      {
        id: 'machine-hall',
        title: 'Hypertrophy Machine Hall',
        zone: 'Zone 02 · Bodybuilding',
        caption: 'Rows of biomechanically dialed plate-loaded machines, cable stacks, and heavy dumbbells arranged with clean spacing.',
        imageKey: 'galleryInterior',
        imageAlt: 'Flagship dark minimalist bodybuilding floor with matte black strength machines and warm architectural lighting',
        span: 'wide'
      },
      {
        id: 'barbell-detail',
        title: 'Calibrated Steel & Chalk Bay',
        zone: 'Zone 01 · Heavy Lifting',
        caption: 'Knurled Olympic bars and dense iron plates engineered for tactile grip and consistent loading.',
        imageKey: 'strength',
        imageAlt: 'Close-up of chalked hands on a heavy knurled Olympic barbell loaded with iron plates',
        span: 'standard'
      },
      {
        id: 'turf-lane',
        title: 'Athletic Turf & Sled Track',
        zone: 'Zone 03 · Functional',
        caption: 'Dedicated sled push lane, kettlebell racks, and battle-rope stations for explosive athletic conditioning.',
        imageKey: 'functional',
        imageAlt: 'Industrial functional training turf track with heavy prowler sled and kettlebells',
        span: 'standard'
      },
      {
        id: 'conditioning-bay',
        title: 'Metabolic Conditioning Bay',
        zone: 'Zone 04 · HIIT',
        caption: 'High-output air runners and ergometers set against low-glare graphite walls for interval focus.',
        imageKey: 'hiit',
        imageAlt: 'Conditioning zone featuring matte black curved air runner with warm orange architectural rim light',
        span: 'tall'
      },
      {
        id: 'iron-focus',
        title: 'Dumbbell & Isolation Wall',
        zone: 'Zone 02 · Sculpting',
        caption: 'Directional lighting and full-range steel racks built for deliberate hypertrophy work.',
        imageKey: 'bodybuilding',
        imageAlt: 'Bodybuilder performing focused dumbbell work beside brushed steel weight racks',
        span: 'standard'
      }
    ] satisfies GalleryItem[]
  },

  schedule: {
    sectionTitle: 'WEEKLY TRAINING SCHEDULE',
    sectionSubtitle:
      'Structured group blocks alongside all-day open iron floor access. Timings are configurable in src/config/site.ts.',
    sampleNotice:
      'Sample weekly training timetable for demonstration — ready to customize with MUSCLE DYNAMIC GYM official session timings.',
    days: [
      {
        day: 'Mon',
        fullDay: 'Monday',
        sessions: [
          { id: 'mon-1', time: '06:30 – 07:30', program: 'Barbell Strength Foundations', category: 'Strength', zone: 'Rack Arena', intensity: 'High Output' },
          { id: 'mon-2', time: '10:00 – 12:00', program: '1-on-1 Personal Coaching Blocks', category: 'Coaching', zone: 'Private Bay', intensity: 'Tailored' },
          { id: 'mon-3', time: '18:00 – 19:00', program: 'Upper Body Hypertrophy Focus', category: 'Bodybuilding', zone: 'Machine Hall', intensity: 'High Output' },
          { id: 'mon-4', time: '19:30 – 20:15', program: 'Metabolic HIIT Intervals', category: 'HIIT', zone: 'Conditioning Bay', intensity: 'Peak' }
        ]
      },
      {
        day: 'Tue',
        fullDay: 'Tuesday',
        sessions: [
          { id: 'tue-1', time: '07:00 – 08:00', program: 'Functional Turf & Sled Conditioning', category: 'Functional', zone: 'Turf Lane', intensity: 'High Output' },
          { id: 'tue-2', time: '11:00 – 13:00', program: 'Transformation & Recomposition Coaching', category: 'Coaching', zone: 'Main Floor', intensity: 'Foundational' },
          { id: 'tue-3', time: '18:30 – 19:30', program: 'Lower Body Power & Squat Mechanics', category: 'Strength', zone: 'Rack Arena', intensity: 'High Output' },
          { id: 'tue-4', time: '20:00 – 20:45', program: 'Athletic Engine HIIT', category: 'HIIT', zone: 'Conditioning Bay', intensity: 'Peak' }
        ]
      },
      {
        day: 'Wed',
        fullDay: 'Wednesday',
        sessions: [
          { id: 'wed-1', time: '06:30 – 07:30', program: 'Push / Pull Hypertrophy Block', category: 'Bodybuilding', zone: 'Machine Hall', intensity: 'High Output' },
          { id: 'wed-2', time: '10:00 – 12:00', program: '1-on-1 Personal Coaching Blocks', category: 'Coaching', zone: 'Private Bay', intensity: 'Tailored' },
          { id: 'wed-3', time: '18:00 – 19:00', program: 'Kettlebell & Core Resilience', category: 'Functional', zone: 'Turf Lane', intensity: 'Foundational' },
          { id: 'wed-4', time: '19:30 – 20:30', program: 'Deadlift & Posterior Chain Lab', category: 'Strength', zone: 'Rack Arena', intensity: 'High Output' }
        ]
      },
      {
        day: 'Thu',
        fullDay: 'Thursday',
        sessions: [
          { id: 'thu-1', time: '07:00 – 07:45', program: 'Morning HIIT Threshold', category: 'HIIT', zone: 'Conditioning Bay', intensity: 'Peak' },
          { id: 'thu-2', time: '11:00 – 13:00', program: 'Transformation Check-Ins & Form', category: 'Coaching', zone: 'Main Floor', intensity: 'Tailored' },
          { id: 'thu-3', time: '18:30 – 19:30', program: 'Hypertrophy Volume & Arms/Delts', category: 'Bodybuilding', zone: 'Machine Hall', intensity: 'High Output' },
          { id: 'thu-4', time: '20:00 – 21:00', program: 'Loaded Carries & Turf Drive', category: 'Functional', zone: 'Turf Lane', intensity: 'High Output' }
        ]
      },
      {
        day: 'Fri',
        fullDay: 'Friday',
        sessions: [
          { id: 'fri-1', time: '06:30 – 07:30', program: 'Full-Body Strength Circuit', category: 'Strength', zone: 'Rack Arena', intensity: 'High Output' },
          { id: 'fri-2', time: '16:00 – 18:00', program: '1-on-1 Personal Coaching Blocks', category: 'Coaching', zone: 'Private Bay', intensity: 'Tailored' },
          { id: 'fri-3', time: '18:30 – 19:30', program: 'Classic Bodybuilding Split', category: 'Bodybuilding', zone: 'Machine Hall', intensity: 'High Output' },
          { id: 'fri-4', time: '20:00 – 20:45', program: 'Friday Finisher HIIT', category: 'HIIT', zone: 'Conditioning Bay', intensity: 'Peak' }
        ]
      },
      {
        day: 'Sat',
        fullDay: 'Saturday',
        sessions: [
          { id: 'sat-1', time: '08:00 – 09:15', program: 'Heavy Compound Club Session', category: 'Strength', zone: 'Rack Arena', intensity: 'High Output' },
          { id: 'sat-2', time: '10:00 – 11:00', program: 'Team Turf & Conditioning', category: 'Functional', zone: 'Turf Lane', intensity: 'Peak' },
          { id: 'sat-3', time: '12:00 – 14:00', program: 'Open Assessment & Walkthroughs', category: 'Coaching', zone: 'Main Floor', intensity: 'Foundational' }
        ]
      },
      {
        day: 'Sun',
        fullDay: 'Sunday',
        sessions: [
          { id: 'sun-1', time: '09:00 – 13:00', program: 'Open Iron Floor & Mobility Recovery', category: 'Functional', zone: 'All Zones', intensity: 'Foundational' },
          { id: 'sun-2', time: '14:00 – 18:00', program: 'Self-Guided Bodybuilding & Strength', category: 'Bodybuilding', zone: 'Rack Arena & Hall', intensity: 'High Output' }
        ]
      }
    ] satisfies DaySchedule[]
  }
} as const;
