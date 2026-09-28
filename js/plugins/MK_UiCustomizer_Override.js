/*:
 * @plugindesc RPG Maker MV - Minimal menu with only Options and Quit.
 * @author Harleythetech
 *
 * @help
 * ============================================================================
 * BareMinimumMenu
 * ============================================================================
 *
 * IN-GAME MENU
 * ------------
 * Options
 * Quit
 *
 * GAME END
 * --------
 *
 * Desktop / NW.js:
 *     Quit
 *
 * Browser:
 *     Options
 *
 * There is NO "To Title" command.
 * There is NO quit confirmation message.
 *
 * This plugin is designed to work alongside a title-screen skip plugin.
 *
 * ============================================================================
 *
 * Plugin Order
 * ------------
 * MK_UICustomizer
 * BareMinimumMenu
 * SkipTitleScreen
 *
 * ============================================================================
 */

(function () {
  "use strict";

  // =========================================================================
  // IN-GAME MENU
  // =========================================================================

  Window_MenuCommand.prototype.makeCommandList = function () {
    this.addOptionsCommand();
    this.addCommand("Quit", "gameEnd", this.areMainCommandsEnabled());
  };

  // =========================================================================
  // MENU SCENE
  // =========================================================================

  var _Scene_Menu_createCommandWindow =
    Scene_Menu.prototype.createCommandWindow;

  Scene_Menu.prototype.createCommandWindow = function () {
    _Scene_Menu_createCommandWindow.call(this);

    this._commandWindow.setHandler("gameEnd", this.commandGameEnd.bind(this));
  };

  Scene_Menu.prototype.commandGameEnd = function () {
    SceneManager.push(Scene_GameEnd);
  };

  // =========================================================================
  // GAME END WINDOW
  // =========================================================================
  //
  // Desktop / NW.js:
  //     Quit
  //
  // Browser:
  //     Options
  //
  // =========================================================================

  Window_GameEnd.prototype.makeCommandList = function () {
    if (Utils.isNwjs()) {
      // Desktop version
      this.addCommand("Quit", "quit");
    } else {
      // Browser version
      this.addCommand("Options", "options");
    }
  };

  // =========================================================================
  // GAME END SCENE
  // =========================================================================

  var _Scene_GameEnd_createCommandWindow =
    Scene_GameEnd.prototype.createCommandWindow;

  Scene_GameEnd.prototype.createCommandWindow = function () {
    _Scene_GameEnd_createCommandWindow.call(this);

    // Desktop
    this._commandWindow.setHandler("quit", this.commandQuit.bind(this));

    // Browser
    this._commandWindow.setHandler("options", this.commandOptions.bind(this));
  };

  // =========================================================================
  // QUIT
  // =========================================================================

  Scene_GameEnd.prototype.commandQuit = function () {
    if (Utils.isNwjs()) {
      SceneManager.exit();
    }
  };

  // =========================================================================
  // OPTIONS
  // =========================================================================

  Scene_GameEnd.prototype.commandOptions = function () {
    SceneManager.push(Scene_Options);
  };

  // =========================================================================
  // CANCEL / BACK
  // =========================================================================

  Scene_GameEnd.prototype.popScene = function () {
    SceneManager.pop();
  };
})();
