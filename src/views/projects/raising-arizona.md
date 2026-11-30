---
imageUrl: 'https://upload.wikimedia.org/wikipedia/en/3/31/Raising-Arizona-Poster.jpg'
releaseYear: 1987
api: IndexedDB API
genres: [Comedy, Crime]
---
### Title: **Desert Data Heist: Indexed Arizona**

### Description:
In the 1987 film "Raising Arizona," Nicolas Cage plays H.I. McDunnough, a reformed criminal who finds himself drawn back into a life of unusual schemes when he and his wife decide to kidnap a baby from a wealthy family. Drawing from the themes of theft and redemption, "Desert Data Heist: Indexed Arizona" is a web-based game that challenges players to 'steal' data in increasingly difficult scenarios while avoiding digital security measures.

Using the IndexedDB API, the game stores various pieces of 'stolen' data locally on the player's device, simulating a data heist. Players must organize and protect this data while planning their next heists. As the game progresses, players can use their loot to 'purchase' upgrades, such as better encryption or faster data transfer capabilities, enhancing the game's challenge and replayability.

### Starting Code:


### Beginner Hints:
- Create a single `index.html` file.
- Copy the full HTML code block into that file.
- Open `index.html` in your browser. If something doesn't work, try a local server like `python -m http.server`.
- Open DevTools Console to spot errors and typos quickly.


```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Desert Data Heist</title>
<style>
    body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 20px;
    }
</style>
</head>
<body>
    <h1>Desert Data Heist: Indexed Arizona</h1>
    <div id="status">Starting the heist...</div>
    <button id="startHeist">Start Heist</button>
<script>
    // Opening IndexedDB
    let db;
    const request = indexedDB.open('HeistDatabase', 1);

    request.onupgradeneeded = function(event) {
        db = event.target.result;
        db.createObjectStore('data', { autoIncrement: true });
    };

    request.onsuccess = function(event) {
        db = event.target.result;
        console.log('Database ready for the heist!');
    };

    request.onerror = function(event) {
        console.error('Database error: ' + event.target.errorCode);
    };

    // Function to simulate a data heist
    function startHeist() {
        const transaction = db.transaction(['data'], 'readwrite');
        const store = transaction.objectStore('data');
        const dataItem = { data: 'Confidential', timestamp: new Date().getTime() };
        store.add(dataItem);
        console.log('Data stolen successfully!');
    }

    document.getElementById('startHeist').addEventListener('click', startHeist);
</script>
</body>
</html>
```



### References:
- **Film**: [Raising Arizona (1987)](https://en.wikipedia.org/wiki/Raising_Arizona)
- **API**: [IndexedDB API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB)

"Desert Data Heist: Indexed Arizona" not only pays homage to the comic elements of "Raising Arizona" but also cleverly incorporates modern web technology to create an engaging and strategic game experience, making it a perfect blend of humor and interactivity.
