import Loader from "../../components/Loader";

const CustomLoader = () => {
  return (
    <Loader size={100} thickness={2} fullScreen={true} message="Loading..." />
  );
};

export default CustomLoader;