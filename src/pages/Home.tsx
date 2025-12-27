import { useNavigate } from "react-router-dom";
import QuizImage from "../../quiz-image.webp";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 bg-white">
      <div className="container mx-auto max-w-5xl px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome to React App
          </h1>
          <p className="text-xl text-gray-600">
            A simple application built with React and TypeScript
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <img src={QuizImage} className="w-full h-96 object-cover" />
        </div>

        <div className="text-center">
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Perspiciatis dignissimos cupiditate esse reprehenderit ex quaerat
            nisi numquam facilis est, odio reiciendis ratione, perferendis
            placeat eum nobis tenetur! Sit, ea libero?
          </p>

          <button
            onClick={() => navigate("/users")}
            className="bg-blue-400 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-500 transition-colors shadow-md"
          >
            View Users  
          </button>
        </div>
      </div>
    </div>
  );
}
