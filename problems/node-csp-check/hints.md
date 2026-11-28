## Hint

Parse the policy into a map from directive to its list of sources first; then each load is: pick the directive, then test each source.

## Hint

A strict policy like `default-src 'self'; img-src 'self' data:` blocks most injected content. Helmet's `contentSecurityPolicy` sets this header in Express.
