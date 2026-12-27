import { Confirmation, Review, ToiletTrustInfo } from '../types';

export const MIN_CONFIRMATIONS_FOR_VERIFIED = 3;
export const MIN_RATINGS_FOR_VERIFIED = 2;

/**
 * Calculates a toilet's trust status (average rating, rating count, confirmation count,
 * and Verified vs. Unverified badge) from its reviews and confirmations.
 *
 * Verification Rule:
 * A toilet is "Verified" only if it has confirmations from at least 3 different users
 * AND ratings from at least 2 different users.
 */
export function calculateToiletTrust(
  reviews: Review[],
  confirmations: Confirmation[],
  isOfficialIbb = false
): ToiletTrustInfo {
  // Count distinct users who confirmed this toilet exists
  const uniqueConfirmedUsers = new Set(confirmations.map((item) => item.userId));
  const confirmationCount = uniqueConfirmedUsers.size;

  // Keep at most one rating per user (latest entry wins if duplicates exist)
  const latestRatingByUser = new Map<string, number>();
  for (const review of reviews) {
    latestRatingByUser.set(review.userId, review.rating);
  }

  const ratings = Array.from(latestRatingByUser.values());
  const ratingCount = ratings.length;

  const totalScore = ratings.reduce((sum, score) => sum + score, 0);
  const averageRating =
    ratingCount > 0 ? Number((totalScore / ratingCount).toFixed(1)) : 0;

  const isVerified =
    isOfficialIbb ||
    (confirmationCount >= MIN_CONFIRMATIONS_FOR_VERIFIED &&
      ratingCount >= MIN_RATINGS_FOR_VERIFIED);

  return {
    isVerified,
    badgeLabel: isOfficialIbb ? 'İBB' : isVerified ? 'Verified' : 'Unverified',
    averageRating,
    ratingCount,
    confirmationCount,
  };
}
