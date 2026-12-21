# Docs

Website: https://developer.teamtangible.com/

Repository: https://github.com/tangibleinc/docs

## Pages from other repos

The Modules and Plugins pages are copied from each repo's readme (and some child readmes):
`npm run update` clones or pulls the repos listed in `tools/install.mts` into `vendor/`, and
`npm run gen` copies their pages as `tools/generate.mts` lists them. To add a repo, add it to both.

The deploy runs both before every build: on a push to main, every Monday at 06:00 UTC, and by hand
(Actions → Deploy → Run workflow). The private repos need the `DOCS_REPOS_TOKEN` secret, a
read-only token for their contents. Without it they keep their committed pages, and the run shows
a warning for each repo it couldn't fetch.
