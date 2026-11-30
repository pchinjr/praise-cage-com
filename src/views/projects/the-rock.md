---
imageUrl: 'https://upload.wikimedia.org/wikipedia/en/8/82/The_Rock_%28movie%29.jpg'
releaseYear: 1996
api: UI Events API
genres: [Action, Adventure, Thriller]
---
### Title: **"Alcatraz Escape: Tactical Training Simulator"**

### Description:
The "Alcatraz Escape: Tactical Training Simulator" challenges players to navigate through a series of rooms within Alcatraz, each presenting unique puzzles and obstacles. The UI Events API is used to handle complex interactions like moving, picking up objects, and solving puzzles, allowing for a dynamic and responsive gaming experience. Players must use logic, strategy, and quick reflexes to advance through the game and ultimately escape the island.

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
    <title>Alcatraz Escape</title>
<style>
    body {
        font-family: 'Arial', sans-serif;
        background-color: #e0e0e0;
        color: #333;
        text-align: center;
        padding: 20px;
    }

    #gameArea {
        width: 800px;
        height: 600px;
        border: 3px solid black;
        margin: 20px auto;
        position: relative;
        background: url('https://upload.wikimedia.org/wikipedia/commons/0/0c/Alcatraz_Island_as_seen_from_the_East.jpg') no-repeat center center;
        background-size: cover;
        outline: none;  /* Remove default focus outline */
    }
</style>
</head>
<body>
    <h1>Alcatraz Escape: Tactical Training Simulator</h1>
    <div id="gameArea" tabindex="0"></div>
<script>
    // Mockup for player object
    const player = {
        x: 50, // Starting X position
        y: 50, // Starting Y position
        move: function(direction) {
            switch (direction) {
                case 'ArrowUp':
                    this.y -= 10;
                    break;
                case 'ArrowDown':
                    this.y += 10;
                    break;
                case 'ArrowLeft':
                    this.x -= 10;
                    break;
                case 'ArrowRight':
                    this.x += 10;
                    break;
            }
            this.updatePosition();
        },
        updatePosition: function() {
            const playerElement = document.querySelector('.player');
            playerElement.style.top = `${this.y}px`;
            playerElement.style.left = `${this.x}px`;
        }
    };

    document.getElementById('gameArea').addEventListener('keydown', function(event) {
        event.preventDefault();  // Prevent default arrow key behavior
        player.move(event.key);
    });

    // Initial setup to add player to the game area
    function setupGame() {
        const gameArea = document.getElementById('gameArea');
        const playerElement = document.createElement('div');
        playerElement.className = 'player';
        playerElement.style.position = 'absolute';
        playerElement.style.width = '20px';
        playerElement.style.height = '20px';
        playerElement.style.backgroundColor = 'red';
        gameArea.appendChild(playerElement);
        player.updatePosition(); // Update to initial position
        gameArea.focus(); // Focus to capture key events
    }

    window.onload = setupGame;
</script>
</body>
</html>
```



### References:
- **Film**: [The Rock (1996)](https://en.wikipedia.org/wiki/The_Rock_(film))
- **API**: [UI Events Documentation](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events)

"Alcatraz Escape: Tactical Training Simulator" not only captures the suspense and strategy of "The Rock" but also provides an engaging and educational platform for players to develop and test their tactical thinking and quick-response abilities in simulated high-pressure situations.
