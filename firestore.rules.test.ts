/**
 * NutraPol Firestore Security Rules - Dirty Dozen Adversarial Verification Matrix
 * Executed against local Firestore emulator when @firebase/rules-unit-testing is present.
 */
export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expectedOutcome: 'PERMISSION_DENIED';
  rationale: string;
}

export const DIRTY_DOZEN_MATRIX: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Shadow Field Injection on UserProfile',
    collectionPath: 'users/u1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by keys().hasOnly([...]) because isAdmin is not an allowed field.',
  },
  {
    id: 2,
    name: 'UID Spoofing on UserProfile',
    collectionPath: 'users/attacker_uid',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected because incoming().uid !== request.auth.uid.',
  },
  {
    id: 3,
    name: 'Unverified Email Token Write',
    collectionPath: 'orders/ord_unverified',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by isVerifiedUser() requiring email_verified == true.',
  },
  {
    id: 4,
    name: 'Cross-User PII Read on Orders',
    collectionPath: 'orders/victim_order_1',
    operation: 'get',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by existing().userId == request.auth.uid.',
  },
  {
    id: 5,
    name: 'Unfiltered List Scrape on Orders',
    collectionPath: 'orders',
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected unless query filters where("userId", "==", request.auth.uid).',
  },
  {
    id: 6,
    name: 'Orphaned Cart Item Without Parent User',
    collectionPath: 'users/u_missing/cartItems/item_1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by Master Gate exists(/databases/.../users/u_missing).',
  },
  {
    id: 7,
    name: 'Negative Price & Zero Quantity Poisoning',
    collectionPath: 'users/u1/cartItems/item_neg',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by unitPrice > 0 && quantity >= 1.',
  },
  {
    id: 8,
    name: 'ID Poisoning (Oversized Document ID)',
    collectionPath: 'reviews/' + 'a'.repeat(300),
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by isValidId() enforcing size() <= 128.',
  },
  {
    id: 9,
    name: 'Client Timestamp Forgery on Review',
    collectionPath: 'reviews/rev_backdated',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by incoming().createdAt == request.time.',
  },
  {
    id: 10,
    name: 'Order Terminal Status Bypass on Create',
    collectionPath: 'orders/ord_delivered_fake',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by incoming().status == "confirmed".',
  },
  {
    id: 11,
    name: 'Order Item Parent Hijack',
    collectionPath: 'orders/victim_order/items/item_hijack',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by getAfter(...).data.userId == request.auth.uid.',
  },
  {
    id: 12,
    name: 'Review Rating Overflow & Payload Bloat',
    collectionPath: 'reviews/rev_bloat',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    rationale: 'Rejected by rating <= 5 && comment.size() <= 500.',
  },
];
