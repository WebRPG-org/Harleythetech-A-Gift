/*:
 * @plugindesc Skips the RPG Maker MV title screen and starts the game immediately.
 * @author Harleythetech
 *
 * @help
 * ============================================================================
 * SkipTitleScreen
 * ============================================================================
 *
 * This plugin bypasses the default RPG Maker MV title screen.
 *
 * When the game launches, it will:
 *
 *   Boot
 *     -> Initialize a New Game
 *     -> Go directly to the Map
 *
 * The title screen, New Game, Continue, and Options menus will not appear.
 *
 * NOTE:
 * Every normal game launch starts a new game.
 *
 * Battle Test and Event Test modes are preserved.
 *
 * ============================================================================
 */

(function () {
  "use strict";

  var _Scene_Boot_start = Scene_Boot.prototype.start;

  Scene_Boot.prototype.start = function () {
    // Preserve RPG Maker MV's test modes.
    if (DataManager.isBattleTest()) {
      _Scene_Boot_start.call(this);
      return;
    }

    if (DataManager.isEventTest()) {
      _Scene_Boot_start.call(this);
      return;
    }

    // Normal game launch:
    // Set up a completely new game.
    DataManager.setupNewGame();

    // Go directly to the starting map.
    SceneManager.goto(Scene_Map);
  };
})();
