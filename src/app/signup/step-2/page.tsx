import { updateProfile } from './actions'

export default function Step2Page() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Complete Your Profile</h1>
          <p className="mt-2 text-gray-600">Tell us a bit about yourself.</p>
        </div>
        <form className="space-y-6">
          <div>
            <label htmlFor="full_name" className="text-sm font-medium text-gray-700 sr-only">Full Name</label>
            <input
              id="full_name"
              name="full_name"
              type="text"
              required
              className="w-full px-3 py-2 placeholder-gray-500 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Full Name"
            />
          </div>
          <div>
            <label htmlFor="username" className="text-sm font-medium text-gray-700 sr-only">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="w-full px-3 py-2 placeholder-gray-500 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Username"
            />
          </div>
          <div>
            <label htmlFor="bio" className="text-sm font-medium text-gray-700 sr-only">Bio</label>
            <textarea
              id="bio"
              name="bio"
              rows={4}
              className="w-full px-3 py-2 placeholder-gray-500 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Tell us about your goals, ambitions, and what you're looking for..."
            ></textarea>
          </div>
          <button
            formAction={updateProfile}
            className="w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  )
}
