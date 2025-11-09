import CreateUser from '../features/user/CreateUser'
function Home() {
  return (
    <div className=' text-center mt-10 mb-10 sm:my-36 px-4' >
      <h1 className=" mb-8 mt-4 text-xl  font-semibold md:text-3xl">
        The best pizza.
        <br />
        <span className="text-yellow-500">

        Straight out of the oven, straight to you.
        </span>
      </h1>

      <CreateUser/>
    </div>
  );
}

export default Home;
