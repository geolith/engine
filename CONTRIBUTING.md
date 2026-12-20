# Contributing to Geolith Engine

Thanks for your interest. Bug reports, questions and pull requests are welcome.

## Before you start

- For a bug, open an issue with the bug report template: what you ran, what
  you expected and what happened.
- For a larger change, open an issue first so we can agree on the approach
  before you write the code.
- Security problems go through [SECURITY.md](SECURITY.md), not public issues.

## Making a change

1. Fork the repository and create a branch from `main`.
2. Make the change with tests. Remove code you replace; do not leave it
   commented out.
3. Run the gates and paste their output in the pull request:

```bash
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test --workspace
```

4. Write commits in the [Conventional Commits](https://www.conventionalcommits.org/)
   style, lowercase, and sign them off (`git commit -s`), which certifies the
   [Developer Certificate of Origin](https://developercertificate.org/).

## Licence

This repository is source-available under the
[Functional Source License 1.1, ALv2 Future License](LICENSE)
(FSL-1.1-ALv2). By contributing you agree that your contribution is licensed
under the same terms, including the change to Apache-2.0 two years after each
release.

## Conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md).
