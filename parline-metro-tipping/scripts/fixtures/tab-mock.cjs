// A small TAB tab-info-service lookalike for tests: two metro meetings, one country meeting and a greyhound
// meeting (both must be filtered out), a resulted race, an open race with a late scratching, and one race whose
// detail request fails (it must still appear, without runners).
const runner = (no, name, win, extra = {}) => ({
  runnerName: name, runnerNumber: no, barrierNumber: no + 2, handicapWeight: 58 - no * 0.5,
  riderDriverName: `J. Rider${no}`, trainerName: `T. Trainer${no}`, last5Starts: ['x2113', '41325', '0x980', '22', ''][no % 5],
  fixedOdds: { returnWin: win, bettingStatus: 'Open' }, parimutuel: { returnWin: win * 0.95 }, ...extra,
});

function mockTab(date) {
  const base = `https://api.beta.tab.com.au/v1/tab-info-service/racing/dates/${date}`;
  const routes = {
    [`${base}/meetings`]: {
      meetings: [
        { meetingName: 'RANDWICK', location: 'NSW', raceType: 'R', venueMnemonic: 'RAN', trackCondition: 'SOFT 6', weatherCondition: 'OVERCAST',
          races: [{ raceNumber: 1, raceName: 'Maiden Plate', raceStatus: 'Paying', raceDistance: 1200 },
                  { raceNumber: 2, raceName: 'Benchmark 78 Hcp', raceStatus: 'Open', raceDistance: 1400 }] },
        { meetingName: 'FLEMINGTON', location: 'VIC', raceType: 'R', venueMnemonic: 'FLE', trackCondition: 'GOOD 4', weatherCondition: 'FINE',
          races: [{ raceNumber: 1, raceName: 'Flemington Stakes', raceStatus: 'Open', raceDistance: 1600 },
                  { raceNumber: 2, raceName: 'Broken Detail', raceStatus: 'Open', raceDistance: 1000 }] },
        { meetingName: 'KEMBLA GRANGE', location: 'NSW', raceType: 'R', venueMnemonic: 'KEM', races: [{ raceNumber: 1 }] },
        { meetingName: 'WENTWORTH PARK', location: 'NSW', raceType: 'G', venueMnemonic: 'WPK', races: [{ raceNumber: 1 }] },
      ],
    },
    [`${base}/meetings/R/RAN/races/1`]: {
      raceNumber: 1, raceName: 'Maiden Plate', raceStatus: 'Paying', raceDistance: 1200, raceClassConditions: 'MDN',
      raceStartTime: `${date}T01:30:00.000Z`,
      runners: [runner(1, 'Alpha Star', 2.6), runner(2, 'Bravo Kid', 4.2), runner(3, 'Charlie Sun', 7.5), runner(4, 'Delta Rose', 11)],
      results: [[3], [1], [2]],
    },
    [`${base}/meetings/R/RAN/races/2`]: {
      raceNumber: 2, raceName: 'Benchmark 78 Hcp', raceStatus: 'Open', raceDistance: 1400, raceClassConditions: 'BM78',
      raceStartTime: `${date}T02:10:00.000Z`,
      runners: [runner(1, 'Charlie Sun', 3.4), runner(2, 'Echo Bay', 3.9),
                runner(3, 'Foxtrot', 6.0, { fixedOdds: { returnWin: 0, bettingStatus: 'LateScratched' } }),
                runner(4, 'Golf Club', 8.5), runner(5, 'Hotel Lima', 0, { fixedOdds: { returnWin: 0, bettingStatus: 'Open' }, parimutuel: {} })],
    },
    [`${base}/meetings/R/FLE/races/1`]: {
      raceNumber: 1, raceName: 'Flemington Stakes', raceStatus: 'Open', raceDistance: 1600, raceClassConditions: 'G3',
      raceStartTime: `${date}T03:00:00.000Z`,
      runners: [runner(1, 'India Ink', 2.2), runner(2, 'Juliet Moon', 5.0), runner(3, 'Kilo Watt', 6.5), runner(4, 'Lima Bean', 9.0)],
    },
  };
  return async (url) => {
    const key = url.split('?')[0];
    const body = routes[key];
    const ok = !!body;
    return { ok, status: ok ? 200 : 500, text: async () => (ok ? JSON.stringify(body) : '{"error":"boom"}') };
  };
}

module.exports = { mockTab };
