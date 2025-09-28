import { z } from 'zod';

// Step 1: Gender and Interest
export const step1Schema = z.object({
  gender: z.string().min(1, { message: 'Please select your gender.' }),
  interestedIn: z.string().min(1, { message: 'Please select your interest.' }),
});

// Step 2: Birthday
export const step2Schema = z.object({
  birthDay: z.string().min(1, { message: 'Day is required.' }),
  birthMonth: z.string().min(1, { message: 'Month is required.' }),
  birthYear: z.string().min(4, { message: 'Year is required.' }),
});

// Step 3: Account Information
export const step3Schema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters.' }),
});

// Step 4: Location
export const step4Schema = z.object({
  location: z.string().min(2, { message: 'Please enter a valid location.' }),
});

// Step 5: Lifestyle
export const step5Schema = z.object({
  smoking: z.string({ required_error: 'Please select an option.' }).min(1, { message: 'Please select an option.' }),
  drinking: z.string({ required_error: 'Please select an option.' }).min(1, { message: 'Please select an option.' }),
});

// Step 6: Occupation
export const step6Schema = z.object({
  occupation: z.string().min(2, { message: 'Please enter a valid occupation.' }),
});

// Step 7: Partner Preferences
export const step7Schema = z.object({
  partnerMinAge: z.string().min(1, { message: 'Required' }).regex(/^\d+$/, { message: 'Must be a number.' }),
  partnerMaxAge: z.string().min(1, { message: 'Required' }).regex(/^\d+$/, { message: 'Must be a number.' }),
  relationshipGoal: z.string({ required_error: 'Please select a goal.' }).min(1, { message: 'Please select a goal.' }),
});

// Step 8: Profile Intro
export const step8Schema = z.object({
  profileIntro: z.string().min(50, { message: 'Introduction must be at least 50 characters.' }).max(300, { message: 'Introduction must be 300 characters or less.' }),
});

// Step 9: Photo Uploads
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export const step9Schema = z.object({
  photos: z.array(z.instanceof(File))
    .min(1, "Please upload at least one photo.")
    .max(6, "You can upload a maximum of 6 photos.")
    .refine(files => files.every(file => file.size <= MAX_FILE_SIZE), `Max file size is 5MB.`)
    .refine(
      files => files.every(file => ACCEPTED_IMAGE_TYPES.includes(file.type)),
      ".jpg, .jpeg, .png and .webp files are accepted."
    ),
});

// Step 10: Face Verification
export const step10Schema = z.object({
  faceVerified: z.boolean().refine(val => val === true, {
    message: 'Face verification must be completed',
  }),
});

export const multiStepSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema)
  .merge(step6Schema)
  .merge(step7Schema)
  .merge(step8Schema)
  .merge(step9Schema)
  .merge(step10Schema)
  .refine((data) => parseInt(data.partnerMinAge) >= 18 && parseInt(data.partnerMaxAge) > parseInt(data.partnerMinAge), {
    message: 'Age range is invalid. Ensure min age is 18+ and less than max age.',
    path: ['partnerMinAge'],
  });


