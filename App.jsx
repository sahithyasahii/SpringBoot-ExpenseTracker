
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import ExpenseList from "./ExpenseList";

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/get" element={<ExpenseList />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
