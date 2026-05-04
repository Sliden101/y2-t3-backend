import { Duration } from "./Duration.js";
/**
 * This class handle a single race time for a given particicpant and sport type
 */
export class RaceResult {
  /**
   * Participant ID.
   * @type {string}
   * @private
   */ 
  _participantID;
  /**
   * Sport type.
   * @type {string}
   * @private
   */ 
  _sportType;
  /**
   * Duration of race.
   * @type {Duration}
   * @private
   */
  _raceDuration;

  /**
   * Creates a new RaceResult object.
   * @param {string} - The participant ID.
   * @param {string} - The sport type. 
   * @param {Duration} - The duration of the race.
   * @returns {RaceResult} A new RaceResult instance.
   */
  
  constructor(participantID, sportType, raceDuration){
    this._participantID = participantID;
    this._sportType = sportType;
    this._raceDuration = raceDuration;
  }

  


  }
