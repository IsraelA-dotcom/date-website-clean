import { updateGoalsAndLifestyle } from './actions'

const goalsOptions = [
  { id: 'relationship', label: 'Meaningful Relationship' },
  { id: 'mentorship', label: 'Mentorship & Guidance' },
  { id: 'travel', label: 'Travel Partnership' },
  { id: 'networking', label: 'Professional Networking' },
];

const lifestyleOptions = [
  { id: 'luxury_travel', label: 'Luxury Travel' },
  { id: 'fine_dining', label: 'Fine Dining' },
  { id: 'entrepreneurship', label: 'Entrepreneurship' },
  { id: 'arts_culture', label: 'Arts & Culture' },
  { id: 'fitness_wellness', label: 'Fitness & Wellness' },
  { id: 'philanthropy', label: 'Philanthropy' },
];

export default function Step3Page() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-lg p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Your Goals & Lifestyle</h1>
          <p className="mt-2 text-gray-600">Select what you're looking for and what defines you.</p>
        </div>
        <form className="space-y-8">
          <div>
            <h3 className="text-lg font-medium text-gray-900">My Goals</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {goalsOptions.map((goal) => (
                <div key={goal.id} className="flex items-center">
                  <input
                    id={goal.id}
                    name="goals"
                    type="checkbox"
                    value={goal.label}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <label htmlFor={goal.id} className="ml-3 block text-sm font-medium text-gray-700">
                    {goal.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900">Lifestyle Tags</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {lifestyleOptions.map((tag) => (
                <div key={tag.id} className="flex items-center">
                   <input
                    id={tag.id}
                    name="lifestyle_tags"
                    type="checkbox"
                    value={tag.label}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <label htmlFor={tag.id} className="ml-3 block text-sm font-medium text-gray-700">
                    {tag.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <button
            formAction={updateGoalsAndLifestyle}
            className="w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  )
}
