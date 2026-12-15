BIRTHDAY SURPRISE WEBSITE — FREE GITHUB PAGES SETUP

FILES
- index.html: welcome page
- page2.html: special question
- page3.html: memories gallery
- page4.html: personal letter
- final.html: birthday finale + fireworks
- style.css and script.js: shared design and effects

IPHONE SETUP
1. Open github.com in Safari and sign in.
2. Create a NEW PUBLIC repository named birthday-surprise.
3. Open the repository, choose Add file > Upload files.
4. Upload all 7 files above (and your photos/audio if you add them).
5. Commit the changes.
6. Open repository Settings > Pages.
7. Under Build and deployment choose Deploy from a branch.
8. Choose branch main and folder /(root), then Save.
9. Wait for GitHub Pages to publish. Your URL will be:
   https://YOUR-USERNAME.github.io/birthday-surprise/

PHOTOS
Upload three images into the repository named exactly:
photo1.jpg, photo2.jpg, photo3.jpg
Keep the names matching the image references in page3.html.
For iPhone photos, if they are HEIC, convert/export them as JPG first.

MUSIC
The site does not bundle copyrighted songs. To add music you own or have permission to use:
- Upload a permitted MP3 file named romantic.mp3.
- Add this just before </body> on each page:
  <audio id="bgmusic" src="romantic.mp3" loop></audio>
  <button class="music-toggle" onclick="const a=document.getElementById('bgmusic');a.paused?a.play():a.pause()">♫ Music</button>
- Browsers require a visitor tap before audio can start. Ask her to tap the music button.
A music button may be styled with the existing .btn class.

PERSONALISE
Replace the generic birthday wording in the HTML files with her name and your own message.
On page3.html replace the photo captions with your real memories.
The site is public to anyone who has the URL; do not upload private or sensitive photos.
