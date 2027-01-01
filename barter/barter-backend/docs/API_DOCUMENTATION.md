## Response Shape

Successful and error responses use:

```json
{ "success": true, "message": "Message", "data": {} }
```

```json
{ "success": false, "message": "Message" }
```

## Implemented Foundation APIs

### Health

- `GET /api/health`

### User Authentication

- `POST /api/auth/send-otp`
- `POST /api/auth/verify-otp`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`

### User Profile

- `GET /api/users/me`
- `PUT /api/users/me`
- `POST /api/users/me/photo`
- `GET /api/users/me/addresses`
- `POST /api/users/me/addresses`
- `PUT /api/users/me/addresses/:id`
- `DELETE /api/users/me/addresses/:id`

The legacy `/api/users/profile` routes remain available.

### Vendor Profile

- `POST /api/vendors/me`
- `GET /api/vendors/me`
- `PUT /api/vendors/me`

The legacy `/api/vendors/profile` routes remain available.

### Admin Authentication

- `POST /api/admin/auth/login`
- `POST /api/admin/auth/refresh`
- `POST /api/admin/auth/logout`

`POST /api/admin/auth/login` accepts an admin account's `email` and `password`.
Admin credentials are validated against the `admins` table; this endpoint does
not use the user OTP flow.

### Admin Dashboard and Subscriptions

- `GET /api/admin/dashboard`
- `GET /api/admin/plans`
- `POST /api/admin/plans`
- `GET /api/admin/subscribers`

Plan creation accepts `name`, `price`, `posting_limit`, and `is_active`.

### Admin Categories

- `POST /api/admin/categories`
- `PUT /api/admin/categories/:id`
- `DELETE /api/admin/categories/:id`

### Listings and Catalog

- `POST /api/listings`
- `PUT /api/listings/:id`
- `DELETE /api/listings/:id`
- `GET /api/listings/mine`
- `POST /api/listings/:id/submit`
- `POST /api/listings/:id/images`
- `DELETE /api/listings/:id/images/:imageId`
- `PATCH /api/listings/:id/images/:imageId/primary`
- `GET /api/catalog`
- `GET /api/catalog/:id`
- `GET /api/wishlist`
- `POST /api/wishlist/:listingId`
- `DELETE /api/wishlist/:listingId`
- `GET /api/admin/listings/pending`
- `POST /api/admin/listings/:id/approve`
- `POST /api/admin/listings/:id/reject`