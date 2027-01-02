# Gemini GitHub assistant setup

This repository's Gemini assistant runs from GitHub Actions using Google's `run-gemini-cli` action.

## Enable Gemini

1. In this repository, open **Settings → Secrets and variables → Actions → New repository secret**.
2. Add a secret named `GEMINI_API_KEY` with a key from [Google AI Studio](https://aistudio.google.com/app/apikey). Do not commit the key or post it in an issue.
3. In an issue or pull request, start a comment with `@gemini-cli` followed by a question or task.

The workflow runs only for comments by repository owners, members, or collaborators. It receives repository-scoped GitHub Actions permissions to read files and create branches, commits, comments, and pull requests. The configured tool set does not include merge or delete operations. Code changes should be made on a `gemini/...` branch and submitted as a pull request; review before merging. Protect the default branch in repository settings to enforce pull-request-only changes.

The requested comment and repository context are sent to Google's Gemini API. Do not include passwords, API keys, personal data, or other sensitive information in a request.
