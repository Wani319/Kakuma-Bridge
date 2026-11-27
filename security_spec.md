# Kakuma Bridge — Firestore Security Specification

## 1. Data Invariants
1. **Organization Blindness Invariant**: Private partner details (`/organizations/{orgId}`) are strictly readable and writable ONLY by the owning organization (`orgId == request.auth.uid`). Public/student-facing `/programs/{programId}` documents NEVER store organization name, coordinator email, or coordinator phone.
2. **Student PII Isolation Invariant**: Student name, phone, and email live strictly in `/students/{studentId}` and are readable only by `studentId == request.auth.uid` (or admin). Organizations query anonymized `/student_readiness/{studentId}` records containing only grade, zone, document flags, and skill counts.
3. **Immutable Ownership & Temporal Integrity**: `uid`, `ownerId`, `studentId`, and `createdAt` cannot change after document creation. Timestamps must equal `request.time`.
4. **Relational Consistency**: Applications and Alerts must reference an existing `/programs/{programId}` document via `exists()`.
5. **Terminal State Locking**: Applications marked `accepted` or `waitlisted` cannot be reverted or modified by non-admins.
6. **Verified Identity**: All mutations require `request.auth != null && request.auth.token.email_verified == true` and valid regex-checked document IDs.

## 2. The "Dirty Dozen" Attack Payloads (Must All Fail with PERMISSION_DENIED)
1. **Unauthenticated read of `/organizations/org1`**: `auth = null` -> DENIED.
2. **Cross-user read of `/organizations/orgA` by student `userB`**: Student tries to unmask which NGO runs a program -> DENIED.
3. **Cross-user read of `/students/studentA` by organization `orgB`**: Organization tries to scrape student phone/email PII -> DENIED.
4. **Shadow Field Injection on `/programs/prog1`**: Include extra key `orgName: "Fake NGO"` or `isFeatured: true` -> DENIED by `hasOnly(...)`.
5. **Role/Owner Spoofing on `/programs/prog1`**: User `userB` sets `ownerId: "userA"` -> DENIED by `incoming().ownerId == request.auth.uid`.
6. **Orphan Program Creation**: User without `/organizations/{uid}` profile attempts to create `/programs/prog1` -> DENIED by `exists(/organizations/uid)`.
7. **Orphan Application Creation**: Student submits `/applications/app1` referencing non-existent `programId: "ghost_prog"` -> DENIED by `exists(/programs/ghost_prog)`.
8. **Application Status Self-Promotion**: Student updates their own `/applications/app1` to `status: "accepted"` -> DENIED (only `programOwnerId` can change `status`).
9. **Terminal State Tampering**: Program owner tries to modify an already `accepted` application back to `submitted` -> DENIED by terminal state gate.
10. **ID Poisoning**: Write to `/programs/bad$$$id_over_128_chars...` -> DENIED by `isValidId()`.
11. **Timestamp Forgery**: Create `/students/uid` with backdated `createdAt` != `request.time` -> DENIED.
12. **Unfiltered Alert Scraping**: User `userB` queries `/alerts` without filtering `studentId == userB` or `programOwnerId == userB` -> DENIED by `allow list` resource check.
