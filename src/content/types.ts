export type Tag =
  | 'Python'
  | 'JavaScript'
  | 'TypeScript'
  | 'React'
  | 'React Native'
  | 'Expo'
  | 'Flask'
  | 'Express'
  | 'PostgreSQL'
  | 'SQLite'
  | 'Docker'
  | 'WebSockets'
  | 'PyObjC'
  | 'HTML'
  | 'CSS'
  | 'Jinja'
  | 'AWS Lightsail'
  | 'AWS Lambda'
  | 'AWS S3'
  | 'AWS CloudFront'
  | 'AWS CDK'
  | 'OpenRouter'
  | 'pytest'
  | 'unittest'
  | 'Vitest'
  | 'Knex'
  | 'Zod'
  | 'SQLAlchemy';

export type Project = {
  /**
   * A stable ID made for URLs. Must be unique.
   * The project name in lowercase, with hyphens instead of spaces.
   */
  slug: string;
  name: string;
  blurb: Blurb;
  tags: Tag[];
  status: ProjectStatus;
  /**
   * Link to live project
   */
  liveUrl?: string;
  /**
   * Link to view project demo
   */
  demoUrl?: string;
  /**
   * Link to project repo
   */
  repoUrl?: string;
  /**
   * still image for the demo video
   */
  poster?: string;
};

export type Blurb = {
  what?: string;
  why?: string;
  learning?: string;
};

export type ProjectStatus = 'shipped' | 'in-progress';

export type Milestone = {
  id: string;
  /**
   * The date when this milestone began
   */
  periodStart: YearMonth;
  /**
   * The date when this milestone ended
   */
  periodEnd?: YearMonth;
  title: string;
  body: string;
  artifacts?: Artifact[];
};

export type YearMonth = {
  year: number;
  month?: number;
};

export type Artifact = {
  label: string;
  href: string;
};
