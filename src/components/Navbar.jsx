
const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-5 bg-[#181d20] text-gray-500 font-bold">
      <h1>Engez</h1>
      <div className="flex gap-7 ">
        <p>Home</p>
        <p>Tasks</p>
        <p>Add Task</p>
      </div>

      <div className="flex gap-5">
        <button className="text-white font-bold">Login</button>
        <button className="text-blue-950 font-bold  px-5 py-2 border rounded-full bg-blue-300">Register</button>
      </div>
    </div>
  );
};

export default Navbar;
