export default function Features() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-3xl font-bold mb-10">Features</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
        <div className="bg-white shadow-md rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Plan Events</h2>
          <p className="text-gray-600">
            Easily create and manage events with intuitive tools
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Collaborative</h2>
          <p className="text-gray-600">
            Invite team members, assign tasks, and track progress
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Stay Updated</h2>
          <p className="text-gray-600">
            Get real-time notifications and reminders.
          </p>
        </div>
      </div>
    </div>
  );
}
