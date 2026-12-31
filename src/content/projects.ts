import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'the-plant-and-the-pot',
    name: 'The Plant and the Pot - Plant Care App',
    blurb: {
      what: 'A phone app that makes plant care feel like a game. Add a plant by photo or name to fill in its stats (watering, light, temperature, and pet toxicity), or enter them yourself. Each plant joins your garden as a character based on its shape, in a customizable pot. Its water meter and face show its watering status: happy, thirsty, or wilting. Hold a plant to water it with a splash, water all the thirsty ones at once, or tap a day on its 4-week calendar. Behind the scenes, the server sends the photo or name to an AI model and turns its answer into plant matches and stats.',
      why: 'I’m a plant parent who has struggled to keep plants alive and to know how care differs from one plant to the next. I’m also a pet parent to cats who like to eat plants, so knowing which ones are toxic was important to me too.',
      learning:
        'I wanted to stay up to date with how the field is moving, so I tried a mobile app (Expo and React Native) and built my first app with AI as a feature. I learned how a request moves from the app, to a server on AWS Lambda, to an AI model through OpenRouter, and back. It was also my first time evaluating models. I compared Gemini 4 Hydrogen, Claude Haiku 5.5, and GPT-6 Luna using 35 plant photos. I prioritized accuracy, since a wrong plant means wrong care, and chose this Gemini model because its first guess named the right plant in 33 of the 35, while Haiku and Luna each got 27. On the design side, it was my first time properly designing a frontend, from custom characters and a color scheme to accessibility: color contrast ratios, VoiceOver testing, and reduced motion.',
    },
    tags: [
      'TypeScript',
      'React Native',
      'Expo',
      'Express',
      'SQLite',
      'Zod',
      'OpenRouter',
      'AWS Lambda',
      'AWS S3',
      'AWS CloudFront',
      'AWS CDK',
      'Vitest',
    ],
    status: 'in-progress',
    liveUrl: 'https://theplantandthepot.site',
  },
  {
    slug: 'prep-period',
    name: 'Prep Period',
    blurb: {
      what: 'A web app where teachers create, save, and duplicate lesson plans. Each plan has a simple, consistent layout of learning blocks with times and annotations, and classroom profiles hold the core info about each class.',
      why: 'From my time in teaching, I saw a need for a simple and organized way to create lesson plans. Each plan has a classroom profile attached, with the info that mostly stays the same throughout the year, so the important details stay in reach for other readers.',
      learning:
        'Practicing React and TypeScript by building a full app, with one set of validation rules shared by the client and server.',
    },
    tags: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Knex', 'Vitest'],
    status: 'in-progress',
    repoUrl: 'https://github.com/audreycode6/prep-period',
  },
  {
    slug: 'budget-thing',
    name: 'Budget Thing - Budgeting App',
    blurb: {
      what: 'Plan monthly or annual budgets against gross income, with expenses grouped into bills, savings, and debt.',
      why: 'A tool for a friend who found spreadsheets and other finance apps too complicated.',
      learning:
        'Planning a project from an empty repo to a packaged app with a README, and separating functionality along the way. I also learned how to take a local app live, with a domain name, database migrations, and updates through Docker, first on AWS EC2 and then on AWS Lightsail.',
    },
    tags: [
      'Python',
      'Flask',
      'PostgreSQL',
      'SQLAlchemy',
      'JavaScript',
      'Docker',
      'AWS Lightsail',
      'unittest',
    ],
    status: 'shipped',
    liveUrl: 'https://budget-thing.site/',
    repoUrl: 'https://github.com/audreycode6/budget_app',
  },
  {
    slug: 'verbal-habits',
    name: 'Verbal Habits - macOS Menu Bar App',
    blurb: {
      what: 'Transcribes speech on-device and keeps a live count of every word on a tracked list. Each session ends with per-word counts and their percentage of total words spoken.',
      why: 'After interview assessment feedback about my filler words, I set out to build an app that takes in audio and keeps track of the ones I use.',
      learning:
        'Working with audio as data, building a menu bar interface, and using Apple’s frameworks (Speech, AVFoundation, AppKit) from Python through PyObjC. I planned it in a technical design document that covered the v1 requirements, the system’s components, and the workflow, then ran spikes to answer questions about the tech before writing source code. I also practiced splitting work into steps for a clear git history, and moved from unittest to pytest.',
    },
    tags: ['Python', 'PyObjC', 'pytest'],
    status: 'shipped',
    repoUrl: 'https://github.com/audreycode6/verbal-habits',
  },
  {
    slug: 'mood-map',
    name: 'Mood Map - Mood-Tracking App',
    blurb: {
      what: 'Record daily emotional check-ins covering mood, energy level, emotions, and a written reflection.',
      why: 'A Launch School assessment: create a custom app on a deadline and present it to a live audience. It was also practice in connecting an app to a database and designing its schema, with one-to-many relationships (a user has many entries, and an entry has many emotions), unique constraints, foreign keys, and cascading deletes.',
      learning:
        'Packaging an app and writing a detailed README. The trickiest part was the entry form. Emotions need an entry to belong to and forms can’t be nested, but I wanted people to add both at once. My fix was one form that saves the entry first, then validates and saves its emotions.',
    },
    tags: ['Python', 'Flask', 'PostgreSQL', 'HTML', 'CSS', 'Jinja'],
    status: 'shipped',
    repoUrl: 'https://github.com/audreycode6/mood-map',
  },
  {
    slug: 'chat-app',
    name: 'Chat App',
    blurb: {
      what: 'A simple real-time group chat that runs in the browser. Users create a username and send messages that show up instantly for everyone connected. It announces when users join or leave and shows a live count of how many are online.',
      why: 'To learn by building, and to explore multiple users interacting in real time!',
      learning:
        'My first time using the WebSockets API, which keeps a connection open so messages can arrive right away. I also practiced building a full-stack app from concept to running locally.',
    },
    tags: ['Python', 'JavaScript', 'WebSockets', 'HTML', 'CSS'],
    status: 'shipped',
    repoUrl: 'https://github.com/audreycode6/WebsocketsChatApp',
  },
  {
    slug: 're-think-it',
    name: 'Re-Think It - CS50 Final Project',
    blurb: {
      what: 'My first application, and now a relic from the start of my programming! It teaches users about cognitive distortions through a multi-step form. They identify a negative thought, the reasoning behind it, the feelings that came up, and the cognitive distortion it maps to, then finish by reframing the thought into a positive statement.',
      why: 'To put the skills I learned in CS50 into practice. It was my final project for CS50.',
      learning:
        'How to create an application from scratch using Python, Flask, JavaScript, HTML, CSS, and Bootstrap.',
    },
    tags: ['Python', 'JavaScript', 'Flask', 'Jinja', 'HTML', 'CSS', 'SQLite'],
    status: 'shipped',
    demoUrl: 'https://youtu.be/DEkpqESdy0U',
  },
];
