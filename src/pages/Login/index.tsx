import arianaLogo from "/arianalabs.png";

const LoginPage = () => {
  return (
    <div>
      <div className="w-96 border-solid border-gray-200 border-2 rounded-lg">
        <img src={arianaLogo} />
        <div className="text-left p-6">
          <h2 className="text font-semibold text-2xl mb-3">Login</h2>
          <p>Enter your username and password to login to your account.</p>
        </div>
        <form>
          <div className="text-left p-6">
            <h2 className="text font-semibold text-2xl mb-3">Login</h2>
            <p>Enter your username and password to login to your account.</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
