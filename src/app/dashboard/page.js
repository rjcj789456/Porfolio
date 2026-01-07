import ProfessionalProfile from "./components/professional-profile/ProfessionalProfile";
import ProfessionalDetails from "./components/professional-details/ProfessionalDetails";

const Home = () => {
  return (
    <div className="min-h-screen p-8 ">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <ProfessionalProfile />
        <ProfessionalDetails />
      </div>
    </div>
  );
};

export default Home;
