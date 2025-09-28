'use client';

import {
  UserCheck,
  Camera,
  RotateCw,
  CheckCircle,
} from 'lucide-react';
import { useController, Control, FieldErrors } from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';
import { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { useRouter } from 'next/navigation';


interface Step10Props {
  control: Control<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
  formData: MultiStepFormData;
}

const videoConstraints = {
  width: 500,
  height: 500,
  facingMode: 'user',
};

const Step10FaceVerification = ({ control, formData }: Step10Props) => {
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const [step, setStep] = useState<
    'instructions' | 'capture' | 'verification' | 'complete'
  >('instructions');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const webcamRef = useRef<Webcam>(null);
  const router = useRouter();

  const { field, fieldState } = useController({
    name: 'faceVerified',
    control,
    defaultValue: false,
    rules: {
      required: 'Face verification is required',
    },
  });

  const capture = useCallback(() => {
    if (webcamError) setWebcamError(null);
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setCapturedImage(imageSrc);
      setStep('verification');
    }
  }, [webcamRef]);

  const retakePhoto = () => {
    setCapturedImage(null);
    setStep('capture');
  };

  const verifyFace = async () => {
    setIsVerifying(true);
    console.log('Starting face verification');

    // Mock verification (replace with real API call)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mark as pending manual verification instead of instantly verified
    field.onChange(false);
    setStep('complete');
    setIsVerifying(false);

    // Submit form data
    await handleSubmitForm();
  };

  const handleSubmitForm = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    console.log('Starting form submission');
    try {
        // Attempt upload
      let verificationPhotoUrl = '';
      if (capturedImage) {
        console.log('Uploading verification photo');

        // Convert the data-URL string to a Blob so we can send it
        const imageBlob = await (await fetch(capturedImage)).blob();

        // Upload via secure API route to bypass RLS
        const uploadForm = new FormData();
        uploadForm.append('file', imageBlob, 'verification.jpg');
        uploadForm.append('userId', formData.email);

        const uploadRes = await fetch('/api/upload-verification', {
          method: 'POST',
          body: uploadForm,
        });

        if (!uploadRes.ok) {
          const { error: errMsg } = await uploadRes
            .json()
            .catch(() => ({ error: '' }));
          throw new Error(
            'Failed to upload verification photo: ' + (errMsg || uploadRes.statusText),
          );
        }

        const { url } = await uploadRes.json();
        verificationPhotoUrl = url;
      }

      console.log('Submitting data to /api/auth/signup');

      // Build multipart form data so we can include uploaded photo files
      const submissionData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'photos' && Array.isArray(value)) {
          value.forEach((file) => submissionData.append('photos', file as File));
        } else if (value !== null && value !== undefined) {
          submissionData.append(key, String(value));
        }
      });
      submissionData.append('verificationPhoto', verificationPhotoUrl);

      try {
        const response = await fetch('/api/auth/signup', {
          method: 'POST',
          body: submissionData,
        });

        if (!response.ok) {
          const errorBody = await response.json();
          console.error('Signup failed:', errorBody);
          const msg = errorBody.error || errorBody.message || response.statusText;
          throw new Error('Signup failed: ' + msg);
        }
      } catch (error) {
        console.error('Error during signup submission:', error);
        throw error;
      }

      console.log('Redirecting to dashboard');
      router.push('/dashboard');
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Submission failed';
      console.error('Form submission error:', message);
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='text-center'>
      <div className='mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-600'>
        <UserCheck className='h-12 w-12 text-white' />
      </div>
      <h2 className='mt-6 font-serif text-3xl font-bold text-white'>
        Face Verification
      </h2>

      {step === 'instructions' && (
        <div className='mt-4 space-y-6'>
          <p className='text-purple-200/80'>
            For security, we need to verify your identity. Please follow these
            steps:
          </p>
          <ol className='mx-auto max-w-md list-decimal space-y-2 text-left text-purple-200/80'>
            <li>Make sure you&rsquo;re in a well-lit area</li>
            <li>Remove any hats or sunglasses</li>
            <li>Look directly at your camera</li>
            <li>Make sure your face is clearly visible</li>
          </ol>
          <button
            onClick={() => setStep('capture')}
            className='mt-6 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-3 font-semibold text-white'
          >
            Start Verification
          </button>
        </div>
      )}

      {step === 'capture' && (
        <div className='mt-6 space-y-4'>
          <div className='mx-auto aspect-square w-full max-w-md overflow-hidden rounded-lg border-2 border-purple-500/50 bg-black'>
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat='image/jpeg'
              videoConstraints={videoConstraints}
              className='h-full w-full object-cover'
              onUserMedia={() => setWebcamError(null)}
              onUserMediaError={(err) => {
                console.error('Webcam error', err);
                let msg = 'Unable to access camera.';
                if (typeof err !== 'string' && err.name === 'NotAllowedError') {
                  msg = 'Camera access was denied. Please click the camera icon in the address bar and allow access.';
                } else if (typeof err !== 'string' && err.name === 'NotFoundError') {
                  msg = 'No camera device was found.';
                } else if (typeof err !== 'string' && err.name === 'NotSecureError') {
                  msg = 'Camera can only be used on https:// or http://localhost.';
                }
                setWebcamError(msg);
              }}
            />
          </div>
          {webcamError && (
            <p className='mt-2 text-center text-sm text-red-500'>{webcamError}</p>
          )}
          <button
            onClick={capture}
            className='flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-3 font-semibold text-white'
          >
            <Camera className='h-5 w-5' />
            Take Photo
          </button>
        </div>
      )}

      {step === 'verification' && capturedImage && (
        <div className='mt-6 space-y-4'>
          <div className='mx-auto aspect-square w-full max-w-md overflow-hidden rounded-lg border-2 border-purple-500/50 bg-black'>
            <img
              src={capturedImage}
              alt='Captured'
              className='h-full w-full object-cover'
            />
          </div>
          <div className='flex justify-center gap-4'>
            <button
              onClick={retakePhoto}
              className='flex items-center justify-center gap-2 rounded-lg bg-gray-600 px-4 py-2 font-medium text-white'
            >
              <RotateCw className='h-4 w-4' />
              Retake
            </button>
            <button
              onClick={verifyFace}
              disabled={isVerifying}
              className='flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 px-4 py-2 font-medium text-white disabled:opacity-50'
            >
              {isVerifying ? (
                'Verifying...'
              ) : (
                <>
                  <CheckCircle className='h-4 w-4' />
                  Verify Photo
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {step === 'complete' && (
        <div className='mt-8 text-center'>
          {isSubmitting ? (
            <div className='flex flex-col items-center'>
              <RotateCw className='h-16 w-16 animate-spin text-purple-500' />
              <h3 className='mt-4 text-2xl font-bold text-white'>
                Finishing up...
              </h3>
              <p className='mt-2 text-purple-200'>
                We&rsquo;re setting up your account. This may take a moment.
              </p>
            </div>
          ) : (
            <>
              <CheckCircle className='mx-auto h-16 w-16 text-green-500' />
              <h3 className='mt-4 text-2xl font-bold text-white'>
                Verification photo submitted!
              </h3>
              <p className='mt-2 text-purple-200'>
                Thanks! We&rsquo;ll review your photo and verify your account as soon as possible.
              </p>
            </>
          )}
        </div>
      )}

      {fieldState.error && (
        <p className='mt-2 text-red-500'>{fieldState.error.message}</p>
      )}
      {submitError && <p className='mt-4 text-red-500'>Error: {submitError}</p>}
    </div>
  );
};

export default Step10FaceVerification;
