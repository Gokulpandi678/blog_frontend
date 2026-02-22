import Button from "../common/ui/Button";

const ServerDown = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center gap-3">
      <h2 className="text-xl font-semibold text-red-500">
        Server is unavailable
      </h2>

      <p className="text-gray-500 text-sm">
        Unable to connect to server. Please try again later.
      </p>

    <Button name="Retry" onClick={() => window.location.reload()} />
    </div>
  );
};

export default ServerDown;
