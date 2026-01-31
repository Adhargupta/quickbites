import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CravingInputPage from "./components/CravingInputPage";
import TimeBudgetPage from "./components/TimeBudgetPage";
import ResultPage from "./components/ResultPage";

const App = () => (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/craving" element={<CravingInputPage />} />
        <Route path="/preferences" element={<TimeBudgetPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
);

export default App;
