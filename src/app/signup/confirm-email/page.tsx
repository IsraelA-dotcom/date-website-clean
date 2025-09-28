export default function ConfirmEmailPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-6 text-center bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-900">Check Your Email</h1>
        <p className="text-gray-600">
          We've sent a verification link to your email address. Please click the link to continue the sign-up process.
        </p>
      </div>
    </div>
  );
}
