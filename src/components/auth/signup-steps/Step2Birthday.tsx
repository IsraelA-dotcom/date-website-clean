'use client'
import { useController, Control, FieldErrors } from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';

interface Step2Props {
  control: Control<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
}

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const Step2Birthday = ({ control, errors }: Step2Props) => {
  const { field: dayField } = useController({
    name: 'birthDay', 
    control,
    rules: { required: 'Day is required' }
  });
  const { field: monthField } = useController({
    name: 'birthMonth', 
    control,
    rules: { required: 'Month is required' }
  });
  const { field: yearField } = useController({
    name: 'birthYear', 
    control,
    rules: { 
      required: 'Year is required',
      validate: (value) => value.length === 4 || 'Year must be 4 digits'
    }
  });

  const inputStyles = "w-full rounded-lg border-2 border-purple-200/50 bg-transparent p-4 text-center text-lg font-semibold text-white placeholder-purple-200/50 transition-colors focus:border-purple-400 focus:outline-none focus:ring-0";
  const selectStyles = `${inputStyles} appearance-none`;

  return (
    <div className="text-center">
      <h2 className="font-serif text-3xl font-bold text-white">When is your birthday?</h2>
      <p className="mt-2 text-purple-200/80">
        Your age will be public, but your birthday will be kept private.
      </p>

      <div className="mt-8 grid grid-cols-3 gap-4">
        {/* Day Input */}
        <div>
          <label htmlFor="day" className="sr-only">Day</label>
          <input
            type="number"
            id="day"
            placeholder="DD"
            {...dayField}
            className={inputStyles}
          />
          {errors.birthDay && (
            <p className="mt-2 text-sm text-red-500">
              {errors.birthDay.message}
            </p>
          )}
        </div>

        {/* Month Dropdown */}
        <div className="relative">
          <label htmlFor="month" className="sr-only">Month</label>
          <select
            id="month"
            {...monthField}
            className={selectStyles}
          >
            <option value="" disabled className="bg-brand-purple-dark text-white/50">Month</option>
            {months.map((month, index) => (
              <option key={month} value={String(index + 1)} className="bg-brand-purple-dark text-white">{month}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-purple-200">
            <svg className="h-5 w-5 fill-current" viewBox="0 0 20 20"><path d="M5.516 7.548c.436-.446 1.144-.446 1.584 0L10 10.42l2.9-2.872c.44-.446 1.148-.446 1.584 0 .44.446.44 1.152 0 1.596l-3.7 3.704c-.436.446-1.144.446-1.584 0l-3.7-3.704c-.44-.446-.44-1.152 0-1.596z"/></svg>
          </div>
          {errors.birthMonth && (
            <p className="mt-2 text-sm text-red-500">
              {errors.birthMonth.message}
            </p>
          )}
        </div>

        {/* Year Input */}
        <div>
          <label htmlFor="year" className="sr-only">Year</label>
          <input
            type="number"
            id="year"
            placeholder="YYYY"
            {...yearField}
            className={inputStyles}
          />
          {errors.birthYear && (
            <p className="mt-2 text-sm text-red-500">
              {errors.birthYear.message}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Step2Birthday
