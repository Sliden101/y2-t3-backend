
import { Duration } from "../model/Duration.js";
import { RaceResult } from "../model/RaceResult.js";
import fs from 'fs';
/**
 * This class handle the race results management system.
 */
export class RaceResultsService {
  /**
   * The list of race results.
   * @type {Array<RaceResult>}
   * @private
   */
  _raceResults = [];

  get raceResults() {
    return this._raceResults;
  }

  /**
   * Adds a new race result to the race list.
   * @param {RaceResult} result - The prace result.
   */
  addRaceResult(result) {
    this._raceResults.push(result);
  }

  /**
   * Saves the race results list to a JSON file.
   * @param {string} filePath - The path to the file where data should be saved.
   */
  saveToFile(filePath) {
    const data = this._raceResults.map(r => ({
      participantId: r._participantID,
      sportType: r._sportType,
      raceDuration: r._raceDuration._totalSeconds
    }));
    fs.writeFileSync(filePath, JSON.stringify(data), 'utf-8');
  }

  /**
   * Loads the race results list from a JSON file.
   * @param {string} filePath - The path to the file to load data from.
   * @returns {boolean} True if loading was successful, false otherwise.
   */
  loadFromFile(filePath) {
    try {
      const data = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(data);
      this._raceResults = parsed.map(item => new RaceResult(
        item.participantId,
        item.sportType,
        new Duration(item.raceDuration)
      ));
      return true;
    } catch(e){
      console.error(e);
      return false;
    }
  }

  /**
   * Retrieves the race time for a given participant and sport.
   * @param {string} participantId - Participant ID.
   * @param {string} sport - Sport name.
   * @returns {Duration|null} Duration if found, else null.
   */
  getTimeForParticipant(participantId, sport) {
    const found = this._raceResults.find(r => 
      r._participantID === participantId && r._sportType === sport
    );
    return found ? found._raceDuration : null;
  }

  /**
   * Computes the total time for a given participant by summing their race times.
   * @param {string} participantId - The ID of the participant.
   * @returns {Duration|null} The total Duration object if found, otherwise null.
   */
  getTotalTimeForParticipant(participantId) {
    const results = this._raceResults.filter(r => r._participantID === participantId);
    if (results.length === 0) return new Duration(0);
    return results.reduce((total, r) => total.plus(r._raceDuration), new Duration(0));
  }
}
