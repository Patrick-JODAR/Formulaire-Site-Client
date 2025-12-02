export interface ProjectData {
  clientName: string;
  industry: string;
  audience: string;
  stylePreference: string;
  sections: {
    hero: {
      headline: string;
      subheadline: string;
      ctaText: string;
    };
    about: {
      title: string;
      description: string;
      values: string;
    };
    services: {
      service1: string;
      service2: string;
      service3: string;
    };
    socialProof: {
      reviewText: string;
      reviewAuthor: string;
    };
    contact: {
      email: string;
      phone: string;
      address: string;
    };
  };
}

export const INITIAL_DATA: ProjectData = {
  clientName: '',
  industry: '',
  audience: '',
  stylePreference: 'Moderne et Minimaliste',
  sections: {
    hero: { headline: '', subheadline: '', ctaText: '' },
    about: { title: 'À propos de nous', description: '', values: '' },
    services: { service1: '', service2: '', service3: '' },
    socialProof: { reviewText: '', reviewAuthor: '' },
    contact: { email: '', phone: '', address: '' },
  },
};

export type StepId = 'onboarding' | 'hero' | 'about' | 'services' | 'socialProof' | 'contact' | 'review';

export interface StepConfig {
  id: StepId;
  title: string;
  description: string;
  fields: string[];
}
