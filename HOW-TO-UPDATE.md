# How to update the lab website

You never need to touch code. All content lives in plain text files in `src/data/`.
Edit a file on GitHub (open it, click the pencil icon, change the text, click **Commit changes**).
The site rebuilds itself and is updated in about 2 minutes.

## Add a person
1. Open `src/data/people.yaml`.
2. Copy one existing entry under `current:` (from `- name:` to the line before the next `- name:`).
3. Paste it below and change the name, role, start date and project.
4. Photo (optional): upload the picture to `public/images/people/` (Add file → Upload files),
   then write its file name after `photo:`, for example `photo: "abritty.jpg"`.
   With no photo, the site shows the person's initials.

When someone leaves, move their entry from `current:` to `past:`.

## Add a publication
Open `src/data/publications.yaml`, copy one entry, paste it at the top, and change it.
`type` is `journal`, `conference` or `patent`.

## Add a news item
Open `src/data/news.yaml`, copy one entry, paste it at the top, change the date and text.

## Change lab details (name, email, address)
Open `src/data/site.yaml`.

## Change a research area
Open `src/data/research.yaml`.

## Check that an update worked
Open the **Actions** tab on GitHub. A green tick means the site was updated.
A red cross means something in your edit broke the file. The most common cause is
a missing quote mark or wrong indentation; compare your entry with the one above it.

## Going live (one time)
In `src/data/site.yaml` set `draft: false`, delete `public/robots.txt` (or allow indexing),
and in `astro.config.mjs` set `site` to the new domain and `base` to `'/'`.

## Writing style
Plain English. No em dashes. No invented facts: if something is unknown, leave it out.
