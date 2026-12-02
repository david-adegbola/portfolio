# David Adegbola, portfolio

Live at <https://david-adegbola.github.io/portfolio/>.

A static site in plain HTML, CSS and Markdown, built by Jekyll. Everything is in [`docs/`](docs/): GitHub Pages builds that folder by itself (Settings → Pages → Deploy from a branch → `main`, `/docs`), so there is no build workflow to maintain.

To change content, see [`docs/README.md`](docs/README.md). Adding a project, a thought or a photo means editing one file.

## Preview locally

Only inside a container, never on the host:

```sh
docker run --rm --cap-drop ALL --security-opt no-new-privileges \
  -p 127.0.0.1:4010:4000 -v "$PWD/docs:/src:ro" ruby:3.3 \
  sh -c 'mkdir /work && cp /src/Gemfile /work/ && cd /work && bundle install --quiet && \
         bundle exec jekyll serve --source /src --destination /tmp/site --host 0.0.0.0 --watch --force_polling'
```

Then open <http://127.0.0.1:4010/portfolio/>.
