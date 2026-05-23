export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F0F14] text-white flex flex-col items-center justify-center px-6">

      <h1 className="text-6xl font-bold text-purple-500 mb-4">
        TEAMVERSE
      </h1>

      <p className="text-xl text-gray-400 mb-8 text-center">
        Compete. Level Up. Build Your Legacy.
      </p>

      <div className="flex gap-4 mb-12">
        <button className="bg-purple-600 px-6 py-3 rounded-xl hover:bg-purple-700">
          Login
        </button>

        <button className="bg-cyan-500 px-6 py-3 rounded-xl hover:bg-cyan-600">
          Register
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-[#1A1A24] p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-2">
            Call of Duty
          </h2>
          <p className="text-gray-400">
            Competitive tournaments and ranked missions.
          </p>
        </div>

        <div className="bg-[#1A1A24] p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-2">
            Rainbow Six Siege X
          </h2>
          <p className="text-gray-400">
            Tactical esports challenges and squad battles.
          </p>
        </div>

        <div className="bg-[#1A1A24] p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-2">
            EA FC
          </h2>
          <p className="text-gray-400">
            Football competition, rewards and tournaments.
          </p>
        </div>

      </div>

    </main>
  );
}