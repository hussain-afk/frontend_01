import {Routes, Route} from "react-router-dom";
import CreatePost from "../pages/CreatePost";
import AllPosts from "../pages/AllPosts";

const Routing = () => {
    return (
        <Routes>
            <Route path="/create-post" element={<CreatePost />} />
            <Route path="/" element={<AllPosts />} />
        </Routes>
    )
}

export default Routing