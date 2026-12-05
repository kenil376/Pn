# NutraPol Security Specification

## 1. Data Invariants
1. **User Profile Ownership**: A `/users/{userId}` document may only be read, created, or updated by the verified Google-authenticated user whose `request.auth.uid == userId`, with `uid` immutable after creation and `createdAt == request.time`.
2. **Cart Master Gate**: A `/users/{userId}/cartItems/{itemId}` document cannot exist unless parent `/users/{userId}` exists, and its `userId` must match `request.auth.uid`.
3. **Order Integrity & Atomicity**: An `/orders/{orderId}` document must originate with `status == 'confirmed'`, positive numeric totals (`total >= 0`, `itemCount >= 1 && itemCount <= 50`), verified `userId == request.auth.uid`, and `createdAt == request.time`. Its child `/orders/{orderId}/items/{itemId}` documents must verify parent order ownership via `get()` / `getAfter()` so orphan items cannot be injected.
4. **Terminal Order Locking**: Delivered orders (`status == 'delivered'`) cannot be modified by clients. Clients can only cancel or advance their own non-delivered state only if allowed — here orders are immutable once placed by clients (status progression managed safely).
5. **PII Isolation**: User profiles (`email`) and orders (`customerEmail`, `phone`, `shippingAddress`) are strictly unreadable (`get` and `list`) by any user other than `resource.data.userId == request.auth.uid`.
6. **Review Authenticity**: Reviews can only be created or deleted by their verified author (`userId == request.auth.uid`), with bounded rating (`1..5`) and string sizes.

## 2. The "Dirty Dozen" Attack Payloads
1. **Shadow Field Injection on Profile**: `{ uid: "u1", displayName: "A", email: "a@b.com", fitnessGoal: "lean_muscle", isAdmin: true, createdAt: serverTime, updatedAt: serverTime }` -> Rejected by `hasOnly(...)`.
2. **UID Spoofing on Profile**: `{ uid: "victim_uid", ... }` under `/users/attacker_uid` -> Rejected by `data.uid == request.auth.uid`.
3. **Unverified Email Spoof**: Signed-in token with `email_verified: false` creating `/orders/ord1` -> Rejected by `isVerifiedUser()`.
4. **Cross-User PII Read on Orders**: User B calling `get(/orders/userA_order)` -> Rejected by `existing().userId == request.auth.uid`.
5. **Blanket List Scrape on Orders**: User B calling `list(/orders)` without `where('userId', '==', uid)` -> Rejected by `allow list: if isSignedIn() && existing().userId == request.auth.uid`.
6. **Orphaned Cart Item**: Creating `/users/u1/cartItems/c1` when `/users/u1` does not exist -> Rejected by `exists(/databases/.../users/$(userId))`.
7. **Negative Price / Quantity Poisoning**: Cart item with `unitPrice: -999` or `quantity: 0` -> Rejected by `unitPrice > 0 && quantity >= 1 && quantity <= 50`.
8. **ID Poisoning (1.5KB Document ID)**: Creating `/reviews/aaaa...1500chars` -> Rejected by `isValidId(reviewId)` (`size() <= 128` + regex).
9. **Client Timestamp Forgery**: Creating `/reviews/r1` with backdated `createdAt: 2020-01-01` -> Rejected by `incoming().createdAt == request.time`.
10. **Order Status Bypass on Create**: Creating `/orders/o1` with `status: 'delivered'` -> Rejected by `incoming().status == 'confirmed'`.
11. **Order Item Parent Hijack**: Creating `/orders/victim_order/items/i1` as attacker -> Rejected by `getAfter(...).data.userId == request.auth.uid`.
12. **Review Rating Overflow & Payload Bloat**: Creating `/reviews/r1` with `rating: 99` and 50KB `comment` -> Rejected by `rating >= 1 && rating <= 5 && comment.size() <= 500`.
