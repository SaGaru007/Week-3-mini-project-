export default function LoginPage() {
  return (
    <div className="pt-40 text-white min-h-screen bg-[#0B0F19] flex justify-center">
      <div className="bg-white/5 border border-white/10 
                      backdrop-blur-lg p-8 rounded-2xl w-96">
        <h1 className="text-2xl font-semibold mb-6">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 
                     bg-white/10 rounded-lg 
                     outline-none border border-white/10"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 px-4 py-2 
                     bg-white/10 rounded-lg 
                     outline-none border border-white/10"
        />

        <button className="w-full py-2 
                           bg-gradient-to-r 
                           from-green-500 to-emerald-600 
                           rounded-lg font-medium">
          Sign In
        </button>
      </div>
    </div>
  );
}
