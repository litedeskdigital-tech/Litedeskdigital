/**
 * Today's races from the first source that answers: Ladbrokes (works from any country), then TAB (Australian
 * connections only). Throws one combined message when both fail.
 */
import { fetchDailyRacesLadbrokes } from './ladbrokes.js';
import { fetchDailyRaces as fetchDailyRacesTab, racingDate } from './tab.js';

export { racingDate };

export async function fetchLiveRaces({ date = racingDate(), fetchImpl = fetch } = {}) {
  const errors = [];
  for (const [name, fn] of [['Ladbrokes', fetchDailyRacesLadbrokes], ['TAB', fetchDailyRacesTab]]) {
    try {
      return await fn({ date, fetchImpl });
    } catch (e) {
      errors.push(`${name}: ${e?.message || e}`);
    }
  }
  throw new Error(`No race feed reachable (${errors.join('; ')})`);
}
