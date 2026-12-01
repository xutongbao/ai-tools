# Contributing

Thanks for taking the time to contribute.

## Ways to contribute

- Report a bug
- Suggest a new tool
- Improve an existing tool
- Improve docs or translations
- Send a pull request

## Development

    npm run install:server
    npm run dev

Open http://127.0.0.1:8787.

## Adding a tool

1. Create web/tools/<tool-id>/index.html
2. Create web/tools/<tool-id>/README.md with:
   - what the tool does
   - the public URL
   - usage notes
3. Add an entry in web/tools.js (include nameEn / descEn if possible)
4. Test at http://127.0.0.1:8787
5. Commit and open a pull request

## Guidelines

- Keep each tool small and focused.
- Tools must work when opened directly (no bare module imports).
- Do not commit secrets, tokens or private data.
- Keep the UI usable in both English and Chinese.
- Run a quick manual test before opening a PR.

## Pull requests

- Describe what changed and why.
- Include screenshots for UI changes.
- Keep the diff focused.

## License

By contributing, you agree that your contributions are licensed under the MIT License.
