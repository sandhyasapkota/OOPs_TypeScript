abstract class Game {
  abstract start(): void;
}

class FootballGame extends Game {
  start(): void {
    console.log("The football game has started.");
  }
}

class CricketGame extends Game {
  start(): void {
    console.log("The cricket game has started.");
  }
}

new FootballGame().start();
new CricketGame().start();
