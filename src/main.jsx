import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from "react-redux";
import store from "./store/store.js";
import { createBrowserRouter } from 'react-router';
import { Protected } from './components';
import { Home, MyPosts, Login, Signup, EditPost, Post, Profile, AddPost } from "./pages";
import { RouterProvider } from 'react-router/dom';

const router = createBrowserRouter([
    {
        path: "/", element: <App />, children: [
            { path: "/", element: <Home />, },
            { path: "/my-posts", element: (<Protected authentication> <MyPosts /> </Protected>), },
            { path: "/login", element: (<Protected authentication={false}> <Login /> </Protected>), },
            { path: "/signup", element: (<Protected authentication={false}> <Signup /> </Protected>), },
            { path: "/add-post", element: (<Protected authentication> {" "} <AddPost /> </Protected>), },
            { path: "/profile", element: (<Protected authentication> {" "} <Profile /> </Protected>), },
            { path: "/edit-post/:slug", element: (<Protected authentication> {" "} <EditPost /> </Protected>), },
            { path: "/post/:slug", element: <Post />, },
        ],
    },
])

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Provider store={store} >
            <RouterProvider router={router} />
        </Provider>
    </StrictMode >,
)
