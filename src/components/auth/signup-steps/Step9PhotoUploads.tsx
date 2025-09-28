'use client';

import { useState, useEffect } from 'react';
import { UploadCloud, X } from 'lucide-react';
import {
  Control,
  FieldErrors,
  FieldError,
  useController,
  UseFormWatch,
} from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';

interface Step9Props {
  control: Control<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
  watch: UseFormWatch<MultiStepFormData>;
}

const Step9PhotoUploads = ({ control, errors, watch }: Step9Props) => {
  const { field } = useController({
    name: 'photos',
    control,
    defaultValue: [],
    rules: {
      validate: {
        minFiles: (files) =>
          files.length >= 1 || 'Please upload at least one photo',
        maxFiles: (files) =>
          files.length <= 6 || 'You can upload a maximum of 6 photos',
        fileSize: (files) =>
          files.every((file) => file.size <= 5 * 1024 * 1024) ||
          'Max file size is 5MB',
        fileType: (files) =>
          files.every((file) =>
            ['image/png', 'image/jpeg', 'image/gif'].includes(file.type),
          ) || 'Only PNG, JPG, and GIF files are accepted',
      },
    },
  });

  const [previews, setPreviews] = useState<string[]>([]);
  const photos = watch('photos');

  useEffect(() => {
    if (!photos || !Array.isArray(photos)) {
      setPreviews([]);
      return;
    }
    const newPreviews = photos.map((file) => URL.createObjectURL(file));
    setPreviews(newPreviews);

    return () => {
      newPreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [photos]);

  // Handle primary photo upload
  const handlePrimaryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const current: File[] = field.value || [];
      const others = current.slice(1); // keep additional photos
      field.onChange([file, ...others].slice(0, 6));
    }
  };

  // Handle additional photo uploads (after primary)
  const handleAdditionalChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (event.target.files) {
      const incoming = Array.from(event.target.files);
      const current: File[] = field.value || [];
      const primary = current[0] ? [current[0]] : [];
      const additional = current.slice(1);
      const newPhotos = [...primary, ...additional, ...incoming].slice(0, 6);
      field.onChange(newPhotos);
    }
  };

  const removePhoto = (indexToRemove: number) => {
    const current: File[] = field.value || [];
    const newPhotos = current.filter((_, idx) => idx !== indexToRemove);
    field.onChange(newPhotos);
  };

  return (
    <div className='text-center'>
      <h2 className='font-serif text-3xl font-bold text-white'>
        Upload Your Photos
      </h2>
      <p className='mt-2 text-purple-200/80'>
        Primary photo is required. You can add up to 5 more photos.
      </p>

      {/* Primary photo upload */}
      <div className='mt-8'>
        <label
          htmlFor='primary-upload'
          className='relative block w-full cursor-pointer rounded-lg border-2 border-dashed border-purple-200/30 p-10 text-center transition-colors hover:border-purple-400 hover:bg-white/5'
        >
          <UploadCloud className='mx-auto h-10 w-10 text-purple-200/50' />
          <span className='mt-2 block font-semibold text-white'>
            Primary photo
          </span>
          <span className='mt-1 block text-sm text-purple-200/50'>
            PNG, JPG, GIF up to 5MB
          </span>
          {previews[0] && (
            <img
              src={previews[0]}
              alt='Primary preview'
              className='mx-auto mt-4 h-32 w-32 rounded-lg object-cover'
            />
          )}
        </label>
        <input
          id='primary-upload'
          type='file'
          accept='image/png, image/jpeg, image/gif'
          className='sr-only'
          onChange={handlePrimaryChange}
        />
      </div>

      {/* Additional photos */}
      <div className='mt-10'>
        <label
          htmlFor='additional-upload'
          className='relative block w-full cursor-pointer rounded-lg border-2 border-dashed border-purple-200/30 p-10 text-center transition-colors hover:border-purple-400 hover:bg-white/5'
        >
          <UploadCloud className='mx-auto h-10 w-10 text-purple-200/50' />
          <span className='mt-2 block font-semibold text-white'>
            Additional photos
          </span>
          <span className='mt-1 block text-sm text-purple-200/50'>
            Up to 5 more images
          </span>
        </label>
        <input
          id='additional-upload'
          type='file'
          multiple
          accept='image/png, image/jpeg, image/gif'
          className='sr-only'
          onChange={handleAdditionalChange}
          disabled={photos?.length >= 6}
        />
      </div>

      {errors.photos && (
        <p className='mt-4 text-sm text-red-500'>
          {(errors.photos as FieldError)?.message}
        </p>
      )}

      {/* preview grid for additional photos (index > 0) */}
      {previews.length > 1 && (
        <div className='mt-8'>
          <div className='grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5'>
            {previews.slice(1).map((src, index) => (
              <div key={src} className='relative aspect-square'>
                <img
                  src={src}
                  alt={`Additional ${index + 1}`}
                  className='h-full w-full rounded-lg object-cover'
                />
                <button
                  aria-label='Remove photo'
                  onClick={() => removePhoto(index + 1)}
                  className='absolute -right-2 -top-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 p-1.5 text-white shadow-lg transition-transform hover:scale-110'
                >
                  <X className='h-4 w-4' />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Step9PhotoUploads;
