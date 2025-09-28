import { z } from 'zod';
import { step1Schema, step2Schema, step3Schema, step4Schema, step5Schema, step6Schema, step7Schema, step8Schema, step9Schema } from './validationSchemas';

// Combine schemas for validation
export const multiStepSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema)
  .merge(step6Schema)
  .merge(step7Schema)
  .merge(step8Schema)
  .merge(step9Schema)
  .refine((data) => parseInt(data.partnerMinAge) >= 18 && parseInt(data.partnerMaxAge) > parseInt(data.partnerMinAge), {
    message: 'Age range is invalid. Ensure min age is 18+ and less than max age.',
    path: ['partnerMinAge'],
  });

export interface MultiStepFormData {
  gender: string;
  interestedIn: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  email: string;
  password: string;
  location: string;
  smoking: string;
  drinking: string;
  occupation: string;
  partnerMinAge: string;
  partnerMaxAge: string;
  relationshipGoal: string;
  profileIntro: string;
  photos: File[];
  faceVerified: boolean;
}
