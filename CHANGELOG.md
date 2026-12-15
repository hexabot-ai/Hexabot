# Hexabot Changelog

## [Unreleased]

### Breaking changes

- **License removed:** The Lemon Squeezy licensing integration and all feature gating have been removed. Hexabot is now licensed under the MIT License. All features are always available; there are no quotas or license keys.
- **`/auth/me` and `/auth/local` response:** The `license` field is no longer returned in the user session payload. External clients and SDKs reading `user.license` will no longer receive it.
