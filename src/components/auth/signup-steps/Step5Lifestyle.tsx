'use client';

import { useController, Control, FieldErrors } from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';

interface Step5Props {
  control: Control<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
}

interface ControlledButtonProps {
  name: 'smoking' | 'drinking';
  control: Control<MultiStepFormData>;
  options: string[];
}

const ControlledButtonGroup = ({ name, control, options }: ControlledButtonProps) => {
  const { field } = useController({ 
    name, 
    control,
    rules: { required: 'Please select an option' }
  });

  return (
    <div className="mt-6 grid grid-cols-3 gap-4">
      {options.map((value) => {
        const isSelected = field.value === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => field.onChange(value)}
            className={`w-full rounded-lg border-2 py-4 text-center font-semibold transition-all duration-200 ${
              isSelected
                ? 'border-transparent bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                : 'border-purple-200/20 bg-transparent text-purple-200 hover:border-purple-400 hover:bg-white/5'
            }`}
          >
            {value}
          </button>
        );
      })}
    </div>
  );
};

const Step5Lifestyle = ({ control, errors }: Step5Props) => {
  const lifestyleOptions = ['No', 'Socially', 'Regularly'];

  return (
    <div className="space-y-8 text-center">
      <div>
        <h2 className="font-serif text-3xl font-bold text-white">Do you smoke?</h2>
        <p className="mt-2 text-purple-200/80">Honesty helps build trust.</p>
        <ControlledButtonGroup name="smoking" control={control} options={lifestyleOptions} />
        {errors.smoking && <p className="mt-2 text-sm text-red-500">{errors.smoking.message}</p>}
      </div>

      <div>
        <h2 className="font-serif text-3xl font-bold text-white">Do you drink?</h2>
        <p className="mt-2 text-purple-200/80">This helps us find compatible matches.</p>
        <ControlledButtonGroup name="drinking" control={control} options={lifestyleOptions} />
        {errors.drinking && <p className="mt-2 text-sm text-red-500">{errors.drinking.message}</p>}
      </div>
    </div>
  );
};

export default Step5Lifestyle;
