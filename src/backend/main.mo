import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import List "mo:core/List";
import Iter "mo:core/Iter";

actor {
  // Types
  type Word = {
    word : Text;
    category : Text;
  };

  type HighScore = {
    playerName : Text;
    points : Nat;
    timestamp : Time.Time;
  };

  module HighScore {
    public func compare(a : HighScore, b : HighScore) : Order.Order {
      Nat.compare(b.points, a.points);
    };
  };

  // Data
  var highScores : List.List<HighScore> = List.empty();
  let wordList : [Word] = [
    { word = "cat"; category = "animal" },
    { word = "pizza"; category = "food" },
    { word = "rocket"; category = "object" },
    { word = "swimming"; category = "action" },
    { word = "giraffe"; category = "animal" },
    { word = "hamburger"; category = "food" },
    { word = "telescope"; category = "object" },
    { word = "dancing"; category = "action" },
    { word = "elephant"; category = "animal" },
    { word = "spaghetti"; category = "food" },
    { word = "bicycle"; category = "object" },
    { word = "jumping"; category = "action" },
    { word = "dog"; category = "animal" },
    { word = "ice cream"; category = "food" },
    { word = "umbrella"; category = "object" },
    { word = "flying"; category = "action" },
    { word = "mouse"; category = "animal" },
    { word = "sandwich"; category = "food" },
    { word = "flashlight"; category = "object" },
    { word = "surfing"; category = "action" },
    { word = "lion"; category = "animal" },
    { word = "pasta"; category = "food" },
    { word = "backpack"; category = "object" },
    { word = "skating"; category = "action" },
    { word = "horse"; category = "animal" },
    { word = "fries"; category = "food" },
    { word = "laptop"; category = "object" },
    { word = "climbing"; category = "action" },
    { word = "bear"; category = "animal" },
    { word = "salad"; category = "food" },
    { word = "camera"; category = "object" },
    { word = "running"; category = "action" },
    { word = "monkey"; category = "animal" },
    { word = "cake"; category = "food" },
    { word = "sunglasses"; category = "object" },
    { word = "reading"; category = "action" },
    { word = "rabbit"; category = "animal" },
    { word = "milkshake"; category = "food" },
    { word = "smartphone"; category = "object" },
    { word = "cycling"; category = "action" },
    { word = "turtle"; category = "animal" },
    { word = "popcorn"; category = "food" },
    { word = "watch"; category = "object" },
    { word = "jump rope"; category = "action" },
    { word = "fish"; category = "animal" },
    { word = "noodles"; category = "food" },
    { word = "hat"; category = "object" },
    { word = "skiing"; category = "action" },
    { word = "owl"; category = "animal" },
    { word = "cookies"; category = "food" },
    { word = "map"; category = "object" },
    { word = "hiking"; category = "action" },
    { word = "frog"; category = "animal" },
    { word = "banana"; category = "food" },
    { word = "wallet"; category = "object" },
    { word = "fishing"; category = "action" },
  ];

  // Functions
  public shared ({ caller }) func saveHighScore(playerName : Text, points : Nat) : async () {
    let newScore : HighScore = {
      playerName;
      points;
      timestamp = Time.now();
    };
    highScores.add(newScore);
  };

  public query ({ caller }) func getLeaderboard() : async [HighScore] {
    highScores.toArray().sort().sliceToArray(0, 10);
  };

  public query ({ caller }) func getAllWords() : async [Word] {
    wordList;
  };
};
