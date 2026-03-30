# My Airbnb Project: Step-by-Step Progress

Here is a simple list of all the questions I asked and how we built each feature in our app!

---

### Step 1: Getting Images
**My Request:**
> *"generate the houses image add them in image folder... generte one image of house... repeat this process... again generta two... now one image"*

**What we did:**
We used AI to generate 10 unique house pictures (like a cabin, a modern home, and a Victorian house) and saved them inside our `public/image` folder so our app always has pictures to show!

---

### Step 2: Showing the Images
**My Request:**
> *"now change the homes.json witth images with photo url"*

**What we did:**
We went into our database file (`homes.json`) and changed the long internet image links to our newly created local images (like `/image/house_1.png`). Now our website loads our own pictures instantly.

---

### Step 3: Making the "Favorites" Page
**My Request:**
> *"in the landing page create a favourite button on nav bar and in the favourite page it will only show the hoouse that has been chosen as favourite. in the registered house create a fav option in which user can can click on it and choose it as his favourite"*

**What we did:**
We built a completely new "Favorites" page! 
1. We created a `favourite.js` model to save our favorite homes in a new `favourites.json` file.
2. We added a "💖 Favourites" button safely into our website's Navigation Bar.
3. We set up the backend controller to only load the homes we specifically clicked "Favorite" on.

---

### Step 4: Moving the Favorite Button
**My Request:**
> *"do not show fav button on landing page when i click detail on certain house on the detail page there you have to show the fav button"*

**What we did:**
We cleaned up the Home Page by removing the "Fav" button there. Instead, we moved it inside the "Details" page. Now, users have to click into a home to read about it before they can Favorite it.

---

### Step 5: Highlighting the Navigation Bar
**My Request:**
> *"on the nav bar create the dynamic buttons for fav"*

**What we did:**
We made the Navigation Bar smart! If you are on the "Homes" page, the Homes link turns blue. If you click over to the "Favourites" page, the Favourites link turns pink to show you exactly where you are.

---

### Step 6: Removing a Favorite
**My Request:**
> *"on the favourite page on each house which has been chosen as the favourite create a cross button on top right cornner of the image to remove the house from the favourite home list"*

**What we did:**
We added a feature to let you "un-favorite" a home. We put a little '✕' (Cross) button floating right over the top right corner of the house picture. When you click it, the home is safely deleted from your favorites list!

---

### Step 7: Styling the Remove Button
**My Requests:**
> *"make the button transparent decrease the opacity of the button it will only the x button when we hover on the image"*
> *"the color of the button is white I want the button to be transparent it will only the circle of the button"*
> *"do not use red color choose different color"*

**What we did:**
We made the '✕' button invisible at first. When you hover your mouse over the house picture, the button smoothly fades in! We styled it as a clean, transparent circle with an indigo-blue border instead of a harsh red color.

---

### Step 8: Magic Color-Changing Buttons
**My Request:**
> *"can you make the button dynamic based on the color of image or contrast of the image the button will chnage the color based on the image"*

**What we did:**
We added a super cool web-design trick! We run a tiny bit of Javascript code that scans the house picture, magically figures out what the main color of that house is, and then instantly changes the '✕' button to glow in that exact same color when you hover over it!

---

### Step 9: Fixing the "Add Home" Image URL Validation
**My Request:**
> *"look it is not working" (User could not upload local images like `/image/house_7.png` into the Add Home form because the browser demanded a fully qualified web URL).*

**What we did:**
We went into the `views/add-home.ejs` file and changed the `<input>` type for the Photo URL field from `type="url"` strictly down to `type="text"`. This stops the web browser from throwing an error message, allowing you to freely type simple, valid local file paths (like `/image/house_7.png`) directly into the form!

---

### Step 10: Auto-Fixing Broken Image Links
**My Request:**
> *"look it is not working" (I tried to add a home by typing `house_7.png` but the image showed up broken on the website because Node.js requires the `/image/` folder path).*

**What we did:**
We went into the backend `controller/homes.js` and wrote a tiny bit of logic to act as a safety net! Now, if you forget to type the beautiful `/image/` folder path in the text box (and just type `house_7.png`), the backend node server will instantly catch it and automatically fix it to `/image/house_7.png` for you so your pictures *always* load!
