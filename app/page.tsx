export default function PlayerProfile() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center gap-6">
            <img 
              src="https://i.pravatar.cc/200?img=12" 
              alt="John Mthethwa"
              className="w-24 h-24 rounded-full object-cover flex-shrink-0 shadow-lg"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">John Mthethwa</h1>
              <p className="text-lg text-gray-600">Hilton College</p>
              <div className="flex gap-3 text-sm text-gray-500 mt-1">
                <span>Captain</span>
                <span>•</span>
                <span>Kicker</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="bg-gray-900 text-white border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="grid grid-cols-6 gap-6 text-center">
            <div>
              <div className="text-xs text-gray-400 uppercase mb-1">Height</div>
              <div className="text-lg font-semibold">178cm</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase mb-1">Weight</div>
              <div className="text-lg font-semibold">80kg</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase mb-1">Age</div>
              <div className="text-lg font-semibold">U18</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase mb-1">Position</div>
              <div className="text-lg font-semibold">Right Wing</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase mb-1">Foot</div>
              <div className="text-lg font-semibold">Right</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase mb-1">Style</div>
              <div className="text-lg font-semibold">Speed Finisher</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-4 gap-8">
          {/* Left Sidebar - Player Info */}
          <div className="space-y-6">
            {/* About Card */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">About</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Explosive winger with elite pace and finishing instincts. John began playing rugby at age 9, 
                quickly establishing himself as one of the most promising talents in KwaZulu-Natal.
              </p>
            </div>

            {/* Position Card */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Position</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Primary</span>
                  <span className="text-gray-900 font-medium">Right Wing</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Secondary</span>
                  <span className="text-gray-900 font-medium">Fullback</span>
                </div>
              </div>
            </div>

            {/* Attributes Card */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Attributes</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Pace</span>
                    <span className="text-gray-900 font-bold">9/10</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div className="h-2 bg-gray-900 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Kicking</span>
                  <span className="text-gray-900 font-medium">Short-mid</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Role</span>
                  <span className="text-gray-900 font-medium">Finisher</span>
                </div>
              </div>
            </div>

            {/* History Card */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">History</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <div className="text-gray-900 font-medium">Hilton College 1st XV</div>
                  <div className="text-xs text-gray-500">2026</div>
                </div>
                <div>
                  <div className="text-gray-900 font-medium">Hilton College U16A</div>
                  <div className="text-xs text-gray-500">2024–2025</div>
                </div>
              </div>
            </div>

            {/* Timeline Card */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Timeline</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <div className="font-semibold text-gray-900 mb-1">2026</div>
                  <div className="text-xs text-gray-600 leading-relaxed space-y-1">
                    <div>Team: 1st XV</div>
                    <div>Coach: Mr. Daniels</div>
                    <div className="text-gray-500">Player of the Match vs Glenwood</div>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">2025</div>
                  <div className="text-xs text-gray-600 leading-relaxed space-y-1">
                    <div>Team: U16A</div>
                    <div className="text-gray-500">Selected for regional squad</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Stats (Main Focus) */}
          <div className="col-span-3 space-y-8">
            {/* 2026 Season Stats */}
            <div className="bg-white rounded-lg border p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">2026 Season Stats</h2>
              
              <div className="grid grid-cols-4 gap-6 mb-8">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-gray-900 mb-1">13</div>
                  <div className="text-xs text-gray-600 uppercase tracking-wide">Matches</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-gray-900 mb-1">7</div>
                  <div className="text-xs text-gray-600 uppercase tracking-wide">Tries</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-gray-900 mb-1">132</div>
                  <div className="text-xs text-gray-600 uppercase tracking-wide">Tackles</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-gray-900 mb-1">6</div>
                  <div className="text-xs text-gray-600 uppercase tracking-wide">Assists</div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Career Statistics</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs text-gray-600 border-b">
                        <th className="text-left py-3 font-semibold uppercase tracking-wide">Season</th>
                        <th className="text-left py-3 font-semibold uppercase tracking-wide">Team</th>
                        <th className="text-center py-3 font-semibold uppercase tracking-wide">Matches</th>
                        <th className="text-center py-3 font-semibold uppercase tracking-wide">Tries</th>
                        <th className="text-center py-3 font-semibold uppercase tracking-wide">Tackles</th>
                        <th className="text-center py-3 font-semibold uppercase tracking-wide">Assists</th>
                        <th className="text-center py-3 font-semibold uppercase tracking-wide">Kicks</th>
                        <th className="text-center py-3 font-semibold uppercase tracking-wide">Meters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 text-gray-700 font-medium">2026</td>
                        <td className="py-3 text-gray-900 font-medium">1st XV</td>
                        <td className="text-center py-3 text-gray-900">13</td>
                        <td className="text-center py-3 text-gray-900 font-semibold">7</td>
                        <td className="text-center py-3 text-gray-900">132</td>
                        <td className="text-center py-3 text-gray-900">6</td>
                        <td className="text-center py-3 text-gray-900">12</td>
                        <td className="text-center py-3 text-gray-900">847</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 text-gray-700 font-medium">2025</td>
                        <td className="py-3 text-gray-900 font-medium">U16A</td>
                        <td className="text-center py-3 text-gray-900">12</td>
                        <td className="text-center py-3 text-gray-900 font-semibold">5</td>
                        <td className="text-center py-3 text-gray-900">98</td>
                        <td className="text-center py-3 text-gray-900">4</td>
                        <td className="text-center py-3 text-gray-900">8</td>
                        <td className="text-center py-3 text-gray-900">623</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 text-gray-700 font-medium">2024</td>
                        <td className="py-3 text-gray-900 font-medium">U16A</td>
                        <td className="text-center py-3 text-gray-900">10</td>
                        <td className="text-center py-3 text-gray-900 font-semibold">4</td>
                        <td className="text-center py-3 text-gray-900">76</td>
                        <td className="text-center py-3 text-gray-900">3</td>
                        <td className="text-center py-3 text-gray-900">5</td>
                        <td className="text-center py-3 text-gray-900">512</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 text-gray-700 font-medium">2023</td>
                        <td className="py-3 text-gray-900 font-medium">U15A</td>
                        <td className="text-center py-3 text-gray-900">11</td>
                        <td className="text-center py-3 text-gray-900 font-semibold">3</td>
                        <td className="text-center py-3 text-gray-900">54</td>
                        <td className="text-center py-3 text-gray-900">2</td>
                        <td className="text-center py-3 text-gray-900">3</td>
                        <td className="text-center py-3 text-gray-900">389</td>
                      </tr>
                      <tr className="bg-gray-50 font-semibold">
                        <td className="py-3 text-gray-900" colSpan={2}>Career Totals</td>
                        <td className="text-center py-3 text-gray-900">46</td>
                        <td className="text-center py-3 text-gray-900">19</td>
                        <td className="text-center py-3 text-gray-900">360</td>
                        <td className="text-center py-3 text-gray-900">15</td>
                        <td className="text-center py-3 text-gray-900">28</td>
                        <td className="text-center py-3 text-gray-900">2,371</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-white rounded-lg border p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Metrics</h2>
              <div className="grid grid-cols-3 gap-6">
                <div className="p-6 border border-gray-200 rounded-lg">
                  <div className="text-sm text-gray-600 mb-2">Tries per Match</div>
                  <div className="text-3xl font-bold text-gray-900">0.54</div>
                </div>
                <div className="p-6 border border-gray-200 rounded-lg">
                  <div className="text-sm text-gray-600 mb-2">Tackles per Match</div>
                  <div className="text-3xl font-bold text-gray-900">10.2</div>
                </div>
                <div className="p-6 border border-gray-200 rounded-lg">
                  <div className="text-sm text-gray-600 mb-2">Success Rate</div>
                  <div className="text-3xl font-bold text-gray-900">92%</div>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="bg-white rounded-lg border p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Highlights</h2>
              <div className="aspect-video bg-gray-200 rounded-lg mb-4"></div>
              <div className="grid grid-cols-5 gap-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="aspect-video bg-gray-100 rounded"></div>
                ))}
              </div>
            </div>

            {/* Photos */}
            <div className="bg-white rounded-lg border p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Photos</h2>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square bg-gray-100 rounded-lg"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
