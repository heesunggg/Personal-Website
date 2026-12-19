import portfolioData from "../data/portfolioData";
import ImageCard from "../components/ImageCard";
import Footer from "../components/Footer";

const ResearchPage = ({ openDetail }) => {
  const { research } = portfolioData;

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Montserrat, Georgia, serif" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Research</h1>
          <p className="text-gray-500 text-lg">
            Research roles I've worked on outside of coursework and internships.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {research.map((item) => (
            <ImageCard key={item.id} item={item} onClick={() => openDetail(item, "research")} />
          ))}
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default ResearchPage;
