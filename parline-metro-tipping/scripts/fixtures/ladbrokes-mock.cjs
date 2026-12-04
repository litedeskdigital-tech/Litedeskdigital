// A small lookalike of the Ladbrokes affiliate racing API (shapes taken from live responses, December 2026):
// a metro meeting with a resulted race and an open race (scratching, unpriced runner, speed map), plus a
// country meeting and a harness meeting that must be filtered out.
const runner = (no, name, win, extra = {}) => ({
  entrant_id: `e-${name}`, name, runner_number: no, barrier: no + 1, is_scratched: false, primary_market: true,
  odds: { fixed_win: win, fixed_place: win / 3 }, jockey: `J ${no}`, trainer_name: `T ${no}`,
  last_twenty_starts: ['x4222', '1111x', '0x980', '', '35'][no % 5], weight: { allocated: '57', total: '57' },
  gear: 'Blinkers', speedmap: { label: ['Leader', 'Pace', 'Midfield', 'Off Midfield', 'Backmarker'][no % 5] }, ...extra,
});

function mockLadbrokes(date) {
  const base = 'https://api.ladbrokes.com.au/affiliates/v1/racing';
  const routes = {
    [`${base}/meetings`]: { data: { meetings: [
      { meeting: 'm1', name: 'Randwick-Kensington', state: 'NSW', country: 'AUS', category: 'T', track_condition: 'Good4',
        races: [{ id: 'ev1', race_number: 1, name: 'Mdn Hcp', start_time: `${date}T04:20:00Z`, distance: 1300, weather: 'Fine', status: 'Final', track_condition: 'Good4' },
                { id: 'ev2', race_number: 2, name: 'Switchboards Hcp (Bm64)', start_time: `${date}T05:00:00Z`, distance: 1250, weather: 'Fine', status: 'Open', track_condition: 'Soft5' }] },
      { meeting: 'm2', name: 'Mudgee', state: 'NSW', country: 'AUS', category: 'T', races: [{ id: 'x', race_number: 1 }] },
      { meeting: 'm3', name: 'Menangle', state: 'NSW', country: 'AUS', category: 'H', races: [{ id: 'y', race_number: 1 }] },
    ] } },
    [`${base}/events/ev1`]: { data: {
      race: { race_number: 1, description: 'Mdn Hcp', status: 'Final', distance: 1300, track_condition: 'Good4', rail_position: 'True' },
      runners: [runner(1, 'Ace', 3.0), runner(2, 'Bolt', 4.0), runner(3, 'Cove', 6.0), runner(4, 'Dune', 9.0)],
      results: [{ position: 1, entrant_id: 'e-Cove', runner_number: 3 }, { position: 2, entrant_id: 'e-Ace', runner_number: 1 },
                { position: 3, entrant_id: 'e-Bolt', runner_number: 2 }],
    } },
    [`${base}/events/ev2`]: { data: {
      race: { race_number: 2, description: 'Switchboards Hcp (Bm64)', status: 'Open', distance: 1250, track_condition: 'Soft5', rail_position: '+3m' },
      runners: [runner(1, 'Cove', 3.2), runner(2, 'Echo', 4.4), runner(3, 'Fern', 5.0, { is_scratched: true }),
                runner(4, 'Gale', 7.0), runner(5, 'Hush', 0, { odds: {} }),
                runner(6, 'Old Market', 5.0, { primary_market: false })],
    } },
  };
  return async (url, opts = {}) => {
    if (!opts.headers || !opts.headers.From || !opts.headers['X-Partner']) return { ok: false, status: 400, text: async () => '{}' };
    const body = routes[url.split('?')[0]];
    return { ok: !!body, status: body ? 200 : 404, text: async () => JSON.stringify(body || {}) };
  };
}

module.exports = { mockLadbrokes };
