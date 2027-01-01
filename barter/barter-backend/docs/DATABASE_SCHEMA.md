# Database Schema

The live database contains the 49-table barter marketplace schema supplied in `barter_marketplace (1).sql`.

## Backup

- Pre-change backup: `database/backups/barter_marketplace-2026-12-29.sql`
- Database name: `barter_marketplace`
- Engine: InnoDB
- Character set: utf8mb4
- Time storage: UTC datetimes with application-level UTC comparisons

## Existing Name Compatibility

The implementation keeps the live SQL names for compatibility:

| Concept | Live column/table | Planned name |
|---|---|---|
| OTP table | `otp_verifications` | `otp_requests` |
| Listing type | `listings.listing_type` | `listings.type` |
| Listing rejection reason | `listings.rejection_reason` | `listings.reject_reason` |
| Category type | `categories.category_type` | `categories.type` |
| Category name | `categories.title` | `categories.name` |
| Category order | `categories.order_no` | `categories.sort_order` |
| Listing image path | `listing_images.image_url` | `listing_images.file_path` |
| Listing image order | `listing_images.order_no` | `listing_images.sort_order` |
| User session token | `user_sessions.refresh_token_hash` | `user_sessions.token_hash` |
| Admin mobile | `admins.mobile` added | Optional admin contact number |

New code must use these live names until a later migration explicitly renames them.

## Admin Authentication

Admins are stored separately from users in `admins`. Email/password login
compares the submitted password with `admins.password_hash`; `admins.mobile`
is optional and is not used for authentication.
