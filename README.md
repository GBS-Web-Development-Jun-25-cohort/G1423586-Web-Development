# Discover Bistrița

A five-page visitor guide to Bistrița, Romania, with six city attractions and a separate day trip to Colibița Lake. Built with HTML, CSS and vanilla JavaScript. No external library or backend is required.

## Run locally

1. Put the five HTML files in `pages/`, `style.css` in `css/`, and `script.js` in `js/`.
2. Open a terminal in the project root (the folder containing `pages/`).
3. If Python is installed, run `python -m http.server 8000 --bind 127.0.0.1`. Use `py` or `python3` instead of `python` if that is the command on your computer.
4. Open `http://127.0.0.1:8000/pages/index.html` in desktop Chrome. Leave the terminal open while testing.

The server only serves static files for testing. The enquiry form does not send or store submissions. Favourites use `localStorage` to share place IDs between pages on the same site. Confirm with the module team that this browser API is allowed under the brief’s “DOM manipulation only” wording.

## Package the photographs

Open **About → Sources and photo credits**. Each file title links to its Wikimedia Commons source and shows the author, licence, and expected local filename. Download the listed photos, choose a web-sized JPG where possible, and save them inside `media/images/` under these names:

| Place | Local file |
| --- | --- |
| Evangelical Church | `church.jpg` |
| Sugălete Arcades | `arcades.jpg` |
| Coopers’ Tower | `tower.jpg` |
| Silversmith’s House | `silversmith.jpg` |
| County Museum | `museum.jpg` |
| Culture Palace | `palace.jpg` |
| Colibița Lake | `lake.jpg` |

Keep the credit for each source. If you substitute your own photo or another licensed image, update the attribution and alternative text to match. Once the local photos are in place, reload the site and check each one. The fallback images need an internet connection.

## Test the website

- Check all five navigation links at phone, tablet and desktop widths.
- Check that the Attractions page starts with seven cards.
- Search `Colibita`. Expect one result. With that query, choose **Museum**. Expect no results.
- Clear the filters. Open and close **View details** using the keyboard.
- Add Colibița Lake to favourites. Check the navigation total, open **My Places**, refresh, then remove the lake. Check that the total returns to zero and the empty-state message appears.
- Try the enquiry form empty, with an invalid email, and with valid inputs. A valid entry should confirm validation without claiming the message was sent.
- Run Chrome Lighthouse in Mobile / Navigation / Accessibility mode. Document two genuine improvements on the same page and settings before and after each fix. Save `Problem1.png`, `Fix1.png`, `Problem2.png`, and `Fix2.png` in `evidence/`.
- Independently check keyboard navigation, visible focus, meaningful image descriptions, and how the site behaves when zoomed.

## Record and submit

Upload the complete project, including local images and accessibility evidence, to the course GitHub repository. Confirm whether the module team wants the stylesheet folder named `css/` or `styles/`; the brief uses both. If you rename it, update the stylesheet link in all five HTML files.

Record an 8–10 minute walkthrough. Demonstrate the responsive layout, filters, attraction details, favourites, contact validation and accessibility fixes. Show how the JavaScript creates cards, handles button events and stores favourite IDs. Adapt the draft to your own design, and follow your module’s academic-integrity and AI disclosure rules.
