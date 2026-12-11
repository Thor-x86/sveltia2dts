# Security Policy

## Supported Versions

Breaking changes typically happen between major version update (i.e. `v1.31.5` → `v2.0.0`). To keep
existing users from incompatibilities, all major versions are stored in specific branches (i.e.
`v1`) alongside `dev` branch. Security fixes only applicable for actively maintained branches and
**not** applicable for obsoleted major versions, which indicated by `obsolete-*` branch prefix.

## Reporting a Vulnerability

If you discover a security vulnerability in our product, please email me at
[foss@athaariq.my.id](mailto:foss@athaariq.my.id) with the details and your GitHub handle so that we
can give you credit. Provided the maintainer is online, we will usually implement and ship a fix
within a few hours and get back to you.

Although we do not offer a bug bounty program, if you report a security vulnerability in good faith,
we will gladly acknowledge your contribution in our
[security advisory](https://github.com/Thor-x86/sveltia2dts/security/advisories) and
[release notes](https://github.com/Thor-x86/sveltia2dts/releases).

We don’t usually request CVEs as we consider them to be redundant for the following reasons.
However, we may ask for a CVE if any high-severity or critical vulnerability is found.

- `npm audit` and other tools are
  [powered by GitHub](https://github.blog/security/supply-chain-security/github-advisory-database-now-powers-npm-audit/)
  where we publish advisories.
- This Git-based library is intended for use by a single developer or a small, trusted team. It
  makes certain types of vulnerability, such as Stored XSS and ReDoS, highly unlikely to be
  exploited, since the commit log would easily reveal the attacker’s identity. In practice, the
  impact of most vulnerabilities is very limited, so using an unpatched version isn’t necessarily
  any less safe. Nevertheless, users are encouraged to use the latest version to benefit from the
  latest improvements.
