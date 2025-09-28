import { NextResponse } from 'next/server';
import Stripe from 'stripe';

/**
 * Lazily create a Stripe instance inside the handler so that the constructor
 * is not executed at build-time. If the secret key is missing during runtime
 * we return an error response instead of throwing, which prevents the build
 * from failing.
 */

/**
 * @name POST /api/stripe/create-verification-session
 * @description Creates a new Stripe Identity VerificationSession.
 * This session is used on the frontend to securely collect and verify a user's identity documents.
 */
export async function POST() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    console.error('STRIPE_SECRET_KEY is not set.');
    return NextResponse.json(
      { error: { message: 'Stripe configuration missing.' } },
      { status: 500 },
    );
  }

  const stripe = new Stripe(secretKey, {
    // Use a valid API version literal accepted by stripe typings
    apiVersion: '2025-05-28.basil',
    typescript: true,
  });

  try {
    // In a real application, you would authenticate the user here
    // and pass their unique ID in the metadata to link the verification
    // session to their profile in your database.
    // const { userId } = await getUser(); // Placeholder for your auth logic

    const verificationSession =
      await stripe.identity.verificationSessions.create({
        type: 'document',
        metadata: {
          // user_id: userId,
        },
        options: {
          document: {
            // Require an ID document (e.g., passport, driver's license)
            require_id_number: true,
            // Require a selfie and check that it matches the ID document
            require_matching_selfie: true,
            // Require the user to capture a live photo
            require_live_capture: true,
          },
        },
      });

    // Return the client_secret to the frontend. This secret is used to initialize
    // the Stripe Identity flow and is safe to expose in the browser.
    return NextResponse.json({
      clientSecret: verificationSession.client_secret,
    });
  } catch (error) {
    console.error('Error creating Stripe VerificationSession:', error);
    // Return a generic error message to the client
    return NextResponse.json(
      { error: { message: 'Unable to create verification session.' } },
      { status: 500 },
    );
  }
}
